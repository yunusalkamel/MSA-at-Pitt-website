import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { AuditContext, auditIds, publishedAuditChoices } from "./audit-state";
import "./site-refinements.css";
import "./site-polish.css";
import { publishedPolishChoices } from "./published-polish";

const attributes = Object.fromEntries([
  ...auditIds.filter(id => publishedAuditChoices[id]).map(id => ["data-audit-" + id, ""]),
  ...Object.entries(publishedPolishChoices).filter(([, on]) => on).map(([id]) => ["data-polish-" + id, ""]),
]);

/** Public and on-page admin editor share exactly the same selected design. */
export function SiteRefinements({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  if (/^\/(?:owner|auth)(?:\/|$)/i.test(pathname)) return <>{children}</>;
  return <AuditContext.Provider value={publishedAuditChoices}>
    <div className="site-refinements" data-audit-page={pathname} {...attributes}>{children}</div>
  </AuditContext.Provider>;
}
