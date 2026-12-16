"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import coldRoom1 from "../public/cold-room-01.jpg";
import coldRoom2 from "../public/cold-room-02.webp";
import coldRoom3 from "../public/cold-room-04.webp";

// Centre card first in the design: 02 is the walk-in with shelving, so order puts it in the middle.
const photos = [
  { src: coldRoom1, alt: "Cold room with insulated panels and steel shelving" },
  { src: coldRoom2, alt: "Cold room stocked with fresh produce crates" },
  { src: coldRoom3, alt: "Cold room racking with stored food containers" },
];

function Snowflake({
  className,
  travel,
}: {
  className: string;
  travel: number;
}) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute z-10 ${className}`}
      style={{
        translate: `0 calc((var(--p, 0) - 1) * ${travel}px)`,
        willChange: "translate",
      }}
    >
      <span className="snow-glass absolute inset-0" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/snowflake.png"
        alt=""
        className="absolute inset-0 h-full w-full opacity-[0.22]"
      />
    </span>
  );
}

export default function ColdRooms() {
  const headerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  // Scroll-linked: scrolling down slides the snowflakes from above the heading (start frame)
  // down onto it (end frame); scrolling up plays it in reverse. The scroll position is only the
  // target: the published value glides toward it every frame (frame-rate independent), which
  // smooths out wheel/touch scroll steps.
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    let raf = 0;
    let target = 0;
    let current = -1;
    let last = 0;
    const tick = (now: number) => {
      raf = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      target = Math.min(1, Math.max(0, (vh * 0.62 - top) / (vh * 0.5)));
      const dt = Math.min(64, now - (last || now));
      last = now;
      if (current < 0) current = target;
      else current += (target - current) * (1 - Math.exp(-dt / 120));
      if (Math.abs(target - current) < 0.0005) current = target;
      el.style.setProperty("--p", current.toFixed(4));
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
  }, []);

  // Carousel: three identical sets side by side. Whenever the scroll position drifts into the
  // first or last set it jumps by exactly one set, so the loop never ends. The card nearest the
  // centre is full size, the others shrink a little.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    const n = photos.length;
    let raf = 0;
    const setWidth = () => cards[n].offsetLeft - cards[0].offsetLeft;
    const centreOn = (card: HTMLElement) =>
      card.offsetLeft + card.offsetWidth / 2 - track.clientWidth / 2;
    const update = () => {
      raf = 0;
      const w = setWidth();
      const centre = track.scrollLeft + track.clientWidth / 2;
      const first = cards[0].offsetLeft;
      if (centre < first + w) track.scrollLeft += w;
      else if (centre >= first + 2 * w) track.scrollLeft -= w;
      const mid = track.scrollLeft + track.clientWidth / 2;
      for (const card of cards) {
        const dist = Math.abs(card.offsetLeft + card.offsetWidth / 2 - mid);
        card.style.setProperty(
          "--s",
          (1 - 0.15 * Math.min(1, dist / (card.offsetWidth + 16))).toFixed(3),
        );
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    // Start on the middle photo of the middle set
    track.style.scrollSnapType = "none";
    track.scrollLeft = centreOn(cards[n + 1]);
    track.style.scrollSnapType = "";
    update();
    track.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section
      id="cold-rooms"
      className="relative isolate overflow-x-clip bg-gradient-to-b from-white from-60% to-[#cfe0ff] pt-0 pb-0 text-[#0E0E0E]"
    >
      {/* Refraction for the snowflake glass: warps whatever is behind it (the heading text) */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id="snow-refract" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.035"
            numOctaves="1"
            seed="4"
            result="n"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="n"
            scale="16"
            xChannelSelector="R"
            yChannelSelector="G"
          />
          <feGaussianBlur stdDeviation="0.8" />
        </filter>
      </svg>
      <div ref={headerRef} className="relative px-4 pt-16 pb-8">
        {/* End-frame positions; --p (0 → 1) slides them up by `travel` at the start frame */}
        <Snowflake
          className="top-[86px] -left-4 h-[110px] w-[110px]"
          travel={87}
        />
        <Snowflake
          className="top-[133px] -right-14 h-[160px] w-[160px] -rotate-[30deg]"
          travel={90}
        />

        <h2 id="cold-rooms-heading" className="relative mx-auto max-w-[340px] text-center font-manrope text-[40px] leading-[1.099] font-medium tracking-[-0.05em] sm:max-w-3xl sm:text-5xl">
          Cold rooms,
          <br />
          built around your
          <br />
          product.
        </h2>
        <p className="relative mx-auto mt-5 max-w-[340px] text-center font-manrope text-[15px] leading-[1.371] font-bold tracking-[-0.05em] text-[#0E0E0E] sm:max-w-none">
          Pre-cooling, cold storage and blast freezing
        </p>
      </div>

      <ul
        ref={trackRef}
        className="no-scrollbar relative z-20 mt-2 flex snap-x snap-mandatory items-center gap-4 overflow-x-auto px-[calc(50%-108px)] py-6"
      >
        {[0, 1, 2].flatMap((copy) =>
          photos.map((photo, i) => (
            <li
              key={`${copy}-${photo.alt}`}
              data-header-dark
            aria-hidden={copy !== 1}
              className="relative h-[282px] w-[216px] shrink-0 snap-center overflow-hidden rounded-[28px] shadow-[0_8px_24px_rgb(0_0_0/0.18)] will-change-transform"
              style={{ scale: "var(--s, 1)" }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="216px"
                placeholder="blur"
                priority={copy === 1 && i === 1}
                className="object-cover"
              />
            </li>
          )),
        )}
      </ul>
    </section>
  );
}
