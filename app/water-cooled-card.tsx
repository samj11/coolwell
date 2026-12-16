"use client";

import { useState } from "react";

const ranges = [
  {
    label: "10-80 TR",
    specs: [
      ["Process fluid", "Water, brine or glycol"],
      ["Compressor", "Semi-hermetic reciprocating or twin scroll"],
      ["Control", "Thermostat"],
    ],
  },
  {
    label: "80-250 TR",
    specs: [
      ["Process fluid", "Water or glycol"],
      ["Compressor", "Open-type or hermetically sealed screw"],
      ["Control", "PLC panel with electronic expansion valve"],
    ],
  },
];

export default function WaterCooledCard() {
  const [active, setActive] = useState(0);

  return (
    <div className="relative mx-auto -mt-[46px] w-[calc(100%-66px)] max-w-[560px] rounded-[20px] bg-white px-[19px] pt-[22px] pb-[18px]">
      <p className="font-manrope text-lg leading-[28px] font-medium tracking-[-0.01em]">
        Chillers that use water to carry heat away, typically through a cooling tower.
      </p>

      <div role="tablist" aria-label="Capacity range" className="mt-5 flex gap-2">
        {ranges.map((range, i) => (
          <button
            key={range.label}
            type="button"
            role="tab"
            id={`wc-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`wc-panel-${i}`}
            onClick={() => setActive(i)}
            className={`flex h-7 w-[92px] items-center justify-center rounded-full border px-3.5 text-center font-manrope text-xs font-bold text-[#0E0E0E] transition-colors ${
              active === i
                ? "border-[#0e0e0e] bg-[#ffffff]"
                : "border-transparent bg-[#E4E4E4]"
            }`}
          >
            {range.label}
          </button>
        ))}
      </div>

      {/* All panels share one grid cell, so the card is always as tall as the tallest one
          and switching tabs only swaps the contents (no layout shift below). */}
      <div className="mt-5 grid">
        {ranges.map((range, i) => (
          <dl
            key={range.label}
            id={`wc-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`wc-tab-${i}`}
            aria-hidden={active !== i}
            className={`col-start-1 row-start-1 font-manrope text-[15px] leading-5 transition-opacity duration-100 ${
              active === i ? "opacity-100" : "pointer-events-none invisible opacity-0"
            }`}
          >
            {range.specs.map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[128px_1fr] gap-x-2 border-b border-[#0E0E0E] py-1 first:pt-0"
              >
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        ))}
      </div>
    </div>
  );
}
