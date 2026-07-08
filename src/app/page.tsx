import Nav from "./nav";
import Reveal from "./reveal";

const stats = [
  { label: "Capital Pillars", value: "04" },
  { label: "Active Holdings", value: "05" },
  { label: "Phase 1 Progress", value: "68%" },
  { label: "Outside Capital", value: "None" },
];

const ticker = [
  "BUSINESS ASSETS",
  "CRYPTO GARDEN",
  "CASH RESERVE",
  "HUMAN CAPITAL",
  "LONG-TERM CASHFLOW",
  "ASYMMETRIC GROWTH",
  "COMPOUNDING",
  "SELF-FUNDED",
];

const pillars = [
  {
    no: "01",
    title: "Business Assets",
    tag: "Operating",
    body: "Panglima Motor — an operating business generating active cashflow and tangible asset value that funds the rest of the system.",
    meta: ["Cashflow", "Tangible"],
  },
  {
    no: "02",
    title: "Crypto Garden",
    tag: "Digital",
    body: "Strategic, patient positions in digital assets, planted for long-term asymmetric growth across full market cycles.",
    meta: ["BTC", "USDT", "Cycle"],
  },
  {
    no: "03",
    title: "Cash Reserve",
    tag: "Liquidity",
    body: "Safe liquidity — emergency funds, operational buffers, and dry powder held ready for the right opportunity.",
    meta: ["Buffer", "Dry Powder"],
  },
  {
    no: "04",
    title: "Human Capital",
    tag: "Engine",
    body: "Skills, tools, and continuous learning — the compounding engine that quietly upgrades every other pillar over time.",
    meta: ["Skills", "Leverage"],
  },
];

const portfolio = [
  { name: "Panglima Motor", round: "Operating", since: "2019", tags: ["Business", "Cashflow"] },
  { name: "Bitcoin", round: "Core", since: "2021", tags: ["Crypto", "Store"] },
  { name: "Stablecoin Yield", round: "Income", since: "2023", tags: ["Crypto", "DeFi"] },
  { name: "Cash Reserve", round: "Liquidity", since: "—", tags: ["Reserve"] },
  { name: "Skill Stack", round: "Compounding", since: "Ongoing", tags: ["Human"] },
];

const allocation = [
  { label: "Business Assets", pct: 42 },
  { label: "Crypto Garden", pct: 28 },
  { label: "Cash Reserve", pct: 20 },
  { label: "Human Capital", pct: 10 },
];

const journal = [
  { idx: "001", title: "Monthly Capital Notes", desc: "Periodic reviews of capital movement and allocation shifts." },
  { idx: "002", title: "Business Updates", desc: "Operational insight from Panglima Motor and its revenue streams." },
  { idx: "003", title: "Crypto Garden Notes", desc: "Digital asset observations, market cycles, and position logs." },
  { idx: "004", title: "Lessons Learned", desc: "Reflections on decisions, mistakes, and compounding wisdom." },
  { idx: "005", title: "Allocation Review", desc: "Quarterly rebalancing notes and strategic direction." },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-accent">
      <span className="size-1.5 bg-accent" />
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <main id="top">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
        <div
          className="pointer-events-none absolute -top-40 right-[-10%] size-[520px] rounded-full opacity-20 blur-[120px]"
          style={{ background: "var(--accent)" }}
        />
        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-36 lg:px-10 lg:pb-28 lg:pt-44">
          <Reveal className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
            <span className="size-2 rounded-full bg-accent pulse-dot" />
            Private Capital System · Self-Funded
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-8 max-w-4xl font-display text-5xl font-medium leading-[0.98] tracking-tight sm:text-7xl lg:text-[88px]">
              Capital that
              <br />
              compounds
              <span className="text-accent"> quietly.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              PinnateFlow is a private capital system for building, allocating,
              and compounding assets over time — across business, digital
              holdings, reserves, and human capital. We do not seek outside
              capital.
            </p>
          </Reveal>

          <Reveal delay={240} className="mt-12 flex flex-wrap items-center gap-4">
            <a
              href="#pillars"
              className="group inline-flex items-center gap-3 bg-accent px-7 py-4 font-mono text-[12px] uppercase tracking-[0.18em] text-black transition-colors hover:bg-foreground"
            >
              Explore the system
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-3 border border-line-strong px-7 py-4 font-mono text-[12px] uppercase tracking-[0.18em] text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              View portfolio
            </a>
          </Reveal>

          {/* Stat strip */}
          <Reveal delay={320}>
            <dl className="mt-20 grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-background p-6">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                    {s.label}
                  </dt>
                  <dd className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-4xl">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Ticker marquee */}
      <div
        aria-hidden="true"
        className="flex overflow-hidden border-b border-line bg-background-soft py-4"
      >
        <div className="flex shrink-0 animate-marquee">
          {[...ticker, ...ticker].map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-6 whitespace-nowrap px-6 font-mono text-[12px] uppercase tracking-[0.2em] text-faint"
            >
              {t}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Thesis */}
      <section id="thesis" className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:grid lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-32">
          <div className="lg:col-span-4">
            <Reveal>
              <SectionLabel>Thesis</SectionLabel>
            </Reveal>
          </div>
          <div className="mt-8 lg:col-span-8 lg:mt-0">
            <Reveal>
              <p className="font-display text-2xl font-normal leading-[1.35] tracking-tight sm:text-3xl lg:text-4xl">
                Wealth is not a single bet. It is a system of pillars that feed
                each other — cashflow funds reserves, reserves fund
                opportunity, opportunity compounds into freedom.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted">
                Every decision is made for the long term and documented openly.
                No leverage we can&apos;t cover, no position we don&apos;t
                understand, no capital we don&apos;t own. Smart money moves
                slowly, deliberately, and on its own terms.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section id="pillars" className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel>Capital Pillars</SectionLabel>
              <h2 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
                Four pillars, one system
              </h2>
            </div>
            <p className="max-w-xs font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-faint">
              Each pillar is independent yet feeds the others over time.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal
                key={p.no}
                delay={i * 80}
                className="group relative bg-background p-8 transition-colors duration-500 hover:bg-background-soft lg:p-12"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-sm text-accent">{p.no}</span>
                  <span className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
                    {p.tag}
                  </span>
                </div>
                <h3 className="mt-10 font-display text-2xl font-medium tracking-tight sm:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
                  {p.body}
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {p.meta.map((m) => (
                    <span
                      key={m}
                      className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
                    >
                      {m}
                    </span>
                  ))}
                </div>
                <span className="absolute bottom-8 right-8 text-faint opacity-0 transition-all duration-500 group-hover:right-6 group-hover:text-accent group-hover:opacity-100 lg:bottom-12 lg:right-12">
                  →
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio table */}
      <section id="portfolio" className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <Reveal>
            <SectionLabel>Portfolio</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
              Holdings register
            </h2>
          </Reveal>

          <Reveal className="mt-14 border-t border-line-strong">
            {/* header row */}
            <div className="hidden grid-cols-12 gap-4 border-b border-line py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-faint md:grid">
              <span className="col-span-5">Name</span>
              <span className="col-span-3">Type</span>
              <span className="col-span-2">Since</span>
              <span className="col-span-2 text-right">Category</span>
            </div>

            {portfolio.map((row) => (
              <div
                key={row.name}
                className="group grid grid-cols-1 gap-2 border-b border-line py-6 transition-colors hover:bg-background-soft md:grid-cols-12 md:items-center md:gap-4"
              >
                <div className="col-span-5 flex items-center gap-4">
                  <span className="size-2 shrink-0 rotate-45 bg-faint transition-colors duration-300 group-hover:bg-accent" />
                  <span className="font-display text-lg font-medium tracking-tight">
                    {row.name}
                  </span>
                </div>
                <span className="col-span-3 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
                  {row.round}
                </span>
                <span className="col-span-2 font-mono text-[12px] text-muted">
                  {row.since}
                </span>
                <div className="col-span-2 flex flex-wrap gap-2 md:justify-end">
                  {row.tags.map((t) => (
                    <span
                      key={t}
                      className="border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-faint"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Allocation */}
      <section id="allocation" className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:grid lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-32">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionLabel>Allocation</SectionLabel>
              <h2 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
                Where the capital sits
              </h2>
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">
                A target weighting across the four pillars. Rebalanced
                deliberately, never reactively. Phase 1 builds the base before
                weights shift toward growth.
              </p>
            </Reveal>

            <Reveal delay={120} className="mt-12">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-6xl font-medium tracking-tight">
                  68<span className="text-accent">%</span>
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                  Phase 1<br />complete
                </span>
              </div>
              <div className="mt-5 h-1 w-full max-w-sm bg-line">
                <div
                  className="bar-fill h-full bg-accent"
                  style={{ ["--w" as string]: "68%" }}
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-14 lg:col-span-7 lg:mt-0">
            <Reveal className="space-y-7">
              {allocation.map((a, i) => (
                <div key={a.label}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-lg tracking-tight">
                      {a.label}
                    </span>
                    <span className="font-mono text-sm text-muted">
                      {a.pct}%
                    </span>
                  </div>
                  <div className="mt-3 h-px w-full bg-line">
                    <div
                      className="bar-fill h-full bg-accent"
                      style={{
                        ["--w" as string]: `${a.pct}%`,
                        transitionDelay: `${0.15 + i * 0.12}s`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Journal */}
      <section id="journal" className="border-b border-line bg-background-soft">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel>Journal</SectionLabel>
              <h2 className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
                Written in the open
              </h2>
            </div>
            <span className="border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
              Coming soon
            </span>
          </Reveal>

          <div className="mt-14 border-t border-line-strong">
            {journal.map((item, i) => (
              <Reveal
                key={item.idx}
                delay={i * 60}
                className="group flex cursor-pointer items-center justify-between gap-6 border-b border-line py-7 transition-colors hover:bg-background"
              >
                <div className="flex items-baseline gap-5 lg:gap-8">
                  <span className="font-mono text-xs text-faint transition-colors group-hover:text-accent">
                    {item.idx}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium tracking-tight transition-colors group-hover:text-accent sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-sm text-muted">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent">
                  →
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section id="contact" className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
        <div className="relative mx-auto max-w-7xl px-6 py-28 text-center lg:px-10 lg:py-40">
          <Reveal>
            <SectionLabel>
              {"Built quietly · Managed naturally"}
            </SectionLabel>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mx-auto mt-8 max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
              Growing one flow
              <br />
              at a time.
            </h2>
          </Reveal>
          <Reveal delay={200} className="mt-12 flex justify-center">
            <a
              href="mailto:hello@pinnateflow.com"
              className="group inline-flex items-center gap-3 bg-accent px-8 py-4 font-mono text-[12px] uppercase tracking-[0.18em] text-black transition-colors hover:bg-foreground"
            >
              hello@pinnateflow.com
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center border border-line-strong text-accent">
              <span className="block size-2 rotate-45 bg-accent" />
            </span>
            <span className="font-display text-sm font-semibold tracking-tight">
              PinnateFlow
            </span>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
            Private Capital · Self-Funded · {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </main>
  );
}
