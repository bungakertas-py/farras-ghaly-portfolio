"use client";

import { useEffect, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import * as pdfjsLib from "pdfjs-dist";
import Skeleton from "./Skeleton";

if (typeof window !== "undefined") {
  pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
}

type Props = {
  pdfUrl: string;
  filename?: string;
  /**
   * Visual treatment. "dark" (default): dark surfaces (e.g. Contact section,
   * Map modal). "light": light surfaces (Catalogue section).
   */
  surface?: "dark" | "light";
  /** Override the height; defaults to 720px. */
  targetHeight?: number;
  /** Label for the download button. */
  downloadLabel?: string;
  /** When true, the download button is not rendered (e.g. Credentials). */
  hideDownload?: boolean;
};

/**
 * Renders a multi-page PDF into a flippable book. Pages are rasterized via
 * PDF.js and wrapped in react-pageflip for the open-book interaction. Below
 * the book sits a small caption with the page count + an optional download
 * button. Navigation buttons were removed since the corners themselves are
 * the natural affordance. Theme switches via the `surface` prop.
 */
export default function PdfBook({
  pdfUrl,
  filename = "document.pdf",
  surface = "dark",
  targetHeight = 720,
  downloadLabel = "Download PDF ↓",
  hideDownload = false,
}: Props) {
  const [pages, setPages] = useState<string[]>([]);
  const [pageDimensions, setPageDimensions] = useState({ w: 600, h: targetHeight });
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const loadingTask = pdfjsLib.getDocument(pdfUrl);
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        const dataUrls: string[] = [];
        let dim = { w: 600, h: targetHeight };

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const scale = 2;
          const viewport = page.getViewport({ scale });
          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          const ctx = canvas.getContext("2d");
          if (!ctx) continue;
          await page.render({
            canvasContext: ctx,
            viewport,
            canvas,
          } as unknown as Parameters<typeof page.render>[0]).promise;
          dataUrls.push(canvas.toDataURL("image/jpeg", 0.92));

          if (i === 1) {
            const naturalW = viewport.width / scale;
            const naturalH = viewport.height / scale;
            const targetW = Math.round((targetHeight * naturalW) / naturalH);
            dim = { w: targetW, h: targetHeight };
          }
        }
        if (cancelled) return;
        setPageDimensions(dim);
        setPages(dataUrls);
        setLoaded(true);
      } catch (e) {
        console.error("[PdfBook] failed:", e);
        setError(e instanceof Error ? e.message : "Failed to load PDF");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [pdfUrl, targetHeight]);

  const isDark = surface === "dark";
  const skeletonW = pageDimensions.w * 2;
  const skeletonH = pageDimensions.h;
  const labelColor = isDark ? "text-white/40" : "text-[var(--color-on-surface-variant)]";
  const counterColor = isDark ? "text-white/50" : "text-[var(--color-on-surface-variant)]";

  return (
    <div className="flex flex-col items-center gap-[var(--spacing-unit-lg)]">
      {error && (
        <div className={`flex items-center justify-center ${isDark ? "bg-white/5 text-white/60" : "bg-[var(--color-surface-container)] text-[var(--color-on-surface-variant)]"}`} style={{ width: skeletonW, height: skeletonH }}>
          <div className="text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] mb-2">Document unavailable</p>
            <a
              href={pdfUrl}
              download={filename}
              className="text-[var(--color-secondary)] underline"
            >
              Download PDF directly
            </a>
          </div>
        </div>
      )}

      {!loaded && !error && (
        <div
          className="relative flex items-center justify-center"
          style={{ width: skeletonW, height: skeletonH }}
        >
          <Skeleton dark={isDark} className="absolute left-0 top-0 h-full" style={{ width: pageDimensions.w }} />
          <Skeleton dark={isDark} className="absolute right-0 top-0 h-full" style={{ width: pageDimensions.w }} />
          <span className={`relative z-10 font-mono text-[11px] uppercase tracking-[0.25em] ${labelColor}`}>
            Rendering document
          </span>
        </div>
      )}

      {loaded && pages.length > 0 && (
        <>
          <HTMLFlipBook
            width={pageDimensions.w}
            height={pageDimensions.h}
            size="fixed"
            minWidth={300}
            maxWidth={1000}
            minHeight={400}
            maxHeight={1200}
            showCover={false}
            mobileScrollSupport
            usePortrait={false}
            drawShadow
            maxShadowOpacity={0.4}
            flippingTime={650}
            className="cv-flipbook"
            style={{}}
            startPage={0}
            startZIndex={0}
            autoSize={false}
            useMouseEvents
            swipeDistance={30}
            showPageCorners
            disableFlipByClick={false}
            clickEventForward
          >
            {pages.map((url, i) => (
              <div
                key={i}
                className="cv-page"
                style={{ background: "#ffffff" }}
              >
                <img
                  src={url}
                  alt={`Page ${i + 1}`}
                  draggable={false}
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "block",
                    objectFit: "contain",
                    userSelect: "none",
                  }}
                />
                <span className="cv-page-number">
                  {String(i + 1).padStart(2, "0")} / {String(pages.length).padStart(2, "0")}
                </span>
              </div>
            ))}
          </HTMLFlipBook>

          <div className="flex flex-wrap items-center justify-center gap-[var(--spacing-unit-md)]">
            <span className={`font-mono text-[11px] uppercase tracking-[0.25em] ${counterColor}`}>
              {pages.length} pages · click corners to flip
            </span>
            {!hideDownload && (
              <a
                href={pdfUrl}
                download={filename}
                className="inline-flex items-center gap-[6px] bg-[var(--color-primary)] px-[var(--spacing-unit-md)] py-[10px] font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[var(--color-haze)] hover:text-[var(--color-primary)]"
              >
                {downloadLabel}
              </a>
            )}
          </div>
        </>
      )}
    </div>
  );
}
