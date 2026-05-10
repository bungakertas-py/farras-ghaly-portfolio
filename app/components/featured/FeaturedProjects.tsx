"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import projectsData from "../../data/projects.json";

const PdfBook = dynamic(() => import("../PdfBook"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[720px] items-center justify-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">
        Loading module...
      </span>
    </div>
  ),
});

type ProjectImage = { src: string; label: string };
type Project = {
  id: string;
  kind?: "workplace" | "module";
  slug: string;
  title: string;
  type: string;
  city: string;
  year: number;
  model: string;
  pollutants?: string[];
  scope: string;
  role: string;
  client?: string;
  link?: string;
  images?: ProjectImage[];
  pdfUrl?: string;
};

// Featured carousel includes any project with images OR a pdfUrl (modules)
const projects: Project[] = (projectsData as Project[]).filter(
  (p) => (p.images && p.images.length > 0) || p.pdfUrl
);

const ROTATE_MS = 3500;

type Props = {
  onOpenMap: () => void;
};

/**
 * Click-based catalogue. Light surface, edge-mounted orange nav tabs, and a
 * single dominant image per project. Within a project the 1-3 images
 * auto-rotate every ~3.5s with a crossfade. Caption sits below the image.
 */
export default function FeaturedProjects({ onOpenMap }: Props) {
  const [current, setCurrent] = useState(0);
  const [activeImg, setActiveImg] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const inViewRef = useRef(false);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % projects.length);
    setActiveImg(0);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + projects.length) % projects.length);
    setActiveImg(0);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current =
          entry.isIntersecting && entry.intersectionRatio > 0.4;
      },
      { threshold: [0, 0.4, 0.8] }
    );
    io.observe(el);
    const onKey = (e: KeyboardEvent) => {
      if (!inViewRef.current) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, [next, prev]);

  const project = projects[current];
  const images = project.images ?? [];

  useEffect(() => {
    if (project.kind === "module") return;
    if (images.length <= 1) return;
    const id = setInterval(() => {
      setActiveImg((i) => (i + 1) % images.length);
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, [current, images.length, project.kind]);

  const nextProject = projects[(current + 1) % projects.length];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col bg-white"
    >
      {/* edge nav — orange tabs vertically centered, expand on hover */}
      <EdgeNav onClick={prev} label="Previous project" side="left">
        ‹
      </EdgeNav>
      <EdgeNav onClick={next} label="Next project" side="right">
        ›
      </EdgeNav>

      {/* header */}
      <div className="flex items-baseline justify-between px-[var(--spacing-margin)] pt-[var(--spacing-unit-lg)]">
        <div className="flex items-baseline gap-[var(--spacing-unit-md)]">
          <span className="font-mono text-[12px] uppercase tracking-[0.25em] text-[var(--color-aqi-unhealthy)]">
            02 / PROJECT
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(20px,2.4vw,28px)] font-semibold leading-none tracking-[-0.01em] text-[var(--color-primary)]">
            Catalogue
          </h2>
        </div>
        <span className="font-mono text-[12px] uppercase tracking-[0.25em] text-[var(--color-on-surface-variant)]">
          {String(current + 1).padStart(2, "0")}
          <span className="text-[var(--color-outline)]/40"> / </span>
          {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      {/* slide content — keyed on project so it re-mounts and animates in.
          Image dominates the column; caption is compact below. */}
      <div
        key={current}
        className="flex flex-1 flex-col px-[var(--spacing-unit-md)] pb-[var(--spacing-unit-md)] pt-[var(--spacing-unit-sm)] animate-slide-enter"
      >
        {/* Image fills the full margin-to-margin width, takes all remaining
            vertical space via flex-1. Image is the primary content; caption
            below is intentionally compact. */}
        <div className="group relative flex w-full flex-1 items-center justify-center min-h-0">
          {project.kind === "module" && project.pdfUrl ? (
            <PdfBook
              pdfUrl={project.pdfUrl}
              filename={`${project.slug}.pdf`}
              surface="light"
              targetHeight={560}
              downloadLabel="Download Module ↓"
            />
          ) : (
            images.map((img, i) => (
              <Image
                key={img.src}
                src={img.src}
                alt={img.label}
                fill
                sizes="100vw"
                className={`object-contain saturate-[0.2] transition-[opacity,filter,transform] duration-[700ms] ease-out group-hover:saturate-100 group-hover:scale-[1.01] ${
                  i === activeImg ? "opacity-100" : "opacity-0"
                }`}
                priority={i === 0}
                unoptimized={img.src.endsWith(".gif")}
              />
            ))
          )}
        </div>

        {/* Caption block — compact, sits below image. Constrained width for
            readability while the image above runs the full content area. */}
        <div className="mx-auto mt-[var(--spacing-unit-sm)] w-full max-w-[1700px] px-[var(--spacing-unit-md)] text-[var(--color-primary)]">
          {/* Image label + dot indicators (hidden for module slides) */}
          {project.kind !== "module" && (
            <div className="flex items-center justify-between gap-[var(--spacing-unit-md)] border-b border-[var(--color-outline)]/20 pb-[6px]">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-on-surface)]">
                {images[activeImg]?.label}
              </span>
              {images.length > 1 && (
                <div className="flex items-center gap-[6px]">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      aria-label={`Image ${i + 1}`}
                      className={`h-[2px] transition-all duration-300 ${
                        i === activeImg
                          ? "w-8 bg-[var(--color-aqi-unhealthy)]"
                          : "w-4 bg-[var(--color-outline)]/40 hover:bg-[var(--color-outline)]"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="mt-[var(--spacing-unit-sm)] flex flex-wrap items-baseline justify-between gap-x-[var(--spacing-unit-md)] gap-y-[2px]">
            <h3 className="font-[family-name:var(--font-display)] text-[clamp(16px,1.8vw,22px)] font-semibold leading-tight tracking-[-0.01em]">
              {project.title}
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-on-surface-variant)]">
              {project.year} / {project.type}
            </span>
          </div>
          <p className="mt-[4px] max-w-[90ch] text-[12.5px] leading-[1.45] text-[var(--color-on-surface-variant)]">
            {project.scope}
          </p>
          <div className="mt-[var(--spacing-unit-sm)] flex flex-wrap items-baseline justify-between gap-x-[var(--spacing-unit-md)] gap-y-[2px]">
            <div className="flex flex-wrap items-baseline gap-x-[var(--spacing-unit-sm)] gap-y-[2px] font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-on-surface-variant)]">
              <span>{project.city}</span>
              <span className="text-[var(--color-outline)]/40">/</span>
              <span>{project.model}</span>
              {project.pollutants && project.pollutants.length > 0 && (
                <>
                  <span className="text-[var(--color-outline)]/40">/</span>
                  <span>{project.pollutants.slice(0, 6).join(" · ")}</span>
                </>
              )}
              {project.client && (
                <>
                  <span className="text-[var(--color-outline)]/40">/</span>
                  <span>{project.client}</span>
                </>
              )}
            </div>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-[5px] border border-[var(--color-primary)] px-[var(--spacing-unit-sm)] py-[4px] font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-primary)] transition-colors hover:bg-[var(--color-primary)] hover:text-white"
              >
                View Publication ↗
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Open-Field-Map trigger — Swiss CTA strip. White surface continues
          the catalogue, orange used as small accent only (arrow + tag), bold
          display title carries the prominence. Hover lifts arrow + flips to
          dark primary surface. Matches the rest of the portfolio palette. */}
      <button
        type="button"
        onClick={onOpenMap}
        aria-label="Open Field Coverage map"
        className="group/openmap mt-auto flex items-center justify-center gap-[var(--spacing-unit-lg)] border-t-[3px] border-[var(--color-aqi-unhealthy)] bg-[var(--color-surface)] px-[var(--spacing-margin)] py-[var(--spacing-unit-lg)] text-[var(--color-primary)] transition-colors duration-300 hover:bg-[var(--color-primary)] hover:text-white"
      >
        <span className="relative flex h-12 w-12 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-[var(--color-aqi-unhealthy)]/30" aria-hidden="true" />
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-aqi-unhealthy)] text-[26px] leading-none font-light text-white transition-transform duration-300 group-hover/openmap:-translate-y-1">
            ↑
          </span>
        </span>
        <span className="flex flex-col items-start">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--color-aqi-unhealthy)]">
            03 / FIELD COVERAGE
          </span>
          <span className="font-[family-name:var(--font-display)] text-[clamp(22px,2.6vw,32px)] font-bold leading-tight tracking-[-0.01em]">
            Open the Map ↗
          </span>
        </span>
        <span className="ml-[var(--spacing-unit-md)] hidden max-w-[260px] text-left font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-on-surface-variant)] group-hover/openmap:text-white/70 md:inline-block">
          17 project pins across Indonesia · hover, click, fly through.
        </span>
      </button>

      {/* preloader for next project's images */}
      <div className="hidden" aria-hidden="true">
        {nextProject.images?.map((img) => (
          <Image
            key={img.src}
            src={img.src}
            alt=""
            width={1}
            height={1}
            unoptimized={img.src.endsWith(".gif")}
          />
        ))}
      </div>
    </section>
  );
}

function EdgeNav({
  onClick,
  label,
  side,
  children,
}: {
  onClick: () => void;
  label: string;
  side: "left" | "right";
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={`group/nav absolute top-1/2 z-20 flex h-24 -translate-y-1/2 items-center justify-center bg-[var(--color-primary)] font-[family-name:var(--font-display)] text-[36px] font-medium leading-none text-white transition-[width,background-color] duration-300 ease-out hover:bg-[var(--color-haze)] hover:text-[var(--color-primary)] ${
        side === "left"
          ? "left-0 w-12 hover:w-16"
          : "right-0 w-12 hover:w-16"
      }`}
    >
      <span className="transition-transform duration-300 group-hover/nav:scale-110">
        {children}
      </span>
    </button>
  );
}
