"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#what-we-build-heading", label: "What we built" },
  { href: "#air-cooled-heading", label: "Air-cooled water/glycol chiller" },
  { href: "#water-cooled-heading", label: "Water-cooled water/glycol chiller" },
  { href: "#cold-rooms-heading", label: "Cold room" },
  { href: "#industries-heading", label: "Industries we serve" },
  { href: "#supplies-heading", label: "Supplies" },
  { href: "#why-heading", label: "Why CoolWell" },
  // The footer is pinned behind the page, so "Contact us" scrolls to the very bottom to uncover it
  { href: "#contact", label: "Contact us", toBottom: true },
];

// One SVG so all three bars get identical anti-aliasing (separate divs get
// pixel-snapped individually and can render at different thicknesses).
// Sized from the Figma frame: 18×14px on mobile (logo 24px), 2.1px bars, 6.1px apart.
function MenuIcon({ dark }: { dark: boolean }) {
  return (
    <svg
      viewBox="0 0 18 14.3"
      aria-hidden
      className={`h-auto w-[18px] transition-colors duration-200 motion-reduce:transition-none sm:w-6 ${
        dark ? "text-[#0E0E0E]" : "text-white"
      }`}
    >
      {/* Round line caps give true semicircular ends on both sides */}
      <g stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
        <line x1="1.05" y1="1.05" x2="16.95" y2="1.05" />
        <line x1="1.05" y1="7.15" x2="16.95" y2="7.15" />
        <line x1="1.05" y1="13.25" x2="16.95" y2="13.25" />
      </g>
    </svg>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  // Each icon switches to black while the content behind it is light, and stays white over dark
  // content (the hero, and anything marked data-header-dark, like photos and dark pills).
  const [logoOnLight, setLogoOnLight] = useState(false);
  const [menuOnLight, setMenuOnLight] = useState(false);

  useEffect(() => {
    // Content above this marker's bottom edge is dark (the hero); below it is light.
    const marker = document.querySelector("[data-header-dark-until]");
    let raf = 0;
    // Sample a few points down the header band at the icon's x, so an icon already counts as
    // being over a photo when only part of the band overlaps it.
    const overDark = (el: HTMLElement | null, height: number) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      const x = r.left + r.width / 2;
      let dark = 0;
      for (const f of [0.15, 0.32, 0.5, 0.68, 0.85]) {
        const stack = document.elementsFromPoint(x, height * f);
        const behind = stack.find((n) => !headerRef.current?.contains(n));
        if (behind?.closest("[data-header-dark]")) dark++;
      }
      return dark >= 2;
    };
    const update = () => {
      raf = 0;
      const height = headerRef.current?.offsetHeight ?? 57;
      const headerMid = height / 2;
      const inHero = marker ? marker.getBoundingClientRect().bottom >= headerMid : false;
      setLogoOnLight(!inHero && !overDark(logoRef.current, height));
      setMenuOnLight(!inHero && !overDark(buttonRef.current, height));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      // The toggle button handles its own clicks; ignore it here so it doesn't close-then-reopen.
      if (panelRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 glass pt-[env(safe-area-inset-top,0px)] text-white"
    >
      <div className="relative mx-auto flex h-[57px] max-w-7xl items-center justify-between px-[22px] sm:h-20 sm:px-8">
        <a ref={logoRef} href="#" aria-label="CoolWell home">
          <Image
            src="/white-coolwell-logo.png"
            alt="CoolWell"
            width={91}
            height={86}
            className={`h-6 w-auto transition-[filter] duration-200 motion-reduce:transition-none sm:h-8 ${logoOnLight ? "invert-[94.5%]" : ""}`}
            preload
          />
        </a>

        {/* Single toggle; sits above the panel and turns black over the white panel or light content */}
        <button
          ref={buttonRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
          className="relative z-10 flex h-10 w-10 items-center justify-end"
        >
          <MenuIcon dark={open || menuOnLight} />
        </button>

        <div
          ref={panelRef}
          id="site-menu"
          inert={!open}
          className={`absolute right-0 top-0 w-[260px] origin-top-right rounded-[20px] bg-white pb-6 font-manrope text-[#0E0E0E] shadow-xl transition-[opacity,scale,visibility] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            open
              ? "visible scale-100 opacity-100 duration-300"
              : "invisible scale-[0.6] opacity-0 duration-200"
          }`}
        >
          {/* Space for the toggle button, which stays in the header row above this panel */}
          <div aria-hidden className="h-[57px] sm:h-20" />
          <nav aria-label="Main">
            <ul className="flex flex-col px-[18px]">
              {links.map((link, i) => (
                <li
                  key={link.label}
                  style={{ transitionDelay: open ? `${80 + i * 25}ms` : "0ms" }}
                  className={`border-b border-[#0E0E0E] transition-[opacity,translate] duration-200 ease-out last:border-b-0 motion-reduce:transition-none ${
                    open ? "translate-y-0 opacity-100" : "-translate-y-1.5 opacity-0"
                  }`}
                >
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
                        ? "auto"
                        : "smooth";
                      if (link.toBottom) {
                        window.scrollTo({ top: document.documentElement.scrollHeight, behavior });
                      } else {
                        // scroll-padding-top on <html> keeps the heading just below the header
                        document.querySelector(link.href)?.scrollIntoView({ behavior, block: "start" });
                      }
                    }}
                    className="block px-0.5 py-2 text-[13px] leading-[17px]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
