import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { SEO_PAGES, canonicalUrl, escapeXml, searchGraph, shareDescription, shareTitle } from "../shared/seo.js";
import { SITE_NAME } from "../shared/brand.js";
import { getSharePhoto } from "../shared/share-photos.js";

export function pageHtml(html,path,origin,preview=false) {
  const page=SEO_PAGES[path];
  let result=html.replace(/<link\b[^>]*rel=["']canonical["'][^>]*>\s*/gi,"")
    .replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi,"");
  if (page) result=result.replace(/<title>[\s\S]*?<\/title>/i,`<title>${escapeXml(page.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/i,`<meta name="description" content="${escapeXml(page.description)}" />`);
  const tags=[`<meta name="robots" content="${preview ? "noindex, nofollow" : "index, follow, max-image-preview:large"}" />`];
  const photo = getSharePhoto(origin, path);
  result = result.replace(/<meta\b[^>]*(?:property|name)=["'](?:og|twitter):(?:title|description|image(?::alt)?)["'][^>]*>\s*/gi, "");
  const description = escapeXml(shareDescription(path ?? "/"));
  const title = escapeXml(shareTitle(path));
  tags.push(
    '<meta property="og:title" content="' + title + '">',
    '<meta name="twitter:title" content="' + title + '">',
    `<meta property="og:description" content="${description}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta property="og:image" content="${escapeXml(photo.url)}" />`,
    `<meta property="og:image:alt" content="${escapeXml(photo.alt)}" />`,
    `<meta name="twitter:image" content="${escapeXml(photo.url)}" />`,
    `<meta name="twitter:image:alt" content="${escapeXml(photo.alt)}" />`,
  );
  if (page) tags.push('<link rel="preload" href="/api/site-editor" as="fetch" crossorigin="anonymous" />');
  if(page) tags.push(`<link rel="canonical" href="${escapeXml(canonicalUrl(origin,path))}" />`, `<script type="application/ld+json">${JSON.stringify(searchGraph(origin,path)).replace(/</g,"\\u003c")}</script>`);
  const links=Object.entries(SEO_PAGES).map(([url,metadata])=>`<a href="${url}">${escapeXml(metadata.label)}</a>`).join(" · ");
  // A useful fallback for visitors without JavaScript, not a bot-specific response.
  const fallback=`<noscript><main><h1>${escapeXml(page?.label === "Home" ? SITE_NAME : page?.label || SITE_NAME)}</h1><p>${escapeXml(page?.description || SEO_PAGES["/"].description)}</p><nav aria-label="Site pages">${links}</nav><p><a href="/contact">Contact the MSA at Pitt</a></p></main></noscript>`;
  return result.replace("</head>",tags.join("\n")+"\n</head>").replace("</body>",fallback+"\n</body>");
}
export function robotsText(origin,preview=false) {
  return preview ? "User-agent: *\nDisallow: /\n" : `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /owner\nDisallow: /auth\nSitemap: ${canonicalUrl(origin,"/sitemap.xml")}\n`;
}
export function llmDirectory(origin) {
  return `# ${SITE_NAME}\n\n> MSA at Pitt is a Muslim student organization at the University of Pittsburgh in Pittsburgh, Pennsylvania.\n\nOfficial website: ${canonicalUrl(origin,"/")}\n\n## Primary sources\n${Object.entries(SEO_PAGES).map(([path,page])=>`- [${page.label}](${canonicalUrl(origin,path)}): ${page.description}`).join("\n")}\n\n## Current information\nEvent details, registration links, prayer times and room availability can change. Use the current Events and Prayer pages and their linked official sources. This directory is not a timetable.\n`;
}
export function searchMetadataPlugin(origin, albums = []) {
  const preview=process.env.VERCEL_ENV==="preview";
  return { name:"public-search-metadata",apply:"build",async writeBundle(options) {
    const root=resolve(options.dir || "dist");
    const html=await readFile(resolve(root,"index.html"),"utf8");
    const shell = pageHtml(html, null, origin, preview);
    await writeFile(resolve(root,"spa.html"), shell);
    await writeFile(resolve(root,"404.html"), shell);
    const titles = Object.fromEntries(albums.map(album => [album.slug, album.title]));
    await writeFile(resolve(root,"album-titles.json"), JSON.stringify(titles));
    for(const path of Object.keys(SEO_PAGES)) {
      const file=resolve(root,path==="/" ? "index.html" : path.slice(1)+".html");
      await mkdir(dirname(file),{recursive:true});await writeFile(file,pageHtml(html,path,origin,preview));
    }
    await writeFile(resolve(root,"robots.txt"),robotsText(origin,preview));
    await writeFile(resolve(root,"llms.txt"),llmDirectory(origin));
  }};
}
