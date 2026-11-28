import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Check, ChevronDown, ChevronUp, Copy, PanelRightClose, SlidersHorizontal, X } from "lucide-react";
import { builtInPages } from "@/editor/visual-model";
import { DesignReview, readReviewChoices, reviewKey, reviewOn, REVIEW_STORAGE } from "./preview-state";
import "./balanced-preview.css";

type Section = { id: string; label: string };
const explanations: Record<string, string> = {
  hero: "Keep the collage and script. Reduce competing labels and gold emphasis.",
  stats: "Keep all figures in a quieter strip, without the floating glass card.",
  "upcoming-events": "Keep live events and photos. Simplify headings and card framing.",
  "our-story": "Keep the photos, text and verse. Remove the extra frames and glow.",
  "life-with-msa": "Keep the story bubbles and viewer, with a simpler heading.",
  "calendar-subscription": "Keep both subscriptions. Use a compact, left-aligned invitation.",
  "prayer-at-pitt": "Keep the photo, live times and countdown. Reduce nested surfaces.",
  "what-drives-us": "Keep all four topics and photos. Let the content sit without glass boxes.",
  partners: "Keep every partner and link, with less surrounding decoration.",
  "new-to-msa": "Keep both paths and every link. Use open columns and simple headings.",
  "get-involved": "Keep the invitation and actions, with a smaller, calmer ending.",
  "page-introduction": "Keep the original identity, with a clear title and less decorative emphasis.",
  "resource-cards": "Keep the photo cards, flip behavior and links. Quiet the framing around them.",
  "todays-times": "Keep the daily times and expanding almanac exactly as they work now.",
};

export default function BalancedPreview({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [choices, setChoices] = useState(() => {
    let saved = {};
    try { saved = readReviewChoices(localStorage.getItem(REVIEW_STORAGE)); } catch { /* Optional storage. */ }
    return new URLSearchParams(location.search).get("design") === "next" ? { ...saved, "*::further": true } : saved;
  });
  const [open, setOpen] = useState(() => !matchMedia("(width < 768px)").matches);
  const [sections, setSections] = useState<Section[]>([]);
  const [expanded, setExpanded] = useState<string>();
  const [copied, setCopied] = useState(false);
  const on = useCallback((path: string, section: string) => reviewOn(choices, path, section), [choices]);
  const further = choices["*::further"] === true;
  const value = useMemo(() => ({ enabled: true, further, on }), [on, further]);
  useEffect(() => {
    setCopied(false);
    try { localStorage.setItem(REVIEW_STORAGE, JSON.stringify(choices)); } catch { /* Optional storage. */ }
  }, [choices]);
  useEffect(() => {
    document.documentElement.toggleAttribute("data-review-open", open);
    return () => document.documentElement.removeAttribute("data-review-open");
  }, [open]);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const next = [...document.querySelectorAll<HTMLElement>("main > [data-preview-section]")]
        .filter(node => node.childElementCount > 0 && !node.querySelector(":scope > .glass-divider-thick"))
        .map(node => ({ id: node.dataset.previewSection!, label:
          /^Section \d+$/.test(node.dataset.previewLabel || "")
            ? (node.querySelector("h1,h2,h3")?.textContent?.trim() || node.textContent?.trim()?.slice(0, 55) || node.dataset.previewLabel!)
            : node.dataset.previewLabel! }));
      setSections(previous => JSON.stringify(previous) === JSON.stringify(next) ? previous : next);
    };
    update();
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [pathname]);
  useEffect(() => {
    setExpanded(undefined);
  }, [pathname]);
  function set(section: string, checked: boolean, global = false) {
    setChoices(current => ({ ...current, [reviewKey(global ? "*" : pathname, section)]: checked }));
  }
  function jump(id: string) {
    const element = [...document.querySelectorAll<HTMLElement>("[data-preview-section]")]
      .find(node => node.dataset.previewSection === id);
    if (element) {
      element.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
      if (matchMedia("(width < 768px)").matches) setOpen(false);
    }
  }
  const control = (id: string, label: string, description: string, global = false, index?: number) => {
    const path = global ? "*" : pathname;
    const checked = on(path, id);
    return <div className="review-control" key={id}>
      <div className="review-control-line">
        <button className="review-section-name" onClick={() => global ? setExpanded(expanded === id ? undefined : id) : jump(id)}>
          {index != null && <span className="review-number">{String(index).padStart(2, "0")}</span>}{label}
        </button>
        <label className="review-switch"><input type="checkbox" role="switch" checked={checked}
          aria-label={`Simpler ${label.toLowerCase()}`} onChange={event => set(id, event.target.checked, global)} />
          <span aria-hidden="true" /></label>
        <button className="review-more" aria-label={`About ${label}`} aria-expanded={expanded === id}
          onClick={() => setExpanded(expanded === id ? undefined : id)}>{expanded === id ? <ChevronUp size={13}/> : <ChevronDown size={13}/>}</button>
      </div>
      {expanded === id && <p className="review-description">{description}</p>}
    </div>;
  };
  return <DesignReview.Provider value={value}>
    {children}
    <button className="review-launcher" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="design-review-panel">
      <SlidersHorizontal size={16}/> Design review
    </button>
    {open && <aside id="design-review-panel" className="review-panel" aria-label="Design review controls">
      <header><div><strong>Original × straightforward</strong><p>Preview only. Nothing is published.</p></div><button onClick={() => setOpen(false)} aria-label="Close design controls"><PanelRightClose size={18}/></button></header>
      <div className="review-page"><label htmlFor="review-page">Review a page</label><select id="review-page" value={Object.prototype.hasOwnProperty.call(builtInPages, pathname) ? pathname : "/gallery"} onChange={event => navigate(event.target.value)}>
        {Object.entries(builtInPages).map(([url, title]) => <option key={url} value={url}>{title}</option>)}
      </select></div>
      <div className="review-presets"><button aria-pressed={choices["*::default"] === false && !further} onClick={() => setChoices({ "*::default": false })}>Original everywhere</button><button aria-pressed={choices["*::default"] !== false && !further} onClick={() => setChoices({})}>Balanced everywhere</button><button aria-pressed={further} onClick={() => setChoices({ "*::further": true })}>Next step</button></div>
      <p className="review-help">On = {further ? "next step" : "simpler treatment"}. Off = original.<br/>Click a section name to jump to it.</p>
      <div className="review-controls">
        <h2>Shared across pages</h2>
        {control("navigation", "Navigation", "Keep frosted glass and all menu items. Soften the shadow and compact the accents.", true)}
        {control("background", "Page background", "Keep the warm cream / navy palette, with a quieter continuous background.", true)}
        <h2>Down this page</h2>
        {sections.map((section, i) => control(section.id, section.label,
          explanations[section.id] || "Keep the content, images and actions. Simplify repeated gold emphasis, frames and headings.", false, i + 1))}
        <h2>At the bottom</h2>
        {control("footer", "Footer", "Keep all link groups and the logo. Reduce decorative overlays and simplify the top rule.", true)}
      </div>
      <div className="review-bottom"><button onClick={async () => {
        const settings = { "Default treatment": further ? "Next step" : choices["*::default"] === false ? "Original" : "Balanced", ...choices };
        try { await navigator.clipboard.writeText(JSON.stringify(settings, null, 2)); setCopied(true); } catch { setCopied(false); }
      }}>{copied ? <Check size={14}/> : <Copy size={14}/>} {copied ? "Selections copied" : "Copy my selections"}</button><p>Choices stay in this browser. No CMS writes.</p><Link to="/">Back to home</Link></div>
    </aside>}
  </DesignReview.Provider>;
}
