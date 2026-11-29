import { type ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BackToTop from "./BackToTop";
import { useDesign } from "@/design/useDesign";
import VisualSections from "./VisualSections";
import { useDesignReview } from "@/design/preview-state";

// Note: AnnouncementBar is rendered inside Navbar so it always
// appears above the floating pill and never behind it.

import { EditorialCopy } from "@/editor/content";
const Layout = ({ children, names }: { children: ReactNode; names?: string[] }) => {
  const design = useDesign();
  const review = useDesignReview();
  return (
    <EditorialCopy.Provider value><div data-continuous={design.background !== "original" || undefined}
      data-preview-background={review.enabled && review.on("*", "background") || undefined}
      data-design-transition={design.transitions} data-design-highlights={design.highlights} className="site-layout min-h-screen flex flex-col relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:btn-premium focus:text-sm"
      >
        Skip to content
      </a>

      {review.enabled ? <div data-preview-navigation={review.on("*", "navigation") || undefined}><Navbar /></div> : <Navbar />}
      <main id="main-content" role="main" className="flex-1 relative z-10"><VisualSections names={names}>{children}</VisualSections></main>
      {review.enabled ? <div data-preview-footer={review.on("*", "footer") || undefined}><Footer /></div> : <Footer />}
      <BackToTop />
    </div></EditorialCopy.Provider>
  );
};

export default Layout;
