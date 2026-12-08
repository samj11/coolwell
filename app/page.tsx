import { getImageProps } from "next/image";
import SiteHeader from "./site-header";

const services = [
  {
    title: "AC Installation",
    description:
      "New systems sized and fitted for your home or business, with a clean, tidy install.",
  },
  {
    title: "Repairs",
    description:
      "Fast diagnosis and fixes for units that are noisy, leaking or not cooling properly.",
  },
  {
    title: "Maintenance",
    description:
      "Regular servicing that keeps your system efficient and extends its lifespan.",
  },
];

const reasons = [
  "Licensed and insured technicians",
  "Upfront pricing, no surprises",
  "Same-day service available",
  "Workmanship guarantee",
];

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
  width: 1650,
  height: 2813,
});

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#1d4591] text-[#0E0E0E]">
          <picture>
            <source
              media="(min-width: 640px)"
              srcSet={heroDesktop}
              width={4032}
              height={3769}
            />
            <img
              {...heroMobile}
              alt="Close-up of a Coolwell condenser fan"
              className="absolute inset-x-0 top-0 h-auto w-full"
            />
          </picture>
          <div className="relative">
            <div className="h-[108vw] sm:h-[72vw]" />
            <div className="relative -mt-10 px-8 pt-20 pb-6 sm:px-16">
              {/* Gradient starts halfway down the photo and turns white behind the intro text */}
              <div
                aria-hidden
                className="absolute -inset-x-[2%] -top-[calc(54vw-2.5rem)] bottom-16 bg-[url('/blue-to-white-gradient.png')] bg-[length:100%_100%] bg-no-repeat sm:-top-[calc(18vw-2.5rem)]"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-[calc(4rem+2px)] bg-white"
              />
              <div className="relative mx-auto max-w-5xl">
                <h1 className="text-center text-[84px] font-light leading-none tracking-[-0.05em] text-white">
                  CoolWell
                </h1>
                <p className="mx-auto mt-14 max-w-2xl font-manrope text-base leading-tight font-normal sm:text-lg">
                  <strong className="text-[1.15em] font-semibold">
                    Since 1985,
                  </strong>{" "}
                  Coolwell has built industrial refrigeration and air
                  conditioning systems that businesses rely on. Founded by the
                  late Shree Sharad Satardekar and now led by Nishad and Amit
                  Satardekar, we design and manufacture high-performance
                  cooling, proudly made in India.
                </p>
              </div>
            </div>
            <div className="relative -mt-px h-24 bg-white" />
          </div>
        </section>

        <section id="services" className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-3xl font-semibold tracking-tight">Services</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-black/10 p-6 dark:border-white/10"
              >
                <h3 className="text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="about"
          className="border-y border-black/10 bg-zinc-50 dark:border-white/10 dark:bg-zinc-900/40"
        >
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:grid-cols-2">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">
                Why Coolwell
              </h2>
              <p className="mt-4 text-zinc-600 dark:text-zinc-400">
                We&apos;re a local team focused on doing the job right the
                first time, so you can get back to being comfortable.
              </p>
            </div>
            <ul className="grid gap-4">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-600 text-xs text-white">
                    ✓
                  </span>
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="text-3xl font-semibold tracking-tight">
            Ready to cool down?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-zinc-600 dark:text-zinc-400">
            Call us or send an email and we&apos;ll get back to you the same
            day.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="tel:+10000000000"
              className="rounded-full bg-sky-600 px-6 py-3 font-medium text-white hover:bg-sky-700"
            >
              Call (000) 000-0000
            </a>
            <a
              href="mailto:hello@example.com"
              className="rounded-full border border-black/10 px-6 py-3 font-medium hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/5"
            >
              hello@example.com
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/10 dark:border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-zinc-500">
          © 2026 Coolwell. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
