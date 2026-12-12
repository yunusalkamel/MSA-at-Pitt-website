import { SocialBrandIcon } from "./SocialBrandIcon";
import { LINKS } from "@/config/links";

export default function GalleryPhotoNotice() {
  return <p className="site-container px-5 py-4 text-center text-sm text-muted-foreground">
    Want a photo taken down? Message us on{" "}
    <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-foreground underline underline-offset-2"><SocialBrandIcon href={LINKS.instagram} />Instagram</a>
    {" "}or let a board member know.
  </p>;
}
