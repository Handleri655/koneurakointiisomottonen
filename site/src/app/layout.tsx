import type { Metadata } from "next";
import { Barlow_Condensed, Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import { PageTransitionProvider } from "@/components/PageTransition";
import { company } from "@/lib/company";
import "./globals.css";

const display = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const serif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const body = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(company.website),
  title: {
    default: company.legalName,
    template: `%s | ${company.shortName}`,
  },
  description:
    "Maanrakennus, maansiirto, louhinta, kiviainekset ja kuljetukset Perhosta koko Suomeen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fi"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${serif.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream font-sans text-ink">
        <PageTransitionProvider>{children}</PageTransitionProvider>
      </body>
    </html>
  );
}
