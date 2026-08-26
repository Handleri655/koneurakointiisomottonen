import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-xs uppercase tracking-[0.28em] text-brand">404</p>
      <h1 className="mt-3 font-display text-5xl tracking-[0.06em]">Sivua ei löytynyt</h1>
      <p className="mt-4 text-muted">Osoite on voinut muuttua. Palaa etusivulle tai vaihda kieltä.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="rounded-sm bg-brand px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white">
          Etusivulle
        </Link>
        <Link href="/en" className="rounded-sm border border-line px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em]">
          English home
        </Link>
      </div>
    </div>
  );
}
