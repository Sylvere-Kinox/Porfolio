import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks';
import { usePrefs, cssVar } from '../i18n';

// Optimisation par essaim particulaire (PSO), en direct, en monochrome.
// La fonction à minimiser est la distance à une cible : le pointeur du visiteur,
// ou un point qui se promène tant que personne ne bouge.
//   v <- w.v + c1.r1.(meilleur_perso - x) + c2.r2.(meilleur_global - x)
const N = 80;
const W = 0.93, C1 = 0.04, C2 = 0.022, VMAX = 9;
const rgb = (hex) => {
  const h = (hex || '#000').replace('#', ''); const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};
// Couleurs lues dans le thème courant, relues régulièrement.
const palette = () => ({ ink: rgb(cssVar('--ink-2') || '#15141B'), dot: `rgba(${rgb(cssVar('--text') || '#ECE8E1')}, 0.45)`, accent: cssVar('--accent') || '#F2C14E' });

export default function SwarmCanvas() {
  const canvasRef = useRef(null);
  const reduced = useReducedMotion();
  const { t } = usePrefs();
  const H = t.lab.swarmHud;
  const [hud, setHud] = useState({ best: 0, iter: 0, you: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const host = canvas.parentElement;
    let w = 0, h = 0, raf = 0, iter = 0, lastHud = 0, C = palette();
    const target = { x: 0, y: 0, manual: false, idle: 0 };

    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = host.clientWidth; h = host.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      C = palette(); ctx.fillStyle = `rgb(${C.ink})`; ctx.fillRect(0, 0, w, h);
    };
    size();

    const P = Array.from({ length: N }, () => {
      const x = Math.random() * w, y = Math.random() * h;
      return { x, y, vx: (Math.random() - 0.5) * 4, vy: (Math.random() - 0.5) * 4, bx: x, by: y, bd: Infinity, r: 0.8 + Math.random() * 1.4 };
    });

    const onMove = (e) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) return;
      target.x = x; target.y = y; target.manual = true; target.idle = 0;
      for (const p of P) p.bd = Infinity;          // la cible a bougé : les records ne valent plus
    };
    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('pointerdown', onMove, { passive: true });
    addEventListener('resize', size);

    const frame = (t) => {
      iter++;
      if (iter % 30 === 0) C = palette();
      if (!target.manual || ++target.idle > 240) {
        target.manual = false;
        target.x = w * (0.5 + 0.34 * Math.sin(t / 2600));
        target.y = h * (0.5 + 0.3 * Math.sin(t / 1700 + 1));
        if (iter % 40 === 0) for (const p of P) p.bd = Infinity;
      }
      let g = P[0], gd = Infinity;
      for (const p of P) {
        const d = Math.hypot(p.x - target.x, p.y - target.y);
        if (d < p.bd) { p.bd = d; p.bx = p.x; p.by = p.y; }
        if (d < gd) { gd = d; g = p; }
      }
      // redémarrage partiel quand l'essaim a convergé : il repart explorer
      if (gd < 18 && iter % 90 === 0) {
        for (let k = 0; k < N; k += 3) { const p = P[k]; const a = Math.random() * 7, s = 6 + Math.random() * 4; p.vx = Math.cos(a) * s; p.vy = Math.sin(a) * s; p.bd = Infinity; }
      }
      ctx.fillStyle = `rgba(${C.ink}, 0.16)`;
      ctx.fillRect(0, 0, w, h);
      ctx.lineCap = 'round';
      for (const p of P) {
        const r1 = Math.random(), r2 = Math.random();
        p.vx = W * p.vx + C1 * r1 * (p.bx - p.x) + C2 * r2 * (g.x - p.x) + (Math.random() - 0.5) * 1.6;
        p.vy = W * p.vy + C1 * r1 * (p.by - p.y) + C2 * r2 * (g.y - p.y) + (Math.random() - 0.5) * 1.6;
        const s = Math.hypot(p.vx, p.vy);
        if (s > VMAX) { p.vx *= VMAX / s; p.vy *= VMAX / s; }
        const ox = p.x, oy = p.y;
        p.x += p.vx; p.y += p.vy;
        ctx.strokeStyle = p === g ? C.accent : C.dot; ctx.lineWidth = p === g ? 2.6 : p.r;
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(p.x, p.y); ctx.stroke();
      }
      // cible : un petit cercle fin
      ctx.strokeStyle = C.accent; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(target.x, target.y, 10 + 3 * Math.sin(t / 220), 0, 7); ctx.stroke();

      if (t - lastHud > 200) { lastHud = t; setHud({ best: Math.round(gd), iter, you: target.manual }); }
      raf = requestAnimationFrame(frame);
    };

    let io;
    if (reduced) {
      for (const p of P) { ctx.fillStyle = C.dot; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill(); }
    } else {
      io = new IntersectionObserver(([e]) => {
        cancelAnimationFrame(raf);
        if (e.isIntersecting) raf = requestAnimationFrame(frame);
      });
      io.observe(canvas);
    }
    return () => {
      io?.disconnect(); cancelAnimationFrame(raf);
      removeEventListener('pointermove', onMove); removeEventListener('pointerdown', onMove); removeEventListener('resize', size);
    };
  }, [reduced]);

  return (
    <>
      <canvas ref={canvasRef} className="swarm" aria-hidden="true" />
      {!reduced && (
        <p className="swarm-hud" aria-hidden="true">
          <span>{H.name}</span>
          <span>{H.iter} <b>{hud.iter}</b></span>
          <span>{H.dist} <b>{hud.best} px</b></span>
          <span>{hud.you ? H.you : H.auto}</span>
        </p>
      )}
    </>
  );
}
