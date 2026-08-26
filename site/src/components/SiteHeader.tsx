"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type { Locale } from "@/lib/company";
import { slugToPage, type PageId } from "@/lib/routes";
import { Header } from "./Header";

function pageFromPath(pathname: string, locale: Locale): PageId {
  if (locale === "en") {
    const slug = pathname.replace(/^\/en\/?/, "");
    if (!slug) return "home";
    return slugToPage.en[slug] ?? "home";
  }
  const slug = pathname.replace(/^\//, "");
  if (!slug) return "home";
  return slugToPage.fi[slug] ?? "home";
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const page = pageFromPath(pathname, locale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return <Header locale={locale} page={page} />;
}
