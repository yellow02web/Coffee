"use client";

import { useEffect, useState } from "react";

const NAV = [
  { href: "#menu", label: "Menu" },
  { href: "#estrutura", label: "Our Bar" },
  { href: "#tecnologia", label: "The Ritual" },
  { href: "#cotacao", label: "Visit Us" },
];

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden>
        <circle cx="16" cy="16" r="14" fill="none" stroke="#D4A85A" strokeWidth="2" />
        <path d="M16 8v8l5 4" fill="none" stroke="#D4A85A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-[15px] font-extrabold tracking-[0.18em]">
        OTTO<span className="ml-1.5 font-medium text-amber">COFFEE</span>
      </span>
    </span>
  );
}

export default function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const film = document.getElementById("filme");
    const onScroll = () => {
      const end = film ? film.offsetTop + film.offsetHeight - window.innerHeight : 0;
      setSolid(window.scrollY > end - 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid || open ? "border-b border-ink/10 bg-paper/85 backdrop-blur-xl" : "bg-transparent"}`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 md:px-10">
        <a href="#filme" aria-label="OTTO COFFEE BAR — home">
          <Logo />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-9 text-sm text-ink/70 md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="transition hover:text-ink">
              {n.label}
            </a>
          ))}
          <a href="#cotacao" className="rounded-full bg-amber px-5 py-2.5 font-semibold text-paper transition hover:bg-amber-light">
            Visit Us
          </a>
        </nav>
        <button
          type="button"
          className="relative h-10 w-10 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`absolute left-2 right-2 h-px bg-ink transition ${open ? "top-1/2 rotate-45" : "top-[15px]"}`} />
          <span className={`absolute left-2 right-2 h-px bg-ink transition ${open ? "top-1/2 -rotate-45" : "top-[24px]"}`} />
        </button>
      </div>
      {open && (
        <nav aria-label="Main (mobile)" className="flex flex-col gap-1 px-6 pb-6 md:hidden">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-ink/5 py-4 text-lg text-ink/85">
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
