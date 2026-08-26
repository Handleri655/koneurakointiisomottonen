import Image from "next/image";
import Link from "next/link";
import { company, type Locale } from "@/lib/company";
import { t } from "@/lib/content";
import { featuredImages } from "@/lib/gallery";
import { href, servicePages } from "@/lib/routes";
import { ContactForm } from "./ContactForm";
import { Hero } from "./Hero";
import { ParallaxImage } from "./ParallaxImage";
import { QuoteBanner } from "./QuoteBanner";
import { Reveal } from "./Reveal";

const serviceImages: Record<string, string> = {
  earthworks: featuredImages.excavator,
  earthmoving: featuredImages.drill,
  transport: featuredImages.truck,
  quarrying: featuredImages.quarry,
};

export function HomePage({ locale }: { locale: Locale }) {
  const c = t(locale);

  return (
    <>
      <Hero locale={locale} />

      <section className="mx-auto max-w-6xl px-4 py-20 lg:px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
            {c.home.servicesKicker}
          </p>
          <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-xl font-display text-4xl tracking-[0.05em] sm:text-5xl">
              {c.home.servicesTitle}
            </h2>
            <p className="max-w-md text-muted">{c.home.servicesLead}</p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {servicePages.map((page, index) => {
            const item = c.nav.find((n) => n.page === page);
            const service = c.services[page as keyof typeof c.services];
            return (
              <Reveal key={page} delay={index * 0.08} className="h-full">
                <Link
                  href={href(locale, page)}
                  className="group relative flex h-full min-h-[280px] overflow-hidden rounded-sm bg-ink text-cream"
                >
                  <Image
                    src={serviceImages[page]}
                    alt=""
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
                  <div className="relative flex min-h-[280px] flex-col justify-end p-6">
                    <span className="font-display text-5xl text-white/25">0{index + 1}</span>
                    <h3 className="mt-2 font-display text-3xl tracking-[0.06em]">{item?.label}</h3>
                    <p className="mt-2 max-w-md text-sm text-cream/85">{service.lead}</p>
                    <span className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-sand">
                      {locale === "fi" ? "Lue lisää" : "Read more"} →
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="noise-dark text-cream">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 lg:grid-cols-12 lg:px-6">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sand">
              {c.home.whyKicker}
            </p>
            <h2 className="mt-3 font-display text-4xl tracking-[0.05em] sm:text-5xl">
              {c.home.whyTitle}
            </h2>
            <p className="mt-5 leading-relaxed text-sand">{c.home.whyBody}</p>
            <p className="mt-4 leading-relaxed text-cream/80">{c.home.secondary}</p>
          </Reveal>
          <div className="space-y-6 lg:col-span-7">
            {c.home.whyPoints.map((point, i) => (
              <Reveal key={point.title} delay={i * 0.08}>
                <article className="border-t border-white/10 pt-5">
                  <h3 className="font-display text-2xl tracking-[0.08em]">
                    <span className="mr-3 text-brand-soft">0{i + 1}</span>
                    {point.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sand">{point.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 lg:px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
            {c.home.stepsKicker}
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-[0.05em] sm:text-5xl">
            {c.home.stepsTitle}
          </h2>
        </Reveal>
        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {c.home.steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.08}>
                <div className="rounded-sm border border-line bg-paper p-5">
                  <span className="font-display text-4xl text-brand">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-2xl tracking-[0.06em]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="relative overflow-hidden bg-ink py-28 text-cream">
        <ParallaxImage src={featuredImages.forest} alt="" />
        <Reveal className="relative mx-auto max-w-6xl px-4 lg:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sand">
            {c.home.galleryKicker}
          </p>
          <h2 className="mt-3 max-w-lg font-display text-4xl tracking-[0.05em] sm:text-5xl">
            {c.home.galleryTitle}
          </h2>
          <Link
            href={href(locale, "gallery")}
            className="mt-8 inline-block rounded-sm bg-brand px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] hover:bg-brand-dark"
          >
            {c.home.galleryCta}
          </Link>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-20 lg:grid-cols-2 lg:px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
            {c.home.areaKicker}
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-[0.05em]">{c.home.areaTitle}</h2>
          <p className="mt-5 leading-relaxed text-muted">{c.home.areaBody}</p>
          <address className="mt-6 not-italic leading-relaxed">
            {company.legalName}
            <br />
            {company.address.street}, {company.address.postalCode} {company.address.city}
          </address>
          <a
            href={company.mapsUrl}
            className="mt-4 inline-block text-sm font-semibold uppercase tracking-[0.14em] text-brand"
            target="_blank"
            rel="noreferrer"
          >
            {c.contact.mapCta} →
          </a>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
            {c.home.contactKicker}
          </p>
          <h2 className="mt-3 font-display text-4xl tracking-[0.05em]">{c.home.contactTitle}</h2>
          <p className="mt-5 mb-8 text-muted">{c.home.contactLead}</p>
          <ContactForm locale={locale} />
        </Reveal>
      </section>

      <Reveal>
        <QuoteBanner locale={locale} />
      </Reveal>
    </>
  );
}
