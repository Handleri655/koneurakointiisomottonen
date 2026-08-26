"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { company, type Locale } from "@/lib/company";
import { t } from "@/lib/content";
import { featuredImages } from "@/lib/gallery";
import { href } from "@/lib/routes";

export function Hero({ locale }: { locale: Locale }) {
  const c = t(locale);
  const phone = locale === "fi" ? company.phoneDisplay : company.phoneInternational;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative isolate -mt-[4.75rem] flex min-h-[100svh] flex-col bg-ink text-white"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-0 will-change-transform"
          style={reduce ? undefined : { y: imageY, scale: imageScale }}
        >
          <Image
            src={featuredImages.hero}
            alt={locale === "fi" ? "Kuljetuskalusto työmaalla" : "Haulage truck on site"}
            fill
            priority
            className="object-cover object-[72%_42%]"
            sizes="100vw"
          />
        </motion.div>
        <div className="hero-scrim absolute inset-0" />
        <div className="hero-grain pointer-events-none absolute inset-0" />
      </div>

      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-4 pb-8 pt-28 sm:px-6 lg:pb-10"
        style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
      >
        <div className="relative max-w-xl">
          <div
            className="pointer-events-none absolute -inset-x-10 -inset-y-16 bg-gradient-to-r from-ink via-ink/70 to-transparent blur-2xl sm:-inset-x-16 sm:via-ink/55"
            aria-hidden
          />
          <div className="relative">
            <p className="flex items-center gap-4 text-[0.68rem] font-medium uppercase tracking-[0.42em] text-sand">
              <span className="hidden h-px w-10 bg-sand/70 sm:block" aria-hidden />
              {c.home.kicker}
            </p>

            <h1 className="hero-title mt-5 max-w-[13ch] font-display text-[2.6rem] font-semibold leading-[0.9] tracking-[0.02em] text-white sm:mt-6 sm:text-6xl lg:text-[5.25rem]">
              {c.home.title}
              <span className="mt-2 block font-serif text-[0.55em] font-normal italic tracking-normal text-sand sm:mt-3">
                {c.home.titleAccent}
              </span>
            </h1>

            <p className="hero-title mt-5 hidden max-w-md text-[1.05rem] leading-relaxed text-white/80 sm:mt-7 sm:block">
              {c.home.lead}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
              <Link
                href={href(locale, "contact")}
                className="inline-flex items-center rounded-sm bg-cream px-6 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-ink transition hover:bg-white sm:px-7 sm:py-3.5"
              >
                {c.ctaQuote}
              </Link>
              <a
                href={company.phoneHref}
                className="group inline-flex items-center gap-3 px-1 py-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-cream"
              >
                <span className="h-px w-8 bg-sand/80 transition-all group-hover:w-12" aria-hidden />
                {c.ctaCall} {phone}
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="relative z-10 border-t border-white/10 bg-ink/55 backdrop-blur-md">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {c.home.stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`px-4 py-4 sm:px-6 sm:py-8 ${
                index % 2 === 1 ? "border-l border-white/10" : ""
              } ${index >= 2 ? "border-t border-white/10 md:border-t-0" : ""} ${
                index > 0 ? "md:border-l md:border-white/10" : ""
              }`}
            >
              <dt className="text-[0.58rem] uppercase tracking-[0.26em] text-sand/80 sm:text-[0.62rem] sm:tracking-[0.28em]">
                {stat.label}
              </dt>
              <dd className="mt-1 font-display text-[1.85rem] tracking-[0.06em] text-white sm:mt-2 sm:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
