import { readFile } from "node:fs/promises";
import { publicPath, scheduled, SEO_PAGES } from "../shared/seo.js";

export async function publicPageTitle(path, fields, client) {
  if (!publicPath(path)) return null;
  if (Object.hasOwn(SEO_PAGES, path)) return SEO_PAGES[path].label;
  if (path === "/what-is-islam") return "What is Islam?";
  if (path === "/resources/khutbah-guide") return "Khutbah Guide";
  const slug = /^\/gallery\/([a-z0-9-]+)$/.exec(path)?.[1];
  if (slug) {
    const collection = fields["shared/visual/collection/albums"];
    if (collection?.kind === "collection") {
      return collection.items.find(item => item.slug === slug && scheduled(item))?.title || null;
    }
    const titles = JSON.parse(await readFile("dist/album-titles.json", "utf8"));
    if (Object.hasOwn(titles, slug)) return titles[slug];
    return client.fetch('*[_type == "galleryAlbum" && slug.current == $slug][0].title', { slug });
  }
  const page = Object.entries(fields).find(([key, item]) =>
    key.startsWith("shared/visual/page/") && item?.kind === "page" && item.path === path)?.[1];
  return page?.visibility === "published" && scheduled(page) ? page.title : null;
}
