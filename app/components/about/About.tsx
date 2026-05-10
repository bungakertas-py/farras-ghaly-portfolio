"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// CV flipbook — client-only (pdfjs-dist uses DOMMatrix at import time).
const PdfBook = dynamic(() => import("../PdfBook"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-on-surface-variant)]">
        Loading CV...
      </span>
    </div>
  ),
});

// Skill list shown in the left slide-in panel.
const SKILLS: { label: string; note: string }[] = [
  { label: "AERMOD", note: "Air Dispersion Modeling" },
  { label: "WRF-Chem", note: "Coupled Meteorology & Chemistry" },
  { label: "Python", note: "Automation & Geospatial ML" },
  { label: "LaTeX", note: "Technical Documentation" },
  { label: "ERA5 / GFS", note: "Reanalysis Input Data" },
];

/**
 * About — grayscale portrait centered with atmospheric fade. Two small
 * tab-style handles flank the photo: left opens a Skills glass panel,
 * right opens the CV glass flipbook. Both panels mirror the same glass
 * treatment and slide in from their respective edges.
 */
export default function About() {
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [skillsOpen, setSkillsOpen] = useState(false);

  const anyOpen = cvOpen || skillsOpen;
  const closeAll = () => {
    setCvOpen(false);
    setSkillsOpen(false);
  };

  // Esc closes whichever panel is open
  useEffect(() => {
    if (!anyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [anyOpen]);

  // Lock body scroll while any panel is open
  useEffect(() => {
    if (!anyOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [anyOpen]);

  return (
    <section
      id="about"
      className="relative bg-[var(--color-background)] px-[var(--spacing-margin)] py-[var(--spacing-unit-xxl)]"
    >
      {/* Blur wrapper — entire section blurs when either panel slides in */}
      <div
        className={`transition-[filter] duration-500 ${
          anyOpen ? "blur-[6px]" : "blur-0"
        }`}
        aria-hidden={anyOpen}
      >
        {/* Section header — kept for portfolio rhythm */}
        <div className="mb-[var(--spacing-unit-xxl)] flex items-baseline justify-between border-b border-[var(--color-outline-variant)] pb-[var(--spacing-unit-sm)]">
          <div className="flex items-baseline gap-[var(--spacing-unit-md)]">
            <span className="font-mono text-[12px] uppercase tracking-[0.25em] text-[var(--color-aqi-unhealthy)]">
              01 / OBSERVER
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(40px,6vw,72px)] font-bold leading-none tracking-[-0.02em] text-[var(--color-primary)]">
              About
            </h2>
          </div>
        </div>

        <div className="flex w-full flex-col items-center">
          {/* Portrait row — small handle tabs flank the centered photo */}
          <div className="relative mb-[var(--spacing-unit-xl)] flex w-full max-w-5xl items-center justify-center">
            {/* SKILLS handle — left edge */}
            <button
              type="button"
              onClick={() => setSkillsOpen(true)}
              aria-label="View skills"
              className="group/skills absolute left-0 top-1/2 z-10 flex -translate-y-1/2 items-center gap-[var(--spacing-unit-sm)] border border-[var(--color-outline-variant)]/50 bg-white/40 px-[var(--spacing-unit-md)] py-[var(--spacing-unit-sm)] backdrop-blur-xl transition-all duration-300 hover:border-[var(--color-primary)] hover:bg-white/70 hover:pl-[var(--spacing-unit-lg)]"
            >
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--color-aqi-unhealthy)]">
                Skills
              </span>
              <span className="text-[16px] leading-none text-[var(--color-primary)] transition-transform duration-300 group-hover/skills:translate-x-1">
                →
              </span>
            </button>

            {/* Portrait — grayscale + atmospheric-fade */}
            <div className="relative w-full max-w-lg flex-shrink-0">
              <div className="atmospheric-fade flex justify-center">
                {!photoLoaded && (
                  <div className="absolute inset-0 animate-pulse bg-[var(--color-surface-container-low)]" />
                )}
                <Image
                  src="/images/farras.png"
                  alt="Farras Ghaly portrait"
                  width={846}
                  height={940}
                  priority
                  onLoad={() => setPhotoLoaded(true)}
                  className={`h-auto w-full grayscale contrast-110 brightness-105 transition-opacity duration-500 ${
                    photoLoaded ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>
            </div>

            {/* CV handle — right edge */}
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              aria-label="View Curriculum Vitae"
              className="group/cv absolute right-0 top-1/2 z-10 flex -translate-y-1/2 items-center gap-[var(--spacing-unit-sm)] border border-[var(--color-outline-variant)]/50 bg-white/40 px-[var(--spacing-unit-md)] py-[var(--spacing-unit-sm)] backdrop-blur-xl transition-all duration-300 hover:border-[var(--color-primary)] hover:bg-white/70 hover:pr-[var(--spacing-unit-lg)]"
            >
              <span className="text-[16px] leading-none text-[var(--color-primary)] transition-transform duration-300 group-hover/cv:-translate-x-1">
                ←
              </span>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--color-aqi-unhealthy)]">
                View CV
              </span>
            </button>
          </div>

          {/* Content description — horizon line, headline, full-width body,
              affiliation, CTAs, tertiary links */}
          <div className="flex w-full flex-col items-center gap-[var(--spacing-unit-lg)] text-center">
            <div className="horizon-line mb-[var(--spacing-unit-sm)]" />

            <h3 className="font-[family-name:var(--font-display)] text-[clamp(32px,4.5vw,56px)] font-semibold leading-[1.15] tracking-[-0.02em] text-[var(--color-primary)]">
              Environmental Meteorology Enthusiast.
            </h3>

            <p className="w-full text-[clamp(15px,1.4vw,18px)] leading-[1.65] text-[var(--color-on-surface-variant)]">
              Translate atmosfer yang invisible jadi data yang actually usable
              buat dokumen lingkungan, kajian polusi, dan input kebijakan udara.
              Spesialisasi pada pemodelan dispersi (AERMOD), simulasi atmosfer
              (WRF / WRF-Chem), dan post-processing untuk komunikasi hasil ke
              audiens teknis maupun publik.
            </p>

            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--color-aqi-unhealthy)]">
              Atmospheric and Planetary Sciences · Institut Teknologi Sumatera
            </p>

            <div className="flex flex-wrap items-center justify-center gap-[var(--spacing-unit-md)] pt-[var(--spacing-unit-md)]">
              <a
                href="mailto:ghalyfarras0@gmail.com"
                className="inline-block bg-[var(--color-primary-container)] px-[var(--spacing-unit-xl)] py-[var(--spacing-unit-md)] font-[family-name:var(--font-display)] text-[14px] font-bold uppercase tracking-[0.1em] text-[var(--color-on-primary)] transition-colors duration-300 hover:bg-[var(--color-secondary-fixed)] hover:text-[var(--color-primary-container)]"
              >
                Get in touch
              </a>
            </div>

            <div className="mt-[var(--spacing-unit-md)] flex flex-wrap items-baseline justify-center gap-x-[var(--spacing-unit-md)] gap-y-[var(--spacing-unit-xs)] font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-on-surface-variant)]">
              <a
                href="https://www.linkedin.com/in/farras-ghaly"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--color-aqi-unhealthy)]"
              >
                linkedin.com/in/farras-ghaly
              </a>
              <span className="text-[var(--color-outline)]/40">/</span>
              <span className="select-all text-[var(--color-on-surface-variant)]">
                ghalyfarras0@gmail.com
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Shared dim backdrop — covers viewport when either panel is open */}
      <div
        onClick={closeAll}
        className={`fixed inset-0 z-40 bg-black/35 backdrop-blur-[2px] transition-opacity duration-500 ${
          anyOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />

      {/* SKILLS slide-in glass panel — slides from the LEFT edge */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Skills overview"
        className={`fixed left-0 top-0 z-50 h-screen w-[min(560px,90vw)] border-r border-[var(--color-outline-variant)] bg-white/15 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_0_80px_rgba(0,0,0,0.25)] transition-transform duration-500 ease-out ${
          skillsOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[var(--color-outline-variant)] bg-white/10 px-[var(--spacing-unit-lg)] py-[var(--spacing-unit-md)] backdrop-blur-md">
          <div className="flex items-baseline gap-[var(--spacing-unit-md)]">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--color-aqi-unhealthy)]">
              01 / OBSERVER
            </span>
            <span className="font-[family-name:var(--font-display)] text-[18px] font-semibold tracking-[-0.01em] text-[var(--color-primary)]">
              Skills
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-on-surface-variant)] md:inline">
              {SKILLS.length} items · atmospheric stack
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSkillsOpen(false)}
            aria-label="Close skills"
            className="group/x flex h-9 w-9 items-center justify-center border border-[var(--color-outline-variant)] text-[18px] leading-none text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary)] hover:text-white"
          >
            <span className="transition-transform duration-200 group-hover/x:rotate-90">×</span>
          </button>
        </div>

        {/* Skill list body */}
        <div className="flex h-[calc(100vh-69px)] flex-col gap-[var(--spacing-unit-lg)] overflow-auto px-[var(--spacing-unit-xl)] py-[var(--spacing-unit-xl)]">
          {SKILLS.map((skill, i) => (
            <div
              key={skill.label}
              className="flex flex-col gap-[var(--spacing-unit-xs)] border-b border-[var(--color-outline-variant)]/40 pb-[var(--spacing-unit-md)] last:border-b-0"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-[family-name:var(--font-display)] text-[clamp(24px,3vw,32px)] font-semibold leading-tight tracking-[-0.01em] text-[var(--color-primary)]">
                  {skill.label}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-outline)]">
                  {String(i + 1).padStart(2, "0")} / {String(SKILLS.length).padStart(2, "0")}
                </span>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-on-surface-variant)]">
                {skill.note}
              </span>
            </div>
          ))}
        </div>
      </aside>

      {/* CV slide-in glass panel — slides from the RIGHT edge */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Curriculum Vitae preview"
        className={`fixed right-0 top-0 z-50 h-screen w-[min(960px,96vw)] border-l border-[var(--color-outline-variant)] bg-white/15 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_0_80px_rgba(0,0,0,0.25)] transition-transform duration-500 ease-out ${
          cvOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[var(--color-outline-variant)] bg-white/10 px-[var(--spacing-unit-lg)] py-[var(--spacing-unit-md)] backdrop-blur-md">
          <div className="flex items-baseline gap-[var(--spacing-unit-md)]">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--color-aqi-unhealthy)]">
              01 / OBSERVER
            </span>
            <span className="font-[family-name:var(--font-display)] text-[18px] font-semibold tracking-[-0.01em] text-[var(--color-primary)]">
              Curriculum Vitae
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-on-surface-variant)] md:inline">
              flip to read · download for offline
            </span>
          </div>
          <button
            type="button"
            onClick={() => setCvOpen(false)}
            aria-label="Close CV"
            className="group/x flex h-9 w-9 items-center justify-center border border-[var(--color-outline-variant)] text-[18px] leading-none text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary)] hover:text-white"
          >
            <span className="transition-transform duration-200 group-hover/x:rotate-90">×</span>
          </button>
        </div>

        <div className="flex h-[calc(100vh-69px)] items-center justify-center overflow-auto px-[var(--spacing-unit-md)] py-[var(--spacing-unit-lg)]">
          {cvOpen && (
            <PdfBook
              pdfUrl="/farras-ghaly-cv.pdf"
              filename="farras-ghaly-cv.pdf"
              downloadLabel="Download CV ↓"
              surface="light"
              targetHeight={540}
            />
          )}
        </div>
      </aside>
    </section>
  );
}
