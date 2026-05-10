"use client";

import { useEffect, useRef, useState } from "react";
import maplibregl, { Map as MLMap } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import projectsData from "../../data/projects.json";
import Skeleton from "../Skeleton";
import PdfBookModal from "../PdfBookModal";

type Project = {
  id: string;
  kind?: "workplace" | "module";
  title: string;
  type: string;
  city: string;
  lat?: number;
  lon?: number;
  year: number;
  scope: string;
  client?: string;
  images?: { src: string; label: string }[];
  pdfUrl?: string;
};

const projects = (projectsData as Project[]).filter(
  (p) => typeof p.lat === "number" && typeof p.lon === "number"
);

// Default home view — Sabang (north Aceh) to Merauke (Papua south),
// with a small southern buffer so NTT/NTB don't clip at the bottom.
const indonesiaBounds: [[number, number], [number, number]] = [
  [95, -11.5],
  [141, 6],
];

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

type AnimState = "below" | "shown" | "above";

export default function InteractiveMap({ isOpen, onClose }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MLMap | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const [openModule, setOpenModule] = useState<Project | null>(null);
  const [mounted, setMounted] = useState(false);
  const [animState, setAnimState] = useState<AnimState>("below");

  // First open mounts the map; subsequent opens reuse the same instance.
  useEffect(() => {
    if (isOpen && !mounted) setMounted(true);
  }, [isOpen, mounted]);

  // Slide-up animation state machine. Open animates below→shown. Close
  // animates shown→above (slides upward off-screen). After the transition
  // settles, we silently snap back to "below" so the next open starts from
  // below again.
  useEffect(() => {
    if (isOpen) {
      // Defer one frame so the initial mount in "below" actually paints
      // before transitioning to "shown" — otherwise the transition is
      // skipped because we render in the target state directly.
      const raf = requestAnimationFrame(() => setAnimState("shown"));
      return () => cancelAnimationFrame(raf);
    }
    if (animState === "shown") {
      setAnimState("above");
      const t = setTimeout(() => setAnimState("below"), 720);
      return () => clearTimeout(t);
    }
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  // Body scroll lock while overlay is shown
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  // Esc closes the overlay
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  // Reset map view to full Indonesia each time the overlay opens (so the
  // user always lands on the home frame regardless of previous fly-tos).
  useEffect(() => {
    if (!isOpen || !mapRef.current) return;
    mapRef.current.fitBounds(indonesiaBounds, {
      padding: { top: 90, bottom: 70, left: 40, right: 40 },
      duration: 0,
      maxZoom: 5.4,
    });
    // Ensure tile canvas is sized correctly when the panel slides in.
    requestAnimationFrame(() => mapRef.current?.resize());
  }, [isOpen]);

  // Map init — only after first mount (i.e. first time isOpen becomes true).
  useEffect(() => {
    if (!mounted) return;
    if (!containerRef.current || mapRef.current) return;

    // Toner look via MapLibre paint props (saturation/contrast on the raster
    // layer itself) so we can stack vector overlays on top without the canvas
    // filter desaturating them.
    const map = new maplibregl.Map({
      container: containerRef.current,
      style: {
        version: 8,
        sources: {
          carto: {
            type: "raster",
            tiles: [
              "https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png",
              "https://b.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png",
              "https://c.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png",
            ],
            tileSize: 256,
            attribution: "© OpenStreetMap · © CARTO",
          },
          provinces: {
            type: "geojson",
            data: "/data/indonesia-provinces.geojson",
          },
          countries: {
            type: "geojson",
            data: "/data/world-countries.geojson",
          },
        },
        layers: [
          {
            id: "carto",
            type: "raster",
            source: "carto",
            paint: {
              "raster-saturation": -1,
              "raster-contrast": 0.35,
              "raster-brightness-min": 0.04,
              "raster-brightness-max": 1,
            },
          },
          // Country borders — primary admin level (50m Natural Earth, detailed)
          {
            id: "countries-fill",
            type: "fill",
            source: "countries",
            paint: {
              "fill-color": "#1a1c1e",
              "fill-opacity": 0.025,
            },
          },
          {
            id: "countries-line",
            type: "line",
            source: "countries",
            paint: {
              "line-color": "#0f1112",
              "line-width": [
                "interpolate",
                ["linear"],
                ["zoom"],
                3, 0.6,
                5, 1.0,
                8, 1.5,
                12, 2.0,
              ],
              "line-opacity": 0.85,
            },
          },
          // Indonesian provinces — subtle dashed secondary level
          {
            id: "provinces-line",
            type: "line",
            source: "provinces",
            paint: {
              "line-color": "#2c3333",
              "line-width": [
                "interpolate",
                ["linear"],
                ["zoom"],
                4, 0.4,
                6, 0.7,
                10, 1.2,
              ],
              "line-opacity": 0.5,
              "line-dasharray": [2.5, 2],
            },
          },
        ],
      },
      center: [108, -3],
      zoom: 4.2,
      attributionControl: false,
      // Lock the camera to Southeast Asia. South stretches down to top of
      // Australia (Cape York / Top End) so the viewer can see how Indonesia
      // sits above the continent. North to mainland SE Asia.
      maxBounds: [
        [92, -18],
        [145, 25],
      ],
      minZoom: 4,
      maxZoom: 14,
    });

    map.on("error", (e) => console.error("[Map] Error:", e));
    map.once("idle", () => setMapReady(true));

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
    map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-left");

    // Place markers and fit bounds once style has loaded.
    map.on("load", () => {
      const seen = new Map<string, number>();

      // Single shared hover tooltip — moved & retitled per pin on enter
      const hoverPopup = new maplibregl.Popup({
        closeButton: false,
        closeOnClick: false,
        offset: 16,
        className: "project-hover-tooltip",
        anchor: "bottom",
        maxWidth: "260px",
      });

      projects.forEach((project) => {
        const baseLat = project.lat as number;
        const baseLon = project.lon as number;
        // Tiny offset for projects at the same coords so overlapping pins are separable
        const key = `${baseLat.toFixed(3)},${baseLon.toFixed(3)}`;
        const count = seen.get(key) ?? 0;
        seen.set(key, count + 1);
        const lat = baseLat + count * 0.01;
        const lon = baseLon + count * 0.01;

        // Custom marker — round dot, color depends on kind
        const el = document.createElement("div");
        el.className =
          project.kind === "workplace"
            ? "workplace-pin"
            : project.kind === "module"
            ? "module-pin"
            : "project-pin";
        el.setAttribute("aria-label", project.title);

        // Click handler — module pins open the flipbook modal instead of
        // the regular popup; other pins fly + show popup as before.
        el.addEventListener("click", () => {
          hoverPopup.remove();
          if (project.kind === "module") {
            setOpenModule(project);
          }
          map.flyTo({
            center: [lon, lat],
            zoom: 11,
            duration: 1400,
            essential: true,
          });
        });

        // Hover label — small dark tooltip with company / project name
        el.addEventListener("mouseenter", () => {
          const html = `
            <div class="hover-tooltip-body">
              <span class="hover-tooltip-type">${escapeHtml(project.type)}</span>
              <span class="hover-tooltip-title">${escapeHtml(project.title)}</span>
            </div>
          `;
          hoverPopup.setLngLat([lon, lat]).setHTML(html).addTo(map);
        });
        el.addEventListener("mouseleave", () => {
          hoverPopup.remove();
        });

        const cover = project.images?.[0]?.src ?? "";
        const popupHtml = `
          <article class="map-popup">
            ${cover ? `<div class="popup-cover"><img src="${escapeHtml(cover)}" alt="${escapeHtml(project.title)}" loading="lazy" /></div>` : ""}
            <div class="popup-body">
              <span class="popup-type">${escapeHtml(project.type)} · ${project.year}</span>
              <h4>${escapeHtml(project.title)}</h4>
              <p>${escapeHtml(project.scope)}</p>
              <div class="popup-meta">
                <span>${escapeHtml(project.city)}</span>
                ${project.client ? `<span class="popup-meta-sep"> / </span><span>${escapeHtml(project.client)}</span>` : ""}
              </div>
            </div>
          </article>
        `;

        const popup = new maplibregl.Popup({
          offset: 14,
          closeButton: true,
          closeOnClick: true,
          maxWidth: "340px",
          className: "project-popup",
        }).setHTML(popupHtml);

        const marker = new maplibregl.Marker({ element: el, anchor: "center" })
          .setLngLat([lon, lat])
          .addTo(map);
        // Module pins skip the standard popup — they open a modal instead
        if (project.kind !== "module") {
          marker.setPopup(popup);
        }
      });

      // Default home view — full Indonesia (Sabang to Merauke)
      map.fitBounds(indonesiaBounds, {
        padding: { top: 90, bottom: 70, left: 40, right: 40 },
        duration: 0,
        maxZoom: 5.4,
      });
    });

    // Click on empty map (anywhere not on a pin or popup) — zoom out home
    map.on("click", (e) => {
      const target = e.originalEvent.target as HTMLElement | null;
      if (!target) return;
      if (
        target.closest(".project-pin") ||
        target.closest(".workplace-pin") ||
        target.closest(".module-pin") ||
        target.closest(".maplibregl-popup")
      ) {
        return;
      }
      map.fitBounds(indonesiaBounds, {
        padding: { top: 90, bottom: 70, left: 40, right: 40 },
        duration: 1200,
        maxZoom: 5.4,
      });
    });

    mapRef.current = map;

    // Force resize after the container's flex layout settles. Without this
    // MapLibre can init with 0x0 dimensions and render an empty canvas even
    // though the style and tiles loaded successfully.
    const resizeObs = new ResizeObserver(() => map.resize());
    resizeObs.observe(containerRef.current);
    requestAnimationFrame(() => map.resize());

    return () => {
      resizeObs.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, [mounted]);

  // Transform classes per anim state. "below" and "above" both translate
  // off-screen but in opposite directions. Transition only fires for the
  // shown↔above transitions; the silent "above → below" reset uses
  // transition-none so it snaps instantly.
  const transformClass =
    animState === "below"
      ? "translate-y-full transition-none"
      : animState === "shown"
      ? "translate-y-0 transition-transform duration-700 ease-out"
      : "-translate-y-full transition-transform duration-700 ease-in";

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-[60] bg-white will-change-transform ${transformClass}`}
      style={{ visibility: mounted ? "visible" : "hidden" }}
    >
      {/* Map container — fills entire overlay. Nav bars overlay on top via z-index. */}
      <div
        ref={containerRef}
        className="absolute inset-0"
        style={{ width: "100%", height: "100%" }}
        aria-label="Interactive project location map"
      />

      {/* Map skeleton overlay — covers tile area until first render is idle */}
      {!mapReady && (
        <div className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center">
          <Skeleton className="absolute inset-0" />
          <span className="relative z-10 font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-on-surface-variant)]">
            Loading field map...
          </span>
        </div>
      )}


      {/* Floating section header — top-left chip */}
      <div className="pointer-events-none absolute left-[var(--spacing-margin)] top-[var(--spacing-unit-md)] z-10 flex items-baseline gap-[var(--spacing-unit-md)] border border-[var(--color-outline)]/20 bg-white/95 px-[var(--spacing-unit-md)] py-[var(--spacing-unit-sm)] backdrop-blur-sm">
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-aqi-unhealthy)]">
          03 / MAP
        </span>
        <h2 className="font-[family-name:var(--font-display)] text-[18px] font-semibold leading-none tracking-[-0.01em] text-[var(--color-primary)]">
          Field Coverage
        </h2>
        <span className="text-[var(--color-outline)]/40">·</span>
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-on-surface-variant)]">
          {projects.length} POINTS / INDONESIA
        </span>
      </div>

      {/* Legend — top-right of map */}
      <div className="pointer-events-none absolute right-[var(--spacing-margin)] top-[var(--spacing-unit-md)] z-10 flex flex-col gap-[6px] border border-[var(--color-outline)]/20 bg-white/95 px-[var(--spacing-unit-md)] py-[var(--spacing-unit-sm)] backdrop-blur-sm">
        <span className="mb-[2px] font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-on-surface-variant)]">
          Legend
        </span>
        <LegendItem color="#ff7043" label="Project Site" />
        <LegendItem color="#a5c9ca" label="Module" ring />
        <LegendItem color="#2c3333" label="Affiliation" />
      </div>

      {/* Module flipbook modal — shown when a module-kind pin is clicked */}
      {openModule && openModule.pdfUrl && (
        <PdfBookModal
          pdfUrl={openModule.pdfUrl}
          title={openModule.title}
          type={openModule.type}
          scope={openModule.scope}
          filename={openModule.pdfUrl?.replace(/^\//, "") ?? `${openModule.id}.pdf`}
          onClose={() => setOpenModule(null)}
        />
      )}

      {/* Bottom close strip — mirrors the catalogue's "Open the Map" CTA so
          the dismiss affordance is just as prominent. Orange border-top,
          ringed pulse arrow, display title. Hover flips to dark surface. */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close map"
        className="group/dismiss absolute bottom-0 left-0 right-0 z-20 flex items-center justify-center gap-[var(--spacing-unit-lg)] border-t-[3px] border-[var(--color-aqi-unhealthy)] bg-[var(--color-surface)] px-[var(--spacing-margin)] py-[var(--spacing-unit-lg)] text-[var(--color-primary)] transition-colors duration-300 hover:bg-[var(--color-primary)] hover:text-white"
      >
        <span className="relative flex h-12 w-12 items-center justify-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-[var(--color-aqi-unhealthy)]/30" aria-hidden="true" />
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-aqi-unhealthy)] text-[26px] leading-none font-light text-white transition-transform duration-300 group-hover/dismiss:-translate-y-1">
            ↑
          </span>
        </span>
        <span className="flex flex-col items-start">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[var(--color-aqi-unhealthy)]">
            03 / FIELD COVERAGE
          </span>
          <span className="font-[family-name:var(--font-display)] text-[clamp(22px,2.6vw,32px)] font-bold leading-tight tracking-[-0.01em]">
            Close the Map ↗
          </span>
        </span>
        <span className="ml-[var(--spacing-unit-md)] hidden max-w-[260px] text-left font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--color-on-surface-variant)] group-hover/dismiss:text-white/70 md:inline-block">
          Slide up · back to portfolio scroll.
        </span>
      </button>
    </div>
  );
}

function LegendItem({
  color,
  label,
  ring,
  ringColor = "#202529",
}: {
  color: string;
  label: string;
  ring?: boolean;
  ringColor?: string;
}) {
  return (
    <div className="flex items-center gap-[8px]">
      <span
        className="block h-[10px] w-[10px] rounded-full"
        style={{
          background: color,
          border: ring ? `1.5px solid ${ringColor}` : "none",
          boxShadow: `0 0 0 2px ${color}33`,
        }}
      />
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-on-surface)]">
        {label}
      </span>
    </div>
  );
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
