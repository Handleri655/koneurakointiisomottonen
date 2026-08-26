"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { t } from "@/lib/content";
import { href } from "@/lib/routes";

export default function LocaleNotFound() {
  const pathname = usePathname();
  const locale = pathname.startsWith("/en") ? "en" : "fi";
  const c = t(locale);

  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-xs uppercase tracking-[0.28em] text-brand">404</p>
      <h1 className="mt-3 font-display text-5xl tracking-[0.06em]">{c.notFound.title}</h1>
      <p className="mt-4 text-muted">{c.notFound.body}</p>
      <Link
        href={href(locale, "home")}
        className="mt-8 inline-block rounded-sm bg-brand px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white"
      >
        {c.notFound.cta}
      </Link>
    </div>
  );
}
