import { company } from "@/lib/company";
import type { Locale } from "@/lib/company";
import { t } from "@/lib/content";

export function JsonLd({ locale }: { locale: Locale }) {
  const c = t(locale);
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: company.legalName,
    url: company.website,
    telephone: company.phoneInternational,
    email: company.email,
    foundingDate: String(company.foundedYear),
    vatID: company.businessId,
    image: `${company.website}/images/hero-premium.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      postalCode: company.address.postalCode,
      addressLocality: company.address.city,
      addressRegion: company.address.region,
      addressCountry: "FI",
    },
    areaServed: "FI",
    sameAs: [company.facebook],
    description: c.meta.defaultDescription,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
