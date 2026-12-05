import { useState, useEffect, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuditContext, auditGroups, auditDefaults, auditIds, auditPreviewAvailable, type AuditChoices } from "./audit-state";
import "./audit-preview.css";

const key = "msa-audit-preview-v1";
function initialChoices(): AuditChoices {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "{}");
    return Object.fromEntries(auditIds.map(id => [id, typeof data?.[id] === "boolean" ? data[id] : true]));
  } catch { return auditDefaults(true); }
}

export function AuditPreview({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [available] = useState(auditPreviewAvailable);
  const active = available && !/^\/(?:admin|owner)(?:\/|$)/.test(pathname);
  const [choices, setChoices] = useState(initialChoices);
  const [open, setOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (available) try { localStorage.setItem(key, JSON.stringify(choices)); } catch { /* optional */ }
  }, [available, choices]);
  if (!active) return <>{children}</>;
  const attributes = Object.fromEntries(auditIds.filter(id => choices[id]).map(id => ["data-audit-" + id, ""]));
  const groups = showAll ? auditGroups : auditGroups.filter(g => g.path === "*" || g.path === pathname);
  const count = auditIds.filter(id => choices[id]).length;
  return <AuditContext.Provider value={choices}>
    <div className="audit-preview-root" data-audit-page={pathname} {...attributes}>{children}</div>
    <aside className="audit-review" aria-label="Design comparison">
      {open && <div className="audit-review-panel">
        <header><div><strong>Audit comparison</strong><small>Preview only · {count}/{auditIds.length} changes on</small></div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close comparison">×</button></header>
        <div className="audit-review-actions">
          <button type="button" onClick={() => setChoices(auditDefaults(false))}>Original</button>
          <button type="button" onClick={() => setChoices(auditDefaults(true))}>All revised</button>
          <button type="button" onClick={async () => {
            try { await navigator.clipboard.writeText(JSON.stringify(choices, null, 2)); setCopied(true); setTimeout(() => setCopied(false), 1500); }
            catch { setCopied(false); }
          }}>{copied ? "Copied!" : "Copy choices"}</button>
        </div>
        <label className="audit-page-select">Page
          <select value={auditGroups.some(g=>g.path===pathname) ? pathname : ""} onChange={e=>navigate(e.target.value)}>
            {!auditGroups.some(g=>g.path===pathname)&&<option value="">Current page</option>}
            {auditGroups.filter(g=>g.path!=="*").map(g=><option key={g.path} value={g.path}>{g.title}</option>)}
          </select>
        </label>
        <label className="audit-show-all"><input type="checkbox" checked={showAll} onChange={e=>setShowAll(e.target.checked)}/> Show every page's changes</label>
        <div className="audit-review-list">
          {groups.map(group=><section key={group.path}>
            <h2>{group.title}</h2>
            {group.items.map(([id,label,description])=><label className="audit-review-option" key={id}>
              <span><strong>{label}</strong><small>{description}</small></span>
              <input type="checkbox" role="switch" checked={Boolean(choices[id])} onChange={e=>setChoices(previous=>({...previous,[id]:e.target.checked}))}/>
            </label>)}
          </section>)}
        </div>
      </div>}
      <button className="audit-review-launch" type="button" aria-expanded={open} onClick={()=>setOpen(x=>!x)}>{open ? "Hide comparison" : `Compare changes · ${count}/${auditIds.length}`}</button>
    </aside>
  </AuditContext.Provider>;
}
