"use client";

import { useEffect, useRef } from "react";
import { createNoise3D } from "simplex-noise";

/**
 * Subtle viewport-fixed wind streaks layered above the map. Same simplex
 * flow-field technique as the hero, but lighter — fewer particles, lower
 * alpha, slightly faster fade — so it reads as atmospheric texture rather
 * than competing with the cartography.
 *
 * pointer-events: none lets clicks pass through to the map below.
 */
export default function MapWindOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const noise = createNoise3D();

    const PARTICLE_COUNT = 1800;
    const TRAIL_FADE = 0.05;
    const SPEED = 1.3;
    const FIELD_SCALE = 0.0014;
    const TIME_SCALE = 0.0001;

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;

    type P = {
      x: number;
      y: number;
      px: number;
      py: number;
      life: number;
      max: number;
    };
    const particles: P[] = [];

    function spawn(p: P) {
      p.x = Math.random() * w;
      p.y = Math.random() * h;
      p.px = p.x;
      p.py = p.y;
      p.life = 0;
      p.max = 60 + Math.random() * 200;
    }

    function resize() {
      const parent = canvas?.parentElement;
      if (!parent || !canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = parent.offsetWidth;
      h = parent.offsetHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, w, h);
      while (particles.length < PARTICLE_COUNT) {
        const p: P = { x: 0, y: 0, px: 0, py: 0, life: 0, max: 0 };
        spawn(p);
        particles.push(p);
      }
    }

    function step(time: number) {
      // Fade previous frame for trail effect
      ctx!.globalCompositeOperation = "destination-out";
      ctx!.fillStyle = `rgba(0,0,0,${TRAIL_FADE})`;
      ctx!.fillRect(0, 0, w, h);
      ctx!.globalCompositeOperation = "source-over";

      const t = time * TIME_SCALE;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const n = noise(p.x * FIELD_SCALE, p.y * FIELD_SCALE, t);
        const angle = n * Math.PI * 2.2;
        const vx = Math.cos(angle) * SPEED;
        const vy = Math.sin(angle) * SPEED * 0.85;

        p.px = p.x;
        p.py = p.y;
        p.x += vx;
        p.y += vy;
        p.life++;

        if (
          p.x < -10 ||
          p.x > w + 10 ||
          p.y < -10 ||
          p.y > h + 10 ||
          p.life > p.max
        ) {
          spawn(p);
          continue;
        }

        const lifeT = p.life / p.max;
        const alpha =
          lifeT < 0.2
            ? (lifeT / 0.2) * 0.32
            : (1 - (lifeT - 0.2) / 0.8) * 0.32;

        // dark grey-ink streaks — reads as wind on the white toner basemap
        ctx!.strokeStyle = `rgba(20,28,40,${alpha})`;
        ctx!.lineWidth = 0.65;
        ctx!.beginPath();
        ctx!.moveTo(p.px, p.py);
        ctx!.lineTo(p.x, p.y);
        ctx!.stroke();
      }
    }

    let raf = 0;
    function tick(time: number) {
      step(time);
      raf = requestAnimationFrame(tick);
    }

    resize();
    raf = requestAnimationFrame(tick);
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[5] mix-blend-multiply"
      aria-hidden="true"
    />
  );
}
