"use client";

import Image from "next/image";
import { useRef } from "react";

import iceBackground from "../public/supplies-icey-darkblue-1.png";

const supplies = [
  ["Compressors", "Compressors, scroll compressors"],
  [
    "Condensers & heat exchangers",
    "Air-cooled and water-cooled condensers, DX chillers (plate type), heat exchangers",
  ],
  [
    "Gases & lubricants",
    "Honeywell refrigerant gases, US-make NXT brand, compressor lubricants",
  ],
  [
    "HVAC hardware",
    "Refrigeration hardware for air conditioning units and dehumidifiers",
  ],
  [
    "Air handling & filtration",
    "Air handling units, air filtration units, air filters, HEPA filters, dust collectors, copper tubes",
  ],
  ["Fans & coolers", "Hi-Cool axial fans, USHA drinking water coolers"],
  ["Coolants", "Anti-corrosive and inhibited, in industrial and food grade"],
];

export default function Supplies() {
  const listRef = useRef<HTMLDivElement>(null);

  const backToTop = () => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    listRef.current?.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section
      id="supplies"
      className="relative isolate overflow-clip bg-white pt-16 pb-[299px] text-[#0E0E0E]"
    >
      {/* The export already has the white-to-blue fade at the top and the fade back to white at
          the bottom baked in, so it is used as is: full width, no zoom, no overlays. */}
      <Image
        src={iceBackground}
        alt=""
        sizes="100vw"
        className="absolute top-[96px] left-0 -z-20 h-auto w-full"
      />

      <h2 id="supplies-heading" className="px-4 text-center font-manrope text-[40px] leading-[1.099] font-medium tracking-[-0.05em] sm:text-5xl">
        Supplies
      </h2>
      <p className="mx-auto mt-5 max-w-[340px] text-center font-manrope text-[15px] leading-[1.371] font-bold tracking-[-0.05em] text-[#0E0E0E] sm:max-w-none">
        Everything your cooling system needs
      </p>

      <div className="glass-card relative mx-auto mt-10 h-[325px]">
        <div
          ref={listRef}
          tabIndex={0}
          role="region"
          aria-label="Supplies list"
          className="no-scrollbar absolute inset-0 overflow-y-auto rounded-[20px]"
        >
          <ol>
            {supplies.map(([title, text], i) => (
              <li
                key={title}
                className="border-b-[0.5px] border-white/40 last:border-b-0 pt-[12px] pr-3 pb-[13px] pl-[21px] font-manrope text-white [text-shadow:0_1px_3px_rgb(25_65_150/0.45)]"
              >
                <div className="grid grid-cols-[19px_1fr]">
                  <span className="text-[15px] leading-5 font-semibold">
                    {i + 1}.
                  </span>
                  <div>
                    <h3 className="text-[15px] leading-5 font-semibold">{title}</h3>
                    <p className="mt-[3px] text-[13px] leading-[17px] font-medium">
                      {text}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div aria-hidden className="h-[11px]" />
        </div>

        <button
          type="button"
          onClick={backToTop}
          aria-label="Back to 1. Compressors"
          className="absolute right-3 bottom-4 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1F3D91]"
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
