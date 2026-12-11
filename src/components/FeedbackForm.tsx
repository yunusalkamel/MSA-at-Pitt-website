import { useEffect, useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { LINKS } from "@/config/links";
import "./feedback-form.css";

declare const __SITE_DATASET__: string;
const preview = typeof __SITE_DATASET__ !== "undefined" && __SITE_DATASET__ === "preview";

const categories = ["General feedback", "Event idea", "Suggestion", "Concern", "Other"];

export default function FeedbackForm() {
  const [category, setCategory] = useState(categories[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "received" | "unconfirmed">("idle");
  const [fallback, setFallback] = useState(false);
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === "#feedback") {
      const frame = requestAnimationFrame(() => document.getElementById("feedback")?.scrollIntoView({ block: "start" }));
      return () => cancelAnimationFrame(frame);
    }
  }, [hash]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting" || status === "received" || !message.trim()) return;
    if (preview) { setStatus("received"); setMessage(""); return; }
    setStatus("submitting");
    try {
      const response = await fetch("/api/feedback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ category, message, website }) });
      if (response.ok && (await response.json()).received === true) {
        setStatus("received"); setMessage(""); return;
      }
    } catch { /* Show the official form as an alternative, without claiming receipt. */ }
    setStatus("unconfirmed");
  }
  return <section id="feedback" className="feedback-section relative z-10" aria-labelledby="feedback-heading" data-clarity-mask="true">
    <div className="feedback-inner">
      <div>
        <p className="eyebrow text-primary mb-3">Anonymous feedback</p>
        <h2 id="feedback-heading" className="font-display text-3xl md:text-4xl font-bold">Tell us what you think.</h2>
        <p className="text-muted-foreground mt-3 leading-relaxed">Suggestions, event ideas or concerns are welcome. No name, email or sign-in is required.</p>
        <p className="text-sm text-muted-foreground mt-4 leading-relaxed">Your message goes to the MSA board’s existing anonymous suggestions form. Please avoid including personal details if you wish to stay anonymous.</p>
      </div>
      <div className="feedback-panel">
        {status === "received" ? <div role="status" className="feedback-success"><CheckCircle2 size={24} /><h3>{preview ? "Preview complete" : "Feedback received."}</h3><p>{preview ? "No response was sent to the real form." : "Thank you for taking the time to share your thoughts."}</p><button className="feedback-inline-link" onClick={() => setStatus("idle")}>Send another message</button></div> : <form className="feedback-form" onSubmit={submit}>
          <label htmlFor="feedback-category">What is this about?</label>
          <select id="feedback-category" value={category} onChange={e => setCategory(e.target.value)}>{categories.map(item => <option key={item}>{item}</option>)}</select>
          <label htmlFor="feedback-message">Your message <span aria-hidden="true">*</span></label>
          <textarea id="feedback-message" value={message} onChange={e => { setMessage(e.target.value); if (status === "unconfirmed") setStatus("idle"); }} required maxLength={3000} rows={6} placeholder="Share your feedback here…" />
          <div className="feedback-trap" aria-hidden="true"><label htmlFor="feedback-website">Website</label><input tabIndex={-1} autoComplete="off" id="feedback-website" value={website} onChange={e => setWebsite(e.target.value)} /></div>
          <div className="feedback-submit"><span>{message.length}/3000</span><button className="btn-premium" type="submit" disabled={!message.trim() || status === "submitting" || status === "unconfirmed"}>{status === "submitting" ? "Sending…" : "Send feedback"} <ArrowRight size={16} /></button></div>
          {status === "unconfirmed" && <p role="alert" className="feedback-error">We couldn't verify that Google received your feedback. To avoid duplicate messages, check with the board if necessary, or send it through the original form below.</p>}
        </form>}
        {preview && <p className="text-sm text-muted-foreground mt-3">Preview only: no feedback is sent.</p>}
        {!preview && status !== "received" && <div className="feedback-fallback"><button type="button" className="feedback-inline-link" aria-expanded={fallback} onClick={() => setFallback(v => !v)}>{fallback ? "Hide" : "Use"} the original Google form</button>{fallback && <iframe title="MSA anonymous suggestions form" loading="lazy" src={LINKS.anonymousFeedback.split("?")[0] + "?embedded=true"} width="100%" height="650" />}</div>}
      </div>
    </div>
  </section>;
}
