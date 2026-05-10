"use client";

import { useEffect, useRef } from "react";
import { createNoise2D } from "simplex-noise";

/**
 * Procedural concentration contour — slow-drifting blobs of color that mimic
 * a pollutant field (like NO2 / PM2.5 dispersion). Uses 2-octave simplex noise
 * mapped to a clinical color ramp: navy → haze → muted orange → desaturated red.
 */
export default function ContourCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const noise = createNoise2D();
    const noise2 = createNoise2D();

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    // low-res offscreen — we draw a coarse field then upsample with blur
    const fieldScale = 12;
    let fw = 0;
    let fh = 0;
    let off: HTMLCanvasElement | null = null;
    let offCtx: CanvasRenderingContext2D | null = null;

    // 11-stop ramp — adds indigo, deep teal, cyan, sage greens between the
    // navy and haze ends so the field reads more atmospheric without going
    // garish. Warm side stays muted (yellow → terracotta → desaturated red).
    const colorStops: Array<[number, [number, number, number]]> = [
      [0.00, [12, 18, 32]],     // deep navy (background)
      [0.14, [38, 36, 64]],     // indigo violet (polluted night)
      [0.26, [44, 62, 80]],     // muted navy
      [0.38, [38, 88, 102]],    // deep teal (clean atmosphere)
      [0.50, [82, 130, 142]],   // muted cyan
      [0.60, [140, 180, 178]],  // pale sage
      [0.70, [196, 222, 218]],  // haze
      [0.80, [240, 235, 200]],  // warm haze
      [0.88, [255, 196, 90]],   // muted amber (moderate)
      [0.95, [232, 118, 70]],   // terracotta (unhealthy)
      [1.00, [188, 52, 52]],    // desaturated red (critical)
    ];

    function lerpColor(t: number): [number, number, number] {
      for (let i = 1; i < colorStops.length; i++) {
        const [tA, cA] = colorStops[i - 1];
        const [tB, cB] = colorStops[i];
        if (t <= tB) {
          const k = (t - tA) / (tB - tA || 1);
          return [
            cA[0] + (cB[0] - cA[0]) * k,
            cA[1] + (cB[1] - cA[1]) * k,
            cA[2] + (cB[2] - cA[2]) * k,
          ];
        }
      }
      return colorStops[colorStops.length - 1][1];
    }

    function resize() {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      fw = Math.ceil(w / fieldScale);
      fh = Math.ceil(h / fieldScale);
      off = document.createElement("canvas");
      off.width = fw;
      off.height = fh;
      offCtx = off.getContext("2d", { alpha: false });
    }

    function draw(time: number) {
      if (!off || !offCtx) return;
      const t = time * 0.00004;
      const img = offCtx.createImageData(fw, fh);
      const data = img.data;

      const cx = fw / 2;
      const cy = fh / 2;
      const maxR = Math.hypot(cx, cy);

      for (let y = 0; y < fh; y++) {
        for (let x = 0; x < fw; x++) {
          // 2 octaves of simplex noise, slow drift
          const n1 = noise(x * 0.018 + t * 1.4, y * 0.018 + t);
          const n2 = noise2(x * 0.045 - t * 0.6, y * 0.045 + t * 0.8);
          let v = (n1 * 0.65 + n2 * 0.35) * 0.5 + 0.5; // 0..1

          // bias darker at top, brighter towards bottom-left (cinematic)
          const dx = (x - cx * 0.7) / maxR;
          const dy = (y - cy * 1.1) / maxR;
          const radial = 1 - Math.min(1, Math.hypot(dx, dy) * 0.85);
          v = v * 0.55 + radial * 0.45;
          v = Math.max(0, Math.min(1, v));

          const [r, g, b] = lerpColor(v);
          const idx = (y * fw + x) * 4;
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          data[idx + 3] = 255;
        }
      }
      offCtx.putImageData(img, 0, 0);

      // upscale with smoothing — gives soft contour blob effect
      ctx!.imageSmoothingEnabled = true;
      ctx!.imageSmoothingQuality = "high";
      ctx!.drawImage(off, 0, 0, w, h);

      // subtle vignette
      const grd = ctx!.createRadialGradient(w * 0.5, h * 0.55, 0, w * 0.5, h * 0.55, Math.max(w, h) * 0.7);
      grd.addColorStop(0, "rgba(0,0,0,0)");
      grd.addColorStop(1, "rgba(0,0,0,0.45)");
      ctx!.fillStyle = grd;
      ctx!.fillRect(0, 0, w, h);
    }

    let raf = 0;
    function tick(time: number) {
      draw(time);
      raf = requestAnimationFrame(tick);
    }

    resize();
    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
