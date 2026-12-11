import { useLayoutEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Check, ChevronDown, ChevronUp, Copy, SlidersHorizontal } from "lucide-react";
import { PolishContext, loadPolishChoices, makePolishChoices, polishIds, polishOptions, usePolish } from "./polish-state";
import { communityPhoto, type PhotoId } from "@/data/communityPhotos";
import "./polish-preview.css";

declare const __SITE_DATASET__: string;
const storageKey = "msa-polish-preview-dec11-v1";
const pages = [
  ["/","Home"], ["/about","About"], ["/events","Events"], ["/resources/prayer","Prayer"], ["/resources","Resources"],
  ["/resources/new-to-pitt","New to Pitt"], ["/resources/new-to-islam","New to Islam"], ["/resources/khutbah-guide","Khutbah guide"],
  ["/what-is-islam","What is Islam?"], ["/resources/chaplain","Chaplain"], ["/resources/faq","FAQ"],
  ["/board","Board"], ["/gallery","Gallery"], ["/join","Join"], ["/contact","Contact"],
];
export function PreviewPhoto({ id, photo, position }: { id: string; photo: PhotoId; position?: string }) {
  const show = usePolish(id);
  if (!show) return null;
  const image = communityPhoto(photo);
  return <figure className="polish-photo-suggestion">
    <img src={image.src} alt={image.title} loading="lazy" decoding="async" width={1000} height={480} style={{ objectPosition: position || image.focus }} />
    <figcaption><span>Suggested photo placement</span> · {image.title}</figcaption>
  </figure>;
}
function Comparison({ children }: { children: ReactNode }) {
  const [choices, setChoices] = useState(() => {
    try { return loadPolishChoices(localStorage.getItem(storageKey)); } catch { return makePolishChoices(true); }
  });
  const [expanded, setExpanded] = useState(() => window.innerWidth > 600);
  const [allPages, setAllPages] = useState(false);
  const [copied, setCopied] = useState(false);
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    for (const id of polishIds) document.documentElement.toggleAttribute("data-polish-" + id, choices[id]);
    try { localStorage.setItem(storageKey, JSON.stringify(choices)); } catch { /* Optional device storage. */ }
    return () => { for (const id of polishIds) document.documentElement.removeAttribute("data-polish-" + id); };
  }, [choices]);
  const active = polishIds.filter(id => choices[id]).length;
  const groups = ["Framing", "Motion", "Dark mode", "Depth", "Photos"] as const;
  const renderOptions = (path: string) => <>{groups.map(group => {
    const options = polishOptions.filter(o => o.page === path && o.group === group);
    return options.length ? <fieldset key={group}><legend>{group}</legend>{options.map(o => <label key={o.id} className="polish-check"><input type="checkbox" checked={choices[o.id]} onChange={e => { setCopied(false); setChoices(prev => ({ ...prev, [o.id]: e.target.checked })); }} /><span><strong>{o.title}</strong><small>{o.detail}</small></span></label>)}</fieldset> : null;
  })}</>;
  const local = polishOptions.filter(o => o.page === pathname);
  return <PolishContext.Provider value={choices}>{children}
    <aside className="polish-panel" aria-label="Design comparison">
      <button className="polish-panel-toggle" type="button" aria-expanded={expanded} onClick={() => setExpanded(v => !v)}><SlidersHorizontal size={17} /><span>Design preview <small>{active}/{polishIds.length} on</small></span>{expanded ? <ChevronDown size={17} /> : <ChevronUp size={17} />}</button>
      {expanded && <div className="polish-panel-open">
        <p className="polish-panel-note">Review optional treatments. The live website is unchanged.</p>
        <div className="polish-panel-actions"><button type="button" onClick={() => { setChoices(makePolishChoices(false)); setCopied(false); }}>Original</button><button type="button" onClick={() => { setChoices(makePolishChoices(true)); setCopied(false); }}>All revised</button><button type="button" onClick={async () => { try { await navigator.clipboard.writeText(JSON.stringify(choices, null, 2)); setCopied(true); } catch { setCopied(false); } }}>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Copied" : "Copy choices"}</button></div>
        <label className="polish-all"><input type="checkbox" checked={allPages} onChange={e => setAllPages(e.target.checked)} /> Show all pages</label>
        <div className="polish-page-links" aria-label="Review pages">{pages.map(([path,label]) => <Link key={path} to={path} aria-current={pathname === path ? "page" : undefined}>{label}</Link>)}</div>
        <div className="polish-panel-scroll">
          <details><summary>Sitewide treatments</summary>{renderOptions("*")}</details>
          {allPages ? pages.map(([path,label]) => polishOptions.some(o => o.page === path) && <details key={path} open={path === pathname || undefined}><summary><Link to={path}>{label}</Link></summary>{renderOptions(path)}</details>) : <details open><summary>{pages.find(([p]) => p === pathname)?.[1] || "This page"}</summary>{local.length ? renderOptions(pathname) : <p className="polish-panel-note">Sitewide changes only. No extra cards or photos recommended here.</p>}</details>}
          <p className="polish-panel-note">Preserved: home collage and sparkles, parallax, floating stats, liquid-glass navigation, story progress, prayer calculations and event functionality.</p>
        </div>
      </div>}
    </aside>
  </PolishContext.Provider>;
}
export default function PolishPreview({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const enabled = (typeof __SITE_DATASET__ !== "undefined" && __SITE_DATASET__ === "preview") || (import.meta.env.DEV && new URLSearchParams(location.search).get("polish") === "1");
  if (!enabled || /^\/(?:owner|admin|auth)(?:\/|$)/i.test(pathname) || /^\/admin(?:\/|$)/i.test(location.pathname)) return <>{children}</>;
  return <Comparison>{children}</Comparison>;
}
