"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

import dairyImg from "../public/food-&dairy-image.webp";
import beveragesImg from "../public/wine-industry.png";
import pharmaImg from "../public/pharmceutical-chillers.jpg";
import constructionImg from "../public/construction-chillers.jpg";

type Industry = {
  id: string;
  title: string;
  image: StaticImageData;
  alt: string;
  /** CSS object-position, to keep the useful part of the photo in frame */
  focus?: string;
  tags: string[];
};

const industries: Industry[] = [
  {
    id: "food-dairy",
    title: "Food & dairy",
    image: dairyImg,
    alt: "Milk being poured into a stainless steel processing tank",
    focus: "50% 70%",
    tags: ["Dairy", "Ice cream", "Bakery", "Poultry", "Fishing"],
  },
  {
    id: "beverages",
    title: "Beverages",
    image: beveragesImg,
    alt: "CoolWell chiller in a winery with barrels and steel tanks",
    tags: ["Wine processing", "Liquor blending", "Breweries"],
  },
  {
    id: "chemicals-pharma",
    title: "Chemicals & pharma",
    image: pharmaImg,
    alt: "Stainless steel reactor vessels in a pharmaceutical plant",
    tags: ["Chemical", "Pharmaceutical"],
  },
  {
    id: "manufacturing-construction",
    title: "Manufacturing & construction",
    image: constructionImg,
    alt: "Rows of industrial cooling equipment and blue piping",
    tags: [
      "Plastic moulding",
      "Automobile",
      "Rubber",
      "Advertising & electroplating",
      "Specialised construction fields",
    ],
  },
];

export default function IndustriesWeServe() {
  // One item open at a time (opening one closes the others); the first starts open.
  const [openId, setOpenId] = useState<string | null>(industries[0].id);

  return (
    <section
      id="industries"
      className="-mt-px bg-gradient-to-b from-[#cfe0ff] via-white via-[22%] to-white pt-[41px] pb-0 text-[#0E0E0E]"
    >
      <h2 id="industries-heading" className="px-4 text-center font-manrope text-[40px] leading-[1.099] font-medium tracking-[-0.05em] sm:text-5xl">
        Industries we serve
      </h2>
      <p className="mx-auto mt-5 max-w-[340px] text-center font-manrope text-[15px] leading-[1.371] font-bold tracking-[-0.05em] text-[#0E0E0E] sm:max-w-none">
        Cooling for 15 kinds of industry
      </p>

      <ul className="mx-auto mt-10 grid max-w-[560px] items-start gap-3 px-6 sm:max-w-4xl sm:grid-cols-2 sm:gap-6 sm:px-8">
        {industries.map((item, i) => {
          const isOpen = openId === item.id;
          return (
            <li
              key={item.id}
              data-header-dark
              className={`relative isolate overflow-hidden bg-[#1F3D91] transition-[border-radius] duration-300 ${
                isOpen ? "rounded-[28px]" : "rounded-[24px]"
              }`}
            >
              {/* Light-blue gradient that fades in over the dark pill when the item opens */}
              <div
                aria-hidden
                className={`absolute inset-0 -z-10 bg-gradient-to-b from-[#3578cc] via-[#4a8ad6] to-[#d3e3f7] transition-opacity duration-300 ${
                  isOpen ? "opacity-100" : "opacity-0"
                }`}
              />
              <h3>
                <button
                  type="button"
                  id={`ind-btn-${item.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`ind-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-start justify-between gap-4 px-[18px] py-3 text-left font-manrope text-[15px] leading-normal font-bold tracking-normal text-white"
                >
                  <span>
                    {i + 1}. {item.title}
                  </span>
                  <span aria-hidden className="relative mt-[5px] h-[10px] w-[12px] shrink-0">
                    <span className="absolute top-1/2 left-0 h-[2px] w-full -translate-y-1/2 rounded bg-white" />
                    <span
                      className={`absolute top-1/2 left-1/2 h-[12px] w-[2px] -translate-x-1/2 -translate-y-1/2 rounded bg-white transition-transform duration-300 ${
                        isOpen ? "scale-y-0" : "scale-y-100"
                      }`}
                    />
                  </span>
                </button>
              </h3>

              {/* grid-rows 0fr → 1fr animates the height without measuring it */}
              <div
                id={`ind-panel-${item.id}`}
                role="region"
                aria-labelledby={`ind-btn-${item.id}`}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="px-[18px] pt-1 pb-7">
                    <div className="relative aspect-[280/162] overflow-hidden rounded-[18px]">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(min-width: 896px) 400px, (min-width: 640px) 45vw, 330px"
                        placeholder="blur"
                        className="object-cover"
                        style={item.focus ? { objectPosition: item.focus } : undefined}
                      />
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-x-1.5 gap-y-2 px-1">
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className="flex h-[26px] items-center rounded-full bg-white px-3 font-manrope text-[13px] leading-none font-semibold text-[#0E0E0E]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
