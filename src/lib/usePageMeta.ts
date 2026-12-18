import { SEO_PAGES, canonicalPath, canonicalUrl, scheduled, shareDescription, shareTitle } from "../../shared/seo.js";
import { SITE_ORIGIN } from "@/config/site";
import { SITE_NAME } from "../../shared/brand.js";
import { getSharePhoto } from "../../shared/share-photos.js";
import { useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Content } from "@/editor/content";
import { getVisualPage } from "@/editor/visual-model";

declare const __SITE_DATASET__: string;

interface PageMeta {
  title: string;
  description?: string;
  noindex?: boolean;
}

const defaults = typeof document === "undefined" ? {} : {
  description: document.querySelector('meta[name="description"]')?.getAttribute("content"),
};

export function usePageMeta({ title: fallbackTitle, description: fallbackDescription, noindex = false }: PageMeta) {
  const { fields } = useContext(Content);
  const { pathname } = useLocation();
  const page = getVisualPage(fields, pathname);
  const search = SEO_PAGES[canonicalPath(pathname)];
  const title = page?.seoTitle || search?.title || fallbackTitle;
  const description = page?.description || search?.description || fallbackDescription || defaults.description;
  const socialDescription = shareDescription(pathname, page?.description, search?.description, fallbackDescription);
  const { url: share, alt: shareAlt } = getSharePhoto(SITE_ORIGIN, pathname, page?.share);
  const privatePage = /^\/(?:admin|owner|auth)(?:\/|$)/.test(window.location.pathname);
  const preview = typeof __SITE_DATASET__ !== "undefined" && __SITE_DATASET__ === "preview";
  const unpublished = page && ((page.visibility && page.visibility !== "published") || !scheduled(page));
  const exclude = noindex || privatePage || preview || unpublished;
  useEffect(() => {
    document.title = title;

    const setMeta = (attr: string, value: string, key: "name" | "property" = "name") => {
      let el = document.querySelector(`meta[${key}="${attr}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(key, attr);
        document.head.appendChild(el);
      }
      el.content = value;
    };

    const canonical = canonicalUrl(SITE_ORIGIN,pathname);
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
    link.href = canonical;
    setMeta("og:url",canonical,"property");
    setMeta("robots",exclude ? "noindex, nofollow" : "index, follow, max-image-preview:large");
    if (description) {
      setMeta("description", description);
    }
    setMeta("og:description", socialDescription, "property");
    setMeta("twitter:description", socialDescription);
    setMeta("og:image", share, "property");
    setMeta("og:image:alt", shareAlt, "property");
    setMeta("twitter:image", share);
    setMeta("twitter:image:alt", shareAlt);
    setMeta("og:title", shareTitle(pathname, title), "property");
    setMeta("og:site_name", SITE_NAME, "property");
    setMeta("twitter:title", shareTitle(pathname, title));
    return () => { document.title = SITE_NAME; };
  }, [title, description, socialDescription, share, shareAlt, pathname, exclude]);
}
