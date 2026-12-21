import { useId, useState } from "react";
import { ArrowRight, ChevronDown, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ContentScope, LinkField, TextField, itemIdentity } from "@/editor/content";
import { attendanceInfo, eventDetailsPath, resolveEventAction } from "@/components/events/resolveEventAction";
import { LINKS } from "@/config/links";
import type { MSAEvent } from "@/data/events";
import SectionHeading from "@/components/SectionHeading";

const day = new Intl.DateTimeFormat("en-US", { weekday: "short" });
const date = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });

export function HomeSchedule({ events, loading, error, featured }: {
  events: MSAEvent[];
  loading: boolean;
  error: boolean;
  featured?: MSAEvent;
}) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const visible = expanded ? events : events.slice(0, 4);
  if (!expanded && featured && !visible.some(event => event.id === featured.id)) {
    visible.push(featured);
  }
  return (
    <section className="section-padding home-schedule">
      <div className="site-container">
        <header>
          <ContentScope id="Index_26"><SectionHeading title="What’s coming up" center={false} /></ContentScope>
          <Link to="/events"><TextField id="Index_34">View all events</TextField> <ArrowRight size={16} /></Link>
        </header>
        {!events.length && (
          <p role="status" className="schedule-status">
            {error ? <><TextField id="Index_27">The calendar isn't loading right now. This week's events are on Instagram </TextField>
              <a href={LINKS.instagram}><Instagram size={15} aria-hidden="true" />@msa.at.pitt</a>.</>
              : loading ? <TextField id="Index_37">Loading events…</TextField>
              : <TextField id="Index_38">There are no upcoming events on the calendar yet.</TextField>}
          </p>
        )}
        <ul id={listId}>
          {visible.map(event => {
            const start = new Date(event.startDate + "T12:00:00");
            const action = resolveEventAction(event);
            const attendance = attendanceInfo(event);
            return (
              <li key={event.id} data-featured={event.id === featured?.id || undefined}>
                <time dateTime={event.startDate}><span>{day.format(start)}</span> {date.format(start)}</time>
                <div className="schedule-name">
                  <h3><Link to={eventDetailsPath(event.id)}>{event.title}</Link></h3>
                  {attendance === "open" && <small>No RSVP needed</small>}
                  {attendance === "pending" && <a href={LINKS.linktree}>Check Linktree for registration</a>}
                </div>
                <div className="schedule-where">
                  <p>{event.timeLabel}</p>
                  <p>{event.location}</p>
                </div>
                {action.kind === "signup" ? (
                  <ContentScope id={"Index_40-" + itemIdentity(event, event.id)}>
                    <LinkField fieldId="Index_destination_3" fixedDestination href={action.href}
                      data-event-key={event.id} data-analytics-action="rsvp_click" className="schedule-rsvp"
                      target={action.external ? "_blank" : undefined} rel={action.external ? "noopener noreferrer" : undefined}>
                      RSVP
                    </LinkField>
                  </ContentScope>
                ) : <span className="schedule-detail" aria-hidden="true">Details <ArrowRight size={15}/></span>}
              </li>
            );
          })}
        </ul>
        {(expanded || events.length > visible.length) && (
          <Button type="button" variant="ghost" aria-expanded={expanded} aria-controls={listId}
            onClick={() => setExpanded(!expanded)}>
            {expanded ? "Show fewer events" : "Show more events"} <ChevronDown aria-hidden size={16}/>
          </Button>
        )}
      </div>
    </section>
  );
}
