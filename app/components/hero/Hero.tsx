import ContourCanvas from "./ContourCanvas";
import WindCanvas from "./WindCanvas";

type Props = {
  onOpenMap: () => void;
};

export default function Hero({ onOpenMap }: Props) {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#101824]">
      {/* layer 1 — concentration contour (slow-drifting noise field) */}
      <ContourCanvas />
      {/* layer 2 — wind particle streaks */}
      <WindCanvas />

      {/* top bar */}
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-[var(--spacing-margin)] py-[var(--spacing-unit-md)]">
        <div className="font-[family-name:var(--font-display)] text-[20px] font-bold tracking-tight text-white">
          FARRAS GHALY
        </div>
        <nav className="hidden gap-[var(--spacing-unit-lg)] text-[13px] uppercase tracking-[0.15em] text-white/80 md:flex">
          <a href="#about" className="transition-colors hover:text-[var(--color-haze)]">About</a>
          <a href="#projects" className="transition-colors hover:text-[var(--color-haze)]">Projects</a>
          <button
            type="button"
            onClick={onOpenMap}
            className="transition-colors hover:text-[var(--color-haze)]"
          >
            Map
          </button>
          <a href="#documentation" className="transition-colors hover:text-[var(--color-haze)]">Docs</a>
          <a href="#credentials" className="transition-colors hover:text-[var(--color-haze)]">Credentials</a>
          <a href="#contact" className="transition-colors hover:text-[var(--color-haze)]">Contact</a>
        </nav>
        <div className="flex items-center gap-[var(--spacing-unit-sm)]">
          <span className="block h-2 w-2 animate-pulse rounded-full bg-[var(--color-aqi-unhealthy)]" />
          <span className="text-[11px] uppercase tracking-[0.18em] text-white/70">
            ATMOSPHERIC SYSTEMS / LIVE
          </span>
        </div>
      </header>

      {/* hero content — bottom asymmetric block */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-[var(--spacing-margin)] pb-[var(--spacing-unit-xl)]">
        <div className="asymmetric-grid items-end">
          <div className="col-span-12 md:col-span-7">
            <p className="mb-[var(--spacing-unit-md)] inline-block bg-black/35 px-[var(--spacing-unit-sm)] py-[6px] font-mono text-[12px] uppercase tracking-[0.25em] text-white backdrop-blur-sm">
              ENVIRONMENTAL METEOROLOGY · AIR QUALITY MODELING
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(52px,10.5vw,128px)] font-extrabold leading-[0.92] tracking-[-0.04em] text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.35)]">
              FROM SKY<br />TO DATA
            </h1>
          </div>
          <div className="col-span-12 mt-[var(--spacing-unit-lg)] md:col-start-9 md:col-span-4 md:mt-0 flex flex-col gap-[var(--spacing-unit-md)] md:pb-[var(--spacing-unit-sm)]">
            <p className="text-[17px] leading-[1.5] text-white/85">
              Translating wind, terrain, and emissions into actionable
              atmospheric data structures. AERMOD · WRF-Chem · GIS.
            </p>
            <div className="flex flex-wrap items-center gap-[var(--spacing-unit-md)] pt-[var(--spacing-unit-sm)]">
              <a
                href="#projects"
                className="inline-block bg-white px-[var(--spacing-unit-md)] py-[var(--spacing-unit-sm)] text-[13px] font-bold uppercase tracking-[0.15em] text-[var(--color-primary)] transition-colors hover:bg-[var(--color-haze)]"
              >
                View Projects →
              </a>
              <button
                type="button"
                onClick={onOpenMap}
                className="inline-block border border-white/40 px-[var(--spacing-unit-md)] py-[var(--spacing-unit-sm)] text-[13px] font-bold uppercase tracking-[0.15em] text-white transition-colors hover:border-white"
              >
                Explore Map
              </button>
            </div>
          </div>
        </div>

        {/* bottom data strip */}
        <div className="mt-[var(--spacing-unit-xl)] flex flex-wrap items-baseline gap-x-[var(--spacing-unit-xxl)] gap-y-[var(--spacing-unit-md)] border-t border-white/15 pt-[var(--spacing-unit-md)]">
          <DataChip label="PROJECTS" value="17" />
          <DataChip label="POLLUTANTS MODELED" value="10+" />
          <DataChip label="AERMOD SCENARIOS" value="20+" />
          <DataChip label="WRF / WRF-CHEM RUNS" value="15+" />
        </div>
      </div>

      {/* corner registration marks — Swiss style */}
      <div className="pointer-events-none absolute left-[var(--spacing-unit-md)] top-[var(--spacing-unit-md)] z-10 h-3 w-3 border-l border-t border-white/40" />
      <div className="pointer-events-none absolute right-[var(--spacing-unit-md)] top-[var(--spacing-unit-md)] z-10 h-3 w-3 border-r border-t border-white/40" />
      <div className="pointer-events-none absolute left-[var(--spacing-unit-md)] bottom-[var(--spacing-unit-md)] z-10 h-3 w-3 border-l border-b border-white/40" />
      <div className="pointer-events-none absolute right-[var(--spacing-unit-md)] bottom-[var(--spacing-unit-md)] z-10 h-3 w-3 border-r border-b border-white/40" />
    </section>
  );
}

function DataChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-[10px] uppercase tracking-[0.2em] text-white/50">{label}</span>
      <span className="text-[18px] font-semibold text-white">{value}</span>
    </div>
  );
}
