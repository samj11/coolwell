import { getImageProps } from "next/image";
import SiteHeader from "./site-header";
import WhatsAppButton from "./whatsapp-button";
import ColdRooms from "./cold-rooms";
import IndustriesWeServe from "./industries";
import Supplies from "./supplies";
import WhyCoolWell from "./why-coolwell";
import ContactFooter from "./contact-footer";
import { AirCooledChillers, OurClients, WaterCooledChillers, WhatWeBuild } from "./home-sections";

const heroImageCommon = {
  alt: "",
  sizes: "100vw",
  fetchPriority: "high",
  loading: "eager",
} as const;

const {
  props: { srcSet: heroDesktop },
} = getImageProps({
  ...heroImageCommon,
  src: "/home-fan-img.jpg",
  width: 4032,
  height: 3769,
});

const { props: heroMobile } = getImageProps({
  ...heroImageCommon,
  src: "/home-fan-mobile-tall.jpg",
  width: 1700,
  height: 2813,
});

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <WhatsAppButton />

      <main className="relative z-10 mb-[calc(var(--footer-h,520px)-28px)] flex-1 rounded-b-[28px] bg-white pb-0">
        <section className="relative overflow-hidden bg-white text-[#0E0E0E]">
          <picture>
            <source
              media="(min-width: 640px)"
              srcSet={heroDesktop}
              width={4032}
              height={3769}
            />
            <img
              {...heroMobile}
              alt="Close-up of a CoolWell condenser fan"
              className="absolute -left-[4.8vw] -top-[29.2vw] h-auto w-[114vw] max-w-none sm:left-0 sm:-top-24 sm:w-full"
            />
          </picture>
          <div className="relative">
            {/* Positions follow the 393px Figma frame, expressed in vw so they scale with the screen:
                gradient 123–655px, then solid white below it. */}
            <div
              aria-hidden
              className="absolute -inset-x-[1%] top-[31.3vw] h-[135.4vw] bg-[url('/blue-to-white-gradient.png')] bg-[length:100%_100%] bg-no-repeat sm:top-[50vw] sm:bottom-40 sm:h-auto"
            />
            <div
              aria-hidden
              className="absolute inset-x-0 top-[calc(166.7vw-1px)] bottom-0 bg-white sm:top-auto sm:h-[calc(10rem+1px)]"
            />
            <div className="h-[113.7vw] sm:h-[72vw]" />
            <div className="relative px-8 pb-6 sm:px-16 sm:pt-10">
              <div className="relative mx-auto max-w-5xl">
                <h1
                  data-header-dark-until
                  className="title-fade-in flex justify-center whitespace-nowrap text-center font-manrope text-[85px] font-normal leading-none tracking-[-0.05em] text-white">
                  CoolWell
                </h1>
                <p className="mx-auto mt-16 max-w-2xl px-1.5 text-left font-manrope text-[15px] leading-5 font-normal text-[#0E0E0E] sm:mt-16 sm:text-lg sm:leading-7">
                  <strong className="text-lg font-semibold tracking-[-0.01em] sm:text-2xl">
                    Since 1985,
                  </strong>{" "}
                  CoolWell has built industrial refrigeration and air
                  conditioning systems that businesses rely on. Founded by the
                  late Shree Sharad Satardekar and now led by Nishad and Amit
                  Satardekar, we design and manufacture high-performance
                  cooling, proudly made in India.
                </p>
              </div>
            </div>
            <div className="relative -mt-px h-8 bg-white" />
          </div>
        </section>

        <OurClients />
        <WhatWeBuild />
        <AirCooledChillers />
        <WaterCooledChillers />
        <ColdRooms />
        <IndustriesWeServe />
        <Supplies />

        <WhyCoolWell />
      </main>

      <ContactFooter />
    </div>
  );
}
