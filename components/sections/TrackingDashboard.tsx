"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";

const ORIGINS = [
  { id: "ETH", name: "Ethiopia", region: "Yirgacheffe", notes: "Floral, citrus, tea-like", flavor: "Bright", season: "Oct–Dec" },
  { id: "COL", name: "Colombia", region: "Huila", notes: "Caramel, chocolate, nutty", flavor: "Balanced", season: "Sep–Dec" },
  { id: "BRA", name: "Brazil", region: "Minas Gerais", notes: "Chocolate, nut, low acidity", flavor: "Smooth", season: "May–Sep" },
  { id: "CRI", name: "Costa Rica", region: "Tarrazú", notes: "Bright, clean, honey", flavor: "Sweet", season: "Nov–Mar" },
  { id: "KEN", name: "Kenya", region: "Nyeri", notes: "Blackcurrant, winey, complex", flavor: "Bold", season: "Oct–Jan" },
  { id: "GUA", name: "Guatemala", region: "Antigua", notes: "Cocoa, spice, full body", flavor: "Rich", season: "Dec–Apr" },
  { id: "PNG", name: "Papua NG", region: "Western Highlands", notes: "Earthy, herbal, heavy body", flavor: "Deep", season: "Apr–Sep" },
  { id: "PER", name: "Peru", region: "Cajamarca", notes: "Citrus, floral, sweet", flavor: "Delicate", season: "Jun–Oct" },
];

const DRINKS_IN_PROGRESS = [
  { id: "OTTO-001", drink: "Ethiopia Espresso", method: "Espresso", status: "Brewing", progress: 65, tone: "amber" },
  { id: "OTTO-002", drink: "Colombia Cold Brew", method: "Cold Brew", status: "Steeping", progress: 30, tone: "amber" },
  { id: "OTTO-003", drink: "Brazil Moka Pot", method: "Moka Pot", status: "Ready", progress: 100, tone: "emerald" },
  { id: "OTTO-004", drink: "Kenya Pour Over", method: "V60", status: "Brewing", progress: 45, tone: "amber" },
  { id: "OTTO-005", drink: "Costa Rica Cortado", method: "Espresso + Milk", status: "Pouring", progress: 80, tone: "amber" },
];

const FLAVOR_PROFILES = [
  ["Floral & Citrus", "Ethiopia, Kenya, Panama — tea-like, jasmine, bergamot"],
  ["Chocolate & Nut", "Brazil, Colombia, Guatemala — cocoa, almond, caramel"],
  ["Fruit & Wine", "Kenya, Ethiopia, Rwanda — blackcurrant, berry, complex"],
  ["Earth & Spice", "Sumatra, PNG, India — herbal, tobacco, heavy body"],
];

export default function TrackingDashboard() {
  const [active, setActive] = useState<string | null>(null);
  const [motion, setMotion] = useState(false);
  const [cupsToday, setCupsToday] = useState(47);
  const [brewingNow, setBrewingNow] = useState(3);

  useEffect(() => {
    const ok = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMotion(ok);
    if (!ok) return;
    const t = setInterval(() => {
      setCupsToday((v) => v + 1);
      setBrewingNow((v) => Math.max(1, Math.min(4, v + (Math.random() > 0.5 ? 1 : -1))));
    }, 4000);
    return () => clearInterval(t);
  }, []);

  const activeOrigin = active ? ORIGINS.find(o => o.id === active) : null;

  return (
    <section id="tecnologia" className="relative overflow-hidden bg-paper py-28 md:py-40">
      <div aria-hidden className="absolute left-1/2 top-1/3 h-[700px] w-[1100px] -translate-x-1/2 rounded-full bg-amber/10 blur-[140px]" />
      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.35em] text-amber">The Ritual & Traceability</p>
            <h2 className="max-w-4xl text-5xl font-extrabold leading-[0.92] tracking-tightest md:text-8xl">
              Every bean, <span className="text-ink/35">traced to its origin.</span>
            </h2>
          </div>
          <p className="max-w-sm text-lg text-ink/60">From farm to cup — single origin transparency with real-time brew tracking.</p>
        </Reveal>

        <Reveal delay={120} className="mt-16 overflow-hidden rounded-[28px] border border-ink/10 bg-gradient-to-b from-amber/5 via-paper to-paper shadow-[0_60px_160px_-60px_rgba(184,134,11,0.15)] md:mt-24">
          <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3.5 font-mono text-[11px] text-ink/50">
            <span className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              The Ritual & Traceability
            </span>
            <span className="rounded border border-ink/10 px-2 py-0.5 uppercase tracking-widest">Illustrative</span>
          </div>

          <div className="grid lg:grid-cols-[1.35fr_1fr]">
            {/* World Coffee Origins Map */}
            <div className="relative border-b border-ink/10 p-4 md:p-8 lg:border-b-0 lg:border-r">
              <div className="relative aspect-square md:aspect-[4/3]">
                <svg viewBox="0 0 600 450" className="w-full h-full" role="img" aria-label="World coffee origins map (illustrative)">
                  <defs>
                    <filter id="origin-glow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="4" result="b" />
                      <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                    <radialGradient id="origin-pulse" cx="0.5" cy="0.5" r="0.5">
                      <stop offset="0" stopColor="#D4A85A" stopOpacity="0.4" />
                      <stop offset="1" stopColor="#D4A85A" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Simplified world map continents */}
                  <path d="M50,120 Q100,100 180,120 Q250,140 300,100 Q350,80 400,110 Q480,130 550,150 Q530,200 400,220 Q300,240 200,210 Q120,180 70,180 Q30,160 50,120" fill="#f0f0f0" stroke="#d0d0d0" strokeWidth="1" opacity="0.6" />
                  <path d="M100,250 Q150,230 220,260 Q300,280 380,240 Q420,220 480,250 Q450,320 300,340 Q200,350 120,310 Q80,280 100,250" fill="#f0f0f0" stroke="#d0d0d0" strokeWidth="1" opacity="0.6" />
                  <path d="M320,300 Q360,280 400,320 Q440,360 420,400 Q380,420 340,390 Q300,360 320,300" fill="#f0f0f0" stroke="#d0d0d0" strokeWidth="1" opacity="0.6" />

                  {/* Origin points */}
                  {ORIGINS.map((o) => {
                    const positions: Record<string, [number, number]> = {
                      ETH: [180, 180],
                      COL: [80, 280],
                      BRA: [160, 320],
                      CRI: [70, 240],
                      KEN: [190, 210],
                      GUA: [65, 260],
                      PNG: [450, 320],
                      PER: [90, 300],
                    };
                    const [x, y] = positions[o.id] || [100, 100];
                    const on = active === o.id;
                    return (
                      <g
                        key={o.id}
                        transform={`translate(${x} ${y})`}
                        tabIndex={0}
                        role="button"
                        aria-label={`Origin ${o.name} - ${o.region}`}
                        onMouseEnter={() => setActive(o.id)}
                        onMouseLeave={() => setActive(null)}
                        onFocus={() => setActive(o.id)}
                        onBlur={() => setActive(null)}
                        onClick={() => setActive((v) => (v === o.id ? null : o.id))}
                        className="cursor-pointer outline-none"
                      >
                        <circle r={on ? 18 : 12} fill="transparent" />
                        {motion && (
                          <circle r={on ? 14 : 8} fill="none" stroke="#D4A85A" strokeWidth={1.5}>
                            <animate attributeName="r" from={on ? 8 : 5} to={on ? 20 : 16} dur="3s" repeatCount="indefinite" begin={`${(x + y) % 5}s`} />
                            <animate attributeName="opacity" from="0.8" to="0" dur="3s" repeatCount="indefinite" begin={`${(x + y) % 5}s`} />
                          </circle>
                        )}
                        <circle r={on ? 10 : 6} fill="#D4A85A" fillOpacity={on ? 0.4 : 0.2} className="transition-all" filter="url(#origin-glow)" />
                        <circle r={on ? 5 : 3} fill="#1a1a1a" className="transition-all" filter="url(#origin-glow)" />
                      </g>
                    );
                  })}

                  {/* Flavor region indicators */}
                  <g fontSize="8" fontFamily="var(--font-mono)" fill="#1a1a1a" fillOpacity="0.25" pointerEvents="none" textAnchor="middle">
                    <text x={100} y={80}>AFRICA</text>
                    <text x={400} y={80}>ASIA</text>
                    <text x={80} y={320}>SOUTH AMERICA</text>
                    <text x={70} y={220}>CENTRAL AM</text>
                  </g>
                </svg>

                {/* Legenda / detalhe da origem */}
                <div className="pointer-events-none mt-3 rounded-xl border border-ink/10 bg-paper/80 p-4 backdrop-blur md:absolute md:left-8 md:top-8 md:mt-0 md:w-64">
                  {activeOrigin ? (
                    <>
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber">Origin: {activeOrigin.name}</div>
                      <div className="mt-1 text-lg font-bold">{activeOrigin.region}</div>
                      <div className="mt-3 text-xs text-ink/60">{activeOrigin.notes}</div>
                      <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-ink/60">
                        <div><div className="text-xl font-bold text-ink">{activeOrigin.flavor}</div>Flavor</div>
                        <div><div className="text-xl font-bold text-ink">{activeOrigin.season}</div>Season</div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">Coffee Origins</div>
                      <div className="mt-1 text-lg font-bold">{ORIGINS.length} regions · Single origin</div>
                      <p className="mt-2 text-xs text-ink/50">Hover or tap on an origin to explore its profile.</p>
                    </>
                  )}
                </div>
              </div>

              {/* Indicadores */}
              <div className="flex flex-col">
                <div className="grid grid-cols-3 border-b border-ink/10">
                  {[
                    [cupsToday.toLocaleString(), "Cups Today"],
                    [String(brewingNow), "Brewing Now"],
                    ["100%", "Made to Order"],
                  ].map(([v, l]) => (
                    <div key={l} className="border-r border-ink/10 p-5 last:border-r-0 md:p-6">
                      <div className="text-2xl font-bold tabular-nums tracking-tight md:text-4xl">{v}</div>
                      <div className="mt-1 text-[11px] uppercase tracking-wider text-ink/45">{l}</div>
                    </div>
                  ))}
                </div>
                <div className="p-5 md:p-6">
                  <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-ink/45">
                    <span>Brewing Queue</span>
                    <span className="font-mono normal-case tracking-normal text-ink/35">updates live</span>
                  </div>
                  <ul className="divide-y divide-ink/10">
                    {DRINKS_IN_PROGRESS.map((d, i) => (
                      <li key={d.id} className={`flex items-center justify-between gap-3 py-3.5 text-sm transition-colors duration-700 ${i === 0 && motion ? "bg-amber/5" : ""}`}>
                        <div className="min-w-0">
                          <div className="font-mono text-xs text-ink/45">{d.id}</div>
                          <div className="truncate text-ink/90">{d.drink} · {d.method}</div>
                        </div>
                        <div className="flex shrink-0 items-center gap-3">
                          <div className="hidden w-32 sm:block">
                            <div className="h-1.5 bg-ink/10 rounded-full overflow-hidden">
                              <div className="h-full bg-amber rounded-full transition-all duration-500" style={{ width: `${d.progress}%` }} />
                            </div>
                          </div>
                          <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${d.tone === "emerald" ? "bg-emerald-400/15 text-emerald-300" : "bg-amber/15 text-amber"}`}>{d.status} {d.progress}%</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-auto border-t border-ink/10 p-5 md:p-6">
                  <div className="mb-3 flex justify-between text-[11px] uppercase tracking-[0.2em] text-ink/45">
                    <span>Weekly flavor trend</span>
                    <span className="text-emerald-400">Bright & Clean ↑</span>
                  </div>
                  <div className="flex h-24 items-end gap-2">
                    {[42, 58, 51, 66, 72, 61, 84].map((h, i) => (
                      <span key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-amber/20 to-amber" style={{ height: `${h}%` }} />
                    ))}
                  </div>
                  <div className="mt-2 flex justify-between font-mono text-[10px] text-ink/35">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => <span key={i} className="flex-1 text-center">{d}</span>)}
                  </div>
                </div>
              </div>
            </div>

            {/* Flavor Profiles */}
            <div className="flex flex-col">
              <div className="p-5 md:p-6">
                <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-amber">Flavor Profiles</div>
                <ul className="space-y-3">
                  {FLAVOR_PROFILES.map(([name, desc], i) => (
                    <li key={name} className="rounded-[16px] border border-ink/10 bg-paper/50 p-4 transition-colors hover:border-amber/30">
                      <div className="font-semibold text-ink">{name}</div>
                      <div className="mt-1 text-xs text-ink/50">{desc}</div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
        <p className="mt-4 text-xs text-ink/40">* Brewing data and origins are illustrative.</p>

        {/* Faixa com imagem da estação de café + recursos */}
        <div className="mt-20 grid items-stretch gap-4 md:mt-28 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="relative min-h-[420px] overflow-hidden rounded-[24px] border border-ink/10">
            <Image src="/images/precision-brewing-station.jpg" alt="Barista station with precision brewing equipment" fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-paper/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 rounded-full border border-ink/15 bg-paper/50 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/80 backdrop-blur">
              Precision brewing station
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Precision Grinding", "Mahlkönig EK43 for consistent particle size across every brew method."],
              ["Temperature Control", "Decent DE1PRO maintaining ±0.1°C stability for optimal extraction."],
              ["Weight Accuracy", "Acaia scales measuring dose and yield to 0.1g for repeatable recipes."],
              ["Water Filtration", "Custom mineral profile (75ppm) tuned for each origin's flavor expression."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 90} className="rounded-[24px] border border-ink/10 bg-gradient-to-br from-amber/5 to-paper p-7">
                <span className="font-mono text-xs text-amber">0{i + 1}</span>
                <h3 className="mt-8 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/55">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
