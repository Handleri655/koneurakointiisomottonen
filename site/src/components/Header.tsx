"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { company, type Locale } from "@/lib/company";
import { t } from "@/lib/content";
import { href, type PageId } from "@/lib/routes";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";

export function Header({ locale, page }: { locale: Locale; page: PageId }) {
  const c = t(locale);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const phone = locale === "fi" ? company.phoneDisplay : company.phoneInternational;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open || page === "privacy" || page === "cookies"
          ? "border-b border-white/10 bg-ink/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 lg:px-6">
        <Link href={href(locale, "home")} className="shrink-0" onClick={() => setOpen(false)}>
          <Logo locale={locale} compact={scrolled} />
        </Link>

        <nav className="hidden items-center gap-4 xl:flex" aria-label="Primary">
          {c.nav.map((item) => (
            <Link
              key={item.page}
              href={href(locale, item.page)}
              className={`whitespace-nowrap text-[0.72rem] font-semibold uppercase tracking-[0.12em] transition-colors ${
                page === item.page ? "text-cream" : "text-sand/80 hover:text-cream"
              }`}
            >
              {item.page === "earthmoving"
                ? locale === "fi"
                  ? "Maansiirto"
                  : "Earthmoving"
                : item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <LanguageSwitch locale={locale} page={page} group="header" />
          <a
            href={company.phoneHref}
            className="hidden shrink-0 whitespace-nowrap rounded-sm bg-brand px-3 py-2 text-[0.78rem] font-semibold tracking-wide text-white hover:bg-brand-dark md:inline"
          >
            {phone}
          </a>
          <button
            type="button"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-sm border border-sand/30 text-cream xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close" : "Menu"}</span>
            <span className="flex flex-col gap-1.5" aria-hidden>
              <span className={`block h-[2px] w-5 bg-cream transition ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`block h-[2px] w-5 bg-cream transition ${open ? "opacity-0" : ""}`} />
              <span className={`block h-[2px] w-5 bg-cream transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-white/10 bg-ink px-4 py-6 xl:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {c.nav.map((item) => (
              <Link
                key={item.page}
                href={href(locale, item.page)}
                className="font-display text-2xl tracking-[0.08em] text-cream"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <a href={company.phoneHref} className="rounded-sm bg-brand px-4 py-3 text-center font-semibold text-white">
              {c.ctaCall} {phone}
            </a>
            <Link
              href={href(locale, "contact")}
              className="rounded-sm border border-sand/40 px-4 py-3 text-center text-cream"
              onClick={() => setOpen(false)}
            >
              {c.ctaQuote}
            </Link>
            <div className="flex justify-center">
              <LanguageSwitch
                locale={locale}
                page={page}
                group="menu"
                onNavigate={() => setOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
