import ExternalLinkMark from "@/components/ExternalLinkMark";
import { Link } from "react-router-dom";
import { LinkField, TextField } from "@/editor/content";
import { LINKS } from "@/config/links";
export function WelcomePath() {
  return (
    <section className="welcome-path">
      <h2>
        <TextField id="WelcomeHeading">New to MSA?</TextField>
      </h2>
      <div>
        <article>
          <h3>Your first visit</h3>
          <p>
            Find a gathering that fits your week. The student guide covers
            prayer rooms, food and getting around Pitt.
          </p>
          <Link to="/events">Find an event →</Link>
          <Link to="/resources/new-to-pitt">Read the student guide →</Link>
        </article>
        <article>
          <h3>Stay in the loop</h3>
          <p>Get the next event announcement or register as a member.</p>
          <LinkField
            fieldId="WelcomeWhatsApp"
            className="welcome-social-link"
            href={LINKS.whatsappAnnouncements}
          >
            Join announcements <ExternalLinkMark />
          </LinkField>
          <Link to="/join">Become a member →</Link>
        </article>
      </div>
    </section>
  );
}
