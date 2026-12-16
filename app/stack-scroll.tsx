"use client";

import { useEffect, useRef } from "react";

/**
 * Tall scroll track for a pinned frame. While the track scrolls past, it publishes
 * `--t` (0 → steps) on itself: card N animates while t goes from N-1 to N.
 * Only active below the `sm` breakpoint (the CSS decides what `--t` does).
 */
export default function StackScroll({
  steps,
  lead = 0,
  className,
  children,
}: {
  steps: number;
  /** Extra scroll (in steps) to hold the first frame still before anything moves, so it can be read */
  lead?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // The scroll position is the target; the published value eases toward it each frame
    // (frame-rate independent), which hides the stepping of wheel/touch scroll events.
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let current = -1;
    let target = 0;
    let last = 0;
    const readTarget = () => {
      // Pinned travel = track height minus the sticky frame (its first child)
      const range = el.offsetHeight - (el.firstElementChild as HTMLElement).offsetHeight;
      const p = range > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / range)) : 0;
      target = Math.max(0, p * (steps + lead) - lead);
    };
    const tick = (now: number) => {
      raf = 0;
      readTarget();
      const dt = Math.min(64, now - (last || now));
      last = now;
      if (current < 0 || reduce) current = target;
      else current += (target - current) * (1 - Math.exp(-dt / 70));
      if (Math.abs(target - current) < 0.0005) current = target;
      el.style.setProperty("--t", current.toFixed(4));
      if (current !== target) raf = requestAnimationFrame(tick);
      else last = 0;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [steps, lead]);

  return (
    <div ref={ref} className={className} style={{ "--t": 0 } as React.CSSProperties}>
      {children}
    </div>
  );
}
