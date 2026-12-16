import Image, { type StaticImageData } from "next/image";

import StackScroll from "./stack-scroll";
import WaterCooledCard from "./water-cooled-card";
import ScrollZoom from "./scroll-zoom";

import clientLogosRow1 from "../public/P1-client-logos.png";
import clientLogosRow2 from "../public/P2-client-logos.png";
import iceBackground from "../public/icey-darkblue.jpg";
import chillersImg from "../public/what-we-build-chillers.jpg";
// TODO: the cold-storage photo from the design isn't in /public yet; closest available image.
import coldStorageImg from "../public/pharmceutical-chillers.jpg";
import dairyImg from "../public/food-&dairy-image.webp";
import airHeatingImg from "../public/air and heating.png";

type Category = {
  id: string;
  title: string;
  image: StaticImageData;
  alt: string;
  /** CSS object-position, to keep the useful part of the photo in frame */
  focus?: string;
  items: string[];
};

/** Scroll held on the first card (in card steps) before the next one starts sliding in */
const LEAD_STEPS = 0.8;

const categories: Category[] = [
  {
    id: "chillers",
    title: "Chillers",
    image: chillersImg,
    alt: "Industrial water chiller unit",
    items: [
      "Air-cooled water/glycol chillers",
      "Water-cooled water/glycol chillers",
      "Process chilling plants",
      "Portable chillers for scientific labs",
    ],
  },
  {
    id: "cold-storage",
    title: "Cold Storage",
    image: coldStorageImg,
    alt: "Stainless steel cold processing equipment",
    items: [
      "Cold rooms",
      "Pre-cooling",
      "Cold storage & blast freezers",
      "Cooling tunnels",
    ],
  },
  {
    id: "dairy-beverage",
    title: "Dairy & Beverage",
    image: dairyImg,
    alt: "Milk processing tanks",
    items: [
      "Bulk milk coolers",
      "Ice bank tanks (IBT)",
      "Customised drinking water coolers",
    ],
  },
  {
    id: "air-heating",
    title: "Air & Heating",
    image: airHeatingImg,
    alt: "Air source heat pump water heater on a rooftop",
    // The source photo has a caption banner along the top; keep it out of frame.
    focus: "50% 85%",
    items: ["Air washer systems", "Air source water heat pumps"],
  },
];

function LogoMarquee({
  image,
  reverse = false,
}: {
  image: StaticImageData;
  reverse?: boolean;
}) {
  return (
    <div className="overflow-hidden">
      {/* Two copies side by side; the track slides by exactly one copy for a seamless loop */}
      <div
        className={`flex w-max motion-reduce:animate-none ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {[0, 1].map((copy) => (
          <Image
            key={copy}
            src={image}
            alt={copy === 0 ? "CoolWell clients" : ""}
            aria-hidden={copy === 1}
            sizes="(min-width: 640px) 640px, 450px"
            className="h-[42px] w-auto max-w-none pr-6 sm:h-14 sm:pr-10"
          />
        ))}
      </div>
    </div>
  );
}

export function OurClients() {
  return (
    <section id="clients" className="bg-white pt-2 pb-0 text-[#0E0E0E]">
      <h2 className="text-center font-manrope text-[40px] leading-[1.099] font-medium tracking-[-0.05em] sm:text-5xl">
        Our Clients
      </h2>
      <div className="mt-8 flex flex-col gap-6 sm:mt-12">
        <LogoMarquee image={clientLogosRow1} />
        <LogoMarquee image={clientLogosRow2} reverse />
      </div>
    </section>
  );
}

export function WhatWeBuild() {
  return (
    <section id="what-we-build" className="text-[#0E0E0E]">
      {/* Mobile: a tall scroll track holds a pinned (sticky) frame. Scrolling through the
          track slides cards 2-4 up over the stack one at a time; then the frame releases.
          sm+: plain grid, no pinning. */}
      <StackScroll steps={categories.length - 1} lead={LEAD_STEPS}>
        <div className="relative isolate overflow-clip pt-16 pb-[120px] max-sm:sticky max-sm:top-0 max-sm:pb-0 sm:pb-0">
          <Image
            src={iceBackground}
            alt=""
            fill
            sizes="100vw"
            className="-z-10 object-cover object-[50%_60%]"
          />
          {/* White at the top, melting into the ice photo behind the cards */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 -z-10 h-[45%] bg-gradient-to-b from-white via-white/70 to-white/0"
          />

          {/* Ice photo melts into the white top of the next section (no hard edge) */}
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 -z-10 h-[34%] bg-gradient-to-t from-white via-[#e6e9f7]/80 to-transparent"
          />

          <h2 id="what-we-build-heading" className="text-center font-manrope text-[40px] leading-[1.099] font-medium tracking-[-0.05em] sm:text-5xl">
            What We Build
          </h2>

          <ul className="relative mt-10 px-[33px] max-sm:mx-auto max-sm:h-[580px] max-sm:max-w-[426px] sm:mx-auto sm:mt-14 sm:grid sm:max-w-6xl sm:grid-cols-2 sm:gap-6 sm:px-8 lg:grid-cols-4">
            {categories.map((category, i) => (
              <li
                key={category.id}
                id={category.id}
                style={
                  {
                    "--i": i,
                    // 0 → 1 while the scroll position moves through this card's step
                    "--p": `clamp(0, var(--t) - ${i - 1}, 1)`,
                  } as React.CSSProperties
                }
                className="rounded-[20px] bg-white px-[18px] pt-5 pb-7 max-sm:absolute max-sm:inset-x-[33px] max-sm:top-[calc(var(--i)*56px)] max-sm:min-h-[411px] max-sm:translate-y-[calc((1-var(--p))*100svh)] max-sm:shadow-[0_-8px_24px_rgb(0_0_0/0.14)] max-sm:will-change-transform"
              >
                <h3 className="px-[7px] font-manrope text-lg font-semibold">
                  {i + 1}. {category.title}
                </h3>
                <div className="relative mt-4 aspect-[292/196] overflow-hidden rounded-md">
                  <Image
                    src={category.image}
                    alt={category.alt}
                    fill
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 330px"
                    placeholder="blur"
                    className="object-cover"
                    style={category.focus ? { objectPosition: category.focus } : undefined}
                  />
                </div>
                <ul className="mt-7 list-disc pl-[28px] font-manrope text-[15px] leading-[21px] font-medium">
                  {category.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
        {/* Scroll distance while the frame is pinned: 55svh per card animation (mobile only) */}
        <div aria-hidden className="max-sm:h-[calc((3+0.8)*55svh)]" />
      </StackScroll>
    </section>
  );
}

const chillerSpecs = [
  ["Process fluid", "Water or glycol"],
  ["Compressor", "Hermetically sealed reciprocating or scroll"],
  ["Refrigerant circuit", "Single or dual"],
];

export function AirCooledChillers() {
  return (
    <section
      id="air-cooled-chillers"
      className="relative isolate overflow-clip pt-16 pb-0 text-[#0E0E0E]"
    >
      {/* White → soft pink blush → blue, as in the design */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_22%_at_0%_18%,rgb(255_220_240/0.8),transparent),radial-gradient(90%_40%_at_100%_45%,rgb(110_170_255/0.9),transparent),linear-gradient(to_bottom,#fff_0%,#eaf1fd_22%,#8db8f5_50%,#6fa4f2_58%,#fff_88%)]"
      />

      <h2 id="air-cooled-heading" className="mx-auto max-w-[340px] px-4 text-center font-manrope text-[40px] leading-[1.099] font-medium tracking-[-0.05em] sm:max-w-3xl sm:text-5xl">
        Air-cooled water/ glycol chillers
      </h2>

      <div className="mt-6 flex items-center gap-[19px] pl-[33px] sm:justify-center sm:pl-0">
        <span className="flex h-9 w-[172px] shrink-0 items-center justify-center rounded-full bg-[#1F3D91] font-manrope text-base font-bold tracking-[-0.02em] text-white">
          100% customizable
        </span>
        <span className="font-manrope text-[7.5px] leading-[10px] whitespace-nowrap text-[#0E0E0E]/80 sm:text-xs sm:leading-4">
          (The configurations below are examples)
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[560px]">
        <ScrollZoom><Image
          src="/air-cooled-water-glycol-chiller.png"
          alt="Air-cooled water/glycol chiller"
          width={1600}
          height={1804}
          sizes="(min-width: 640px) 560px, 100vw"
          className="mx-auto h-auto w-[94.2%]"
        /></ScrollZoom>
      </div>

      <div className="relative mx-auto -mt-[41px] w-[calc(100%-66px)] max-w-[560px] rounded-[20px] bg-white px-[19px] pt-[22px] pb-[18px]">
        <p className="font-manrope text-lg leading-[28px] font-medium tracking-[-0.01em]">
          Packaged units that release heat directly into the surrounding air, so no cooling tower
          is needed.
        </p>
        <dl className="mt-7 font-manrope text-[15px] leading-5">
          {chillerSpecs.map(([label, value]) => (
            <div
              key={label}
              className="grid grid-cols-[128px_1fr] gap-x-2 border-b border-[#0E0E0E] py-1 first:pt-0"
            >
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function WaterCooledChillers() {
  return (
    <section
      id="water-cooled-chillers"
      className="relative isolate overflow-clip pt-16 pb-0 text-[#0E0E0E]"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_18%_at_0%_22%,rgb(255_220_240/0.8),transparent),radial-gradient(90%_40%_at_100%_50%,rgb(110_170_255/0.9),transparent),linear-gradient(to_bottom,#fff_0%,#eaf1fd_25%,#8db8f5_55%,#6fa4f2_62%,#fff_90%)]"
      />

      <h2 id="water-cooled-heading" className="px-2 text-center font-manrope text-[40px] leading-[1.099] font-medium tracking-[-0.05em] sm:text-5xl">
        Water-cooled
        <br />
        water/glycol chillers
      </h2>

      <div className="mt-6 flex items-center gap-[19px] pl-[33px] sm:justify-center sm:pl-0">
        <span className="flex h-9 w-[172px] shrink-0 items-center justify-center rounded-full bg-[#1F3D91] font-manrope text-base font-bold tracking-[-0.02em] text-white">
          100% customizable
        </span>
        <span className="font-manrope text-[7.5px] leading-[10px] whitespace-nowrap text-[#0E0E0E]/80 sm:text-xs sm:leading-4">
          (The configurations below are examples)
        </span>
      </div>

      {/* Image box is taller than the machine (transparent top), so pull it up under the pill row */}
      <div className="relative z-10 mx-auto -mt-[69px] max-w-[560px]">
        <ScrollZoom><Image
          src="/water-cooled-water-glycol-chiller.png"
          alt="Water-cooled water/glycol chiller"
          width={1086}
          height={1448}
          sizes="(min-width: 640px) 560px, 100vw"
          className="h-auto w-full"
        /></ScrollZoom>
      </div>

      <WaterCooledCard />
    </section>
  );
}
