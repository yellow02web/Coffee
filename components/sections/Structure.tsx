"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import Parallax from "./Parallax";

const STATS = [
  { value: 8, prefix: "", label: "Sides", detail: "The perfect geometry for even extraction" },
  { value: 18, prefix: "", label: "Hours", detail: "Cold brew steeping time for zero bitterness" },
  { value: 1, prefix: "", label: "Perfect Cup", detail: "Every single time, no compromises" },
  { value: 8, prefix: "", label: "Drinks", detail: "A curated menu built on one foundation" },
];

const GALLERY = [
  { img: "/images/counter.jpg", title: "The Counter", text: "Eight seats. Eight drinks. One barista.", span: "md:col-span-2 md:row-span-2" },
  { img: "/images/ritual.jpg", title: "The Ritual", text: "Slow pour. Patient wait. Pure flavor.", span: "" },
  { img: "/images/grind.jpg", title: "The Grind", text: "Fresh ground to order. Every single cup.", span: "" },
  { img: "/images/bean.jpg", title: "The Bean", text: "Single origin. Rotating seasonally.", span: "md:col-span-2" },
];

export default function Structure() {
  return (
    <section id="estrutura" className="relative overflow-hidden bg-paper py-28 md:py-40">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.35em] text-amber">Our Bar</p>
            <h2 className="max-w-4xl text-5xl font-extrabold leading-[0.92] tracking-tightest md:text-8xl">
              Craft so as not to <span className="text-ink/35">rush the ritual.</span>
            </h2>
          </div>
          <p className="max-w-sm text-lg text-ink/60">Eight seats. One barista. Every drink made to order with patience and precision.</p>
        </Reveal>

        {/* Imagem principal com números sobrepostos */}
        <div className="relative mt-16 md:mt-24">
          <Parallax reveal amount={8} className="h-[78svh] min-h-[560px] rounded-[24px]">
            <Image src="/images/first-background.jpg" alt="Warm lighting inside OTTO Coffee Bar with barista at work" fill sizes="100vw" className="object-cover" />
          </Parallax>
          <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[24px] bg-gradient-to-t from-paper via-paper/20 to-transparent" />
          <dl className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-paper/80 backdrop-blur-xl md:inset-x-6 md:bottom-6 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 110} className="bg-paper/60 p-5 md:p-8">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block text-4xl font-extrabold tracking-tightest md:text-7xl">
                    {s.prefix}{s.value}
                  </span>
                  <span className="mt-2 block font-semibold text-ink/90 md:text-lg">{s.label}</span>
                  <span className="mt-1 hidden text-sm text-ink/50 md:block">{s.detail}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>

        {/* Galeria bento */}
        <div className="mt-20 grid auto-rows-[280px] gap-4 md:mt-28 md:grid-cols-4 md:auto-rows-[300px]">
          {GALLERY.map((g, i) => (
            <Reveal key={g.title} delay={i * 90} className={`group relative overflow-hidden rounded-[24px] border border-ink/10 ${g.span}`}>
              <Image src={g.img} alt={g.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-paper/90 via-paper/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="text-xl font-bold md:text-2xl">{g.title}</h3>
                <p className="mt-1 text-sm text-ink/65">{g.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
