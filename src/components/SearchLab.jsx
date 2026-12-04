import { useCallback, useEffect, useRef, useState } from 'react';
import { MaskTitle } from './ui';
import SwarmCanvas from './SwarmCanvas';
import { usePrefs, cssVar } from '../i18n';
import { useInView, useReducedMotion } from '../hooks';

// Le labo : trois stratégies de recherche de chemin sur la même grille.
// Une seule boucle « meilleur d'abord » ; seule la priorité change :
//   Dijkstra : g          (coût parcouru)
//   A*       : g + h      (coût parcouru + distance de Manhattan restante)
//   Glouton  : h          (distance restante seulement)
const COLS = 30, ROWS = 14, N = COLS * ROWS;
const START = (ROWS >> 1) * COLS + 1, GOAL = (ROWS >> 1) * COLS + COLS - 2;
const ALGOS = ['astar', 'dijkstra', 'greedy'];
// Couleurs lues dans le thème courant (accent et fond choisis par le visiteur).
const rgba = (hex, a) => {
  const h = hex.replace('#', ''); const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};
function palette() {
  const text = cssVar('--text') || '#ECE8E1', accent = cssVar('--accent') || '#F2C14E';
  return { bg: cssVar('--ink-2') || '#15141B', grid: rgba(text, 0.05), wall: rgba(text, 0.82), seen: rgba(text, 0.16), front: rgba(text, 0.5), path: accent, start: accent };
}

function solve(walls, algo) {
  const g = new Float32Array(N).fill(Infinity), prev = new Int32Array(N).fill(-1), closed = new Uint8Array(N);
  const gx = GOAL % COLS, gy = (GOAL / COLS) | 0;
  const h = (i) => Math.abs((i % COLS) - gx) + Math.abs(((i / COLS) | 0) - gy);
  const f = (i) => (algo === 'dijkstra' ? g[i] : algo === 'greedy' ? h(i) : g[i] + h(i));
  const open = [START], order = [];
  g[START] = 0;
  let found = false;
  while (open.length) {
    let b = 0;
    for (let k = 1; k < open.length; k++) {
      const d = f(open[k]) - f(open[b]);
      if (d < 0 || (d === 0 && h(open[k]) < h(open[b]))) b = k;
    }
    const cur = open.splice(b, 1)[0];
    if (closed[cur]) continue;
    closed[cur] = 1; order.push(cur);
    if (cur === GOAL) { found = true; break; }
    const x = cur % COLS, y = (cur / COLS) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy, n = ny * COLS + nx;
      if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS || walls[n] || closed[n]) continue;
      if (g[cur] + 1 < g[n]) { g[n] = g[cur] + 1; prev[n] = cur; open.push(n); }
    }
  }
  const path = [];
  if (found) for (let i = GOAL; i !== -1; i = prev[i]) path.unshift(i);
  return { order, path, found };
}

function randomWalls() {
  const w = new Uint8Array(N);
  for (let i = 0; i < N; i++) w[i] = Math.random() < 0.27 ? 1 : 0;
  for (const p of [START, GOAL]) for (const d of [0, 1, -1, COLS, -COLS]) w[p + d] = 0;
  return w;
}

/** Recherche de chemin sur une grille : A*, Dijkstra ou glouton. */
function PathLab() {
  const { t, accent, mode } = usePrefs();
  const L = t.lab;
  const canvasRef = useRef(null);
  const walls = useRef(randomWalls());
  const run = useRef({ result: null, shown: 0, pathShown: 0, raf: 0 });
  const paint = useRef(null);
  const reduced = useReducedMotion();
  const [algo, setAlgo] = useState('astar');
  const [stats, setStats] = useState({ explored: 0, length: 0, state: 'idle' });
  const [ref, inView] = useInView();

  const draw = useCallback(() => {
    const cv = canvasRef.current; if (!cv) return;
    const ctx = cv.getContext('2d');
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = cv.clientWidth, cell = w / COLS, hgt = cell * ROWS;
    if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(hgt * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const C = palette();
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, hgt);
    const box = (i, color, inset = 1.5, round = 4) => {
      const x = (i % COLS) * cell, y = ((i / COLS) | 0) * cell;
      ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x + inset, y + inset, cell - inset * 2, cell - inset * 2, round); ctx.fill();
    };
    for (let i = 0; i < N; i++) box(i, walls.current[i] ? C.wall : C.grid);
    const { result, shown, pathShown } = run.current;
    if (result) {
      for (let k = 0; k < shown; k++) box(result.order[k], k > shown - 12 && shown < result.order.length ? C.front : C.seen);
      for (let k = 0; k < pathShown; k++) box(result.path[k], C.path, 3, 6);
    }
    for (const p of [START, GOAL]) {
      const x = (p % COLS + 0.5) * cell, y = (((p / COLS) | 0) + 0.5) * cell;
      ctx.fillStyle = C.start; ctx.beginPath(); ctx.arc(x, y, cell * 0.36, 0, 7); ctx.fill();
      ctx.fillStyle = C.bg; ctx.beginPath(); ctx.arc(x, y, cell * (p === GOAL ? 0.16 : 0), 0, 7); ctx.fill();
    }
  }, []);

  const stop = useCallback(() => { cancelAnimationFrame(run.current.raf); }, []);
  const clearRun = useCallback(() => { stop(); run.current = { result: null, shown: 0, pathShown: 0, raf: 0 }; setStats({ explored: 0, length: 0, state: 'idle' }); draw(); }, [stop, draw]);

  const launch = useCallback((which) => {
    stop();
    const result = solve(walls.current, which);
    const r = (run.current = { result, shown: 0, pathShown: 0, raf: 0 });
    const end = () => setStats({ explored: result.order.length, length: result.found ? result.path.length - 1 : 0, state: result.found ? 'found' : 'none' });
    if (reduced) { r.shown = result.order.length; r.pathShown = result.path.length; draw(); end(); return; }
    setStats({ explored: 0, length: 0, state: 'running' });
    const tick = () => {
      if (r.shown < result.order.length) r.shown = Math.min(result.order.length, r.shown + 3);
      else if (r.pathShown < result.path.length) r.pathShown++;
      else { draw(); end(); return; }
      draw();
      if (r.shown % 9 === 0) setStats((s) => ({ ...s, explored: r.shown }));
      r.raf = requestAnimationFrame(tick);
    };
    r.raf = requestAnimationFrame(tick);
  }, [draw, stop, reduced]);

  // Premier passage à l'écran : une recherche se lance toute seule.
  useEffect(() => { if (inView) launch('astar'); }, [inView, launch]);
  useEffect(() => { draw(); addEventListener('resize', draw); return () => { removeEventListener('resize', draw); stop(); }; }, [draw, stop]);
  useEffect(() => { requestAnimationFrame(draw); }, [accent, mode, draw]);   // redessiner quand les couleurs changent

  const cellAt = (e) => {
    const r = canvasRef.current.getBoundingClientRect(), cell = r.width / COLS;
    const x = Math.floor((e.clientX - r.left) / cell), y = Math.floor((e.clientY - r.top) / cell);
    return x < 0 || y < 0 || x >= COLS || y >= ROWS ? -1 : y * COLS + x;
  };
  const onDown = (e) => {
    const i = cellAt(e); if (i < 0 || i === START || i === GOAL) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (run.current.result) clearRun();
    paint.current = walls.current[i] ? 0 : 1; walls.current[i] = paint.current; draw();
  };
  const onMove = (e) => {
    if (paint.current === null) return;
    const i = cellAt(e); if (i < 0 || i === START || i === GOAL) return;
    walls.current[i] = paint.current; draw();
  };
  const onUp = () => { paint.current = null; };
  const choose = (key) => { setAlgo(key); launch(key); };

  return (
    <div className="lab-panel" ref={ref}>
      <p className="lab-sub">{L.pathLede}</p>
      <div className="lab-bar">
        <div className="filters" role="group" aria-label={L.algoGroup}>
          {ALGOS.map((k) => <button type="button" key={k} aria-pressed={algo === k} onClick={() => choose(k)}>{L.algos[k].label}</button>)}
        </div>
        <div className="lab-actions">
          <button type="button" className="btn btn-accent" onClick={() => launch(algo)}>{L.rerun}</button>
          <button type="button" className="btn btn-ghost" onClick={() => { walls.current = randomWalls(); launch(algo); }}>{L.maze}</button>
          <button type="button" className="btn btn-ghost" onClick={() => { walls.current = new Uint8Array(N); clearRun(); }}>{L.clear}</button>
        </div>
      </div>
      <canvas
        ref={canvasRef} className="lab-grid" role="img" data-cursor={t.ui.cursor.draw}
        aria-label={L.gridAria}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
      />
      <div className="lab-stats" aria-live="polite">
        <p><b>{stats.explored}</b><span>{L.explored}</span></p>
        <p><b>{stats.state === 'none' ? '0' : stats.length}</b><span>{stats.state === 'none' ? L.noPath : L.steps}</span></p>
        <p className="lab-note"><b>{L.algos[algo].label}</b><span>{L.algos[algo].note}</span></p>
      </div>
    </div>
  );
}

/** Essaim particulaire : la cible est le pointeur du visiteur. */
function SwarmLab() {
  const { t } = usePrefs();
  return (
    <div className="lab-panel">
      <p className="lab-sub">{t.lab.swarmLede}</p>
      <div className="lab-swarm" data-cursor="">
        <SwarmCanvas />
      </div>
      <p className="lab-formula">{t.lab.swarmFormula}</p>
    </div>
  );
}

export default function Lab() {
  const { t, lang } = usePrefs();
  const [tab, setTab] = useState('path');
  return (
    <section className="section lab" id="labo">
      <div className="wrap">
        <MaskTitle key={lang} lines={[t.lab.title]} className="display xl" />
        <p className="lede">{t.lab.lede}</p>
        <div className="lab-tabs" role="tablist" aria-label={t.lab.title}>
          {['path', 'swarm'].map((k) => (
            <button type="button" role="tab" key={k} id={`tab-${k}`} aria-selected={tab === k} aria-controls={`panel-${k}`} onClick={() => setTab(k)}>
              {t.lab.tabs[k]}
            </button>
          ))}
        </div>
        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
          {tab === 'path' ? <PathLab /> : <SwarmLab />}
        </div>
      </div>
    </section>
  );
}
