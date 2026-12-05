import { Logo } from "./SiteHeader";

export default function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-paper px-6 pb-10 pt-20 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink/50">Eight sides. Low flame. One perfect cup. Specialty coffee brewed with patience and precision.</p>
        </div>
        <FooterCol title="Explore" links={[["Menu", "#menu"], ["Our Bar", "#estrutura"], ["The Ritual", "#tecnologia"], ["Visit Us", "#cotacao"]]} />
        <FooterCol title="Menu" links={[["Espresso", "#menu"], ["Cappuccino", "#menu"], ["Moka Pot", "#menu"], ["Cold Brew", "#menu"]]} />
        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink/40">Visit Us</h3>
          <address className="space-y-2 text-sm not-italic text-ink/70">
            <p>(11) 99999-9999</p>
            <p>hello@ottocoffee.example</p>
            <p>Rua das Flores, 42<br />Centro · São Paulo</p>
          </address>
        </div>
      </div>
      <div aria-hidden className="mx-auto mt-20 max-w-7xl select-none overflow-hidden">
        <div className="bg-gradient-to-b from-amber/20 to-transparent bg-clip-text text-center text-[24vw] font-extrabold leading-[0.8] tracking-tightest text-transparent md:text-[19vw] xl:text-[17rem]">
          OTTO
        </div>
      </div>
      <div className="mx-auto mt-6 flex max-w-7xl flex-col justify-between gap-3 border-t border-ink/10 pt-8 text-xs text-ink/35 md:flex-row">
        <p>© {new Date().getFullYear()} OTTO COFFEE BAR — fictitious company for demonstration.</p>
        <p>Illustrative contacts and data.</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink/40">{title}</h3>
      <ul className="space-y-2 text-sm text-ink/70">
        {links.map(([l, h]) => (
          <li key={l}><a href={h} className="transition hover:text-ink">{l}</a></li>
        ))}
      </ul>
    </div>
  );
}
