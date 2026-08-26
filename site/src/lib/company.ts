export const company = {
  legalName: "Koneurakointi ja kuljetus J. Isomöttönen Oy",
  shortName: "Isomöttönen",
  foundedYear: 2003,
  businessId: "1820854-7",
  address: {
    street: "Taipaleentie 140",
    postalCode: "69980",
    city: "Möttönen",
    municipality: "Perho",
    region: "Keski-Pohjanmaa",
    country: "Suomi",
    countryEn: "Finland",
  },
  phoneDisplay: "0400 796 999",
  phoneInternational: "+358 400 796 999",
  phoneHref: "tel:+358400796999",
  email: "j.isomottonen@gmail.com",
  facebook: "https://www.facebook.com/Koneurakointiisomottonen/",
  website: "https://www.koneurakointiisomottonen.com",
  mapsQuery: "Taipaleentie 140, 69980 Möttönen",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Taipaleentie+140+69980+M%C3%B6tt%C3%B6nen",
} as const;

export type Locale = "fi" | "en";

export const locales: Locale[] = ["fi", "en"];

export function isLocale(value: string): value is Locale {
  return value === "fi" || value === "en";
}
