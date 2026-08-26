import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerPage } from "@/components/InnerPage";
import { isLocale, locales } from "@/lib/company";
import { t } from "@/lib/content";
import { paths, slugToPage, type PageId } from "@/lib/routes";

export const dynamicParams = false;
export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    Object.keys(slugToPage[locale]).map((slug) => ({ locale, slug })),
  );
}

function metaFor(page: PageId, locale: "fi" | "en") {
  const c = t(locale);
  if (page === "gallery") return { title: c.gallery.seoTitle, description: c.gallery.seoDescription };
  if (page === "contact") return { title: c.contact.seoTitle, description: c.contact.seoDescription };
  if (page === "privacy") return { title: c.legal.privacy.seoTitle, description: c.legal.privacy.seoDescription };
  if (page === "cookies") return { title: c.legal.cookies.seoTitle, description: c.legal.cookies.seoDescription };
  const service = c.services[page as keyof typeof c.services];
  return { title: service.seoTitle, description: service.seoDescription };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const page = slugToPage[locale][slug];
  if (!page) return {};
  const meta = metaFor(page, locale);
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: {
      canonical: paths[page][locale],
      languages: {
        fi: paths[page].fi,
        en: paths[page].en,
        "x-default": paths[page].fi,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: paths[page][locale],
      locale: locale === "fi" ? "fi_FI" : "en_GB",
      type: "website",
      images: ["/images/hero-premium.jpg"],
    },
  };
}

export default async function SlugPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const page = slugToPage[locale][slug];
  if (!page) notFound();
  return <InnerPage locale={locale} page={page} />;
}
