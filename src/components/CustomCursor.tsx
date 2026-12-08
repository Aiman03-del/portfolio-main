import { useEffect, useRef, useState } from "react";

/**
 * Reference-style custom cursor (ashishtewari.in):
 * - 10px white dot with mix-blend-mode: difference (inverted)
 *   following the pointer with slight lerp lag
 * - grows to a 34px inverted disc over links/buttons
 * - grows to a 78px solid orange disc (normal blending) with a white label over
 *   [data-cursor-label] areas (work-card images, project cards)
 * - hidden over form fields (native cursor returns there),
 *   on touch devices, and with prefers-reduced-motion
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduced.matches);
    update();
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = cursorRef.current;
    const labelEl = labelRef.current;
    if (!el || !labelEl) return;

    document.documentElement.classList.add("has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let x = -100;
    let y = -100;
    let raf = 0;
    let currentLabel = "";

    const loop = () => {
      x += (targetX - x) * 0.2;
      y += (targetY - y) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      targetX = e.clientX;
      targetY = e.clientY;
      const t = e.target as HTMLElement | null;
      const labelTarget = t?.closest<HTMLElement>("[data-cursor-label]");
      const fieldTarget = t?.closest(
        'input, textarea, select, [contenteditable="true"]',
      );
      const hoverTarget = t?.closest(
        'a, button, [role="button"], label[for], summary',
      );

      el.classList.add("is-visible");
      el.classList.toggle("is-label", !!labelTarget);
      el.classList.toggle("is-hover", !labelTarget && !!hoverTarget);
      el.classList.toggle("is-hidden", !labelTarget && !!fieldTarget);

      const nextLabel = labelTarget?.dataset.cursorLabel ?? "";
      if (nextLabel !== currentLabel) {
        currentLabel = nextLabel;
        labelEl.textContent = nextLabel;
      }
    };

    const onDown = () => el.classList.add("is-pressed");
    const onUp = () => el.classList.remove("is-pressed");
    const onLeave = () => el.classList.remove("is-visible");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={cursorRef} aria-hidden="true" className="custom-cursor">
      <div className="custom-cursor-dot">
        <span ref={labelRef} className="custom-cursor-label" />
      </div>
    </div>
  );
}
