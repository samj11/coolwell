"use client";

import { useEffect, useRef } from "react";

const phones = ["9423184270", "9423184272", "7722077061"];

export default function ContactFooter() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    const main = document.querySelector("main");
    if (!el || !main) return;
    const root = document.documentElement;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // The footer is fixed behind the page, so the page needs a bottom margin as tall as the
    // footer for it to be reachable (see the main element in page.tsx).
    const measure = () =>
      root.style.setProperty("--footer-h", `${el.offsetHeight}px`);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    // --reveal goes 0 → 1 as the page slides up and uncovers the footer. It glides toward the
    // scroll position so the glow grows smoothly.
    let raf = 0;
    let current = -1;
    let last = 0;
    const tick = (now: number) => {
      raf = 0;
      const shown = window.innerHeight - main.getBoundingClientRect().bottom;
      const target = Math.min(1, Math.max(0, shown / (el.offsetHeight - 28)));
      const dt = Math.min(64, now - (last || now));
      last = now;
      if (current < 0 || reduce) current = target;
      else current += (target - current) * (1 - Math.exp(-dt / 110));
      if (Math.abs(target - current) < 0.0005) current = target;
      root.style.setProperty("--reveal", current.toFixed(4));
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
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <footer
      ref={ref}
      id="contact"
      data-header-dark
      className="fixed inset-x-0 bottom-0 z-0 overflow-hidden bg-[#0E0E0E] pt-[85px] text-white"
    >
      {/* Soft blue light rising from the bottom edge, behind the wordmark. Screen-blended onto the
          dark footer, and it grows as the footer is uncovered. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[230px] origin-bottom mix-blend-screen will-change-transform bg-[radial-gradient(ellipse_52%_100%_at_50%_100%,#b4dcff_0%,rgb(80_150_240/0.75)_28%,rgb(40_90_190/0.35)_55%,transparent_100%)]"
        style={{
          transform: "scale(calc(0.4 + var(--reveal, 0) * 1.3))",
          opacity: "calc(0.55 + var(--reveal, 0) * 0.45)",
        }}
      />

      <h2 className="relative px-4 text-center font-manrope text-[40px] leading-[1.099] font-medium tracking-[-0.05em] sm:text-5xl">
        Have an inquiry?
        <br />
        Let&rsquo;s talk.
      </h2>

      <div className="relative mt-12 grid grid-cols-[57fr_43fr] px-9 font-manrope">
        <div>
          <h3 className="text-base leading-snug font-normal tracking-[-0.02em]">
            Contacts
          </h3>
          <ul className="mt-6 text-[11px] leading-5 font-medium">
            {phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:+91${phone}`} className="hover:underline">
                  {phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-base leading-snug font-normal tracking-[-0.02em]">
            Emails
          </h3>
          <ul className="mt-6 text-[11px] leading-5 font-medium">
            <li>
              <a
                href="mailto:nishadcoolwell@gmail.com"
                className="hover:underline"
              >
                nishadcoolwell@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://mycoolwell.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                mycoolwell.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Oversized wordmark, cropped at the bottom edge of the page */}
      <div
        aria-hidden
        className="relative mt-9 h-[26.9vw] overflow-hidden pt-[3.7vw] text-center font-manrope text-[26.6vw] leading-none font-normal tracking-[-0.05em] whitespace-nowrap text-white/10 select-none"
      >
        CoolWell
      </div>
    </footer>
  );
}
