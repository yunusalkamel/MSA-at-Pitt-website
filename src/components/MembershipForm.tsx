import { LINKS } from "@/config/links";
import { SocialBrandIcon } from "./SocialBrandIcon";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { membershipQuestions, membershipViewUrl, pittEmailPattern } from "../../shared/membership-form.js";
import "./membership-form.css";

declare const __SITE_DATASET__: string;
const preview = import.meta.env.DEV || (typeof __SITE_DATASET__ !== "undefined" && __SITE_DATASET__ === "preview");

const required = <span className="membership-required" aria-hidden="true">*</span>;
function ShortAnswer({ question, autoComplete, maxLength }: { question: "name" | "email" | "phone"; autoComplete: string; maxLength: number }) {
  const hint = question === "email" ? "Use your @pitt.edu address if applicable."
    : question === "phone" ? "Used only to add you to WhatsApp chats." : null;
  const q = membershipQuestions[question];
  return <div className="membership-field">
    <label htmlFor={"membership-" + question}>{q.label} {required}</label>
    <input id={"membership-" + question} name={question} type={q.type} required autoComplete={autoComplete} maxLength={maxLength}
      pattern={question === "email" ? pittEmailPattern : undefined}
      placeholder={question === "email" ? "username@pitt.edu" : undefined}
      aria-describedby={hint ? "membership-" + question + "-hint" : undefined} />
    {hint && <small id={"membership-" + question + "-hint"} className="text-muted-foreground">{hint}</small>}
  </div>;
}
function Choices({ question }: { question: "year" | "mainGroup" | "groups" | "instagram" }) {
  const q = membershipQuestions[question];
  return <fieldset className="membership-field">
    <legend>{q.label} {q.required && required}</legend>
    <div className="membership-options">
      {q.options.map(option => <label key={option} className="membership-option">
        <input type="radio" name={question} value={option} required={q.required} />
        <span>{option}</span>
      </label>)}
    </div>
  </fieldset>;
}

export default function MembershipForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "received" | "invalid" | "unconfirmed">("idle");
  const pending = useRef(false);
  const [fallback, setFallback] = useState(false);
  const { hash } = useLocation();
  const management = /^\/admin(?:\/|$)/i.test(window.location.pathname);
  const demo = preview || management;
  const messageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (hash === "#membership-form") {
      const frame = requestAnimationFrame(() => document.getElementById("membership-form")?.scrollIntoView({ block: "start" }));
      return () => cancelAnimationFrame(frame);
    }
  }, [hash]);
  useEffect(() => {
    if (status === "received" || status === "unconfirmed" || status === "invalid") messageRef.current?.focus({ preventScroll: true });
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || status === "received") return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const body = Object.fromEntries(Object.keys(membershipQuestions).map(key => [key, String(values.get(key) || "")]));
    if (demo) { form.reset(); setStatus("received"); return; }
    pending.current = true;
    setFallback(false);
    setStatus("sending");
    try {
      const response = await fetch("/api/membership", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, website: String(values.get("website") || "") }),
        credentials: "same-origin", signal: AbortSignal.timeout(15000), cache: "no-store", referrerPolicy: "no-referrer",
      });
      if (response.ok && (await response.json()).received === true) {
        form.reset();
        setStatus("received");
        return;
      }
      if (response.status === 400) { setStatus("invalid"); return; }
    } catch { /* Retain answers when a response couldn't be confirmed. */ }
    finally { pending.current = false; }
    setFallback(true);
    setStatus("unconfirmed");
  }

  return <section id="membership-form" className="membership-section" aria-labelledby="membership-title" data-clarity-mask="true">
    <div className="membership-intro">
      <h2 id="membership-title" className="font-display text-3xl md:text-4xl font-bold">Membership form</h2>
      <p>Use your Pitt email for the university roster. Choose a WhatsApp group below if you’d like the board to add you.</p>
      <p className="membership-privacy">Your answers go to the MSA board through our existing registration form. We do not save your answers on this website. Fields marked <span className="membership-required">*</span> are required.</p>
    </div>
    <div className="membership-panel">
      {status === "received" ? <div className="membership-confirmation" ref={messageRef} tabIndex={-1} role="status">
        <CheckCircle2 size={26} aria-hidden="true" />
        <h3>{demo ? "Preview complete" : "Registration received."}</h3>
        <p>{demo ? "No information was sent to the real registration form." : "The board will add your email to the university roster and your phone number to any chat you requested."}</p>
        {!demo && <a className="membership-text-link inline-flex items-center gap-2" href={LINKS.whatsappAnnouncements}>
          <SocialBrandIcon href={LINKS.whatsappAnnouncements} /> Join WhatsApp announcements
        </a>}
        <button type="button" className="membership-text-link" onClick={() => setStatus("idle")}>Submit another registration</button>
      </div> : <form className="membership-form" onSubmit={submit} onChange={() => { if (status === "invalid") setStatus("idle"); }}>
        <ShortAnswer question="name" autoComplete="name" maxLength={200} />
        <Choices question="year" />
        <div className="membership-contact-fields">
          <ShortAnswer question="email" autoComplete="email" maxLength={320} />
          <ShortAnswer question="phone" autoComplete="tel" maxLength={80} />
        </div>
        <Choices question="mainGroup" />
        <Choices question="groups" />
        <Choices question="instagram" />
        <div className="membership-field">
          <label htmlFor="membership-suggestions">{membershipQuestions.suggestions.label}</label>
          <textarea id="membership-suggestions" name="suggestions" maxLength={3000} rows={4} placeholder="Optional" />
        </div>
        <div className="membership-trap" aria-hidden="true"><label htmlFor="membership-website">Website</label><input id="membership-website" name="website" tabIndex={-1} autoComplete="off" /></div>
        {status === "invalid" && <div role="alert" tabIndex={-1} ref={messageRef} className="membership-error">Please check your required answers and try again.</div>}
        {status === "unconfirmed" && <div role="alert" tabIndex={-1} ref={messageRef} className="membership-error">We couldn’t confirm your registration. Your answers are still here. Retry here or use the Google Form below. Please submit only once.</div>}
        <button type="submit" className="btn-premium membership-submit" disabled={status === "sending"}>{status === "sending" ? "Submitting…" : status === "unconfirmed" ? "Retry registration" : "Submit membership form"} <ArrowRight size={16} aria-hidden="true" /></button>
      </form>}
      {demo && <p className="membership-preview-note">Preview only. No registration information is submitted.</p>}
      {!demo && status !== "received" && <div className="membership-fallback">
        <button type="button" className="membership-text-link" aria-expanded={fallback} onClick={() => setFallback(v => !v)}>{fallback ? "Hide" : "Use"} the original Google form</button>
        {fallback && <><a className="block underline mb-2" href={membershipViewUrl} target="_blank" rel="noopener noreferrer">Open Google Form in a new tab</a><iframe title="Original MSA registration form" src={membershipViewUrl + "?embedded=true"} referrerPolicy="no-referrer" width="100%" height="1250" /></>}
      </div>}
    </div>
  </section>;
}
