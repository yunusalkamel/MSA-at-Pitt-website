import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { usePolish } from "@/design/polish-state";
import { PageHero } from "@/components/PageHero";
import BridgeBar from "@/components/BridgeBar";
import { Picture } from "@/editor/content";

type Props = {
  photo: string;
  photoSrcSet?: string;
  photoField: string;
  photoAlt: string;
  focus?: string;
  title: ReactNode;
  description: ReactNode;
  note?: ReactNode;
};

export function PhotoPageHero({ photo, photoSrcSet, photoField, photoAlt, focus, title, description, note }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const immediate = usePolish("utility-motion");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const offset = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <PageHero ref={ref} className="photo-page-hero">
      <motion.div className="photo-page-hero-media" style={{ y: reduced ? undefined : offset }}>
        <Picture fieldId={photoField} src={photo} srcSet={photoSrcSet} alt={photoAlt} sizes="100vw"
          width={1280} height={640} loading="eager" decoding="async"
          style={{ objectPosition: focus }} />
      </motion.div>
      <BridgeBar />
      <motion.div className="photo-page-hero-copy main-page-inner"
        initial={reduced || immediate ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: .32 }}>
        <h1 className="font-display font-bold tracking-tight">{title}</h1>
        <p className="photo-page-hero-description">{description}</p>
        {note && <p className="photo-page-hero-note">{note}</p>}
      </motion.div>
    </PageHero>
  );
}
