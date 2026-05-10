"use client";

import { useEffect, useRef } from "react";
import { createNoise3D } from "simplex-noise";

/**
 * Cinematic wind particle field. ~3500 particles flow along a 3D simplex-noise
 * vector field (the third axis is time, so the field evolves smoothly). Each
 * particle leaves a low-alpha trail; the canvas isn't fully cleared each frame,
 * so trails fade gracefully like long-exposure wind streaks.
 */
export default function WindCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const noise = createNoise3D();

    const PARTICLE_COUNT = 3500;
    const TRAIL_FADE = 0.06; // 0..1 — higher = shorter trails
    const SPEED = 1.6;
    const FIELD_SCALE = 0.0018;
    const TIME_SCALE = 0.00012;

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;

    type P = { x: number; y: number; px: number; py: number; life: number; max: number };
    const particles: P[] = [];

    function spawn(p: P) {
      p.x = Math.random() * w;
      p.y = Math.random() * h;
      p.px = p.x;
      p.py = p.y;
      p.life = 0;
      p.max = 60 + Math.random() * 180;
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
      // start fresh with transparent
      ctx!.clearRect(0, 0, w, h);
      while (particles.length < PARTICLE_COUNT) {
        const p: P = { x: 0, y: 0, px: 0, py: 0, life: 0, max: 0 };
        spawn(p);
        particles.push(p);
      }
    }

    function step(time: number) {
      // soft trail fade — lay a translucent dark veil
      ctx!.globalCompositeOperation = "destination-out";
      ctx!.fillStyle = `rgba(0,0,0,${TRAIL_FADE})`;
      ctx!.fillRect(0, 0, w, h);
      ctx!.globalCompositeOperation = "source-over";

      const t = time * TIME_SCALE;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        // sample the 3D simplex noise as an angle — feels like wind (curling currents)
        const n = noise(p.x * FIELD_SCALE, p.y * FIELD_SCALE, t);
        const angle = n * Math.PI * 2.2;
        const vx = Math.cos(angle) * SPEED;
        const vy = Math.sin(angle) * SPEED * 0.85; // slight horizontal bias = trade winds feel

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

        // alpha fades in then out across lifetime — gives a breathing feel
        const lifeT = p.life / p.max;
        const alpha = lifeT < 0.15
          ? lifeT / 0.15 * 0.55
          : (1 - (lifeT - 0.15) / 0.85) * 0.55;

        ctx!.strokeStyle = `rgba(231,246,242,${alpha})`;
        ctx!.lineWidth = 0.8;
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
