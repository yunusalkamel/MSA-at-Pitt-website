import { Picture, TextField, itemIdentity, ContentScope, Content } from "@/editor/content";
import { motion, useMotionValue, useAnimationFrame, useInView, useReducedMotion } from "framer-motion";
import { useRef, useEffect, useContext, useState } from "react";

import { findAvailable, getCollection } from "@/editor/visual-model";

interface Partner {
  name: string;
  shortName: string;
  src?: string;
  href: string;
  group: "Mosque" | "Education" | "University" | "MSA Chapter" | "Community";
  hasBackground?: boolean;
  description?: string;
}

export const PARTNERS: Partner[] = [
  // Mosques
  { name: "Attawheed Islamic Center",              shortName: "Attawheed",  src: "/partners/attawheed.jpg",  href: "https://attawheed.org",      group: "Mosque",      hasBackground: true },
  { name: "Islamic Center of Pittsburgh",          shortName: "ICP",        src: "/partners/icp.jpeg",       href: "https://icp-pgh.org",        group: "Mosque",      hasBackground: true },
  { name: "Islamic Center of Western PA",          shortName: "ICWP",       src: "/partners/icwp.jpeg",      href: "https://icwpa.org",          group: "Mosque",      hasBackground: true },
  { name: "Muslim Association of Pittsburgh",      shortName: "MAP",        src: "/partners/map.png",        href: "https://mapitt.org",         group: "Mosque" },
  { name: "Muslim Community Center Greater Pgh",   shortName: "MCCGP",      src: "/partners/mccgp.jpg",      href: "https://mccgp.org",          group: "Mosque",      hasBackground: true },
  // Education
  { name: "Miftaah Institute",                     shortName: "Miftaah",    src: "/partners/miftaah.png",    href: "https://miftaah.org",        group: "Education" },
  { name: "Qalam Institute",                       shortName: "Qalam",      src: "/partners/qalam.png",      href: "https://qalam.institute",    group: "Education" },
  { name: "AlMaghrib Institute",                   shortName: "AlMaghrib",  src: "/partners/almaghrib.jpg",  href: "https://almaghrib.org",      group: "Education",   hasBackground: true },
  // MSA Chapters
  { name: "CMU MSA",                               shortName: "CMU MSA",    src: "/partners/cmu-msa.jpg",    href: "https://cmumsa.org",            group: "MSA Chapter", hasBackground: true },
  { name: "Duquesne MSA",                          shortName: "Duq MSA",    src: "/partners/duq-msa.jpg",    href: "https://duq.edu",            group: "MSA Chapter", hasBackground: true },
  { name: "AMMSA",                                 shortName: "AMMSA",      src: "/partners/ammsa.png",      href: "https://ammsa.org",          group: "MSA Chapter" },
  // Community orgs
  { name: "Sudanese American Professional Assoc.", shortName: "SAPA",       src: "/partners/sapa.png",       href: "https://sapa-usa.org",       group: "Community",   hasBackground: true },
  { name: "Human Development Foundation",          shortName: "HDF",        src: "/partners/hdf.png",        href: "https://hdfund.org",            group: "Community" },
];

export function usePartners() {
  const { fields } = useContext(Content);
  const entries = findAvailable(getCollection(fields, "partners"));
  if (!entries) return PARTNERS;
  return entries.filter(entry => entry.url && entry.id.toLowerCase() !== "pitt" &&
    entry.title.trim().toLowerCase() !== "university of pittsburgh" &&
    !/^https?:\/\/(?:www\.)?pitt\.edu\/?$/i.test(entry.url) && !/\/partners\/pitt\.(?:png|webp)(?:[?#]|$)/i.test(entry.image ?? "")).map(entry => {
    const prior = PARTNERS.find(item => item.shortName.replace(/[^a-zA-Z0-9]+/g,"-") === entry.id);
    return { ...prior, name:entry.title, description:entry.body, shortName:prior?.shortName || entry.title,
      src:entry.image, group:(entry.role || "Community") as Partner["group"], href:entry.url.replace(/^https?:\/\/(?:www\.)?hdf\.com(?=\/|$)/i,"https://hdfund.org").replace(/^https?:\/\/(?:www\.)?cmu\.(?:edu|com)(?=\/|$)/i,"https://cmumsa.org") };
  });
}

const partnerImage = (src: string) => src?.startsWith("/partners/") ? src.replace(/\.[^.]+$/, ".webp") : src;
const SCROLL_SPEED = 30; // px per second

const PartnerTile = ({ partner, duplicate }: { partner: Partner; duplicate?: boolean }) => (
  <a
    tabIndex={duplicate ? -1 : undefined} aria-hidden={duplicate || undefined}
    href={partner.href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex flex-col items-center gap-2 group flex-shrink-0 select-none"
    title={partner.description || partner.name}
    draggable={false}
  >
    <div className="flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
      {partner.src ? (
        partner.hasBackground ? (
          <div className="h-11 w-11 md:h-12 md:w-12 rounded-full overflow-hidden flex-shrink-0 opacity-85 group-hover:opacity-100 transition-opacity duration-300">
            <Picture fieldId="PartnerLogos_1"
              src={partnerImage(partner.src)}
              alt={partner.name}
              className="h-full w-full object-cover"
              loading="lazy"
              sizes="48px"
              onError={(e) => {
                (e.currentTarget.parentElement as HTMLElement).style.display = "none";
              }}
            />
          </div>
        ) : (
          <Picture fieldId="PartnerLogos_2"
            src={partnerImage(partner.src)}
            alt={partner.name}
            className="h-10 md:h-11 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-300"
            loading="lazy"
            sizes="72px"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
            }}
          />
        )
      ) : (
        <div
          className="px-3 py-1.5 rounded-lg border font-body font-semibold text-xs tracking-wide opacity-60 group-hover:opacity-90 transition-opacity duration-300"
          style={{ borderColor: "rgba(var(--border-rgb), 0.3)", color: "rgba(var(--foreground-rgb), 0.6)" }}
        >
          <TextField id="PartnerLogos_3">{partner.shortName}</TextField>
        </div>
      )}
    </div>
    <span className="font-body text-[11px] font-semibold text-muted-foreground/65 group-hover:text-foreground/80 transition-colors duration-300 text-center leading-tight whitespace-nowrap">
      <TextField id="PartnerLogos_4">{partner.shortName}</TextField>
    </span>
  </a>
);

const PartnerLogos = () => {
  const [paused, setPaused] = useState(false);
  const partners = usePartners();
  const loop = [...partners, ...partners];
  const x = useMotionValue(0);
  const isDragging = useRef(false);
  const didDrag = useRef(false);
  const hovering = useRef(false);
  const focused = useRef(false);
  const innerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const visible = useInView(containerRef);
  const reducedMotion = useReducedMotion();
  const accessible = reducedMotion;
  const halfWidthRef = useRef(0);
  const dragStartClientY = useRef(0);
  const dragStartClientX = useRef(0);
  useEffect(() => {
    if (!innerRef.current) return;
    const measure = () => { halfWidthRef.current = (innerRef.current?.scrollWidth || 0) / 2; };
    const observer = new ResizeObserver(measure);
    observer.observe(innerRef.current);
    measure();
    return () => observer.disconnect();
  }, [partners.length, accessible]);
  const dragStartMotionX = useRef(0);

  useAnimationFrame((_, delta) => {
    if (paused || accessible || !visible || reducedMotion || isDragging.current || hovering.current || focused.current || !innerRef.current) return;
    const halfWidth = halfWidthRef.current;
    if (!halfWidth) return;
    let next = x.get() - (delta * SCROLL_SPEED) / 1000;
    if (next <= -halfWidth) next += halfWidth;
    x.set(next);
  });

  // Pointer events for desktop
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "touch" || e.button !== 0) return; // touch has its own swipe handlers
    isDragging.current = true;
    didDrag.current = false;
    dragStartClientX.current = e.clientX;
    dragStartMotionX.current = x.get();
    // Let ordinary clicks target the original anchor. Capturing at pointerdown
    // retargets pointerup/click to the marquee and prevents link activation.
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.pointerType === "touch" || !isDragging.current || !innerRef.current) return;
    const delta = e.clientX - dragStartClientX.current;
    if (!didDrag.current) {
      if (Math.abs(delta) <= 6) return;
      didDrag.current = true;
      // Capture only after a deliberate horizontal drag.
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    const halfWidth = halfWidthRef.current;
    if (!halfWidth) return;
    let next = dragStartMotionX.current + delta;
    while (next < -halfWidth) next += halfWidth;
    while (next > 0) next -= halfWidth;
    x.set(next);
  };

  const stopDrag = () => { isDragging.current = false; };

  // Touch events for mobile — must be non-passive to allow preventDefault
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      isDragging.current = true;
      didDrag.current = false;
      dragStartClientX.current = e.touches[0].clientX;
      dragStartClientY.current = e.touches[0].clientY;
      dragStartMotionX.current = x.get();
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging.current || !innerRef.current) return;
      const delta = e.touches[0].clientX - dragStartClientX.current;
      const vertical = e.touches[0].clientY - dragStartClientY.current;
      if (!didDrag.current && Math.abs(vertical) > 6 && Math.abs(vertical) >= Math.abs(delta)) {
        isDragging.current = false;
        return;
      }
      if (!didDrag.current && (Math.abs(delta) <= 6 || Math.abs(delta) <= Math.abs(vertical) * 1.2)) return;
      if (Math.abs(delta) > 6) {
        didDrag.current = true;
        if (e.cancelable) e.preventDefault(); // Only claim an intentional horizontal swipe.
      }
      const halfWidth = halfWidthRef.current;
    if (!halfWidth) return;
      let next = dragStartMotionX.current + delta;
      while (next < -halfWidth) next += halfWidth;
      while (next > 0) next -= halfWidth;
      x.set(next);
    };

    const onTouchEnd = () => { isDragging.current = false; };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [x, accessible]);

  return (
    <section className="py-10 md:py-14 overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-4 md:px-8 mb-7 text-center">
        <p className="font-body text-[11px] uppercase tracking-[0.22em] text-jannah-mid dark:text-msa-gold/70 font-semibold mb-1.5"><TextField id="PartnerLogos_5">
          Community Partners
        </TextField></p>
        <p className="font-display text-foreground/75 text-lg"><TextField id="PartnerLogos_6">
          Mosques, scholars, sister chapters, and organizations we work alongside.
        </TextField></p>
      </div>

      {!accessible && <div className="text-center mb-2">
        <button type="button" className="text-sm underline underline-offset-4 min-h-11" onClick={() => setPaused(value => !value)}>
          {paused ? "Resume" : "Pause"} partner logos
        </button>
      </div>}
      {accessible ? <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="overflow-x-auto flex items-center gap-9 py-4" aria-label="Community partner links" tabIndex={0}>
          {partners.map((p,i)=><ContentScope key={p.shortName} id={"PartnerLogos_7-" + itemIdentity(p, `${p.shortName}-${i}`)}><PartnerTile partner={p}/></ContentScope>)}
        </div>
      </div> : <div
        ref={containerRef}
        className="relative cursor-grab active:cursor-grabbing"
        style={{
          maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
          touchAction: "pan-y",
        }}
        onPointerEnter={(e) => { if (e.pointerType === "mouse") hovering.current = true; }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDrag}
        onPointerCancel={() => { isDragging.current = false; didDrag.current = false; }}
        onPointerLeave={(e) => {
          hovering.current = false;
          if (!e.currentTarget.hasPointerCapture?.(e.pointerId)) isDragging.current = false;
        }}
        onFocusCapture={event => {
          focused.current = true;
          if (event.target instanceof HTMLAnchorElement && event.target.matches(":focus-visible")) {
            const track = event.currentTarget.getBoundingClientRect();
            const item = event.target.getBoundingClientRect();
            x.set(Math.min(0, x.get() + track.left + (track.width - item.width) / 2 - item.left));
          }
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) focused.current = false;
        }}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          // Keyboard activation has detail=0 and is never a drag.
          if (didDrag.current && e.detail !== 0) {
            e.preventDefault();
            e.stopPropagation();
          }
          didDrag.current = false;
        }}
      >
        <motion.div
          ref={innerRef}
          className="flex items-center gap-10 md:gap-14 py-3"
          style={{ x, width: "max-content" }}
        >
          {loop.map((p, i) => (
            <ContentScope key={`${p.shortName}-${i}`} id={"PartnerLogos_7-" + itemIdentity(p, `${p.shortName}-${i}`)}><PartnerTile duplicate={i >= partners.length} key={`${p.shortName}-${i}`} partner={p} /></ContentScope>
          ))}
        </motion.div>
      </div>}
    </section>
  );
};

export default PartnerLogos;
