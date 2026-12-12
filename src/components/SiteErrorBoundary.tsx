import { Component, type ReactNode } from "react";
import { LINKS } from "@/config/links";
import { SocialBrandIcon } from "./SocialBrandIcon";

const contacts = [
  ["WhatsApp announcements", LINKS.whatsappAnnouncements],
  ["Instagram", LINKS.instagram],
  ["Membership form", "/join#membership-form"],
  ["Linktree", LINKS.linktree],
  ["Email MSA at Pitt", `mailto:${LINKS.email}`],
] as const;

export default class SiteErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return <main className="grid min-h-screen place-items-center bg-background px-5 py-10 text-foreground">
      <section className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 sm:p-9" aria-labelledby="site-error-title">
        <p className="mb-2 text-sm font-semibold text-muted-foreground">MSA at Pitt</p>
        <h1 id="site-error-title" className="font-display text-3xl font-bold sm:text-4xl">This page couldn’t load</h1>
        <p className="mt-3 text-muted-foreground">Try reloading, or use these links to reach us.</p>
        <button type="button" className="btn-premium mt-5 min-h-11" onClick={() => window.location.reload()}>Reload page</button>
        <ul className="mt-5 grid gap-1 sm:grid-cols-2">
          {contacts.map(([label, href]) => <li key={href}>
            <a href={href} className="inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4"><SocialBrandIcon href={href} />{label}</a>
          </li>)}
        </ul>
      </section>
    </main>;
  }
}
