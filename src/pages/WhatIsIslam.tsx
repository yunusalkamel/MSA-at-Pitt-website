import { useEffect, useRef, useState, type TouchEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import * as Tabs from "@radix-ui/react-tabs";
import { ArrowLeft, ArrowRight, ChevronDown, Compass, Link2, List, Mail, Instagram } from "lucide-react";
import Layout from "@/components/Layout";
import ExternalLinkMark from "@/components/ExternalLinkMark";
import { LINKS } from "@/config/links";
import { usePageMeta } from "@/lib/usePageMeta";
import { SITE_NAME } from "../../shared/brand.js";
import { coreGuide, scriptureGuide, guideTracks, welcomeVerse, type GuideEvidence, type GuideSection, type GuideStep } from "@/data/islamGuide";
import "./what-is-islam.css";

export function resolveGuideLocation(hash: string) {
  const [stepId, sectionId] = hash.replace(/^#/, "").split("/");
  const track = guideTracks.find(item => item.steps.some(step => step.id === stepId)) ?? guideTracks[0];
  const stepIndex = Math.max(0, track.steps.findIndex(step => step.id === stepId));
  const step = track.steps[stepIndex];
  return { track, step, stepIndex, sectionId: step.sections.some(section => section.id === sectionId) || ((step.id === "verdict" || step.id === "s-summary") && sectionId === "next-steps") ? sectionId : undefined };
}

function Passage({ item }: { item: GuideEvidence }) {
  return (
    <figure className="islam-passage">
      <figcaption>
        <span>{item.reference.label}</span>
        <a href={item.reference.href} target="_blank" rel="noopener noreferrer">Read in context <ExternalLinkMark /></a>
      </figcaption>
      {item.arabic && <p className="islam-arabic" lang="ar" dir="rtl">{item.arabic}</p>}
      <p className="islam-passage-meaning"><span>Meaning:</span> {item.meaning}</p>
      {item.note && <p className="islam-passage-note">{item.note}</p>}
    </figure>
  );
}

function Evidence({ items }: { items: GuideEvidence[] }) {
  if (items.length === 1) return <Passage item={items[0]} />;
  return (
    <Tabs.Root defaultValue="0" className="islam-evidence">
      <Tabs.List className="islam-evidence-tabs" aria-label="Related passages">
        {items.map((item, index) => <Tabs.Trigger key={item.title} value={String(index)}>{item.title}</Tabs.Trigger>)}
      </Tabs.List>
      {items.map((item, index) => <Tabs.Content key={item.title} value={String(index)}><Passage item={item} /></Tabs.Content>)}
    </Tabs.Root>
  );
}

function ReadingSection({ section }: { section: GuideSection }) {
  return (
    <section className="islam-reading-section" id={section.id} aria-labelledby={section.id + "-title"}>
      <h2 id={section.id + "-title"}>{section.title}</h2>
      {section.intro && <p>{section.intro}</p>}
      {section.points && <dl className="islam-points">
        {section.points.map(point => <div key={point.title}><dt>{point.title}</dt><dd>{point.text}</dd></div>)}
      </dl>}
      {section.evidence && <Evidence items={section.evidence} />}
      {section.questions && <div className="islam-questions">
        {section.id !== "questions" && <h3>Questions and objections</h3>}
        {section.questions.map(item => <details key={item.question} className="islam-question">
          <summary>{item.question}<ChevronDown size={17} aria-hidden="true" /></summary>
          <p>{item.answer}</p>
        </details>)}
      </div>}
      {section.references && <div className="islam-references" aria-label="Further reading">
        {section.references.map(reference => <a key={reference.href} href={reference.href} target="_blank" rel="noopener noreferrer">{reference.label} <ExternalLinkMark /></a>)}
      </div>}
      {section.conclusion && <p className="islam-conclusion">{section.conclusion}</p>}
    </section>
  );
}

function NextSteps({ openScriptures, optional }: { openScriptures: () => void; optional?: boolean }) {
  return (
    <section className="islam-reading-section islam-next-steps" id="next-steps" aria-labelledby="next-steps-title">
      <h2 id="next-steps-title">What would you like to do next?</h2>
      <div className="islam-next-option">
        <h3>Ask a question</h3>
        <p>Talk with MSA students or our university chaplain. You are welcome to visit an event and ask about Islam.</p>
        <div className="islam-actions">
          <button type="button" className="islam-action" onClick={() => { window.location.href = "mailto:" + LINKS.email; }}><Mail size={16} aria-hidden="true" /> Email the MSA</button>
          <Link className="islam-action" to="/resources/chaplain">Meet the chaplain <ArrowRight size={16} aria-hidden="true" /></Link>
          <a className="islam-action" href={LINKS.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={16} aria-hidden="true" /> Instagram</a>
          <Link className="islam-action" to="/events">Upcoming events <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="islam-next-option">
        <h3>Keep reading</h3>
        <p>Read the Quran, explore the teaching of Islam, or look at how Muslims understand earlier scriptures.</p>
        <div className="islam-actions">
          <Link className="islam-action" to="/resources/new-to-islam">New to Islam guide <ArrowRight size={16} aria-hidden="true" /></Link>
          <a className="islam-action" href="https://quran.com/" target="_blank" rel="noopener noreferrer">Read the Quran <ExternalLinkMark /></a>
          <a className="islam-action" href="https://yaqeeninstitute.org/" target="_blank" rel="noopener noreferrer">Yaqeen Institute <ExternalLinkMark /></a>
          {!optional && <button type="button" className="islam-action" onClick={openScriptures}>Earlier scriptures <ArrowRight size={16} aria-hidden="true" /></button>}
        </div>
      </div>
      <div className="islam-shahada">
        <h3>If you are ready to become Muslim</h3>
        <p>To enter Islam, sincerely bear witness to the oneness of Allah and the messengership of Muhammad ﷺ, with an understanding of what you are saying.</p>
        <p className="islam-arabic" lang="ar" dir="rtl">أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ</p>
        <p className="islam-transliteration">Ash-hadu an la ilaha illa Allah, wa ash-hadu anna Muhammadan rasul Allah.</p>
        <p>I testify that there is no deity worthy of worship except Allah, and that Muhammad is His messenger.</p>
        <Link className="btn-premium islam-main-action" to="/resources/chaplain">Talk to the chaplain <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}

const chapterDescriptions = [
  "What Muslims believe and how they practice",
  "The Creator, reason and human experience",
  "The Quran, the Prophet ﷺ and its transmission",
  "Common questions and ways to continue",
];

function Welcome({ goTo, resume }: { goTo: (id: string) => void; resume: string | null }) {
  return (
    <div className="islam-welcome">
      <p lang="ar" dir="rtl" className="islam-bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
      <h1 id="guide-title" tabIndex={-1}>What is <span>Islam?</span></h1>
      <p className="islam-intro">{coreGuide[0].description} Read at your own pace. There is no prior knowledge required.</p>
      <div className="islam-welcome-actions">
        <button type="button" className="btn-premium islam-main-action" onClick={() => goTo("basics")}>Begin <ArrowRight size={18} aria-hidden="true" /></button>
        {resume && <button type="button" className="islam-action" onClick={() => goTo(resume)}>Continue reading <ArrowRight size={15} aria-hidden="true" /></button>}
      </div>
      <p className="islam-optional-link"><button type="button" className="islam-action" onClick={() => goTo("s-why")}>Optional: earlier scriptures <ArrowRight size={15} aria-hidden="true" /></button></p>
      <div className="islam-chapter-list" aria-label="Guide chapters">
        {coreGuide.slice(1).map((step, index) => <button type="button" key={step.id} onClick={() => goTo(step.id)}>
          <span className="islam-chapter-number">{String(index + 1).padStart(2, "0")}</span>
          <span><strong>{step.shortTitle}</strong><small>{chapterDescriptions[index]}</small></span>
          <ArrowRight size={18} aria-hidden="true" />
        </button>)}
      </div>
      <Passage item={welcomeVerse} />
      <p className="islam-welcome-note">Use the chapter buttons, keyboard arrows, or a horizontal swipe to move through the guide. Quran and Bible passages are summarized in our own words, with links to read the full text. The symbol ﷺ means peace and blessings be upon him.</p>
    </div>
  );
}

function StepPicker({ steps, current, choose }: { steps: GuideStep[]; current: string; choose: (id: string) => void }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details className="islam-step-picker" ref={ref}>
      <summary><List size={17} aria-hidden="true" /> All steps <ChevronDown size={14} aria-hidden="true" /></summary>
      <ol>
        {steps.map((step, index) => <li key={step.id}><button type="button" aria-current={current === step.id ? "step" : undefined} onClick={() => { if (ref.current) ref.current.open = false; choose(step.id); }}><span>{index + 1}.</span>{step.shortTitle}</button></li>)}
      </ol>
    </details>
  );
}

export default function WhatIsIslam() {
  usePageMeta({ title: "What is Islam? | " + SITE_NAME, description: "Explore the beliefs, practices and reasoning behind Islam with MSA at Pitt.", noindex: true });
  const { hash, pathname } = useLocation();
  const navigate = useNavigate();
  const { track, step, stepIndex, sectionId } = resolveGuideLocation(hash);
  const readingRef = useRef<HTMLElement>(null);
  const previousStep = useRef(step.id);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [copyStatus, setCopyStatus] = useState("");
  const [resume, setResume] = useState<string | null>(() => {
    try {
      const saved = localStorage.getItem("msa-islam-guide-step");
      return saved && saved !== "welcome" && guideTracks.some(t => t.steps.some(s => s.id === saved)) ? saved : null;
    } catch { return null; }
  });
  useEffect(() => {
    if (step.id === "welcome") return;
    setResume(step.id);
    try { localStorage.setItem("msa-islam-guide-step", step.id); } catch { /* Optional device storage. */ }
  }, [step.id]);

  const goTo = (id: string) => {
    setCopyStatus("");
    navigate({ pathname, hash: "#" + id });
  };
  const previous = track.steps[stepIndex - 1];
  const next = track.steps[stepIndex + 1];
  const isLast = !next;
  const isWelcome = step.id === "welcome";

  useEffect(() => {
    if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView?.({ block: "start", behavior: "instant" });
    } else if (previousStep.current !== step.id) {
      readingRef.current?.scrollIntoView?.({ block: "start", behavior: "instant" });
      document.getElementById("guide-title")?.focus({ preventScroll: true });
    }
    previousStep.current = step.id;
  }, [step.id, sectionId]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
          (event.target instanceof Element && event.target.closest("a,button,input,textarea,select,summary,[contenteditable], [role=tab]"))) return;
      const target = event.key === "ArrowLeft" ? previous : event.key === "ArrowRight" ? next : undefined;
      if (target) {
        event.preventDefault();
        setCopyStatus("");
        navigate({ pathname, hash: "#" + target.id });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previous, next, pathname, navigate]);

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    touchStart.current = null;
    if (event.touches.length !== 1 || (event.target instanceof Element && event.target.closest("a,button,input,select,summary,[role=tablist]"))) return;
    const { clientX: x, clientY: y } = event.touches[0];
    if (x > 24 && x < window.innerWidth - 24) touchStart.current = { x, y };
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
    const target = dx > 0 ? previous : next;
    if (target) goTo(target.id);
  }

  async function copyLink() {
    try {
      const url = new URL(window.location.href);
      url.hash = step.id + (sectionId ? "/" + sectionId : "");
      await navigator.clipboard.writeText(url.href);
      setCopyStatus("Link copied");
    } catch {
      setCopyStatus("Copy the link from your address bar.");
    }
  }

  return (
    <Layout names={["What is Islam guide"]}>
      <div className="islam-guide">
        <div className="islam-toolbar">
          <div className="islam-toolbar-inner">
            <div className="islam-toolbar-row">
              <nav className="islam-track-switch" aria-label="Guide modules">
                {guideTracks.map(item => <button type="button" key={item.id} aria-pressed={track.id === item.id} onClick={() => { if (track.id !== item.id) goTo(item.steps[0].id); }}>
                  {item.label}{item.id === "scripture" && <small>Optional</small>}
                </button>)}
              </nav>
              <div className="islam-toolbar-actions">
                <StepPicker steps={track.steps} current={step.id} choose={goTo} />
                <button type="button" className="islam-toolbar-button" onClick={copyLink}><Link2 size={17} aria-hidden="true" /> {copyStatus === "Link copied" ? "Copied" : "Copy link"}</button>
              </div>
            </div>
            <div className="islam-progress" aria-label="Guide progress">
              {track.steps.map((item, index) => <button type="button" key={item.id} title={item.shortTitle} aria-label={`Go to step ${index + 1}: ${item.shortTitle}`} aria-current={step.id === item.id ? "step" : undefined} data-passed={index <= stepIndex} onClick={() => goTo(item.id)}><span /></button>)}
            </div>
            {copyStatus && <p className="islam-copy-status" role="status">{copyStatus}</p>}
          </div>
        </div>

        <article ref={readingRef} className={`islam-reading ${isWelcome ? "islam-reading-welcome" : ""}`} aria-labelledby="guide-title" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} onTouchCancel={() => { touchStart.current = null; }}>
          {isWelcome ? <Welcome goTo={goTo} resume={resume} /> : <>
            <header className="islam-step-header">
              <h1 id="guide-title" tabIndex={-1}>{step.title}</h1>
              <p className="islam-intro">{step.description}</p>
            </header>
            {(step.sections.length > 1 || step.id === "verdict") && <nav className="islam-section-nav" aria-label="On this page">
              <span><Compass size={16} aria-hidden="true" /> On this page</span>
              {step.sections.map(section => <a key={section.id} href={`#${step.id}/${section.id}`} onClick={event => { event.preventDefault(); goTo(step.id + "/" + section.id); }}>{section.title}</a>)}
              {step.id === "verdict" && <a href="#verdict/next-steps" onClick={event => { event.preventDefault(); goTo("verdict/next-steps"); }}>Next steps</a>}
            </nav>}
            {step.sections.map(section => <ReadingSection key={step.id + "/" + section.id} section={section} />)}
            {step.id === "verdict" && <NextSteps openScriptures={() => goTo("s-why")} />}
            {step.id === "s-summary" && <NextSteps optional openScriptures={() => goTo("welcome")} />}
          </>}
        </article>

        <nav className="islam-bottom-nav" aria-label="Previous and next guide steps">
          <div className="islam-bottom-inner">
            <button type="button" className="islam-toolbar-button islam-back" disabled={!previous} onClick={() => previous && goTo(previous.id)}><ArrowLeft size={18} aria-hidden="true" /> <span>Back</span></button>
            <div className="islam-step-count" aria-live="polite"><strong>Step {stepIndex + 1} of {track.steps.length}</strong><span>{step.shortTitle}</span></div>
            <button type="button" className="btn-premium islam-main-action" onClick={() => goTo(next?.id ?? (track.id === "core" ? scriptureGuide[0].id : "welcome"))}>
              <span>{isWelcome ? "Begin" : isLast ? track.id === "core" ? "Earlier scriptures" : "Main guide" : "Next"}</span><ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </nav>
        <div className="islam-guide-credit">
          Adapted from <a href="https://cmumsa.org/what-is-islam#welcome" target="_blank" rel="noopener noreferrer">CMU MSA’s What is Islam? guide <ExternalLinkMark /></a> on cmumsa.org.
        </div>
      </div>
    </Layout>
  );
}
