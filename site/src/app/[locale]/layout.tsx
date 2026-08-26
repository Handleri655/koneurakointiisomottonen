import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SiteHeader } from "@/components/SiteHeader";
import { isLocale, locales } from "@/lib/company";
import { t } from "@/lib/content";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamic = "force-static";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:bg-brand focus:px-3 focus:py-2 focus:text-white"
      >
        {t(locale).skipToContent}
      </a>
      <ScrollProgress />
      <SiteHeader locale={locale} />
      <div className="flex min-h-full flex-col">
        <main id="content" className="flex-1 pt-[4.75rem]">
          {children}
        </main>
        <Footer locale={locale} />
      </div>
      <JsonLd locale={locale} />
    </>
  );
}
