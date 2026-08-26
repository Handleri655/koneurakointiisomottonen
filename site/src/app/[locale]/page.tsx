import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/HomePage";
import { isLocale } from "@/lib/company";
import { t } from "@/lib/content";
import { paths } from "@/lib/routes";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = t(locale);
  return {
    title: { absolute: `${c.home.title} ${c.home.titleAccent} | ${c.meta.siteTitle}` },
    description: c.meta.defaultDescription,
    alternates: {
      canonical: paths.home[locale],
      languages: {
        fi: paths.home.fi,
        en: paths.home.en,
        "x-default": paths.home.fi,
      },
    },
    openGraph: {
      title: c.meta.siteTitle,
      description: c.meta.defaultDescription,
      url: paths.home[locale],
      locale: locale === "fi" ? "fi_FI" : "en_GB",
      type: "website",
      images: ["/images/hero-premium.jpg"],
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <HomePage locale={locale} />;
}
