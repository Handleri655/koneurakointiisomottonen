import type { Locale } from "./company";

export type PageId =
  | "home"
  | "earthworks"
  | "earthmoving"
  | "transport"
  | "quarrying"
  | "gallery"
  | "contact"
  | "privacy"
  | "cookies";

export const paths: Record<PageId, Record<Locale, string>> = {
  home: { fi: "/", en: "/en" },
  earthworks: { fi: "/maanrakennus", en: "/en/earthworks" },
  earthmoving: { fi: "/maansiirto", en: "/en/earthmoving" },
  transport: { fi: "/kuljetukset", en: "/en/transport" },
  quarrying: { fi: "/louhinta", en: "/en/quarrying" },
  gallery: { fi: "/galleria", en: "/en/gallery" },
  contact: { fi: "/yhteystiedot", en: "/en/contact" },
  privacy: { fi: "/tietosuoja", en: "/en/privacy" },
  cookies: { fi: "/evasteet", en: "/en/cookies" },
};

export const slugToPage: Record<Locale, Record<string, PageId>> = {
  fi: {
    maanrakennus: "earthworks",
    maansiirto: "earthmoving",
    kuljetukset: "transport",
    louhinta: "quarrying",
    galleria: "gallery",
    yhteystiedot: "contact",
    tietosuoja: "privacy",
    evasteet: "cookies",
  },
  en: {
    earthworks: "earthworks",
    earthmoving: "earthmoving",
    transport: "transport",
    quarrying: "quarrying",
    gallery: "gallery",
    contact: "contact",
    privacy: "privacy",
    cookies: "cookies",
  },
};

export const servicePages: PageId[] = [
  "earthworks",
  "earthmoving",
  "transport",
  "quarrying",
];

export function href(locale: Locale, page: PageId) {
  return paths[page][locale];
}

export function localeHome(locale: Locale) {
  return paths.home[locale];
}

export function switchLocalePath(currentLocale: Locale, page: PageId) {
  const next: Locale = currentLocale === "fi" ? "en" : "fi";
  return paths[page][next];
}
