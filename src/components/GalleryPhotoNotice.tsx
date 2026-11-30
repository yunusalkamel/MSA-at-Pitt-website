import { LINKS } from "@/config/links";

export default function GalleryPhotoNotice() {
  return <p className="site-container px-5 py-4 text-center text-sm text-muted-foreground">
    Want a photo taken down? Message us on{" "}
    <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground underline underline-offset-2">Instagram</a>
    {" "}or let a board member know.
  </p>;
}
