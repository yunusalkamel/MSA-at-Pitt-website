import { HomeStoryBubbles } from "@/components/recaps/RecapStories";
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";
import { ChevronRight, Pause, Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import AppLoader from "@/components/AppLoader";
import { useHeroReady } from "@/hooks/use-hero-ready";
import { useHeroParallax } from "@/hooks/use-hero-parallax";
import { Content, Picture, TextField } from "@/editor/content";
import { getCollection, findAvailable } from "@/editor/visual-model";
import { useDesign } from "./useDesign";
import { useTheme } from "@/contexts/ThemeContext";
import { useIsMobile } from "@/hooks/use-mobile";
import { communityImageSizes } from "@/lib/communityImageSizes";
import { sanityImageSrcSet } from "@/lib/sanityImageVariants";
import {
  communityPhoto, daylightWall, eveningWall, wallCaption, type PhotoId,
} from "@/data/communityPhotos";

let heroRevealed = false;

type WallPhoto = PhotoId | `managed-${string}`;
type Tile = { photo: WallPhoto; previous?: WallPhoto };

function intersects(a: DOMRect, b: DOMRect) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}
function Wall({ phone, night }: { phone: boolean; night: boolean }) {
  const design = useDesign();
  const fullPhoto = design.hero === "single" || design.hero === "reel";
  const still = design.hero === "single" || design.rotation === "still";
  const density = design.density === "dense" ? 5 : design.density === "sparse" ? 2 : 4;
  const portrait = !phone && !fullPhoto && density === 4 && design.framing !== "split";
  const columns = fullPhoto ? 1 : phone ? 2 : density;
  const rows = portrait || fullPhoto ? 1 : phone ? 4 : density;
  const { fields } = useContext(Content);
  const collection = getCollection(fields,"hero");
  const managedPhotos = useMemo(() => {
    const photos = findAvailable(collection)?.filter(item => item.image && [night ? "night" : "day","both"].includes(item.role || "day")) ?? [];
    const seen = new Set<string>();
    return new Map<WallPhoto, {src:string; title:string}>(photos.flatMap(photo => {
      if (seen.has(photo.image)) return [];
      seen.add(photo.image);
      return [[`managed-${photo.id}`,{src:photo.image,title:photo.title}]];
    }));
  },[collection,night]);
  const library = useMemo(() => {
    const fallback = (night ? eveningWall : daylightWall) as readonly PhotoId[];
    const lead: PhotoId[] = portrait
      ? [night ? "fajr-bridge" : "riverside-friends", "tea", "river-talk", "campus-lawn"] : [];
    const urls = new Set([...managedPhotos.values()].map(photo=>photo.src));
    if (managedPhotos.size >= columns * rows) return [...managedPhotos.keys()];
    const remaining = [...new Set([...lead, ...fallback])].filter(id => !urls.has(communityPhoto(id).src));
    return [...managedPhotos.keys(), ...remaining];
  },[managedPhotos,night,columns,rows,portrait]);
  const reserveBridge = !portrait && !fullPhoto && !phone && night && density === 4 && !managedPhotos.size ? 7 : -1;
  const sources = useRef(fields);
  sources.current = fields;
  const reduced = useReducedMotion();
  const parallax = useHeroParallax(portrait ? 16 : 38);
  const wall = useRef<HTMLDivElement>(null);
  const ready = useHeroReady(wall, [phone, night, fullPhoto].join("|"), phone && !fullPhoto ? 4 : undefined);
  useEffect(() => { if (ready) heroRevealed = true; }, [ready]);
  const scrolling = phone && !fullPhoto && !still && !reduced;
  const scrollingUntil = useRef(0);
  const changes = useRef(0);
  const busy = useRef(false);
  const epoch = useRef(0);
  const prefix = night ? "CommunityHero_evening_" : "CommunityHero_day_";
  const start = useMemo(() => {
    const photos = library.filter(id => reserveBridge < 0 || id !== "fajr-bridge").slice(0, columns * rows);
    if (reserveBridge >= 0) photos[reserveBridge] = "fajr-bridge";
    if (phone && !fullPhoto && !managedPhotos.size) {
      const belowTopRight = columns + 1;
      [photos[1], photos[belowTopRight]] = [photos[belowTopRight], photos[1]];
    }
    return photos.map(photo => ({ photo }));
  }, [library, columns, rows, reserveBridge, phone, fullPhoto, managedPhotos]);
  const [tiles, setTiles] = useState<Tile[]>(start);
  const board = useRef(tiles);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(() => !document.hidden);
  const [paused, setPaused] = useState(false);
  const sizes = (index: number) => portrait
    ? (index === 0 ? "min(41vw, 550px)" : "min(14vw, 180px)")
    : `${Math.ceil(100 / columns)}vw`;
  const fieldsReady = useRef(false);

  function source(id: WallPhoto, slot = -1) {
    const managed = managedPhotos.get(id);
    const photo = managed ?? communityPhoto(id as PhotoId);
    const selected = sources.current["//" + prefix + id];
    const legacy = slot === 0 ? sources.current["//Index_4"] : undefined;
    const custom = selected?.kind === "image" ? selected : legacy?.kind === "image" ? legacy : undefined;
    if (custom) {
      return { src: custom.url, srcSet: communityImageSizes(custom.url,phone && !fullPhoto) || sanityImageSrcSet(custom.url,phone && !fullPhoto ? 480 : 720) };
    }
    const variants = communityImageSizes(photo.src,phone && !fullPhoto);
    if (managed) return {src:photo.src,srcSet:variants || sanityImageSrcSet(photo.src,1920)};
    if (phone && !fullPhoto) {
      const base = photo.src.slice(0,-5);
      return {src:base + "-320.avif",srcSet:[320,400,480].map(width=>`${base}-${width}.avif ${width}w`).join(", ")};
    }
    return { src: photo.src.replace(".webp", "-320.webp"), srcSet: variants };
  }

  useEffect(() => {
    if (!wall.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(wall.current);
    const updateTab = () => setTabVisible(!document.hidden);
    const onScroll = () => { scrollingUntil.current = performance.now() + 160; };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", updateTab);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", updateTab);
      epoch.current++;
    };
  }, []);

  useEffect(() => {
    // A published override can refer to another photo already present in the grid.
    if (fieldsReady.current || !Object.keys(fields).length) return;
    fieldsReady.current = true;
    const urls = new Set<string>();
    const unique = board.current.map((tile, index) => {
      const fallback = library.find(id =>
        id !== "fajr-bridge" && !board.current.some(cell => cell.photo === id) && !urls.has(source(id).src));
      const photo = urls.has(source(tile.photo, index).src) && fallback ? fallback : tile.photo;
      urls.add(source(photo, index).src);
      return { photo };
    });
    board.current = unique;
    setTiles(unique);
  }, [fields, library]);

  async function advance() {
    if ((phone && performance.now() < scrollingUntil.current) || still || reduced || busy.current || !wall.current || document.hidden ||
        board.current.filter(tile => tile.previous).length >= 2) return;
    const hero = wall.current.closest("[data-photo-hero]");
    if (!hero) return;
    const protectedBoxes = Array.from(hero.querySelectorAll(".hero-words h1, .hero-words .eyebrow, .hero-intro, .hero-actions"))
      .map(element => element.getBoundingClientRect())
      .filter(box => box.width > 0 && box.height > 0);
    const indices = Array.from(wall.current.querySelectorAll("figure")).flatMap((element, index) => {
      const reserved = (portrait && index === 0) || index === reserveBridge || (index === 0 && sources.current["//Index_4"]?.kind === "image");
      return reserved || (!fullPhoto && protectedBoxes.some(box => intersects(box, element.getBoundingClientRect()))) ? [] : [index];
    });
    // Move from the exposed upper right across successive diagonals.
    const diagonal = (i: number) => Math.floor(i / columns) + columns - 1 - i % columns;
    if (!portrait) indices.sort((a, b) => diagonal(a) - diagonal(b) || a - b);
    if (!indices.length) return;
    const slot = indices[changes.current % indices.length];
    if (board.current[slot].previous) return;
    const shown = new Set(board.current.flatMap((tile, index) => [source(tile.photo, index).src, ...(tile.previous ? [source(tile.previous, index).src] : [])]));
    const alternatives = library.filter(id => !shown.has(source(id, slot).src));
    if (!alternatives.length) return;
    const photo = alternatives[Math.floor(Math.random() * alternatives.length)];
    const next = source(photo, slot);
    const img = new Image();
    img.sizes = sizes(slot);
    if (next.srcSet) img.srcset = next.srcSet;
    img.src = next.src;
    busy.current = true;
    const currentEpoch = epoch.current;
    try {
      try { await img.decode(); }
      catch {
        if (!next.src.endsWith(".avif")) return;
        img.srcset = next.srcSet?.split(", ").filter(item => !item.includes("-400.avif ")).join(", ").replace(/\.avif/g,".webp") || "";
        img.src = next.src.replace(/\.avif$/, ".webp");
        try { await img.decode(); } catch { return; }
      }
    } finally { busy.current = false; }
    if (epoch.current !== currentEpoch || document.hidden || !wall.current) return;
    changes.current++;
    board.current = board.current.map((tile, i) => i === slot ? { photo, previous: tile.photo } : tile);
    setTiles(board.current);
  }

  useEffect(() => {
    if (library.length <= tiles.length || scrolling || still || paused || reduced || !visible || !tabVisible || !ready) return;
    let timer: number;
    const schedule = () => {
      const interval = portrait ? (changes.current % 3 === 0 ? 4200 : 850) : fullPhoto ? 1800 : changes.current && changes.current % 6 === 0 ? 2200 : 550;
      const wait = interval * (design.rotation === "slow" || fullPhoto ? 2 : 1);
      timer = window.setTimeout(async () => {
        await advance();
        if (epoch.current === activeEpoch) schedule();
      }, wait);
    };
    const activeEpoch = ++epoch.current;
    schedule();
    return () => { epoch.current++; window.clearTimeout(timer); };
  }, [scrolling, paused, reduced, visible, tabVisible, phone, still, design.rotation, fullPhoto, ready, library.length, tiles.length, portrait]);

  const finish = (index: number, previous: WallPhoto, restore: boolean) => {
    if (board.current[index].previous !== previous) return;
    board.current = board.current.map((tile, i) => i === index ? { photo: restore ? previous : tile.photo } : tile);
    setTiles(board.current);
  };

  return (
    <div className="community-media" data-portrait={portrait || undefined}>
      {!ready && !heroRevealed && createPortal(<AppLoader />, document.body)}
      <motion.div className="photo-arrangement" ref={wall} data-ready={ready || undefined} data-scroll={scrolling || undefined}
        data-paused={paused || !visible || !tabVisible || !ready || undefined}
        style={{ y: phone ? undefined : parallax,
        ...(!portrait && (columns !== (phone ? 2 : 4) || rows !== 4) ? {gridTemplateColumns:`repeat(${columns}, minmax(0,1fr))`,gridTemplateRows:`repeat(${rows}, minmax(0,1fr))`} : {})
      }} aria-hidden="true">
        {(scrolling ? [...tiles, ...tiles] : tiles).map(({ photo, previous }, index) => {
          return (
            <figure key={index} data-hero-tile={index} data-photo={photo}>
              {(previous ? [previous, photo] : [photo]).map(id => {
                const outgoing = id === previous;
                const incoming = !!previous && !outgoing;
                return <Picture key={id} fieldId={prefix + id} fallbackFieldIds={index % tiles.length === 0 ? ["Index_4"] : undefined}
                  {...source(id, index % tiles.length)} sizes={sizes(index)} alt="" decoding="async" width={720} height={450}
                  {...(!previous ? {fetchpriority: index < (phone ? 4 : 1) ? "high" : "low"} : {})}
                  style={{ objectPosition: managedPhotos.has(id) ? "50% 38%" : communityPhoto(id as PhotoId).focus }}
                  className={outgoing ? "wall-previous" : incoming ? "wall-incoming" : undefined}
                  onAnimationEnd={incoming ? () => finish(index, previous, false) : undefined}
                  onError={incoming ? () => finish(index, previous, true) : undefined} />;
              })}
              <figcaption className="sr-only"><TextField id={`CommunityCaption_${photo}`}>{managedPhotos.get(photo)?.title ?? wallCaption(photo as PhotoId)}</TextField></figcaption>
            </figure>
          );
        })}
      </motion.div>
      {!reduced && !still && (scrolling || library.length > tiles.length) && <div className="wall-controls">
        <button type="button" aria-label={paused ? "Play photos" : "Pause photos"} aria-pressed={paused}
          onClick={() => { epoch.current++; setPaused(!paused); }}>
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
        {!scrolling && <button type="button" aria-label="Change collage photos" onClick={() => void advance()}><ChevronRight size={18} /></button>}
      </div>}
    </div>
  );
}

export function HeroPhotos() {
  const { theme } = useTheme();
  const phone = useIsMobile();
  const design = useDesign();
  const { fields } = useContext(Content);
  const managed = getCollection(fields,"hero");
  const night = design.photography === "night" || (design.photography !== "day" && theme === "dark");
  return <div className="wall-region" role="group" aria-label="Photos from MSA at Pitt gatherings">
    <Wall key={[phone,night,design.hero,design.density,design.framing,managed?.map(item=>[item.id,item.image,item.role,item.hidden].join(",")).join(";")].join("|")} phone={phone} night={night} />
  </div>;
}

export function Moments() {
  return (
    <section className="moment-section recap-gallery">
      <div className="moment-heading">
        <h2><TextField id="Index_60">Life with MSA</TextField></h2>
        <Link to="/gallery"><TextField id="Index_61">Explore the gallery</TextField> →</Link>
      </div>
      <HomeStoryBubbles />
    </section>
  );
}
