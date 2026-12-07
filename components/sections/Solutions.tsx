import Image from "next/image";
import Reveal from "./Reveal";

const MENU = [
  {
    n: "01",
    img: "/images/expresso.jpg",
    title: "Espresso",
    text: "Pure and intense. The heart of every drink.",
    tags: ["Single Origin", "Dark Roast", "25ml"],
  },
  {
    n: "02",
    img: "/images/cappuccino.jpg",
    title: "Cappuccino",
    text: "Equal parts espresso, steamed milk, and silk foam.",
    tags: ["Whole Milk", "Oat Optional", "6oz"],
  },
  {
    n: "03",
    img: "/images/moka.jpg",
    title: "Moka Pot Ritual",
    text: "Our signature brew. Slow, patient, perfect.",
    tags: ["Classic Sides", "Low Flame", "Ceramic Cup"],
  },
  {
    n: "04",
    img: "/images/cold-brew.jpg",
    title: "Cold Brew",
    text: "Steeped 18 hours. Smooth, sweet, zero bitterness.",
    tags: ["Nitro Available", "Over Ice", "16oz"],
  },
];

export default function Solutions() {
  return (
    <section id="menu" className="relative overflow-hidden bg-paper py-28 md:py-40">
      <div aria-hidden className="absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-amber/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.35em] text-amber">Our Menu</p>
            <h2 className="max-w-3xl text-5xl font-extrabold leading-[0.92] tracking-tightest md:text-8xl">
              Four Drinks. <span className="text-ink/35">One Good Cup.</span>
            </h2>
          </div>
          <p className="max-w-sm text-lg text-ink/60">
            Every drink on our menu is built on the same foundation: respect for the bean and patience for the process.
          </p>
        </Reveal>
      </div>

      <div className="relative mt-16 md:mt-24">
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:mx-auto md:max-w-[1440px] md:overflow-visible md:px-10 lg:h-[640px]">
          {MENU.map((s, i) => (
            <Reveal
              key={s.n}
              delay={i * 100}
              as="article"
              className="group relative h-[520px] w-[82vw] shrink-0 snap-center overflow-hidden rounded-[28px] border border-ink/10 bg-paper-muted md:w-auto md:flex-1 lg:h-full lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(.2,.7,.2,1)] lg:hover:flex-[1.8]"
            >
              <Image
                src={s.img}
                alt={s.title}
                fill
                sizes="(max-width: 768px) 82vw, 40vw"
                className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-paper via-paper/50 to-transparent" />
              <div aria-hidden className="absolute inset-0 bg-amber/0 mix-blend-overlay transition-colors duration-700 group-hover:bg-amber/20" />

              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-7">
                <span className="rounded-full border border-ink/15 bg-paper/60 px-3 py-1 font-mono text-xs text-ink/70 backdrop-blur">{s.n}</span>
                <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-paper/60 text-ink backdrop-blur transition group-hover:rotate-[-45deg] group-hover:border-amber group-hover:bg-amber-bg">
                  →
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-7 md:p-8">
                <h3 className="text-3xl font-bold leading-tight tracking-tight md:text-[2.1rem]">{s.title}</h3>
                <div className="grid transition-all duration-700 lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100">
                  <div className="overflow-hidden">
                    <p className="mt-4 max-w-md leading-relaxed text-ink/75">{s.text}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {s.tags.map((t) => (
                        <li key={t} className="rounded-full border border-ink/10 bg-paper/60 px-3 py-1 text-xs text-ink/75 backdrop-blur">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <a href="#cotacao" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber">
                      Try It <span aria-hidden>→</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
