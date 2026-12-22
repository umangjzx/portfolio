import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/hooks';

/**
 * Interactive 3D Neural Lattice (pure Canvas 2D, zero WebGL bundle cost).
 * A rotating geodesic constellation of connected AI nodes with depth fog,
 * subtle cyan/violet glow, and smooth pointer-driven parallax orbit.
 */
interface Node3D {
  x: number;
  y: number;
  z: number;
  size: number;
  layer: number; // 0 = core cyan, 1 = outer indigo
}

function createLattice(count: number): Node3D[] {
  const nodes: Node3D[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const shell = i % 3 === 0 ? 0.62 : 1.0;
    nodes.push({
      x: Math.cos(theta) * radius * shell,
      y: y * shell,
      z: Math.sin(theta) * radius * shell,
      size: shell < 0.8 ? 2.6 : 2.0,
      layer: shell < 0.8 ? 0 : 1,
    });
  }
  return nodes;
}

export default function SignalField({ readoutId }: { readoutId?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduce = prefersReducedMotion();
    const readout = readoutId ? document.getElementById(readoutId) : null;
    const nodes = createLattice(62);

    // Precompute neighbor edges in 3D space
    const edges: [number, number, number][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dz = nodes[i].z - nodes[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 0.56) edges.push([i, j, dist]);
      }
    }

    let w = 0;
    let h = 0;
    let dpr = 1;
    let accent = '#22d3ee';
    let accent2 = '#818cf8';
    let muted = '#64748b';

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      accent = cs.getPropertyValue('--accent').trim() || accent;
      accent2 = cs.getPropertyValue('--accent-2').trim() || accent2;
      muted = cs.getPropertyValue('--muted').trim() || muted;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(rect.width, 1);
      h = Math.max(rect.height, 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    let targetRotX = 0.28;
    let targetRotY = 0;
    let rotX = 0.28;
    let rotY = 0;
    let pointerActive = false;

    const host = canvas.parentElement ?? canvas;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      targetRotY = nx * 0.9;
      targetRotX = -ny * 0.65;
      pointerActive = true;
      if (reduce) draw(0);
    };
    const onLeave = () => {
      pointerActive = false;
      if (reduce) draw(0);
    };

    let lastReadout = 0;

    const draw = (now: number) => {
      const t = reduce ? 0.6 : now * 0.00038;
      if (!pointerActive && !reduce) {
        rotY += (t - rotY) * 0.06;
        rotX += (0.28 + Math.sin(t * 0.8) * 0.14 - rotX) * 0.04;
      } else {
        rotY += ((t * 0.55 + targetRotY) - rotY) * 0.07;
        rotX += (targetRotX - rotX) * 0.07;
      }

      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * 0.39;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Subtle core halo
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, radius * 1.25);
      halo.addColorStop(0, accent + '26');
      halo.addColorStop(0.55, accent2 + '0f');
      halo.addColorStop(1, 'transparent');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Orbit rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.12;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.16, radius * 0.44, -0.22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = accent2;
      ctx.globalAlpha = 0.1;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.08, radius * 0.38, 0.34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Project nodes
      const projected = nodes.map((nd) => {
        const x1 = nd.x * cosY - nd.z * sinY;
        const z1 = nd.x * sinY + nd.z * cosY;
        const y2 = nd.y * cosX - z1 * sinX;
        const z2 = nd.y * sinX + z1 * cosX;
        const depth = 2.8 / (2.8 - z2);
        return {
          px: cx + x1 * radius * depth,
          py: cy + y2 * radius * depth,
          z: z2,
          depth,
          size: nd.size * depth,
          layer: nd.layer,
        };
      });

      // Draw edges
      for (const [i, j, dist] of edges) {
        const a = projected[i];
        const b = projected[j];
        const avgZ = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.03, Math.min(0.42, ((avgZ + 1.1) / 2.2) * (1 - dist / 0.62) * 0.52));
        ctx.strokeStyle = a.layer === 0 && b.layer === 0 ? accent : avgZ > 0.2 ? accent2 : muted;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = avgZ > 0.25 ? 1.15 : 0.7;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.stroke();
      }

      // Draw pulsing signal packets along select edges
      if (!reduce) {
        const pulseIdx = Math.floor(now * 0.002) % Math.max(edges.length, 1);
        for (let k = 0; k < 6; k++) {
          const [i, j] = edges[(pulseIdx + k * 19) % edges.length];
          const a = projected[i];
          const b = projected[j];
          const u = ((now * 0.0012 + k * 0.37) % 1);
          const sx = a.px + (b.px - a.px) * u;
          const sy = a.py + (b.py - a.py) * u;
          ctx.globalAlpha = 0.9;
          ctx.fillStyle = accent;
          ctx.beginPath();
          ctx.arc(sx, sy, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw nodes sorted back-to-front
      const sorted = [...projected].sort((a, b) => a.z - b.z);
      for (const nd of sorted) {
        const alpha = Math.max(0.22, Math.min(1, (nd.z + 1.15) / 2.1));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = nd.layer === 0 ? accent : nd.z > 0.1 ? '#eef4ff' : accent2;
        ctx.beginPath();
        ctx.arc(nd.px, nd.py, nd.size, 0, Math.PI * 2);
        ctx.fill();
        if (nd.layer === 0 && nd.z > 0) {
          ctx.globalAlpha = alpha * 0.26;
          ctx.beginPath();
          ctx.arc(nd.px, nd.py, nd.size * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      if (readout && now - lastReadout > 140) {
        lastReadout = now;
        const deg = Math.round((((rotY * 180) / Math.PI) % 360 + 360) % 360);
        readout.textContent = `${String(deg).padStart(3, '0')}°`;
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
    if (reduce) draw(0);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(0);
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
      if (reduce) draw(0);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    const onVis = () => (document.hidden ? pause() : play());
    document.addEventListener('visibilitychange', onVis);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    play();

    return () => {
      pause();
      ro.disconnect();
      io?.disconnect();
      mo.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, [readoutId]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
