import AppLoader from "@/components/AppLoader";
import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { Content, type Fields } from "./content";
const Admin = lazy(() => import("./Admin"));
export const adminPath = /^\/admin(?:\/|$)/.test(window.location.pathname);
export type Snapshot = { revision: string | null; fields: Fields };
export async function loadContent(): Promise<Snapshot> {
  const response = await fetch("/api/site-editor", { signal: AbortSignal.timeout(4500) });
  if (!response.ok) throw new Error("Could not load published content.");
  const data: Snapshot = await response.json();
  if (!data?.fields || typeof data.fields !== "object") throw new Error("Invalid published content.");
  return data;
}
export default function SiteContent({ children }: { children: ReactNode }) {
  const publicPage = !adminPath && !/^\/owner(?:\/|$)/.test(window.location.pathname);
  const [fields, setFields] = useState<Fields | null>(publicPage ? null : {});
  const framed = adminPath && window.parent !== window &&
    document.referrer.startsWith(location.origin + "/");
  useEffect(() => {
    if (!framed) return;
    const receive = (event: MessageEvent) => {
      if (event.source === window.parent && event.origin === location.origin && event.data?.type === "msa-visual-preview")
        setFields(event.data.fields);
    };
    window.addEventListener("message", receive);
    window.parent.postMessage({type:"msa-preview-ready"},location.origin);
    return () => window.removeEventListener("message", receive);
  }, [framed]);
  useEffect(() => {
    if (publicPage)
      loadContent()
        .then((result) => setFields(result.fields))
        .catch(() => setFields({}));
  }, [publicPage]);
  if (fields === null) return <main aria-busy="true" className="grid min-h-screen place-items-center">
    <AppLoader />
    <div className="w-4/5 max-w-lg space-y-4" aria-hidden="true"><div className="h-8 w-2/3 bg-muted rounded" /><div className="h-4 bg-muted rounded" /></div>
  </main>;
  if (adminPath && !framed)
    return (
      <Suspense fallback={null}>
        <Admin>{children}</Admin>
      </Suspense>
    );
  return (
    <Content.Provider value={{ fields, editing: false }}>
      {children}
    </Content.Provider>
  );
}
