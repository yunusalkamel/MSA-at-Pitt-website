import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";

export function SiteRefinements({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  if (/^\/(?:owner|auth)(?:\/|$)/i.test(pathname)) return <>{children}</>;
  return <div className="site-refinements" data-page={pathname}>{children}</div>;
}
