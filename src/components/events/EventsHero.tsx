import { PhotoPageHero } from "@/components/PhotoPageHero";
import { TextField } from "@/editor/content";
import { communityPhoto } from "@/data/communityPhotos";

const photo = communityPhoto("banquet");

export default function EventsHero() {
  return (
    <PhotoPageHero photo={photo.src} photoField="events-hall"
      photoAlt="Tables filled with students at an MSA banquet" focus="center 48%"
      title={<><TextField id="EventsHero_2">Our </TextField><span className="photo-page-hero-accent"><TextField id="EventsHero_3">Events</TextField></span></>}
      description={<TextField id="EventsHero_4">See upcoming halaqahs, iftars, socials, and banquets.</TextField>}
    />
  );
}
