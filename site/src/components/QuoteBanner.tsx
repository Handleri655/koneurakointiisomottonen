import Link from "next/link";
import type { Locale } from "@/lib/company";
import { t } from "@/lib/content";
import { href } from "@/lib/routes";
import { company } from "@/lib/company";

export function QuoteBanner({ locale }: { locale: Locale }) {
  const c = t(locale);
  return (
    <section className="bg-brand text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-10 lg:flex-row lg:items-center lg:px-6">
        <div>
          <h2 className="font-display text-3xl tracking-[0.06em] sm:text-4xl">{c.quoteBanner.title}</h2>
          <p className="mt-2 max-w-2xl text-white/90">{c.quoteBanner.body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={href(locale, "contact")}
            className="rounded-sm bg-ink px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-cream hover:bg-black"
          >
            {c.ctaQuote}
          </Link>
          <a
            href={company.phoneHref}
            className="rounded-sm border border-white/40 px-5 py-3 text-sm font-semibold uppercase tracking-[0.12em] hover:bg-white/10"
          >
            {c.ctaCall} {locale === "fi" ? company.phoneDisplay : company.phoneInternational}
          </a>
        </div>
      </div>
    </section>
  );
}
