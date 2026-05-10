"use client";

import dynamic from "next/dynamic";

const PdfBook = dynamic(() => import("../PdfBook"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[640px] w-[920px] max-w-full items-center justify-center bg-[var(--color-surface-container-low)]">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-on-surface-variant)]">
        Loading credentials...
      </span>
    </div>
  ),
});

/**
 * Credentials section — single flipbook of every certificate merged into one
 * PDF, mirroring the visual treatment of the CV (About) and modules (Catalogue).
 * Category dividers live inside the PDF itself; the surrounding section just
 * presents the book.
 */
export default function Credentials() {
  return (
    <section
      id="credentials"
      className="relative bg-[var(--color-background)] px-[var(--spacing-margin)] py-[var(--spacing-unit-xxl)]"
    >
      {/* Section header */}
      <div className="mb-[var(--spacing-unit-xl)] flex items-baseline justify-between border-b border-[var(--color-outline)]/30 pb-[var(--spacing-unit-sm)]">
        <div className="flex items-baseline gap-[var(--spacing-unit-md)]">
          <span className="font-mono text-[12px] uppercase tracking-[0.25em] text-[var(--color-aqi-unhealthy)]">
            05 / CREDENTIALS
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(40px,6vw,72px)] font-bold leading-none tracking-[-0.02em] text-[var(--color-primary)]">
            Certificates
          </h2>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-on-surface-variant)]">
          8 Certificates · 2 More · 3 Groups · Flip to browse
        </span>
      </div>

      {/* Meta strip — quick scan of categories without opening the book */}
      <div className="mb-[var(--spacing-unit-xl)] grid grid-cols-1 gap-[var(--spacing-unit-md)] md:grid-cols-2 xl:grid-cols-4">
        <MetaCell tag="01" title="Asisten Praktikum" count="2 sertifikat" detail="Pemodelan Cuaca & Iklim 1 · Analisis Data Cuaca & Iklim · ITERA 2024/2025" />
        <MetaCell tag="02" title="Pelatihan" count="5 sertifikat" detail="HEC-RAS · Geosoftware ML (Dasar + Lanjut) · WebGIS QGIS+JS · InciTe English" />
        <MetaCell tag="03" title="Prestasi Nasional" count="1 sertifikat" detail="P2MW 2024 — Qibla Sajadah Ramah Lingkungan, Kemdikbudristek" />
        <MetaCell tag="+" title="More" count="2 roles" detail="Asisten Meteorologi Terapan · Koordinator Asisten Pemodelan Cuaca & Iklim" />
      </div>

      {/* Flipbook — sits centered on the soft background. Drag the corners
          or use the inline nav buttons to browse all 15 pages including the
          category dividers. Download brings the merged PDF. */}
      <div className="flex w-full justify-center py-[var(--spacing-unit-md)]">
        <PdfBook
          pdfUrl="/credentials.pdf"
          filename="farras-ghaly-credentials.pdf"
          surface="light"
          targetHeight={440}
          hideDownload
        />
      </div>
    </section>
  );
}

function MetaCell({
  tag,
  title,
  count,
  detail,
}: {
  tag: string;
  title: string;
  count: string;
  detail: string;
}) {
  return (
    <div className="flex flex-col gap-[var(--spacing-unit-xs)] border-l-2 border-[var(--color-aqi-unhealthy)] pl-[var(--spacing-unit-md)]">
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--color-aqi-unhealthy)]">
        {tag} / {count}
      </span>
      <span className="font-[family-name:var(--font-display)] text-[clamp(18px,2vw,24px)] font-semibold leading-tight tracking-[-0.01em] text-[var(--color-primary)]">
        {title}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] leading-[1.5] text-[var(--color-on-surface-variant)]">
        {detail}
      </span>
    </div>
  );
}
