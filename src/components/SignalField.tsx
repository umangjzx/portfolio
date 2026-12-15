import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/hooks';

/**
 * The hero's signature visual: noisy points that organise themselves into three flowing
 * "signal" curves. The pointer scatters nearby points back into noise; they settle again
 * when it leaves. Plain Canvas 2D (no WebGL library) — the effect is 2D, so three.js would
 * add ~150 KB for nothing.
 *
 * Performance: point count scales with width, DPR is capped at 2, the loop only runs while
 * the canvas is on screen and the tab is visible. Reduced motion: one static, settled frame.
 */

const SERIES = [
  { base: 0.4, amp: 0.22, freq: 1.1, speed: 0.22, phase: 0.0, spread: 0.05, accent: true },
  { base: 0.58, amp: 0.16, freq: 1.7, speed: -0.17, phase: 1.9, spread: 0.035, accent: false },
  { base: 0.76, amp: 0.1, freq: 2.4, speed: 0.12, phase: 4.1, spread: 0.025, accent: false },
];
const INTRO_MS = 2400;
const RADIUS = 130;

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function SignalField({ readoutId }: { readoutId?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduce = prefersReducedMotion();
    const readout = readoutId ? document.getElementById(readoutId) : null;
    const rand = mulberry32(7);

    let w = 0;
    let h = 0;
    let dpr = 1;
    let n = 0;
    // Struct-of-arrays for speed.
    let u: Float32Array, s: Uint8Array, nx: Float32Array, ny: Float32Array, ox: Float32Array, oy: Float32Array;
    let x: Float32Array, y: Float32Array, chaos: Float32Array, wob: Float32Array, res: Float32Array;

    const build = () => {
      const count = w < 640 ? 520 : w < 1100 ? 900 : 1500;
      if (count === n) return;
      n = count;
      u = new Float32Array(n);
      s = new Uint8Array(n);
      nx = new Float32Array(n);
      ny = new Float32Array(n);
      ox = new Float32Array(n);
      oy = new Float32Array(n);
      x = new Float32Array(n);
      y = new Float32Array(n);
      chaos = new Float32Array(n);
      wob = new Float32Array(n);
      res = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        s[i] = i % SERIES.length;
        u[i] = rand();
        nx[i] = rand();
        ny[i] = rand();
        const a = rand() * Math.PI * 2;
        const r = Math.sqrt(rand());
        ox[i] = Math.cos(a) * r;
        oy[i] = Math.sin(a) * r;
        wob[i] = rand() * Math.PI * 2;
        // Gaussian residual: points scatter around the curve like observations around a fitted model.
        res[i] = Math.sqrt(-2 * Math.log(rand() + 1e-9)) * Math.cos(2 * Math.PI * rand());
        x[i] = nx[i] * w;
        y[i] = ny[i] * h;
      }
    };

    let accent = '#4b45c9';
    let muted = '#625f6e';
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      accent = cs.getPropertyValue('--accent').trim() || accent;
      muted = cs.getPropertyValue('--muted').trim() || muted;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    };

    const pointer = { x: -1e4, y: -1e4, on: false };
    const host = canvas.parentElement ?? canvas;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.on = true;
      if (reduce) draw(performance.now(), true);
    };
    const onLeave = () => {
      pointer.on = false;
      pointer.x = pointer.y = -1e4;
      if (reduce) draw(performance.now(), true);
    };

    const start = performance.now();
    let lastReadout = 0;

    const draw = (now: number, settled = false) => {
      const t = reduce ? 0 : now / 1000;
      const k = settled ? 1 : Math.min(1, (now - start) / INTRO_MS);
      const intro = 1 - Math.pow(1 - k, 3); // easeOutCubic
      const disorderIntro = 1 - intro;
      ctx.clearRect(0, 0, w, h);
      let total = 0;

      for (let si = 0; si < SERIES.length; si++) {
        const ser = SERIES[si];
        ctx.fillStyle = ser.accent ? accent : muted;
        ctx.globalAlpha = ser.accent ? 0.85 : 0.42;
        const size = ser.accent ? 2.2 : 1.7;
        for (let i = si; i < n; i += SERIES.length) {
          const hx = u[i] * w;
          const ang = u[i] * ser.freq * Math.PI * 2 + ser.phase + t * ser.speed;
          const hy = h * (ser.base + ser.amp * (Math.sin(ang) * 0.75 + Math.sin(ang * 2.3 + 1) * 0.25) + res[i] * ser.spread);

          // Pointer turns nearby points back into noise; it lingers, then settles.
          const dx = hx - pointer.x;
          const dy = hy - pointer.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const target = pointer.on && d < RADIUS ? Math.pow(1 - d / RADIUS, 1.5) : 0;
          chaos[i] += (target - chaos[i]) * (target > chaos[i] ? 0.25 : reduce ? 1 : 0.035);

          const c = chaos[i];
          const jitter = (disorderIntro + c) * (reduce ? 0 : 5);
          const tx =
            hx + (nx[i] * w - hx) * disorderIntro + ox[i] * RADIUS * 1.25 * c + Math.sin(t * 2.1 + wob[i]) * jitter;
          const ty =
            hy + (ny[i] * h - hy) * disorderIntro + oy[i] * RADIUS * 1.25 * c + Math.cos(t * 1.7 + wob[i]) * jitter;

          if (settled || reduce) {
            x[i] = tx;
            y[i] = ty;
          } else {
            x[i] += (tx - x[i]) * 0.14;
            y[i] += (ty - y[i]) * 0.14;
          }
          ctx.fillRect(x[i] - size / 2, y[i] - size / 2, size, size);
          total += Math.max(disorderIntro, c);
        }
      }
      ctx.globalAlpha = 1;

      if (readout && now - lastReadout > 120) {
        lastReadout = now;
        const pct = Math.round((total / Math.max(n, 1)) * 100);
        readout.textContent = `${String(pct).padStart(2, '0')}%`;
      }
    };

    let raf = 0;
    let visible = true;
    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const play = () => {
      if (!raf && visible && !document.hidden && !reduce) raf = requestAnimationFrame(loop);
    };
    const pause = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    readColors();
    resize();
    if (reduce) draw(performance.now(), true);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(performance.now(), true);
    });
    ro.observe(canvas);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
            if (visible) play();
            else pause();
          })
        : null;
    io?.observe(canvas);

    const mo = new MutationObserver(() => {
      readColors();
      if (reduce) draw(performance.now(), true);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    const onVis = () => (document.hidden ? pause() : play());
    document.addEventListener('visibilitychange', onVis);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerdown', onMove);
    host.addEventListener('pointerleave', onLeave);
    host.addEventListener('pointercancel', onLeave);
    play();

    return () => {
      pause();
      ro.disconnect();
      io?.disconnect();
      mo.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerdown', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('pointercancel', onLeave);
    };
  }, [readoutId]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full touch-pan-y" />;
}
