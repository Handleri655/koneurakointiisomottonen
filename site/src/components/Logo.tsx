import type { Locale } from "@/lib/company";

export function Logo({
  locale,
  compact = false,
}: {
  locale: Locale;
  compact?: boolean;
}) {
  return (
    <span className="flex items-center gap-3">
      <span
        className="grid h-10 w-10 shrink-0 place-items-center rounded-sm bg-brand text-white shadow-[2px_2px_0_0_rgba(0,0,0,0.25)]"
        aria-hidden
      >
        <span className="font-display text-lg leading-none tracking-tight">JI</span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] tracking-[0.14em] text-cream">
          ISOMÖTTÖNEN
        </span>
        {!compact && (
          <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-sand">
            {locale === "fi" ? "Koneurakointi ja kuljetus" : "Earthworks and transport"}
          </span>
        )}
      </span>
    </span>
  );
}
