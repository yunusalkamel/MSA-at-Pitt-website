import { communityPhoto, type PhotoId } from "@/data/communityPhotos";
import { Picture, TextField } from "@/editor/content";

/** Actual selected community photographs; editable like the other site images. */
export function EditorialPhoto({ fieldId, photo }: { fieldId: string; photo: PhotoId }) {
  const image = communityPhoto(photo);
  return <figure className="polish-editorial-photo">
    <Picture fieldId={fieldId} src={image.src} alt={image.title} loading="lazy" decoding="async"
      width={1000} height={480} sizes="(max-width: 767px) 90vw, 740px" style={{ objectPosition: image.focus }} />
    <figcaption><TextField id={fieldId + "-caption"}>{image.title}</TextField></figcaption>
  </figure>;
}
