import type { Locale } from "@/lib/company";
import { t } from "@/lib/content";
import type { PageId } from "@/lib/routes";
import { ContactForm } from "./ContactForm";
import { GalleryGrid } from "./GalleryGrid";
import { PageHero } from "./PageHero";
import { QuoteBanner } from "./QuoteBanner";
import { company } from "@/lib/company";

export function InnerPage({ locale, page }: { locale: Locale; page: PageId }) {
  const c = t(locale);

  if (page === "gallery") {
    return (
      <>
        <PageHero
          kicker={c.gallery.kicker}
          title={c.gallery.title}
          lead={c.gallery.lead}
          image="/images/forest-premium.jpg"
        />
        <div className="mx-auto max-w-6xl px-4 py-14 lg:px-6">
          <GalleryGrid locale={locale} />
        </div>
        <QuoteBanner locale={locale} />
      </>
    );
  }

  if (page === "contact") {
    return (
      <>
        <PageHero
          kicker={c.contact.kicker}
          title={c.contact.title}
          lead={c.contact.lead}
          image="/images/hero-premium.jpg"
        />
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 lg:px-6">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-brand">
              {c.contact.kicker}
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-[0.06em]">{c.contact.detailsTitle}</h2>
            <ul className="mt-8 space-y-5 text-[0.95rem] leading-relaxed">
              <li>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted">
                  {locale === "fi" ? "Osoite" : "Address"}
                </p>
                <address className="mt-2 not-italic text-ink-soft">
                  {company.legalName}
                  <br />
                  {company.address.street}
                  <br />
                  {company.address.postalCode} {company.address.city}
                </address>
              </li>
              <li>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted">
                  {c.form.phone}
                </p>
                <a className="mt-1 inline-block text-lg font-semibold text-brand hover:text-brand-dark" href={company.phoneHref}>
                  {locale === "fi" ? company.phoneDisplay : company.phoneInternational}
                </a>
              </li>
              <li>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted">
                  {c.form.email}
                </p>
                <a className="mt-1 inline-block text-brand hover:text-brand-dark" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
              </li>
              <li className="text-sm text-muted">Y-tunnus {company.businessId}</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={company.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-sm bg-ink px-5 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-cream hover:bg-black"
              >
                {c.contact.mapCta}
              </a>
              <a
                href={company.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-sm border border-line px-5 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink hover:border-brand hover:text-brand"
              >
                Facebook
              </a>
            </div>
          </div>
          <ContactForm locale={locale} heading={c.contact.formTitle} />
        </div>
      </>
    );
  }

  if (page === "privacy" || page === "cookies") {
    const legal = page === "privacy" ? c.legal.privacy : c.legal.cookies;
    return (
      <article className="mx-auto max-w-3xl px-4 py-16 lg:px-6">
        <p className="text-xs uppercase tracking-[0.24em] text-muted">{legal.updated}</p>
        <h1 className="mt-3 font-display text-4xl tracking-[0.06em] sm:text-5xl">{legal.title}</h1>
        <div className="mt-10 space-y-8">
          {legal.blocks.map((block) => (
            <section key={block.title}>
              <h2 className="font-display text-2xl tracking-[0.06em]">{block.title}</h2>
              <p className="mt-2 leading-relaxed text-ink-soft">{block.body}</p>
            </section>
          ))}
        </div>
      </article>
    );
  }

  const service = c.services[page as keyof typeof c.services];
  if (!service) return null;

  return (
    <>
      <PageHero kicker={service.kicker} title={service.title} lead={service.lead} image={service.image} />
      <div className="mx-auto max-w-3xl px-4 py-16 lg:px-6">
        {service.sections.map((section) => (
          <section key={section.title} className="mb-12">
            <h2 className="font-display text-3xl tracking-[0.06em]">{section.title}</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">{section.body}</p>
            {section.items && (
              <ul className="mt-5 space-y-2">
                {section.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
      <QuoteBanner locale={locale} />
    </>
  );
}
