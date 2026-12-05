"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import Parallax from "./Parallax";

const WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");

type Fields = { nome: string; telefone: string; email: string; assunto: string; mensagem: string };
const EMPTY: Fields = { nome: "", telefone: "", email: "", assunto: "", mensagem: "" };

function maskPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

const ASSUNTOS = [
  "Reservar mesa",
  "Evento privado",
  "Parceria / Fornecedor",
  "Imprensa / Mídia",
  "Outro",
];

export default function QuoteForm() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [error, setError] = useState("");
  const [opened, setOpened] = useState(false);
  const set = (k: keyof Fields) => (e: { target: { value: string } }) =>
    setF((s) => ({ ...s, [k]: k === "telefone" ? maskPhone(e.target.value) : e.target.value }));

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!WHATSAPP) {
      setError("This is a demonstration site. No request has been sent.");
      return;
    }
    if (f.telefone.replace(/\D/g, "").length < 10) {
      setError("Enter a phone number with area code.");
      return;
    }
    setError("");
    const text = [
      "*Contact — OTTO COFFEE BAR*",
      "",
      `*Name:* ${f.nome}`,
      `*Phone:* ${f.telefone}`,
      `*Email:* ${f.email}`,
      `*Subject:* ${f.assunto}`,
      f.mensagem && `*Message:* ${f.mensagem}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setOpened(true);
  }

  return (
    <section id="cotacao" className="relative overflow-hidden bg-paper px-6 py-28 md:px-10 md:py-40">
      <Parallax className="!absolute inset-0" amount={8}>
        <Image src="/images/second-background.jpg" alt="" fill sizes="100vw" className="object-cover opacity-90" />
      </Parallax>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-paper via-paper/80 to-paper/20" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-paper to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-paper to-transparent" />
      <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_1.15fr]">
        <Reveal>
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.35em] text-amber">Visit Us</p>
          <h2 className="text-5xl font-extrabold leading-[0.92] tracking-tightest md:text-8xl">Come say <span className="text-ink/40">hello in person.</span></h2>
          <p className="mt-6 max-w-md text-ink/60">
            Eight seats. One barista. No reservations needed — just walk in. For private events or press, drop us a line below.
          </p>
          <ul className="mt-10 space-y-4 text-sm text-ink/70">
            {["Open daily 7am–8pm", "Rua das Flores, 42 — Centro", "WhatsApp for quick questions"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber/15 text-[11px] text-amber">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <form onSubmit={submit} className="rounded-[28px] border border-ink/10 bg-paper/55 p-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.08)] backdrop-blur-2xl md:p-10" noValidate={false}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" id="nome">
                <input id="nome" required autoComplete="name" className="field" value={f.nome} onChange={set("nome")} placeholder="Your name" />
              </Field>
              <Field label="Email" id="email">
                <input id="email" required type="email" autoComplete="email" className="field" value={f.email} onChange={set("email")} placeholder="you@email.com" />
              </Field>
              <Field label="Phone" id="telefone">
                <input id="telefone" required type="tel" inputMode="tel" autoComplete="tel" className="field" value={f.telefone} onChange={set("telefone")} placeholder="(11) 99999-9999" />
              </Field>
              <Field label="Subject" id="assunto">
                <div className="relative">
                  <select id="assunto" required className="field appearance-none pr-10" value={f.assunto} onChange={set("assunto")}>
                    <option value="" disabled>Select</option>
                    {ASSUNTOS.map((t) => (
                      <option key={t} value={t} className="bg-paper">{t}</option>
                    ))}
                  </select>
                  <span aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink/40">▾</span>
                </div>
              </Field>
              <Field label="Message" id="mensagem" className="sm:col-span-2">
                <textarea id="mensagem" rows={4} className="field resize-none" value={f.mensagem} onChange={set("mensagem")} placeholder="Tell us about your visit, event, or inquiry…" />
              </Field>
            </div>
            {error && <p role="alert" className="mt-4 text-sm text-amber">{error}</p>}
            {opened && !error && (
              <p role="status" className="mt-4 text-sm text-ink/60">
                We open WhatsApp with your message ready. Send it there to complete the contact.
              </p>
            )}
            <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-amber px-7 py-4 text-sm font-semibold text-paper transition hover:bg-amber-light sm:w-auto">
              Send via WhatsApp <span aria-hidden>→</span>
            </button>
            <p className="mt-4 text-xs text-ink/40">The data is not stored on this site; it is only included in the message you send.</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, id, className = "", children }: { label: string; id: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-ink/55">{label}</label>
      {children}
    </div>
  );
}
