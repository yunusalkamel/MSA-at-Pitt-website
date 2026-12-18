import { cleanEventBlurb } from "@/hooks/useCalendarEvents";
import { useRef } from "react";
import { singleEvent, eventDateLabel } from "./singleEvent";
import ExternalLinkMark from "@/components/ExternalLinkMark";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowRight, CalendarDays, CalendarPlus, Camera, Clock, ExternalLink, MapPin, X, CalendarCheck } from "lucide-react";
import type { MSAEvent } from "@/data/events";
import { cleanPunctuation, linkifyText } from "@/lib/linkify";
import { LINKS } from "@/config/links";
import { resolveEventAction, attendanceInfo } from "./resolveEventAction";
import { getEventTier, getTagChipClass } from "./calendar-utils";

interface Props {
  event: MSAEvent | null;
  onClose: () => void;
}

const EventDetailSheet = ({ event, onClose }: Props) => {
  const dragY = useRef<number | null>(null);
  if (!event) return null;

  const location = cleanPunctuation(event.location ?? "").trim() || "Location to be announced";
  const mapsUrl = /^location to be announced\.?$/i.test(location) ? undefined :
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;

  const action = resolveEventAction(event);
  const actionUrl = action.kind === "details" ? undefined : action.href;
  const actionLabel = action.label;
  const isGallery = action.kind === "gallery";
  const isSubscribe = action.kind === "subscribe";
  const calendar = singleEvent(event);
  const attendance = attendanceInfo(event);

  const rawBlurb = event.description || event.shortBlurb || "";
  const cleanBlurb = cleanEventBlurb(rawBlurb).replace(/#\w+/g, "").trim();

  return (
    <DialogPrimitive.Root open={!!event} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogPrimitive.Portal>
        {/* Backdrop */}
        <DialogPrimitive.Overlay className="fixed inset-0 z-[64] bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />

        {/* Content — bottom sheet on mobile, centered modal on sm+ */}
        <DialogPrimitive.Content
          className="fixed z-[65] bg-background shadow-2xl outline-none
            bottom-0 left-0 right-0 rounded-t-3xl rounded-b-none max-h-[92dvh] overflow-y-auto
            sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2
            sm:max-w-lg sm:w-full sm:rounded-2xl sm:max-h-[90dvh]
            data-[state=open]:animate-in data-[state=closed]:animate-out
            data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0
            data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom
            sm:data-[state=open]:slide-in-from-bottom-0 sm:data-[state=open]:zoom-in-95
            sm:data-[state=closed]:zoom-out-95
            duration-200"
        >
          {/* Drag handle — mobile only */}
          <div className="sm:hidden flex justify-center py-4 touch-none"
            onPointerDown={e => { dragY.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); }}
            onPointerCancel={() => { dragY.current = null; }}
            onPointerUp={e => {
              if (dragY.current !== null && e.clientY - dragY.current > 48) onClose();
              dragY.current = null;
            }}>
            <div className="w-10 h-1 rounded-full bg-border/60" />
          </div>

          {/* BridgeBar accent — faded for past events */}
          <div className="h-[3px] w-full" style={{
            background: event.isPast
              ? "linear-gradient(90deg, rgba(242,171,35,0.28), rgba(20,128,102,0.28))"
              : "linear-gradient(90deg, var(--gold), #148066)"
          }} />

          {/* Close button */}
          <DialogPrimitive.Close className="absolute right-2 top-2 grid place-items-center size-11 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors z-10">
            <X size={16} />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>

          <div className="p-6 pt-4">
            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pr-8 empty:hidden mb-3">
              {event.tags.map((tag) => (
                <span key={tag} className={getTagChipClass(getEventTier(event), event.isPast)}>
                  {tag}
                </span>
              ))}
            </div>

            {event.isPast && <p className="mb-1.5 text-xs font-semibold text-muted-foreground">Past event</p>}

            {/* Title */}
            <DialogPrimitive.Title asChild><h2 className="font-display text-2xl font-bold text-foreground mb-4 leading-tight pr-4">
              {cleanPunctuation(event.title)}
            </h2></DialogPrimitive.Title>

            {/* Time + Location */}
            <div className="space-y-2.5 mb-4">
              <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                {event.isPast ? <CalendarDays size={14} className="text-primary shrink-0" aria-hidden="true" />
                  : <Clock size={14} className="text-primary shrink-0" aria-hidden="true" />}
                <span className="font-satoshi">{eventDateLabel(event)}</span>
              </div>
              {mapsUrl ? <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors group"
              >
                <MapPin size={14} className="text-secondary flex-shrink-0" />
                <span className="font-satoshi group-hover:underline">{location}</span>
                <span className="text-[10px] text-primary/60 font-semibold flex-shrink-0">(open in maps)</span>
              </a> : <p className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <MapPin size={14} aria-hidden="true" className="text-secondary flex-shrink-0" />
                <span className="font-satoshi">{location}</span>
              </p>}
            </div>

            {/* Description */}
            <DialogPrimitive.Description asChild>
              <p className={cleanBlurb ? "font-dm-sans text-muted-foreground text-sm leading-relaxed mb-5" : "sr-only"}>
                {cleanBlurb ? linkifyText(cleanBlurb) : "Event information, registration and calendar links."}
              </p>
            </DialogPrimitive.Description>

            {attendance === "open" && <p className="text-sm text-muted-foreground mb-4">No RSVP needed</p>}
            {attendance === "pending" && <p className="text-sm text-muted-foreground mb-4"><a href={LINKS.linktree} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Linktree <ExternalLinkMark /></a></p>}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-2">
              {actionUrl ? (
                <a
                  href={actionUrl}
                  target={action.external ? "_blank" : undefined}
                  rel={action.external ? "noopener noreferrer" : undefined}
                  className="btn-premium flex-1 justify-center"
                >
                  {isGallery ? <Camera size={13} /> : isSubscribe ? <CalendarCheck size={13} /> : null}
                  {actionLabel}
                  {!isGallery && !isSubscribe ? <ArrowRight size={13} /> : null}
                </a>
              ) : action.kind !== "details" ? (
                <span className="btn-premium flex-1 justify-center opacity-50 cursor-default">
                  {actionLabel} <ExternalLink size={13} />
                </span>
              ) : null}
            </div>
            {calendar && <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
              <span className="flex items-center gap-2"><CalendarPlus size={16} /> Add to calendar</span>
              <a className="underline underline-offset-4 py-2" href={calendar.google} target="_blank" rel="noopener noreferrer">Google</a>
              <a className="underline underline-offset-4 py-2" href={calendar.apple} download="msa-event.ics">Apple (.ics)</a>
            </div>}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};

export default EventDetailSheet;
