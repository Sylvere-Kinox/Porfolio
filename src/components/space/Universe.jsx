import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { view } from './view';
import { CLUSTERS, NODES, EDGES, NEIGHBORS, HOME, TOUR } from '../../data/universe';
import { usePrefs, tr } from '../../i18n';
import { useReducedMotion, useFrame } from '../../hooks';
import { RoleSwap, Ring, INNER, OUTER } from '../Hero';
import { PHOTO_CUTOUT } from '../../data/assets';

// L'accueil : une carte du parcours en forme de ciel étoilé.
// La caméra (position + zoom) est animée en douceur vers une cible ; le ciel WebGL
// la lit dans view pour sa parallaxe. Les étoiles sont des boutons HTML (clavier,
// lecteurs d'écran), leurs halos et les liens sont dessinés sur un canvas 2D.

// Lunes du portrait : les outils de mon parcours en IA
const MOONS = [...INNER, OUTER[0], OUTER[3]];
const CL = Object.fromEntries(CLUSTERS.map((c) => [c.id, c]));
const BYID = Object.fromEntries(NODES.map((n) => [n.id, n]));
const WORLD = { w: 2750, h: 2560 };                 // ce que la vue d'ensemble doit faire tenir
const LABEL_POS = {                                  // nom de chaque constellation, hors des étoiles
  langage: [-860, -1130], securite: [770, -1160], optim: [790, 1150], communaute: [-840, 1190],
};
// Petites étoiles de décor autour de chaque constellation (positions fixes, pas de hasard au rendu)
const DUST = CLUSTERS.flatMap((c, ci) => Array.from({ length: 18 }, (_, i) => {
  const a = i * 2.399 + ci, r = 150 + ((i * 97 + ci * 31) % 400);
  return { x: c.x + Math.cos(a) * r * 1.15, y: c.y + Math.sin(a) * r, z: 0.75 + ((i * 13) % 50) / 100, c: c.color, s: 0.6 + ((i * 7) % 10) / 12 };
}));

const hexA = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

export default function Universe({ ready }) {
  const { t, lang } = usePrefs();
  const S = t.ui.space;
  const reduced = useReducedMotion();
  const hostRef = useRef(null), canvasRef = useRef(null), hudRef = useRef(null), homeRef = useRef(null);
  const nodeEls = useRef({}), clusterEls = useRef({});
  const cam = useRef({ x: 0, y: 0, z: 0.4 }), target = useRef({ x: 0, y: 0, z: 0.4 });
  const fit = useRef({ z: 0.4, ax: 0, ay: 0 });
  const focus = useRef(null);                       // étoile survolée ou choisie : ses liens s'allument
  const [selected, setSelected] = useState(null);
  const [tour, setTour] = useState(false);
  const [arrived, setArrived] = useState(false);
  const selRef = useRef(null); selRef.current = selected;
  const fine = typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ---------- géométrie ----------
  const layout = useCallback(() => {
    const host = hostRef.current; if (!host) return;
    const W = host.clientWidth, H = host.clientHeight;
    const desktop = W > 900;
    const hud = hudRef.current?.getBoundingClientRect();
    const hostTop = host.getBoundingClientRect().top;
    let area;
    if (desktop) {
      const sel = !!selRef.current;
      area = { l: sel ? 40 : (hud ? hud.right + 24 : W * 0.4), r: sel ? W - 440 : W - 32, t: 84, b: H - 76 };
    } else {
      area = { l: 8, r: W - 8, t: 64, b: hud ? Math.max(260, hud.top - hostTop - 8) : H * 0.55 };
    }
    const aw = area.r - area.l, ah = area.b - area.t;
    fit.current = { z: Math.min(aw / WORLD.w, ah / WORLD.h), ax: area.l + aw / 2, ay: area.t + ah / 2, W, H, desktop };
  }, []);

  const overview = useCallback(() => {
    layout();
    target.current = { x: 0, y: 0, z: fit.current.z };
  }, [layout]);

  // ---------- sélection, visite ----------
  const select = useCallback((id, fromTour = false) => {
    if (!fromTour) setTour(false);
    setSelected(id);
    focus.current = id;
    requestAnimationFrame(() => {
      layout();
      const n = id === 'home' ? { x: 0, y: 0 } : BYID[id];
      const z = fit.current.z * (id === 'home' ? 1.9 : BYID[id].hub ? 2.0 : 2.4);
      target.current = { x: n.x, y: n.y, z };
      view.dirty = true;
    });
  }, [layout]);

  const close = useCallback(() => {
    setSelected(null); setTour(false); focus.current = null;
    requestAnimationFrame(overview);
  }, [overview]);

  useEffect(() => {
    if (!tour) return;
    let i = 0;
    select(TOUR[0], true);
    const id = setInterval(() => { i = (i + 1) % TOUR.length; select(TOUR[i], true); }, 5200);
    return () => clearInterval(id);
  }, [tour, select]);

  useEffect(() => {
    const esc = (e) => { if (e.key === 'Escape' && selRef.current) close(); };
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [close]);

  // ---------- arrivée : saut en vitesse lumière ----------
  useEffect(() => {
    layout(); overview();
    cam.current = { ...target.current, z: target.current.z * (reduced ? 1 : 0.35) };
    if (!ready) return;
    if (reduced) { setArrived(true); view.dirty = true; return; }
    const t0 = performance.now(); let raf;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / 1700);
      view.warp = Math.pow(1 - p, 2.2);
      if (p > 0.45) setArrived(true);
      if (p < 1) raf = requestAnimationFrame(step); else view.warp = 0;
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [ready, reduced, layout, overview]);

  useEffect(() => {
    const on = () => { layout(); if (!selRef.current) target.current = { x: 0, y: 0, z: fit.current.z }; view.dirty = true; };
    addEventListener('resize', on);
    return () => removeEventListener('resize', on);
  }, [layout]);
  useEffect(() => {
    for (const el of Object.values(clusterEls.current)) if (el) el.__w = 0;
    requestAnimationFrame(() => { layout(); view.dirty = true; });
  }, [selected, lang, layout]);

  // ---------- déplacement à la souris / au doigt ----------
  useEffect(() => {
    const host = hostRef.current;
    const pts = new Map();
    let drag = null, pinch = null, moved = 0;
    const isUi = (e) => e.target.closest('button, a, .uv-panel, .uv-hud, .uv-controls');
    const down = (e) => {
      if (isUi(e)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      host.setPointerCapture(e.pointerId);
      setTour(false);
      moved = 0;
      if (pts.size === 1) drag = { x: e.clientX, y: e.clientY, vx: 0, vy: 0 };
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: target.current.z };
      }
    };
    const move = (e) => {
      const r = host.getBoundingClientRect();
      view.mx = ((e.clientX - r.left) / r.width) * 2 - 1;
      view.my = ((e.clientY - r.top) / r.height) * 2 - 1;
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pts.size === 2) {
        const [a, b] = [...pts.values()];
        const z = pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d;
        target.current.z = Math.max(fit.current.z * 0.8, Math.min(fit.current.z * 4, z));
        return;
      }
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      moved += Math.abs(dx) + Math.abs(dy);
      drag = { x: e.clientX, y: e.clientY, vx: dx, vy: dy };
      const z = cam.current.z;
      target.current.x -= dx / z; target.current.y -= dy / z;
      cam.current.x -= dx / z; cam.current.y -= dy / z;
      host.classList.add('dragging');
      view.dirty = true;
    };
    const up = (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch = null;
      if (drag && !reduced) { const z = cam.current.z; target.current.x -= (drag.vx * 9) / z; target.current.y -= (drag.vy * 9) / z; }
      if (moved < 6 && selRef.current) close();      // un clic dans le vide revient à la vue d'ensemble
      drag = null; host.classList.remove('dragging');
    };
    const wheel = (e) => {
      if (!e.ctrlKey) return;                          // la molette seule fait défiler la page
      e.preventDefault();
      const z = target.current.z * Math.exp(-e.deltaY * 0.004);
      target.current.z = Math.max(fit.current.z * 0.8, Math.min(fit.current.z * 4, z));
    };
    host.addEventListener('pointerdown', down);
    addEventListener('pointermove', move, { passive: true });
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    host.addEventListener('wheel', wheel, { passive: false });
    return () => {
      host.removeEventListener('pointerdown', down); removeEventListener('pointermove', move);
      removeEventListener('pointerup', up); removeEventListener('pointercancel', up); host.removeEventListener('wheel', wheel);
    };
  }, [close, reduced]);

  // Le ciel s'assombrit quand on quitte l'accueil
  useFrame((y) => {
    const d = Math.min(1, Math.max(0, y / innerHeight));
    if (Math.abs(d - view.dim) > 0.005) { view.dim = d; view.dirty = true; }
    view.heroVisible = y < innerHeight;
  });

  // ---------- boucle d'animation ----------
  useEffect(() => {
    const canvas = canvasRef.current, ctx = canvas.getContext('2d');
    let raf, W = 0, H = 0, dpr = 1;
    const shoots = []; let nextShoot = performance.now() + 4000;
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
    };
    size(); addEventListener('resize', size);

    const proj = (x, y, z, c, f, now) => {
      const s = c.z * (1 + (z - 1) * 0.14);
      const drift = reduced ? 0 : Math.sin(now / 9000 + z * 3) * 6;
      return [f.ax + (x - c.x) * s + view.mx * (z - 1) * -70 + drift, f.ay + (y - c.y) * s + view.my * (z - 1) * -50, s];
    };

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (!view.heroVisible && !reduced) return;
      const c = cam.current, tg = target.current, f = fit.current;
      const k = reduced ? 1 : 0.075;
      c.x += (tg.x - c.x) * k; c.y += (tg.y - c.y) * k; c.z += (tg.z - c.z) * (reduced ? 1 : 0.06);
      view.x = c.x; view.y = c.y; view.z = c.z / (f.z || 1);
      if (reduced) view.dirty = true;

      const act = focus.current;
      const lit = act ? new Set([act, ...(NEIGHBORS[act] || [])]) : null;
      const P = {};
      for (const n of NODES) P[n.id] = proj(n.x, n.y, n.z, c, f, now);
      P.home = proj(0, 0, 1, c, f, now);

      // étoiles (boutons) et portrait
      for (const n of NODES) {
        const el = nodeEls.current[n.id]; if (!el) continue;
        const [x, y] = P[n.id];
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }
      const [hx, hy, hs] = P.home;
      if (homeRef.current) homeRef.current.style.transform = `translate3d(${hx.toFixed(1)}px, ${hy.toFixed(1)}px, 0) scale(${((hs / (f.z || 1)) * (f.desktop ? 1 : 0.6)).toFixed(3)})`;
      for (const cl of CLUSTERS) {
        const el = clusterEls.current[cl.id]; if (!el) continue;
        let [lx, ly] = proj(LABEL_POS[cl.id][0], LABEL_POS[cl.id][1], 0.95, c, f, now);
        if (!el.__w) el.__w = el.offsetWidth;          // le nom ne doit jamais sortir de l'écran
        if (c.z <= f.z * 1.05) lx = Math.max(el.__w / 2 + 4, Math.min(W - el.__w / 2 - 4, lx));
        el.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }

      // dessin
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const zr = c.z / (f.z || 1);
      const zoomed = zr > 1.5;
      if (hostRef.current && hostRef.current.__z !== zoomed) { hostRef.current.__z = zoomed; hostRef.current.classList.toggle('zoomed', zoomed); }
      ctx.globalCompositeOperation = 'lighter';

      for (const d of DUST) {
        const [x, y] = proj(d.x, d.y, d.z, c, f, now);
        const tw = reduced ? 1 : 0.6 + 0.4 * Math.sin(now / 700 + d.x);
        ctx.fillStyle = hexA(d.c, 0.35 * tw);
        ctx.beginPath(); ctx.arc(x, y, d.s * Math.min(1.6, zr), 0, 7); ctx.fill();
      }

      // liens portrait → centres des constellations
      ctx.setLineDash([3, 7]); ctx.lineWidth = 1;
      for (const n of NODES) if (n.hub) {
        const [x, y] = P[n.id];
        ctx.strokeStyle = act === 'home' ? 'rgba(232,236,247,.45)' : 'rgba(232,236,247,.12)';
        ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(x, y); ctx.stroke();
      }
      // liens entre étoiles
      for (const [a, b] of EDGES) {
        const on = lit && lit.has(a) && lit.has(b) && (a === act || b === act);
        const col = CL[BYID[a].c].color;
        const [x1, y1] = P[a], [x2, y2] = P[b];
        ctx.setLineDash(on ? [6, 6] : []);
        ctx.lineDashOffset = on && !reduced ? -now / 40 : 0;
        ctx.lineWidth = on ? 1.6 : 1;
        ctx.strokeStyle = hexA(col, on ? 0.85 : lit ? 0.06 : 0.16);
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      }
      ctx.setLineDash([]);

      // halos des étoiles
      for (const n of NODES) {
        const [x, y] = P[n.id];
        const col = CL[n.c].color;
        const dim = lit && !lit.has(n.id) ? 0.3 : 1;
        const tw = reduced ? 1 : 0.85 + 0.15 * Math.sin(now / 500 + n.x * 0.01);
        const r = (n.hub ? 6.5 : 4) * Math.min(1.7, 0.75 + zr * 0.25) * (n.id === act ? 1.35 : 1);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r * 6);
        g.addColorStop(0, hexA(col, 0.55 * dim * tw)); g.addColorStop(0.25, hexA(col, 0.18 * dim)); g.addColorStop(1, hexA(col, 0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 6, 0, 7); ctx.fill();
        ctx.fillStyle = `rgba(255,255,255,${0.95 * dim})`;
        ctx.beginPath(); ctx.arc(x, y, r * 0.55, 0, 7); ctx.fill();
        if (n.hub) {                                    // aigrettes de diffraction des étoiles principales
          ctx.strokeStyle = hexA(col, 0.5 * dim * tw); ctx.lineWidth = 1;
          const L = r * 5.5;
          ctx.beginPath(); ctx.moveTo(x - L, y); ctx.lineTo(x + L, y); ctx.moveTo(x, y - L); ctx.lineTo(x, y + L); ctx.stroke();
        }
      }

      // étoiles filantes, de temps en temps
      if (!reduced && now > nextShoot && view.warp === 0) {
        nextShoot = now + 7000 + Math.random() * 7000;
        const a = Math.PI * (0.15 + Math.random() * 0.2);
        shoots.push({ x: W * (0.3 + Math.random() * 0.7), y: H * Math.random() * 0.4, vx: -Math.cos(a) * 14, vy: Math.sin(a) * 14, life: 1 });
      }
      for (let i = shoots.length - 1; i >= 0; i--) {
        const s = shoots[i];
        s.x += s.vx; s.y += s.vy; s.life -= 0.022;
        if (s.life <= 0) { shoots.splice(i, 1); continue; }
        const g = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 9, s.y - s.vy * 9);
        g.addColorStop(0, `rgba(255,255,255,${0.9 * s.life})`); g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = g; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 9, s.y - s.vy * 9); ctx.stroke();
      }
      ctx.globalCompositeOperation = 'source-over';
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, [reduced]);

  // ---------- survol : allume l'étoile et ses voisines ----------
  const hover = (id) => {
    if (!selRef.current) focus.current = id;
    const set = id ? new Set([id, ...(NEIGHBORS[id] || [])]) : null;
    const act = selRef.current || id;
    const lit = act ? new Set([act, ...(NEIGHBORS[act] || [])]) : set;
    for (const n of NODES) nodeEls.current[n.id]?.classList.toggle('dim', !!lit && !lit.has(n.id));
  };
  useEffect(() => { hover(null); }, [selected]); // eslint-disable-line react-hooks/exhaustive-deps

  const zoomBy = (m) => {
    setTour(false);
    target.current.z = Math.max(fit.current.z * 0.8, Math.min(fit.current.z * 4, target.current.z * m));
  };

  const sel = selected === 'home' ? HOME : selected ? BYID[selected] : null;
  const selCluster = sel && sel.c ? CL[sel.c] : null;
  const neighbors = useMemo(() => (selected && selected !== 'home' ? [...(NEIGHBORS[selected] || [])] : NODES.filter((n) => n.hub).map((n) => n.id)), [selected]);
  const [first, second, last] = t.profile.name;

  return (
    <header className={`uv ${arrived ? 'arrived' : ''} ${selected ? 'has-sel' : ''}`} id="top" ref={hostRef} aria-label={S.mapLabel}>
      <canvas ref={canvasRef} className="uv-canvas" aria-hidden="true" />

      <div className="uv-layer" role="group" aria-label={S.mapLabel}>
        {CLUSTERS.map((cl) => (
          <button type="button" key={cl.id} className="uv-cluster" ref={(el) => { clusterEls.current[cl.id] = el; }} style={{ '--c': cl.color }}
            onClick={() => select(NODES.find((n) => n.hub && n.c === cl.id).id)} data-cursor={t.ui.cursor.go}>
            {tr(cl.label, lang)}
          </button>
        ))}
        <div className="uv-home" ref={homeRef}>
          <span className="uv-home-glow" aria-hidden="true" />
          <div className="uv-moons" aria-hidden="true"><Ring items={MOONS} className="ring-inner" /></div>
          <button type="button" className="uv-home-disc" onClick={() => select('home')} aria-label={`${tr(HOME.kind, lang)} : ${HOME.label}`} data-cursor={t.ui.cursor.see}
            onPointerEnter={() => hover('home')} onPointerLeave={() => hover(null)} onFocus={() => hover('home')} onBlur={() => hover(null)}>
            <img src={PHOTO_CUTOUT} alt="" width="900" height="755" />
          </button>
        </div>
        {NODES.map((n, i) => (
          <button type="button" key={n.id} ref={(el) => { nodeEls.current[n.id] = el; }}
            className={`uv-node ${n.hub ? 'hub' : ''} ${selected === n.id ? 'on' : ''}`}
            style={{ '--c': CL[n.c].color, '--i': i }}
            onPointerEnter={() => hover(n.id)} onPointerLeave={() => hover(null)}
            onFocus={() => hover(n.id)} onBlur={() => hover(null)}
            onClick={() => select(n.id)} data-cursor={t.ui.cursor.see}
            aria-label={`${tr(n.kind, lang)} : ${tr(n.label, lang)}`}>
            <span className="uv-hit" aria-hidden="true" />
            <span className="uv-label" aria-hidden="true">{tr(n.label, lang)}</span>
          </button>
        ))}
      </div>

      <div className="uv-hud" ref={hudRef}>
        <p className="uv-meta"><span className="pulse" aria-hidden="true" />{t.ui.available}</p>
        <h1 className="uv-name" aria-label={t.profile.name.join(' ')}>
          <span aria-hidden="true">{first} {second}</span>
          <span aria-hidden="true">{last}</span>
        </h1>
        <RoleSwap roles={t.roles} />
        <p className="uv-thesis">{t.profile.thesis}</p>
        <div className="uv-actions">
          <button type="button" className="btn btn-accent" onClick={() => setTour(true)} data-cursor={t.ui.cursor.go}>{S.explore}</button>
          <a className="btn btn-ghost" href="#projets">{S.projects}</a>
        </div>
        <ul className="uv-legend" aria-label={S.constellations}>
          {CLUSTERS.map((cl) => (
            <li key={cl.id}>
              <button type="button" style={{ '--c': cl.color }} onClick={() => select(NODES.find((n) => n.hub && n.c === cl.id).id)}>
                <span aria-hidden="true" />{tr(cl.label, lang)}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="uv-controls">
        <p className="uv-hint">{fine ? S.hint : S.hintTouch}</p>
        <div>
          <button type="button" className="uv-ctl" onClick={() => zoomBy(1 / 1.35)} aria-label={S.zoomOut}>−</button>
          <button type="button" className="uv-ctl" onClick={() => zoomBy(1.35)} aria-label={S.zoomIn}>+</button>
          <button type="button" className="uv-ctl wide" onClick={close}>{S.overview}</button>
          <button type="button" className={`uv-ctl wide ${tour ? 'on' : ''}`} aria-pressed={tour} onClick={() => (tour ? setTour(false) : setTour(true))}>{tour ? S.stopTour : S.tour}</button>
        </div>
      </div>

      <aside className={`uv-panel ${sel ? 'open' : ''}`} aria-live="polite" aria-hidden={!sel} style={{ '--c': selCluster ? selCluster.color : 'var(--accent)' }}>
        {sel && (
          <div className="uv-panel-in" key={selected}>
            <div className="uv-panel-top">
              <span className="uv-kind"><span aria-hidden="true" />{tr(sel.kind, lang)}{selCluster ? `, ${tr(selCluster.label, lang)}` : ''}</span>
              <button type="button" className="uv-x" onClick={close} aria-label={S.close}>×</button>
            </div>
            <h2>{tr(sel.label, lang)}</h2>
            <p>{tr(sel.text, lang)}</p>
            <a className="btn btn-accent" href={sel.link} onClick={() => setTour(false)}>{S.open}</a>
            {neighbors.length > 0 && (
              <div className="uv-neigh">
                <p>{S.linked}</p>
                <ul>
                  {neighbors.map((id) => (
                    <li key={id}>
                      <button type="button" style={{ '--c': CL[BYID[id].c].color }} onClick={() => select(id)}>
                        <span aria-hidden="true" />{tr(BYID[id].label, lang)}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {tour && <button type="button" className="uv-stop" onClick={() => setTour(false)}>{S.stopTour}</button>}
          </div>
        )}
      </aside>
      <a className="scroll-hint" href="#verbes" aria-label={t.ui.scrollHint}><span aria-hidden="true" /></a>
    </header>
  );
}
