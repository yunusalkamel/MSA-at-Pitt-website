import { formatSiteCopy } from "@/lib/siteCopy";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Clock, MapPin, Tag } from "lucide-react";
import type { MSAEvent } from "@/data/events";
import { resolveEventAction } from "./resolveEventAction";
import { getEventTier, getTagChipClass } from "./calendar-utils";
import { getHijriCategory, getHijriLabel, getHijriColor } from "@/lib/hijri-utils";

interface Props {
  date: string;
  events: MSAEvent[];
  onClose: () => void;
  onEventSelect?: (event: MSAEvent) => void;
}

const DayEventsPanel = ({ date, events, onClose, onEventSelect }: Props) => {
  const dateLabel = new Date(date + "T12:00:00").toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const hijriCat = getHijriCategory(new Date(date + "T12:00:00"));
  const hijriLabel = getHijriLabel(hijriCat);
  const hijriColor = getHijriColor(hijriCat);

  const openEventLink = (event: MSAEvent) => {
    if (onEventSelect) {
      onEventSelect(event);
      return;
    }
    const action = resolveEventAction(event);
    if (!action.href) return;
    if (action.external) {
      window.open(action.href, "_blank", "noopener,noreferrer");
      return;
    }
    window.location.assign(action.href);
  };

  return (
    <Dialog.Root open onOpenChange={open => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-background/75 backdrop-blur-md" />
        <Dialog.Content aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-[61] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 glass-card-strong rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-border/40">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-primary font-semibold mb-0.5">
              Schedule
            </p>
            <Dialog.Title className="font-display text-lg font-bold text-foreground">{dateLabel}</Dialog.Title>
            {hijriLabel && (
              <p className="flex items-center gap-1.5 mt-1 text-[11px] font-semibold" style={{ color: hijriColor ?? undefined }}>
                <span className="w-[10px] h-[3px] rounded-full inline-block" style={{ background: hijriColor ?? undefined }} />
                {hijriLabel}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="glass-card w-11 h-11 flex items-center justify-center hover:border-primary/30 transition-colors rounded-full flex-shrink-0"
            aria-label="Close"
          >
            <X size={15} className="text-foreground" />
          </button>
        </div>

        {/* Event list */}
        <div className="max-h-[65vh] overflow-y-auto overscroll-contain p-4 md:p-5 grid gap-3">
          {events.map((event, index) => {
            const action = resolveEventAction(event);
            const link = action.href;
            const isFeatured = event.featured || event.isSignature;
            const isPast = event.isPast;
            const tier = getEventTier(event);

            const cardClass = isFeatured && !isPast
              ? "gold-gradient text-primary-foreground border-primary/40 shadow-lg"
              : isFeatured && isPast
              ? "bg-primary/[0.05] border-primary/[0.18]"
              : isPast && tier === "recurring"
              ? "bg-blue-500/[0.04] border-blue-500/[0.14]"
              : isPast
              ? "bg-jannah-mid/[0.04] border-jannah-mid/[0.14]"
              : tier === "recurring"
              ? "bg-blue-500/[0.07] border-blue-500/20 hover:border-blue-500/35 hover:bg-blue-500/[0.11]"
              : tier === "upcoming"
              ? "bg-jannah-mid/[0.06] border-jannah-mid/15 hover:border-jannah-mid/30 hover:bg-jannah-mid/[0.10]"
              : "bg-background/90 border-primary/12 hover:border-primary/30 hover:bg-primary/[0.03]";

            return (
              <button
                key={`${event.id}-${event.startDate}-${event.timeLabel}-${index}`}
                type="button"
                onClick={() => openEventLink(event)}
                className={`w-full rounded-xl p-4 border text-left transition-all duration-200 group
                  ${cardClass} ${link ? "cursor-pointer" : "cursor-default"}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h5 className={`font-semibold text-sm md:text-base leading-snug break-words
                    ${isFeatured && !isPast ? "text-primary-foreground" : isPast ? "text-foreground/85" : "text-foreground"}`}>
                    {event.title}
                    {isPast && <span className="ml-2 text-xs text-muted-foreground">Past event</span>}
                  </h5>
                </div>

                <div className={`mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs
                  ${isFeatured && !isPast ? "text-primary-foreground/85" : isPast ? "text-muted-foreground/90" : "text-muted-foreground"}`}>
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} className="shrink-0" />
                    {event.timeLabel}
                  </span>
                  {event.location && event.location !== "Location to be announced" && (
                    <span className="flex items-center gap-1.5 min-w-0">
                      <MapPin size={12} className="shrink-0" />
                      <span className="break-words whitespace-normal">{event.location}</span>
                    </span>
                  )}
                </div>

                {event.shortBlurb && (
                  <p className={`mt-2 text-xs leading-relaxed line-clamp-2
                    ${isFeatured && !isPast ? "text-primary-foreground/70" : isPast ? "text-muted-foreground/55" : "text-muted-foreground"}`}>
                    {formatSiteCopy(event.shortBlurb)}
                  </p>
                )}

                {event.tags.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5 items-center">
                    <Tag size={10} className={`shrink-0 ${isFeatured ? "text-primary-foreground/50" : "text-primary/40"}`} />
                    {event.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className={isFeatured
                          ? "text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full border border-primary-foreground/25 bg-primary-foreground/10 text-primary-foreground/90"
                          : getTagChipClass(tier, isPast)
                        }
                      >
                        {formatSiteCopy(tag)}
                      </span>
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-border/30 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {events.length} event{events.length !== 1 ? "s" : ""} on this day
          </span>
          <button
            onClick={onClose}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors font-medium"
          >
            Close
          </button>
        </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default DayEventsPanel;
