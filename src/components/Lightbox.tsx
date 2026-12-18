import { Picture, TextField } from "@/editor/content";
import { useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface Photo {
  url: string;
  caption?: string;
}

interface LightboxProps {
  photos: Photo[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function Lightbox({ photos, currentIndex, onClose, onNext, onPrev }: LightboxProps) {
  const photo = photos[currentIndex];
  const total = photos.length;
  const reducedMotion = useReducedMotion();
  const touch = useRef<React.Touch | null>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Keyboard navigation
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "Tab") {
        const buttons = dialog.current?.querySelectorAll<HTMLButtonElement>("button");
        if (!buttons?.length) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (document.activeElement === (e.shiftKey ? first : last)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      }
    },
    [onClose, onNext, onPrev]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  useEffect(() => {
    const focused = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      if (focused instanceof HTMLElement) focused.focus();
    };
  }, []);

  if (!photo) return null;

  return createPortal(
      <motion.div
        ref={dialog}
        onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0] : null; }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={e => {
          const start = touch.current;
          touch.current = null;
          if (!start || !e.changedTouches.length) return;
          const end = e.changedTouches[0];
          const dx = end.clientX - start.clientX;
          if (Math.abs(dx) > Math.max(45, Math.abs(end.clientY - start.clientY) * 1.4)) {
            if (dx < 0) onNext();
            else onPrev();
          }
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Album photo viewer"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[200] flex items-center justify-center"
        style={{ background: "rgba(6,11,24,0.97)" }}
        onClick={onClose}
      >
        {/* Photo counter */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 z-10">
          <span aria-live="polite" className="font-ui text-xs font-semibold tracking-widest text-white/70">
            {currentIndex + 1} / {total}
          </span>
        </div>

        {/* Close button */}
        <button
          ref={closeButton}
          onClick={event => { event.stopPropagation(); onClose(); }}
          className="absolute top-[max(1.25rem,env(safe-area-inset-top))] right-5 z-10 grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {/* Prev arrow */}
        {total > 1 && (
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="absolute left-4 md:left-8 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Previous photo"
          >
            <ChevronLeft size={24} />
          </button>
        )}

        {/* Image */}
        <motion.div
          key={currentIndex}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.18 }}
          className="relative max-w-[90vw] max-h-[85dvh] flex flex-col items-center gap-3"
          onClick={(e) => e.stopPropagation()}
        >
          <Picture fieldId="GalleryAlbum_11"
            src={photo.url}
            alt={photo.caption || `Photo ${currentIndex + 1}`}
            className="max-w-full max-h-[75dvh] object-contain rounded-lg shadow-2xl"
            draggable={false}
          />
          {photo.caption && (
            <p className="font-body text-sm text-white/55 text-center max-w-lg px-4">
              <TextField id="GalleryAlbum_12">{photo.caption}</TextField>
            </p>
          )}
        </motion.div>

        {/* Next arrow */}
        {total > 1 && (
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="absolute right-4 md:right-8 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Next photo"
          >
            <ChevronRight size={24} />
          </button>
        )}
      </motion.div>,
      document.body,
  );
}
