import { company, type Locale } from "./company";
import type { PageId } from "./routes";

type NavItem = { page: PageId; label: string };

export type ServiceContent = {
  kicker: string;
  title: string;
  lead: string;
  image: string;
  sections: { title: string; body: string; items?: string[] }[];
  seoTitle: string;
  seoDescription: string;
};

type Copy = {
  meta: {
    siteTitle: string;
    defaultDescription: string;
  };
  nav: NavItem[];
  ctaQuote: string;
  ctaCall: string;
  languageLabel: string;
  languageName: string;
  otherLanguageName: string;
  skipToContent: string;
  home: {
    kicker: string;
    title: string;
    titleAccent: string;
    lead: string;
    secondary: string;
    stats: { value: string; label: string }[];
    servicesKicker: string;
    servicesTitle: string;
    servicesLead: string;
    whyKicker: string;
    whyTitle: string;
    whyBody: string;
    whyPoints: { title: string; body: string }[];
    stepsKicker: string;
    stepsTitle: string;
    steps: { title: string; body: string }[];
    galleryKicker: string;
    galleryTitle: string;
    galleryCta: string;
    areaKicker: string;
    areaTitle: string;
    areaBody: string;
    contactKicker: string;
    contactTitle: string;
    contactLead: string;
  };
  services: Record<"earthworks" | "earthmoving" | "transport" | "quarrying", ServiceContent>;
  gallery: {
    kicker: string;
    title: string;
    lead: string;
    seoTitle: string;
    seoDescription: string;
  };
  contact: {
    kicker: string;
    title: string;
    lead: string;
    detailsTitle: string;
    formTitle: string;
    mapCta: string;
    seoTitle: string;
    seoDescription: string;
  };
  form: {
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    phone: string;
    service: string;
    servicePlaceholder: string;
    message: string;
    messagePlaceholder: string;
    privacy: string;
    privacyLink: string;
    submit: string;
    sending: string;
    success: string;
    again: string;
    error: string;
    required: string;
  };
  legal: {
    privacy: {
      title: string;
      seoTitle: string;
      seoDescription: string;
      updated: string;
      blocks: { title: string; body: string }[];
    };
    cookies: {
      title: string;
      seoTitle: string;
      seoDescription: string;
      updated: string;
      blocks: { title: string; body: string }[];
    };
  };
  footer: {
    tagline: string;
    services: string;
    company: string;
    contact: string;
    rights: string;
  };
  quoteBanner: {
    title: string;
    body: string;
  };
  notFound: {
    title: string;
    body: string;
    cta: string;
  };
};

const fi: Copy = {
  meta: {
    siteTitle: "Koneurakointi ja kuljetus J. Isomöttönen Oy",
    defaultDescription:
      "Maanrakennus, maansiirto, louhinta, kiviainekset ja kuljetukset Perhosta koko Suomeen. Yli 20 vuoden kokemus ja kattava kalusto.",
  },
  nav: [
    { page: "home", label: "Etusivu" },
    { page: "earthworks", label: "Maanrakennus" },
    { page: "earthmoving", label: "Maansiirto ja kiviainekset" },
    { page: "transport", label: "Kuljetukset" },
    { page: "quarrying", label: "Louhinta" },
    { page: "gallery", label: "Galleria" },
    { page: "contact", label: "Yhteystiedot" },
  ],
  ctaQuote: "Pyydä tarjous",
  ctaCall: "Soita",
  languageLabel: "Kieli",
  languageName: "Suomi",
  otherLanguageName: "English",
  skipToContent: "Siirry sisältöön",
  home: {
    kicker: "Perho · Möttönen · Koko Suomi",
    title: "Maanrakennuksesta kuljetuksiin",
    titleAccent: "yhdestä paikasta",
    lead: "Teemme maanrakennus-, koneurakointi-, louhinta- ja maansiirtotyöt ammattitaidolla. Meiltä saat myös kiviainekset sekä rahti- ja kappaletavarakuljetukset.",
    secondary:
      "Kalustomme on kattava, joten urakka ei hajoa moneen toimijaan. Ota yhteyttä, kun suunnitelmat ovat valmiina — teemme kilpailukykyisen kokonaistarjouksen.",
    stats: [
      { value: "2003", label: "Aloitimme" },
      { value: "20+", label: "Vuotta kokemusta" },
      { value: "1", label: "Paikka kaikelle" },
      { value: "FI", label: "Toimialueena koko maa" },
    ],
    servicesKicker: "Palvelut",
    servicesTitle: "Neljä osa-aluetta, yksi urakoitsija",
    servicesLead:
      "Perustuksista kiviaineksiin ja työmaan kuljetuksiin. Kerro kohde, niin ehdotamme sopivan kokonaisuuden.",
    whyKicker: "Miksi me",
    whyTitle: "Paikallinen urakoitsija, valtakunnallinen ote",
    whyBody:
      "Kotipaikkamme on Möttönen, Keski-Pohjanmaan ja Keski-Suomen rajalla. Asiakkainamme on yrityksiä, kuntia ja yksityisiä — omakotitaloista julkisiin tontteihin.",
    whyPoints: [
      {
        title: "Kattava kalusto",
        body: "Kaivutyöt, louhinta, murskeet ja kuljetukset hoituvat saman katon alta. Sinun ei tarvitse ketjuttaa erillisiä urakoitsijoita.",
      },
      {
        title: "Kokonaistarjous",
        body: "Kun rakennussuunnitelmat ovat valmiit, saat meiltä selkeän tarjouksen työstä, aineksista ja toimituksista.",
      },
      {
        title: "Koko Suomen alue",
        body: "Lähialueen lisäksi liikumme tarvittaessa ympäri maan. Kuljetuksissa palvelemme myös ulkomaille.",
      },
    ],
    stepsKicker: "Näin etenemme",
    stepsTitle: "Tarjouspyynnöstä valmiiseen pohjaan",
    steps: [
      {
        title: "Ota yhteyttä",
        body: "Soita, lähetä sähköposti tai täytä lomake. Kerro kohde, aikataulu ja mitä tarvitaan.",
      },
      {
        title: "Käydään työ läpi",
        body: "Selvitämme määrät, kaluston ja mahdolliset kiviainestoimitukset. Vaativa maansiirto ei ole ongelma.",
      },
      {
        title: "Saat tarjouksen",
        body: "Annamme kilpailukykyisen kokonaistarjouksen. Tiedät mitä työ maksaa ennen kuin koneet liikkuvat.",
      },
      {
        title: "Toteutus",
        body: "Hoidamme urakan ammattitaidolla — perustuksista kuljetuksiin.",
      },
    ],
    galleryKicker: "Kalusto ja kohteet",
    galleryTitle: "Työtä maassa, kalliossa ja tiellä",
    galleryCta: "Avaa kuvagalleria",
    areaKicker: "Toimialue",
    areaTitle: "Keski-Pohjanmaalta koko Suomeen",
    areaBody:
      "Toimipisteemme on Taipaleentiellä Möttösessä. Sieltä käsin palvelemme Perhoa, Keski-Pohjanmaata ja tarvittaessa koko maata.",
    contactKicker: "Yhteys",
    contactTitle: "Kerro kohteesta — vastaamme nopeasti",
    contactLead: `Soita ${company.phoneDisplay} tai jätä tarjouspyyntö. Vastaamme arkisin yleensä saman päivän aikana.`,
  },
  services: {
    earthworks: {
      kicker: "Maanrakennus",
      title: "Maanrakentaminen ja maa-ainestoimitukset",
      lead: "Teemme maanrakennustyöt laidasta laitaan, pienistä pihatöistä isoihin kokonaisuuksiin. Käytössä on monipuolinen kalusto ja kokenut henkilökunta.",
      image: "/images/excavator-premium.jpg",
      sections: [
        {
          title: "Mitä teemme",
          body: "Hoidamme maanmuokkauksen niin, että seuraava työvaihe voi alkaa ajallaan. Tyypillisiä urakoita ovat:",
          items: [
            "Perustus- ja talonpohjatyöt",
            "Tienpohjat",
            "Ojien kaivuut ja salaojitukset",
            "Kunnallistekniikka",
            "Muut maanmuokkausurakat",
          ],
        },
        {
          title: "Maa-ainestoimitukset",
          body: "Toimitamme maa-aineksia omakotitaloihin, rivitaloihin, mökeille ja kerrostaloihin sekä kaupan ja julkishallinnon tonteille. Kuljetus hoituu omalla kalustolla.",
        },
      ],
      seoTitle: "Maanrakennus | Koneurakointi Isomöttönen, Perho",
      seoDescription:
        "Maanrakennustyöt Perhossa ja koko Suomessa: perustukset, ojitus, kunnallistekniikka, tienpohjat ja maa-ainestoimitukset.",
    },
    earthmoving: {
      kicker: "Maansiirto ja kiviainekset",
      title: "Louhinta, kaivinkonetyöt ja kiviainekset",
      lead: "Teemme louhinta- ja kaivinkonetyöt sekä muut koneurakointityöt pienissä ja suuremmissa kohteissa. Vaativakin maansiirto onnistuu. Toimialue kattaa koko Suomen.",
      image: "/images/drill-premium.jpg",
      sections: [
        {
          title: "Kiviainekset työmaalle asti",
          body: "Louhimme käyttökiveä, jolloin tuloksena on muun muassa kalliomursketta ja sepeliä. Saat kiviainekset myös kuljetettuna kohteeseen — pyydä tarjous.",
          items: ["Kalliomurske", "Sepeli", "Muut kiviainekset", "Toimitus työmaalle"],
        },
      ],
      seoTitle: "Maansiirto ja kiviainekset | Isomöttönen, Perho",
      seoDescription:
        "Maansiirtotyöt, kaivinkoneurakointi ja kiviainekset: kalliomurske, sepeli ja toimitus kohteeseen. Palvelemme koko Suomessa.",
    },
    transport: {
      kicker: "Kuljetukset",
      title: "Kuljetuspalvelut kaikkialle Suomeen",
      lead: "Maanrakennuksen ohella tarjoamme monipuoliset kuljetuspalvelut joka puolelle Suomea, tarvittaessa myös ulkomaille.",
      image: "/images/truck-premium.jpg",
      sections: [
        {
          title: "Mitä kuljetamme",
          body: "Toimitamme kivi- ja maa-aineksia, mutta kalustolla hoituvat myös raskaammat siirrot.",
          items: [
            "Kiviainestoimitukset",
            "Maa-ainestoimitukset",
            "Rahtikuljetukset",
            "Kappaletavarakuljetukset",
            "Elementtikuljetukset",
          ],
        },
      ],
      seoTitle: "Kuljetukset | Koneurakointi ja kuljetus J. Isomöttönen Oy",
      seoDescription:
        "Kiviaines-, maa-aines-, rahti-, kappaletavara- ja elementtikuljetukset koko Suomeen. Kysy tarjous Perhosta.",
    },
    quarrying: {
      kicker: "Louhinta",
      title: "Louhintapalvelut rakennusten pohjatöihin",
      lead: "Louhinta tarvitaan usein, kun kalliopinta on lähellä maan pintaa. Silloin perustukset, rakenteet ja kunnallistekniikan putket saadaan oikeaan korkoon.",
      image: "/images/quarry-premium.jpg",
      sections: [
        {
          title: "Ammattilaisen louhinta",
          body: "Kaikenlainen louhinta vaatii ammattilaisen. Hoidamme työn huolellisesti ja pyydettäessä osana laajempaa maanrakennusurakkaa. Toimimme koko Suomen alueella.",
        },
      ],
      seoTitle: "Louhinta | Koneurakointi Isomöttönen, Perho",
      seoDescription:
        "Louhintapalvelut rakennusten pohjatöihin ja kalliomurskeeseen. Ammattilaisen panos, tarjous puhelimitse tai lomakkeella.",
    },
  },
  gallery: {
    kicker: "Kuvagalleria",
    title: "Kalusto ja kohteet",
    lead: "Kuvia kalustostamme ja työmaista, joissa olemme olleet. Tutustu ja ota yhteyttä, kun tarvitset urakoitsijan.",
    seoTitle: "Kuvagalleria | Koneurakointi ja kuljetus J. Isomöttönen Oy",
    seoDescription:
      "Kuvia Koneurakointi ja kuljetus J. Isomöttönen Oy:n kalustosta ja kohteista Perhossa ja muualla Suomessa.",
  },
  contact: {
    kicker: "Yhteystiedot",
    title: "Ota yhteyttä",
    lead: "Tilaa maanrakennus, koneurakointi, maansiirtotyöt tai kuljetukset. Kerro kohde ja aikataulu — palaamme asiaan.",
    detailsTitle: "Toimipiste",
    formTitle: "Tarjouspyyntö",
    mapCta: "Avaa kartta",
    seoTitle: "Yhteystiedot | Koneurakointi ja kuljetus J. Isomöttönen Oy",
    seoDescription: `Yhteystiedot: ${company.address.street}, ${company.address.postalCode} ${company.address.city}. Puh. ${company.phoneDisplay}, ${company.email}.`,
  },
  form: {
    name: "Nimi",
    namePlaceholder: "Etunimi ja sukunimi",
    email: "Sähköposti",
    emailPlaceholder: "nimi@yritys.fi",
    phone: "Puhelin",
    service: "Palvelu",
    servicePlaceholder: "Valitse palvelu",
    message: "Viesti",
    messagePlaceholder: "Kerro kohde, aikataulu ja tarvittavat työt.",
    privacy: "Olen lukenut tietosuojaselosteen ja hyväksyn yhteystietojeni käsittelyn tarjouspyyntöä varten.",
    privacyLink: "tietosuojaselosteen",
    submit: "Lähetä tarjouspyyntö",
    sending: "Lähetetään…",
    success: "Kiitos. Viesti on lähetetty. Palaamme asiaan mahdollisimman pian.",
    again: "Lähetä toinen viesti",
    error: "Lähetys ei onnistunut. Soita tai lähetä sähköposti suoraan, niin hoidetaan asia.",
    required: "Täytä pakolliset kentät.",
  },
  legal: {
    privacy: {
      title: "Tietosuojaseloste",
      seoTitle: "Tietosuojaseloste | Koneurakointi Isomöttönen",
      seoDescription:
        "Rekisteriseloste ja tietosuoja: miten Koneurakointi ja kuljetus J. Isomöttönen Oy käsittelee yhteydenottolomakkeen tietoja.",
      updated: "Päivitetty 26.8.2026",
      blocks: [
        {
          title: "Rekisterinpitäjä",
          body: `${company.legalName}, Y-tunnus ${company.businessId}. ${company.address.street}, ${company.address.postalCode} ${company.address.city}. Sähköposti ${company.email}, puhelin ${company.phoneInternational}.`,
        },
        {
          title: "Mitä tietoja keräämme",
          body: "Yhteydenottolomakkeella kysymme nimeä, sähköpostia, puhelinnumeroa, valittua palvelua ja viestin sisältöä. Puhelin- ja sähköpostiyhteydenotoissa käsittelemme ne tiedot, jotka itse annat.",
        },
        {
          title: "Miksi käsittelemme tietoja",
          body: "Tietoja käytetään tarjouspyyntöjen, tilausten ja asiakasviestinnän hoitamiseen. Oikeusperuste on sopimuksen täytäntöönpano tai sen valmistelu sekä oikeutettu etu vastata yhteydenottoihin.",
        },
        {
          title: "Säilytys ja luovutus",
          body: "Tietoja säilytetään vain niin kauan kuin tarjouspyynnön tai asiakassuhteen hoitaminen vaatii. Emme myy tietoja. Lomakkeen viesti toimitetaan yrityksen sähköpostiin. Palveluntarjoajat (esimerkiksi sähköposti ja verkkohotelli) voivat käsitellä tietoja toimeksiannostamme EU:n tietosuoja-asetuksen mukaisesti.",
        },
        {
          title: "Oikeutesi",
          body: "Sinulla on oikeus pyytää pääsy tietoihin, niiden oikaisua tai poistoa sekä vastustaa käsittelyä. Voit myös tehdä valituksen tietosuojavaltuutetulle (tietosuoja.fi). Yhteydenotot tietosuoja-asioissa: " + company.email + ".",
        },
      ],
    },
    cookies: {
      title: "Tietoa evästeistä",
      seoTitle: "Evästeet | Koneurakointi Isomöttönen",
      seoDescription: "Tiedot verkkosivuston evästeistä. Sivusto ei käytä seurantaan tai markkinointiin tarkoitettuja evästeitä.",
      updated: "Päivitetty 26.8.2026",
      blocks: [
        {
          title: "Vain välttämättömät toiminnot",
          body: "Tämä sivusto ei käytä analytiikka- tai markkinointievästeitä. Emme aseta kolmansien osapuolten seurantakoodeja. Sivuston tekninen toiminta ei edellytä evästeiden hyväksymistä.",
        },
        {
          title: "Ulkoiset linkit",
          body: "Karttalinkki avaa Googlen karttapalvelun ja Facebook-linkki Metan palvelun. Näiden palveluiden evästeisiin sovelletaan kyseisten yhtiöiden omia ehtoja, kun siirryt pois sivustoltamme.",
        },
      ],
    },
  },
  footer: {
    tagline: "Maanrakennus, kiviainekset ja kuljetukset Perhosta koko Suomeen.",
    services: "Palvelut",
    company: "Yritys",
    contact: "Yhteys",
    rights: `© ${new Date().getFullYear()} ${company.legalName}. Kaikki oikeudet pidätetään.`,
  },
  quoteBanner: {
    title: "Pyydä kokonaistarjous, kun suunnitelmat ovat valmiit",
    body: `Jätä tarjouspyyntö lomakkeella tai soita ${company.phoneDisplay}.`,
  },
  notFound: {
    title: "Sivua ei löytynyt",
    body: "Osoite on voinut muuttua. Palaa etusivulle tai valitse palvelu valikosta.",
    cta: "Etusivulle",
  },
};

const en: Copy = {
  meta: {
    siteTitle: "Koneurakointi ja kuljetus J. Isomöttönen Oy",
    defaultDescription:
      "Earthworks, earthmoving, quarrying, aggregates and transport from Perho across Finland. More than 20 years of experience and a comprehensive fleet.",
  },
  nav: [
    { page: "home", label: "Home" },
    { page: "earthworks", label: "Earthworks" },
    { page: "earthmoving", label: "Earthmoving and aggregates" },
    { page: "transport", label: "Transport" },
    { page: "quarrying", label: "Quarrying" },
    { page: "gallery", label: "Gallery" },
    { page: "contact", label: "Contact" },
  ],
  ctaQuote: "Request a quote",
  ctaCall: "Call",
  languageLabel: "Language",
  languageName: "English",
  otherLanguageName: "Suomi",
  skipToContent: "Skip to content",
  home: {
    kicker: "Perho · Möttönen · All of Finland",
    title: "Earthworks to haulage",
    titleAccent: "from one contractor",
    lead: "We carry out earthworks, machinery contracting, quarrying and earthmoving to a professional standard. You can also order aggregates and freight or general cargo transport from us.",
    secondary:
      "Our fleet is comprehensive, so the job does not split across many contractors. Contact us when your plans are ready — we will give a competitive combined offer.",
    stats: [
      { value: "2003", label: "Established" },
      { value: "20+", label: "Years of experience" },
      { value: "1", label: "Place for everything" },
      { value: "FI", label: "Nationwide coverage" },
    ],
    servicesKicker: "Services",
    servicesTitle: "Four trades, one contractor",
    servicesLead:
      "From foundations and crushed stone to site haulage. Tell us about the site and we will propose a suitable package.",
    whyKicker: "Why us",
    whyTitle: "Local contractor, nationwide reach",
    whyBody:
      "We are based in Möttönen, on the border of Central Ostrobothnia and Central Finland. Our customers include companies, municipalities and private clients — from detached houses to public sites.",
    whyPoints: [
      {
        title: "A complete fleet",
        body: "Excavation, quarrying, aggregates and transport under one roof. You do not need to chain separate contractors.",
      },
      {
        title: "A combined offer",
        body: "When the building plans are ready, you get a clear quote for the work, materials and deliveries.",
      },
      {
        title: "All of Finland",
        body: "In addition to the local area we operate nationwide when needed. Transport can also run abroad.",
      },
    ],
    stepsKicker: "How we work",
    stepsTitle: "From enquiry to a finished base",
    steps: [
      {
        title: "Get in touch",
        body: "Call, email or use the form. Tell us the site, schedule and what you need.",
      },
      {
        title: "We review the job",
        body: "We check quantities, machinery and possible aggregate deliveries. Demanding earthmoving is not a problem.",
      },
      {
        title: "You get a quote",
        body: "We give a competitive combined offer. You know the cost before the machines move.",
      },
      {
        title: "We deliver",
        body: "We carry out the contract professionally — from foundations to transport.",
      },
    ],
    galleryKicker: "Fleet and sites",
    galleryTitle: "Work in soil, rock and on the road",
    galleryCta: "Open the gallery",
    areaKicker: "Coverage",
    areaTitle: "From Central Ostrobothnia across Finland",
    areaBody:
      "Our yard is on Taipaleentie in Möttönen. From there we serve Perho, Central Ostrobothnia and, when needed, the whole country.",
    contactKicker: "Contact",
    contactTitle: "Tell us about the site — we will reply promptly",
    contactLead: `Call ${company.phoneInternational} or leave a quote request. On weekdays we usually reply the same day.`,
  },
  services: {
    earthworks: {
      kicker: "Earthworks",
      title: "Earthworks and soil deliveries",
      lead: "We carry out earthworks of every size, from small yard jobs to large contracts. We have versatile machinery and experienced staff.",
      image: "/images/excavator-premium.jpg",
      sections: [
        {
          title: "What we do",
          body: "We shape the ground so the next trade can start on time. Typical jobs include:",
          items: [
            "Foundation and house-base works",
            "Road bases",
            "Ditching and French drains",
            "Municipal engineering",
            "Other ground-shaping contracts",
          ],
        },
        {
          title: "Soil deliveries",
          body: "You can order soil for detached houses, row houses, cottages and apartment buildings as well as commercial and public sites. Delivery is handled with our own fleet.",
        },
      ],
      seoTitle: "Earthworks | Koneurakointi Isomöttönen, Perho",
      seoDescription:
        "Earthworks in Perho and across Finland: foundations, drainage, municipal engineering, road bases and soil deliveries.",
    },
    earthmoving: {
      kicker: "Earthmoving and aggregates",
      title: "Quarrying, excavation and crushed stone",
      lead: "We carry out quarrying, excavator work and other machinery contracting on small and larger sites. Demanding earthmoving is part of the job. We operate throughout Finland.",
      image: "/images/drill-premium.jpg",
      sections: [
        {
          title: "Aggregates to the site",
          body: "We quarry usable rock, producing crushed rock and gravel among other products. We can also deliver aggregates to the destination — ask for a quote.",
          items: ["Crushed rock", "Gravel", "Other aggregates", "Delivery to site"],
        },
      ],
      seoTitle: "Earthmoving and aggregates | Isomöttönen, Perho",
      seoDescription:
        "Earthmoving, excavator contracting and aggregates: crushed rock, gravel and delivery to site. We serve the whole of Finland.",
    },
    transport: {
      kicker: "Transport",
      title: "Haulage to every part of Finland",
      lead: "Alongside earthworks we offer versatile transport across Finland and, when needed, abroad.",
      image: "/images/truck-premium.jpg",
      sections: [
        {
          title: "What we haul",
          body: "We deliver stone and soil materials, and the fleet also handles heavier moves.",
          items: [
            "Aggregate deliveries",
            "Soil deliveries",
            "Freight transport",
            "General cargo",
            "Building-element transport",
          ],
        },
      ],
      seoTitle: "Transport | Koneurakointi ja kuljetus J. Isomöttönen Oy",
      seoDescription:
        "Aggregate, soil, freight, cargo and element transport across Finland. Request a quote from Perho.",
    },
    quarrying: {
      kicker: "Quarrying",
      title: "Quarrying for building foundations",
      lead: "Quarrying is often needed when bedrock is close to the surface, so foundations, structures and municipal pipes can be placed at the right level.",
      image: "/images/quarry-premium.jpg",
      sections: [
        {
          title: "Professional blasting and excavation",
          body: "All quarrying requires a professional. We carry out the work carefully and, on request, as part of a wider earthworks contract. We operate throughout Finland.",
        },
      ],
      seoTitle: "Quarrying | Koneurakointi Isomöttönen, Perho",
      seoDescription:
        "Quarrying for building foundations and crushed rock. Professional work, quotes by phone or form.",
    },
  },
  gallery: {
    kicker: "Gallery",
    title: "Fleet and sites",
    lead: "Photos of our machinery and jobs. Have a look and contact us when you need a contractor.",
    seoTitle: "Gallery | Koneurakointi ja kuljetus J. Isomöttönen Oy",
    seoDescription:
      "Photos of the fleet and sites of Koneurakointi ja kuljetus J. Isomöttönen Oy in Perho and elsewhere in Finland.",
  },
  contact: {
    kicker: "Contact",
    title: "Get in touch",
    lead: "Order earthworks, machinery contracting, earthmoving or transport. Tell us the site and schedule — we will come back to you.",
    detailsTitle: "Yard",
    formTitle: "Quote request",
    mapCta: "Open map",
    seoTitle: "Contact | Koneurakointi ja kuljetus J. Isomöttönen Oy",
    seoDescription: `Contact: ${company.address.street}, ${company.address.postalCode} ${company.address.city}, Finland. Tel. ${company.phoneInternational}, ${company.email}.`,
  },
  form: {
    name: "Name",
    namePlaceholder: "First and last name",
    email: "Email",
    emailPlaceholder: "name@company.com",
    phone: "Phone",
    service: "Service",
    servicePlaceholder: "Select a service",
    message: "Message",
    messagePlaceholder: "Tell us the site, schedule and the work you need.",
    privacy: "I have read the privacy notice and accept the processing of my contact details for this enquiry.",
    privacyLink: "privacy notice",
    submit: "Send request",
    sending: "Sending…",
    success: "Thank you. Your message has been sent. We will get back to you as soon as we can.",
    again: "Send another message",
    error: "Sending failed. Please call or email us directly and we will take it from there.",
    required: "Please fill in the required fields.",
  },
  legal: {
    privacy: {
      title: "Privacy notice",
      seoTitle: "Privacy notice | Koneurakointi Isomöttönen",
      seoDescription:
        "How Koneurakointi ja kuljetus J. Isomöttönen Oy processes contact-form data.",
      updated: "Updated 26 August 2026",
      blocks: [
        {
          title: "Controller",
          body: `${company.legalName}, Business ID ${company.businessId}. ${company.address.street}, ${company.address.postalCode} ${company.address.city}, Finland. Email ${company.email}, phone ${company.phoneInternational}.`,
        },
        {
          title: "What we collect",
          body: "The contact form asks for your name, email, phone number, selected service and message. For phone and email enquiries we process the information you provide.",
        },
        {
          title: "Why we process data",
          body: "We use the data to handle quotes, orders and customer communication. The legal basis is taking steps prior to a contract, performing a contract, or our legitimate interest in answering enquiries.",
        },
        {
          title: "Retention and sharing",
          body: "We keep data only as long as needed to handle the enquiry or customer relationship. We do not sell data. Form messages are delivered to the company email. Service providers (for example email and hosting) may process data on our behalf in line with the GDPR.",
        },
        {
          title: "Your rights",
          body: "You may request access, rectification or erasure, and object to processing. You may also lodge a complaint with the Office of the Data Protection Ombudsman (tietosuoja.fi). Privacy requests: " + company.email + ".",
        },
      ],
    },
    cookies: {
      title: "Cookies",
      seoTitle: "Cookies | Koneurakointi Isomöttönen",
      seoDescription: "Cookie information. This site does not use tracking or marketing cookies.",
      updated: "Updated 26 August 2026",
      blocks: [
        {
          title: "Essential operation only",
          body: "This site does not use analytics or marketing cookies. We do not place third-party tracking scripts. You do not need to accept cookies for the site to work.",
        },
        {
          title: "External links",
          body: "The map link opens Google Maps and the Facebook link opens Meta. Their cookies are governed by those companies’ own policies once you leave our site.",
        },
      ],
    },
  },
  footer: {
    tagline: "Earthworks, aggregates and transport from Perho across Finland.",
    services: "Services",
    company: "Company",
    contact: "Contact",
    rights: `© ${new Date().getFullYear()} ${company.legalName}. All rights reserved.`,
  },
  quoteBanner: {
    title: "Ask for a combined offer when your plans are ready",
    body: `Send a request with the form or call ${company.phoneInternational}.`,
  },
  notFound: {
    title: "Page not found",
    body: "The address may have changed. Return home or choose a service from the menu.",
    cta: "Back to home",
  },
};

export const copy: Record<Locale, Copy> = { fi, en };

export function t(locale: Locale) {
  return copy[locale];
}
