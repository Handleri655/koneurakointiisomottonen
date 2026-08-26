import Image from "next/image";
import type { Locale } from "@/lib/company";

export function PageHero({
  kicker,
  title,
  lead,
  image,
}: {
  locale?: Locale;
  kicker: string;
  title: string;
  lead: string;
  image: string;
}) {
  return (
    <section className="relative -mt-[4.75rem] min-h-[52vh] overflow-hidden bg-ink text-white sm:min-h-[58vh]">
      <Image
        src={image}
        alt=""
        fill
        priority
        className="hero-photo object-cover object-center"
        sizes="100vw"
      />
      <div className="hero-scrim absolute inset-0" />
      <div className="hero-grain pointer-events-none absolute inset-0" />
      <div className="relative mx-auto flex min-h-[52vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-32 sm:min-h-[58vh] lg:px-6 lg:pb-20">
        <p className="flex items-center gap-4 text-[0.68rem] font-medium uppercase tracking-[0.42em] text-sand">
          <span className="hidden h-px w-10 bg-sand/70 sm:block" aria-hidden />
          {kicker}
        </p>
        <h1 className="hero-title mt-5 max-w-3xl font-display text-4xl font-semibold leading-[0.92] tracking-[0.02em] text-white sm:text-6xl">
          {title}
        </h1>
        <p className="hero-title mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{lead}</p>
      </div>
    </section>
  );
}
