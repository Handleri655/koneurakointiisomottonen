import Link from "next/link";
import { company, type Locale } from "@/lib/company";
import { t } from "@/lib/content";
import { href, servicePages } from "@/lib/routes";
import { CheckeredBar } from "./CheckeredBar";
import { Logo } from "./Logo";

export function Footer({ locale }: { locale: Locale }) {
  const c = t(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="noise-dark text-cream">
      <CheckeredBar />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-12 lg:px-6">
        <div className="lg:col-span-5">
          <Logo locale={locale} />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-sand">{c.footer.tagline}</p>
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-muted">
            Y-tunnus {company.businessId}
          </p>
        </div>
        <div className="lg:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-sand">
            {c.footer.services}
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {servicePages.map((page) => {
              const item = c.nav.find((n) => n.page === page);
              return (
                <li key={page}>
                  <Link href={href(locale, page)} className="text-cream/90 hover:text-white">
                    {item?.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-sand">
            {c.footer.company}
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href={href(locale, "gallery")} className="hover:text-white">
                {c.nav.find((n) => n.page === "gallery")?.label}
              </Link>
            </li>
            <li>
              <Link href={href(locale, "contact")} className="hover:text-white">
                {c.nav.find((n) => n.page === "contact")?.label}
              </Link>
            </li>
            <li>
              <Link href={href(locale, "privacy")} className="hover:text-white">
                {c.legal.privacy.title}
              </Link>
            </li>
            <li>
              <Link href={href(locale, "cookies")} className="hover:text-white">
                {c.legal.cookies.title}
              </Link>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-sand">
            {c.footer.contact}
          </h2>
          <address className="mt-4 not-italic text-sm leading-relaxed text-cream/90">
            {company.legalName}
            <br />
            {company.address.street}
            <br />
            {company.address.postalCode} {company.address.city}
            <br />
            <a className="mt-3 inline-block hover:text-white" href={company.phoneHref}>
              {locale === "fi" ? company.phoneDisplay : company.phoneInternational}
            </a>
            <br />
            <a className="hover:text-white" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-sand/80 lg:px-6">
        {c.footer.rights.replace(String(new Date().getFullYear()), String(year))}
      </div>
    </footer>
  );
}
