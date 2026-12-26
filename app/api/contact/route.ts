import { NextResponse } from "next/server";

export const runtime = "nodejs";

const str = (v: unknown): string => (typeof v === "string" ? v.trim() : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "The request could not be read." }, { status: 400 });
  }

  const name = str(body.name);
  const email = str(body.email);
  const subject = str(body.subject);
  const message = str(body.message);

  // Honeypot: real visitors never fill this hidden field.
  if (str(body.company)) return NextResponse.json({ ok: true });

  if (name.length < 2 || !EMAIL.test(email) || subject.length < 3 || message.length < 10 || message.length > 5000) {
    return NextResponse.json({ ok: false, error: "Please check the form fields and try again." }, { status: 422 });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return NextResponse.json(
      { ok: false, error: "The form isn’t connected to an inbox yet." },
      { status: 503 }
    );
  }

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        from_name: "Portfolio contact form",
        name,
        email,
        subject,
        message,
      }),
    });
    const data: { success?: boolean } | null = await res.json().catch(() => null);
    if (!res.ok || !data?.success) {
      return NextResponse.json({ ok: false, error: "The message could not be delivered." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "The message could not be delivered." }, { status: 502 });
  }
}
