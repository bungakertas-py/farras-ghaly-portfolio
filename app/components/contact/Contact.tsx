"use client";

/**
 * Contact section + footer. Mirrors the Catalogue structure (top "previous"
 * strip, section header, then the dominant content). Dark surface for visual
 * rhythm after the white Catalogue section. The CV flipbook lives in the
 * About section now (slide-in glass panel), no longer here.
 */
export default function Contact() {
  const goTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-screen flex-col bg-[var(--color-primary-container)] text-white"
    >
      {/* Previous nav — top strip links back to Credentials (the section
          immediately above Contact in the new ordering). */}
      <a
        href="#credentials"
        className="group/prev flex h-[52px] flex-shrink-0 items-center justify-between border-b border-white/10 px-[var(--spacing-margin)] transition-colors hover:bg-white/5"
      >
        <div className="flex items-center gap-[var(--spacing-unit-md)]">
          <span className="text-[18px] leading-none text-white/55 transition-all duration-300 group-hover/prev:-translate-y-1 group-hover/prev:text-[var(--color-haze)]">
            ↑
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/55 group-hover/prev:text-white">
            Previous · Credentials
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
          05 / CREDENTIALS
        </span>
      </a>

      <div className="flex flex-1 flex-col px-[var(--spacing-margin)] py-[var(--spacing-unit-xxl)]">
        {/* Section header */}
        <div className="flex items-baseline justify-between border-b border-white/15 pb-[var(--spacing-unit-md)]">
          <span className="font-mono text-[12px] uppercase tracking-[0.25em] text-[var(--color-aqi-unhealthy)]">
            06 / CONTACT
          </span>
          <span className="font-mono text-[12px] uppercase tracking-[0.25em] text-white/55">
            END OF TRANSMISSION
          </span>
        </div>

        {/* Tagline echo */}
        <div className="asymmetric-grid mt-[var(--spacing-unit-xl)]">
          <div className="col-span-12 md:col-span-8">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(56px,10vw,120px)] font-extrabold leading-[0.92] tracking-[-0.04em] text-white">
              From sky,
              <br />
              to data.
            </h2>
          </div>
          <div className="col-span-12 mt-[var(--spacing-unit-lg)] md:col-start-9 md:col-span-4 md:mt-0 md:self-end">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-haze)]">
              Open for collaboration
            </p>
            <p className="mt-[var(--spacing-unit-md)] text-[16px] leading-[1.55] text-white/75">
              Tertarik kolaborasi pemodelan kualitas udara, kajian dampak
              lingkungan, atau riset atmosfer dan iklim. Saya senang
              terhubung untuk diskusi proyek atau kerja sama.
            </p>
          </div>
        </div>

        {/* Contact channels — Swiss data grid */}
        <div className="asymmetric-grid mt-[var(--spacing-unit-xxl)]">
          <div className="col-span-12 md:col-start-5 md:col-span-8">
            <ContactRow
              label="Email"
              value="ghalyfarras0@gmail.com"
              href="mailto:ghalyfarras0@gmail.com"
              copyable
            />
            <ContactRow
              label="LinkedIn"
              value="linkedin.com/in/farras-ghaly"
              href="https://www.linkedin.com/in/farras-ghaly"
              external
            />
            <ContactRow
              label="Phone"
              value="+62 813 7822 9377"
              href="tel:+6281378229377"
            />
          </div>
        </div>

        {/* CTA + footer */}
        <div className="mt-auto pt-[var(--spacing-unit-xxl)]">
          <div className="asymmetric-grid items-end">
            <div className="col-span-12 md:col-span-8">
              <a
                href="mailto:ghalyfarras0@gmail.com"
                className="inline-block bg-[var(--color-secondary-container)] px-[var(--spacing-unit-lg)] py-[var(--spacing-unit-md)] font-[family-name:var(--font-display)] text-[clamp(20px,2.4vw,28px)] font-bold uppercase tracking-[-0.005em] text-[var(--color-on-secondary-container)] transition-colors hover:bg-white hover:text-[var(--color-primary)]"
              >
                Get in touch ↗
              </a>
            </div>
            <div className="col-span-12 mt-[var(--spacing-unit-lg)] md:col-start-9 md:col-span-4 md:mt-0">
              <button
                onClick={goTop}
                className="group/top flex items-center gap-[var(--spacing-unit-sm)] font-mono text-[11px] uppercase tracking-[0.25em] text-white/60 transition-colors hover:text-white"
              >
                <span className="transition-transform duration-300 group-hover/top:-translate-y-1">
                  ↑
                </span>
                Back to top
              </button>
            </div>
          </div>

          {/* footer strip */}
          <div className="mt-[var(--spacing-unit-xxl)] flex flex-wrap items-baseline justify-between gap-y-[var(--spacing-unit-sm)] border-t border-white/15 pt-[var(--spacing-unit-md)] font-mono text-[10px] uppercase tracking-[0.25em] text-white/45">
            <span>© 2026 Farras Ghaly</span>
            <span>Environmental Meteorology · Air Quality Modeling</span>
            <span>Built with Next.js · MapLibre · Atmospheric Design System</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  label,
  value,
  href,
  external,
  download,
  copyable,
}: {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  download?: boolean;
  copyable?: boolean;
}) {
  const valueClass = href
    ? "text-white transition-colors hover:text-[var(--color-haze)]"
    : "text-white/85";

  const valueContent = href ? (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download ? "" : undefined}
      className={valueClass}
    >
      {value}
    </a>
  ) : (
    <span className={`${valueClass} ${copyable ? "select-all" : ""}`}>
      {value}
    </span>
  );

  return (
    <div className="grid grid-cols-[140px_1fr] items-baseline gap-[var(--spacing-unit-md)] border-b border-white/10 py-[var(--spacing-unit-md)] last:border-b-0">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/45">
        {label}
      </span>
      <span className="font-[family-name:var(--font-display)] text-[clamp(20px,2.2vw,28px)] font-medium leading-[1.2] tracking-[-0.01em]">
        {valueContent}
      </span>
    </div>
  );
}
