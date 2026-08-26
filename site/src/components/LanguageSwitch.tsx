"use client";

import Link from "next/link";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/lib/company";
import { paths, type PageId } from "@/lib/routes";

export function LanguageSwitch({
  locale,
  page,
  group = "header",
  onNavigate,
}: {
  locale: Locale;
  page: PageId;
  group?: string;
  onNavigate?: () => void;
}) {
  const reduce = useReducedMotion();

  return (
    <LayoutGroup id={`language-${group}`}>
      <motion.div
        className="relative flex items-center rounded-full border border-white/25 bg-white/5 p-[3px]"
        whileHover={reduce ? undefined : { scale: 1.08 }}
        whileTap={reduce ? undefined : { scale: 0.92 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        aria-label="Language"
      >
        <LangOption
          href={paths[page].fi}
          active={locale === "fi"}
          label="FI"
          lang="fi"
          pillId={`lang-pill-${group}`}
          reduce={Boolean(reduce)}
          onNavigate={onNavigate}
        />
        <LangOption
          href={paths[page].en}
          active={locale === "en"}
          label="EN"
          lang="en"
          pillId={`lang-pill-${group}`}
          reduce={Boolean(reduce)}
          onNavigate={onNavigate}
        />
      </motion.div>
    </LayoutGroup>
  );
}

function LangOption({
  href,
  active,
  label,
  lang,
  pillId,
  reduce,
  onNavigate,
}: {
  href: string;
  active: boolean;
  label: string;
  lang: string;
  pillId: string;
  reduce: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      hrefLang={lang}
      onClick={onNavigate}
      className={`relative z-10 rounded-full px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.16em] ${
        active ? "text-ink" : "text-sand hover:text-cream"
      }`}
      aria-current={active ? "true" : undefined}
    >
      {active && !reduce && (
        <motion.span
          layoutId={pillId}
          className="absolute inset-0 rounded-full bg-cream"
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}
      {active && reduce && <span className="absolute inset-0 rounded-full bg-cream" />}
      <span className="relative z-10">{label}</span>
    </Link>
  );
}
