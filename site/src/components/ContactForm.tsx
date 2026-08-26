"use client";

import Link from "next/link";
import { FormEvent, type ReactNode, useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/lib/company";
import { t } from "@/lib/content";
import { href, servicePages } from "@/lib/routes";

type Status = "idle" | "sending" | "success" | "error";

const control =
  "w-full rounded-sm border border-line bg-cream/80 px-3.5 py-3 text-[0.95rem] text-ink outline-none transition placeholder:text-muted/70 hover:border-sand focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20";

export function ContactForm({
  locale,
  heading,
}: {
  locale: Locale;
  heading?: string;
}) {
  const c = t(locale);
  const reduce = useReducedMotion();
  const uid = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [service, setService] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (String(data.get("company_website") || "").length > 0) {
      setStatus("success");
      return;
    }

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const selectedService = String(data.get("service") || "").trim();
    const body = String(data.get("message") || "").trim();
    const privacy = data.get("privacy") === "on";

    if (!name || !email || !body || !privacy) {
      setStatus("error");
      setMessage(c.form.required);
      return;
    }

    setStatus("sending");
    setMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          service: selectedService,
          message: body,
          locale,
        }),
      });
      if (!res.ok) throw new Error("fail");
      setStatus("success");
      form.reset();
      setService("");
    } catch {
      setStatus("error");
      setMessage(c.form.error);
    }
  }

  const [privacyStart, privacyEnd] = c.form.privacy.split(c.form.privacyLink);

  return (
    <div className="relative overflow-hidden rounded-sm border border-line bg-paper shadow-[0_24px_60px_-28px_rgba(20,17,14,0.45)]">
      <span className="absolute inset-x-0 top-0 h-[3px] bg-brand" aria-hidden />
      <div className="px-5 py-6 sm:px-8 sm:py-8">
        {heading ? (
          <h2 className="mb-7 font-display text-3xl tracking-[0.06em]">{heading}</h2>
        ) : null}

        {status === "success" ? (
          <div className="flex flex-col items-start gap-4 py-4" role="status">
            <span className="grid h-12 w-12 place-items-center rounded-sm bg-brand text-white">
              <CheckIcon />
            </span>
            <p className="max-w-md text-lg leading-relaxed text-ink-soft">{c.form.success}</p>
            <button
              type="button"
              className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-brand underline decoration-brand/40 underline-offset-4 hover:text-brand-dark"
              onClick={() => {
                setStatus("idle");
                setMessage("");
              }}
            >
              {c.form.again}
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-5" noValidate>
            <div className="hidden" aria-hidden>
              <label>
                Website
                <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            {status === "error" && message ? (
              <p
                className="rounded-sm border border-brand/25 bg-brand/10 px-4 py-3 text-sm text-brand-dark"
                role="alert"
              >
                {message}
              </p>
            ) : null}

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={c.form.name} htmlFor={`${uid}-name`} required>
                <input
                  id={`${uid}-name`}
                  className={control}
                  name="name"
                  required
                  autoComplete="name"
                  placeholder={c.form.namePlaceholder}
                />
              </Field>
              <Field label={c.form.email} htmlFor={`${uid}-email`} required>
                <input
                  id={`${uid}-email`}
                  className={control}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={c.form.emailPlaceholder}
                />
              </Field>
              <Field label={c.form.phone} htmlFor={`${uid}-phone`}>
                <input
                  id={`${uid}-phone`}
                  className={control}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder={locale === "fi" ? "0400 000 000" : "+358 400 000 000"}
                />
              </Field>
              <Field label={c.form.service} htmlFor={`${uid}-service`}>
                <div className="relative">
                  <select
                    id={`${uid}-service`}
                    className={`${control} appearance-none pr-10 ${service ? "text-ink" : "text-muted"}`}
                    name="service"
                    value={service}
                    onChange={(event) => setService(event.target.value)}
                  >
                    <option value="">{c.form.servicePlaceholder}</option>
                    {servicePages.map((page) => {
                      const item = c.nav.find((n) => n.page === page);
                      return (
                        <option key={page} value={item?.label}>
                          {item?.label}
                        </option>
                      );
                    })}
                  </select>
                  <ChevronIcon />
                </div>
              </Field>
            </div>

            <Field label={c.form.message} htmlFor={`${uid}-message`} required>
              <textarea
                id={`${uid}-message`}
                className={`${control} min-h-36 resize-y`}
                name="message"
                required
                placeholder={c.form.messagePlaceholder}
              />
            </Field>

            <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-soft">
              <input
                className="peer sr-only"
                type="checkbox"
                name="privacy"
                required
              />
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-sm border border-line bg-cream transition after:mb-0.5 after:block after:h-2 after:w-[6px] after:rotate-45 after:border-r-2 after:border-b-2 after:border-white after:opacity-0 peer-checked:border-brand peer-checked:bg-brand peer-checked:after:opacity-100 peer-focus-visible:ring-2 peer-focus-visible:ring-brand/40" />
              <span>
                {privacyStart}
                <Link
                  className="font-medium text-ink underline decoration-brand underline-offset-2 hover:text-brand"
                  href={href(locale, "privacy")}
                >
                  {c.form.privacyLink}
                </Link>
                {privacyEnd}
              </span>
            </label>

            <motion.button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex w-full items-center justify-center gap-3 rounded-sm bg-brand px-6 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-white hover:bg-brand-dark disabled:opacity-70"
              whileHover={reduce || status === "sending" ? undefined : { scale: 1.015 }}
              whileTap={reduce || status === "sending" ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              {status === "sending" ? (
                <>
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  {c.form.sending}
                </>
              ) : (
                <>
                  {c.form.submit}
                  <span aria-hidden>→</span>
                </>
              )}
            </motion.button>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="block">
      <label
        htmlFor={htmlFor}
        className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted"
      >
        {label}
        {required ? (
          <span className="ml-1 text-brand" aria-hidden>
            *
          </span>
        ) : null}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-muted"
      aria-hidden
    >
      <path
        d="M4 6.2 8 10l4-3.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
      <path
        d="M5 12.5 9.5 17 19 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
