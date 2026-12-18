/** AppLoader — shown while the JS bundle loads (Suspense fallback). */
import { useEffect, useState } from "react";

const AppLoader = () => {
  const [visible, setVisible] = useState(() => performance.now() < 1000);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), Math.max(0, 1000 - performance.now()));
    return () => clearTimeout(timer);
  }, []);
  if (!visible) return <span className="sr-only" role="status">Loading…</span>;
  return (
  <div
    className="app-loader fixed inset-0 flex flex-col items-center justify-center gap-3 z-50"
    style={{ background: "linear-gradient(160deg, #060B18 0%, #0D1528 55%, #101E38 100%)" }}
  >
    {/* Gold progress bar at the very top */}
    <div
      className="absolute top-0 left-0 h-[3px] animate-[progress_1.4s_ease-in-out_infinite]"
      style={{ background: "linear-gradient(90deg, var(--gold), #E8960A)", width: "65%" }}
    />

    {/* Bismillah */}
    <p
      className="font-arabic text-3xl md:text-4xl leading-relaxed"
      dir="rtl"
      style={{ color: "rgba(242,171,35,0.85)" }}
    >
      بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
    </p>

    {/* Site title */}
    <p
      className="font-display text-base font-semibold tracking-[0.18em] uppercase"
      style={{ color: "rgba(255,255,255,0.38)" }}
    >
      MSA at Pitt
    </p>
  </div>
);
};

export default AppLoader;
