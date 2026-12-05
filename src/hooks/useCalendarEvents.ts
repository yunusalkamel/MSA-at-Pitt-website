import { useAuditChange } from "@/design/audit-state";
import { useCallback, useEffect, useMemo, useState } from "react";
import { parseStartMinutes } from "@/components/events/calendar-utils";
import type { MSAEvent } from "@/data/events";
import { fetchEventsFromCalendar } from "@/services/eventsApi";
import { formatSiteCopy } from "@/lib/siteCopy";

const CACHE_KEY = "msa-calendar-events-v1";
const CACHE_MAX_AGE_MS = 5 * 60 * 1000; // 5 minutes

interface CachedPayload {
  events: MSAEvent[];
  syncedAt: number;
}

function formatEventCopy(event: MSAEvent): MSAEvent {
  return {
    ...event,
    title: formatSiteCopy(event.title ?? ""),
    timeLabel: formatSiteCopy(event.timeLabel ?? ""),
    location: formatSiteCopy(event.location ?? ""),
  };
}

function readCache(): CachedPayload | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedPayload;
    if (!Array.isArray(parsed?.events) || typeof parsed.syncedAt !== "number") return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(events: MSAEvent[]) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ events, syncedAt: Date.now() } satisfies CachedPayload),
    );
  } catch {
    /* ignore storage failures (private mode, quota, etc.) */
  }
}

let pending: ReturnType<typeof fetchEventsFromCalendar> | null = null;
function fetchShared() {
  if (!pending) pending = fetchEventsFromCalendar().then(events => events.map(formatEventCopy)).finally(() => { pending = null; });
  return pending;
}

export function cleanEventBlurb(value: string) {
  return value.split(/\n+/).filter(line => !/^\s*(?:more details (?:coming soon|to come)[.!]?|(?:#[\w-]+\s*)+)\s*$/i.test(line)).join("\n").trim();
}
export function useCalendarEvents() {
  const chron = useAuditChange("event-order");
  const clean = useAuditChange("event-copy");
  const [events, setEvents] = useState<MSAEvent[]>(() => readCache()?.events.map(formatEventCopy) ?? []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(
    () => readCache()?.syncedAt ?? null,
  );

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchShared();
      setEvents(response);
      const now = Date.now();
      setLastSyncedAt(now);
      writeCache(response);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not load events";
      setError(message);
      // Keep any cached events visible — don't blank the page on transient failure
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const cached = readCache();
    const isFresh = cached && Date.now() - cached.syncedAt < CACHE_MAX_AGE_MS;
    if (isFresh) {
      setLoading(false);
    } else {
      void (async () => {
        if (cancelled) return;
        await load();
      })();
    }
    const refresh = () => void load();
    window.addEventListener("msa-calendar-refreshed",refresh);
    const interval = setInterval(() => {
      if (document.visibilityState === "visible") void load();
    }, CACHE_MAX_AGE_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
      window.removeEventListener("msa-calendar-refreshed",refresh);
    };
  }, [load]);

  const displayed = useMemo(() => {
    const list = clean ? events.map(event => ({ ...event, shortBlurb: cleanEventBlurb(event.shortBlurb ?? "") })) : events;
    return chron ? [...list].sort((a,b)=>a.startDate.localeCompare(b.startDate) || parseStartMinutes(a)-parseStartMinutes(b)) : list;
  }, [events, chron, clean]);
  return { events: displayed, loading, error, lastSyncedAt, refresh: load };
}
