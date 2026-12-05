"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";

// Camada digital da cena 4 — HTML/SVG por cima do canvas, nunca no frame.
// Os valores são demonstrativos e avançam junto com o scroll (sem estado React).

export type HudHandle = { update: (local: number) => void };

const TelemetryHud = forwardRef<HudHandle>(function TelemetryHud(_, ref) {
  const km = useRef<HTMLSpanElement>(null);
  const speed = useRef<HTMLSpanElement>(null);
  const eta = useRef<HTMLSpanElement>(null);
  const lat = useRef<HTMLSpanElement>(null);
  const temp = useRef<HTMLSpanElement>(null);
  const marker = useRef<SVGGElement>(null);

  useImperativeHandle(ref, () => ({
    update(t: number) {
      if (km.current) km.current.textContent = (412.6 + t * 38.4).toFixed(1).replace(".", ",");
      if (speed.current) speed.current.textContent = String(Math.round(84 + Math.sin(t * 9) * 3));
      if (eta.current) {
        const min = Math.round(312 - t * 27);
        eta.current.textContent = `${Math.floor(min / 60)}h${String(min % 60).padStart(2, "0")}`;
      }
      if (lat.current) lat.current.textContent = `${(-22.9068 + t * 0.21).toFixed(4)}  ${(-47.0626 + t * 0.33).toFixed(4)}`;
      if (temp.current) temp.current.textContent = (4.1 + Math.sin(t * 5) * 0.2).toFixed(1).replace(".", ",");
      if (marker.current) {
        // Acompanha a mesma curva da rota desenhada.
        const x = 20 + t * 260;
        const y = 120 - Math.sin(t * Math.PI) * 70 - t * 20;
        marker.current.setAttribute("transform", `translate(${x} ${y})`);
      }
    },
  }));

  return (
    <div data-hud aria-hidden className="pointer-events-none invisible absolute inset-0 z-[5] opacity-0">
      {/* Retícula de rastreamento centralizada na cabine */}
      <div className="absolute left-1/2 top-[44%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 md:left-[58%] md:h-56 md:w-56">
        <span className="absolute inset-0 rounded-full border border-amber/40" />
        <span className="hud-ping absolute inset-0 rounded-full border border-amber/60" />
        <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-amber" />
        <span className="absolute bottom-0 left-1/2 h-3 w-px -translate-x-1/2 bg-amber" />
        <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-amber" />
        <span className="absolute right-0 top-1/2 h-px w-3 -translate-y-1/2 bg-amber" />
        <span className="absolute -right-2 top-2 hidden translate-x-full whitespace-nowrap md:block font-mono text-[10px] tracking-widest text-amber">
          OTTO-001 · BREWING
        </span>
      </div>

      {/* Painel de telemetria */}
      <div className="absolute bottom-24 left-1/2 w-[17rem] -translate-x-1/2 rounded-xl border border-ink/10 bg-paper/80 p-4 font-mono text-ink backdrop-blur-md md:bottom-auto md:left-auto md:right-24 md:top-1/2 md:w-72 md:translate-x-0 md:-translate-y-1/2 lg:right-72">
        <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-ink/40">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber" /> Live
          </span>
          <span>Demo</span>
        </div>
        <svg viewBox="0 0 300 140" className="mb-3 h-24 w-full md:h-28">
          <defs>
            <linearGradient id="route" x1="0" x2="1">
              <stop offset="0" stopColor="#b8860b" stopOpacity="0.2" />
              <stop offset="1" stopColor="#b8860b" />
            </linearGradient>
          </defs>
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={i} x1={i * 50} y1="0" x2={i * 50} y2="140" stroke="#1a1a1a" strokeOpacity="0.05" />
          ))}
          <path d="M20 120 C 90 30, 200 20, 280 30" fill="none" stroke="#1a1a1a" strokeOpacity="0.12" strokeWidth="2" strokeDasharray="3 5" />
          <path
            data-hud-route
            d="M20 120 C 90 30, 200 20, 280 30"
            pathLength={1}
            fill="none"
            stroke="url(#route)"
            strokeWidth="2.5"
            strokeDasharray="1"
            strokeDashoffset="1"
          />
          <circle cx="20" cy="120" r="3" fill="#1a1a1a" />
          <circle cx="280" cy="30" r="4" fill="none" stroke="#b8860b" strokeWidth="1.5" />
          <g ref={marker} transform="translate(20 120)">
            <circle r="9" fill="#b8860b" fillOpacity="0.2" />
            <circle r="3.5" fill="#b8860b" />
          </g>
          <text x="20" y="136" fill="#1a1a1a" fillOpacity="0.45" fontSize="9">YIRGACHEFFE</text>
          <text x="280" y="18" fill="#1a1a1a" fillOpacity="0.45" fontSize="9" textAnchor="end">OTTO BAR</text>
        </svg>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-[11px]">
          <Metric label="Extraction" unit="g"><span ref={km}>412,6</span></Metric>
          <Metric label="Time" unit="s"><span ref={speed}>84</span></Metric>
          <Metric label="ETA"><span ref={eta}>5h12</span></Metric>
          <Metric label="Temp" unit="°C"><span ref={temp}>4,1</span></Metric>
        </dl>
        <p className="mt-3 border-t border-ink/10 pt-3 text-[10px] tracking-wider text-ink/45">
          Origin <span ref={lat}>Yirgacheffe, Ethiopia</span>
        </p>
      </div>

      {/* Linha de varredura */}
      <div className="hud-scan absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-amber/50 to-transparent" />
    </div>
  );
});

function Metric({ label, unit, children }: { label: string; unit?: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-[9px] uppercase tracking-[0.2em] text-ink/45">{label}</dt>
      <dd className="mt-0.5 text-lg font-medium text-ink">
        {children}
        {unit && <span className="ml-1 text-[10px] text-ink/50">{unit}</span>}
      </dd>
    </div>
  );
}

export default TelemetryHud;
