"use client";
import { useState, type FormEvent } from "react";

const field = "w-full border-b border-snow/30 bg-transparent py-3 outline-none placeholder:text-snow/60 focus:border-flame";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("Sending…");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const data: { ok: boolean; error?: string } = await res.json();
      if (data.ok) form.reset();
      setStatus(data.ok ? "Message sent. Thank you!" : `${data.error} You can email me instead.`);
    } catch {
      setStatus("Message not sent. Please email me instead.");
    }
  }
  return (
    <form onSubmit={send} className="grid gap-4">
      <input name="name" required minLength={2} placeholder="Name" aria-label="Name" className={field} />
      <input name="email" type="email" required placeholder="Email" aria-label="Email" className={field} />
      <input name="subject" required minLength={3} placeholder="Subject" aria-label="Subject" className={field} />
      <textarea name="message" required minLength={10} rows={4} placeholder="Message" aria-label="Message" className={field} />
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button className="justify-self-start bg-flame px-8 py-4 font-semibold text-night hover:bg-snow">Send message</button>
      <p role="status">{status}</p>
    </form>
  );
}
