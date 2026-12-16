"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Zooms its children in as they scroll up from the bottom of the screen,
 * reaching their designed size when centred. Plays once: after it reaches
 * full size it stays there, whichever way the page is scrolled afterwards.
 */
export default function ScrollZoom({
  children,
  className = "",
  minScale = 0.7,
}: {
  children: ReactNode;
  className?: string;
  minScale?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let done = false;

    const finish = () => {
      done = true;
      el.style.transform = "none";
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };

    const update = () => {
      frame = 0;
      if (done) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Distance below the viewport centre; <= 0 means it has reached the centre.
      const below = rect.top + rect.height / 2 - vh / 2;
      if (below <= 0) {
        finish();
        return;
      }
      const t = Math.min(1, below / (vh * 0.6));
      const eased = t * t * (3 - 2 * t);
      el.style.transform = `scale(${1 - (1 - minScale) * eased})`;
    };

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [minScale]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
