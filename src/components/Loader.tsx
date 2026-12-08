import { useEffect, useState } from "react";

/**
 * Reference-style initial loader: black full screen, mono top row
 * (orange dot + "Portfolio" left, percent right), huge "Aiman" letters
 * rising from masks, thin orange progress bar, then the whole loader
 * slides up revealing the page. Fast (~1.15s), once per session,
 * skipped for prefers-reduced-motion.
 */
export default function Loader() {
  const [show, setShow] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return false;
    try {
      return !sessionStorage.getItem("aiman-loader-seen");
    } catch {
      return true;
    }
  });
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!show) return;
    try {
      sessionStorage.setItem("aiman-loader-seen", "1");
    } catch {
      /* private mode */
    }
    const start = performance.now();
    const COUNT_MS = 600;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / COUNT_MS);
      // ease-out so the last numbers land softly
      setPct(Math.round((1 - Math.pow(1 - p, 2)) * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
      }
    };
    raf = requestAnimationFrame(tick);
    const done = window.setTimeout(() => setShow(false), COUNT_MS + 580);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(done);
    };
  }, [show]);

  if (!show) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[10001] flex flex-col justify-between overflow-hidden bg-[#0e0e0e] text-white transition-transform duration-[550ms] ease-[cubic-bezier(.7,0,.2,1)]"
      style={{ transform: leaving ? "translateY(-100%)" : "translateY(0)" }}
    >
      <div className="flex items-center justify-between px-6 pt-6 sm:px-10">
        <p className="mono-label flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#f96d00]" />
          Portfolio
        </p>
        <p className="mono-label text-white/70">
          Aiman Uddin Siam&nbsp;&nbsp;{pct}%
        </p>
      </div>

      <div className="flex items-end justify-center px-6">
        <p className="font-display text-[clamp(6rem,20vw,17rem)] leading-[0.9] font-extrabold tracking-tight uppercase">
          {"Aiman".split("").map((letter, i) => (
            <span
              key={i}
              className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom"
            >
              <span
                className="loader-letter inline-block will-change-transform"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                {letter}
              </span>
            </span>
          ))}
        </p>
      </div>

      <div className="px-6 pb-8 sm:px-10">
        <div className="h-px w-full bg-white/20">
          <div
            className="h-full origin-left bg-[#f96d00]"
            style={{ transform: `scaleX(${pct / 100})` }}
          />
        </div>
      </div>
    </div>
  );
}
