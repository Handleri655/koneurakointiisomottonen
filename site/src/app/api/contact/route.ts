import { NextResponse } from "next/server";
import { company } from "@/lib/company";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: {
    name?: string;
    email?: string;
    phone?: string;
    service?: string;
    message?: string;
    locale?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const phone = (body.phone || "").trim();
  const service = (body.service || "").trim();
  const message = (body.message || "").trim();

  if (!name || !emailPattern.test(email) || !message) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const endpoint =
    process.env.CONTACT_FORM_ENDPOINT ||
    `https://formsubmit.co/ajax/${company.email}`;

  const payload = {
    name,
    email,
    phone,
    service,
    message,
    _subject: `Tarjouspyyntö verkkosivuilta: ${name}`,
    _replyto: email,
    _template: "table",
    _captcha: "false",
  };

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
