"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";

const PdfBook = dynamic(() => import("./PdfBook"), {
  ssr: false,
  loading: () => null,
});

type Props = {
  pdfUrl: string;
  title: string;
  type: string;
  scope?: string;
  filename?: string;
  downloadLabel?: string;
  onClose: () => void;
};

/**
 * Full-screen modal that displays a PDF as a flippable book. Triggered by
 * clicking a module-type pin on the interactive map. Backdrop click and
 * Esc close the modal; the underlying page scroll is locked while open.
 */
export default function PdfBookModal({
  pdfUrl,
  title,
  type,
  scope,
  filename,
  downloadLabel = "Download PDF ↓",
  onClose,
}: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-[var(--color-primary-container)]/96 backdrop-blur-md"
      onClick={onClose}
    >
      {/* Header strip */}
      <div className="flex items-baseline justify-between border-b border-white/15 px-[var(--spacing-margin)] py-[var(--spacing-unit-md)]">
        <div className="flex items-baseline gap-[var(--spacing-unit-md)]">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-aqi-unhealthy)]">
            {type}
          </span>
          <h3 className="font-[family-name:var(--font-display)] text-[clamp(18px,2vw,24px)] font-semibold leading-none text-white">
            {title}
          </h3>
        </div>
        <button
          onClick={onClose}
          aria-label="Close"
          className="flex h-9 w-9 items-center justify-center border border-white/30 text-[20px] leading-none text-white transition-colors hover:border-white hover:bg-white hover:text-[var(--color-primary)]"
        >
          ×
        </button>
      </div>

      {/* Book area — clicking the book itself shouldn't close, only backdrop clicks do */}
      <div
        className="flex flex-1 flex-col items-center justify-center overflow-auto px-[var(--spacing-margin)] py-[var(--spacing-unit-lg)]"
        onClick={(e) => e.stopPropagation()}
      >
        <PdfBook
          pdfUrl={pdfUrl}
          filename={filename ?? "document.pdf"}
          surface="dark"
          targetHeight={620}
          downloadLabel={downloadLabel}
        />
        {scope && (
          <p className="mx-auto mt-[var(--spacing-unit-md)] max-w-[640px] text-center text-[14px] leading-[1.6] text-white/65">
            {scope}
          </p>
        )}
      </div>

      {/* Footer hint */}
      <div className="border-t border-white/10 px-[var(--spacing-margin)] py-[var(--spacing-unit-sm)] text-center font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
        Click outside, press Esc, or × to close
      </div>
    </div>
  );
}
