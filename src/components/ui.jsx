import { useEffect, useRef, useState } from 'react';
import { useInView, useProgress, useFrame, useReducedMotion, useFinePointer } from '../hooks';
import { usePrefs } from '../i18n';

/** Affiche un texte ; les passages [entre crochets] sont marqués « à compléter ». */
export function T({ children }) {
  const parts = String(children).split(/(\[[^\]]+\])/g);
  return parts.map((p, i) => (p.startsWith('[') ? <mark className="todo" key={i}>{p}</mark> : p));
}

/** Entrée au défilement. Le contenu reste lisible avant l'animation. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, style, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} style={{ '--d': `${delay}ms`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

/** Titre dont les lignes montent derrière un masque quand il entre à l'écran. */
export function MaskTitle({ as: Tag = 'h2', lines, className = '' }) {
  const [ref, inView] = useInView();
  return (
    <Tag ref={ref} className={`mask-title ${inView ? 'in' : ''} ${className}`} aria-label={lines.join(' ')}>
      {lines.map((l, i) => (
        <span className="mask-line" key={i} aria-hidden="true"><span style={{ '--i': i }}>{l}</span></span>
      ))}
    </Tag>
  );
}

/** Paragraphe dont les mots s'allument un à un au fil du défilement. */
export function ScrollWords({ as: Tag = 'p', text, className = '' }) {
  const ref = useRef(null);
  const words = text.split(' ');
  useProgress(ref, 'enter', (p, el) => {
    const lit = Math.round(p * words.length * 1.05);
    if (el.__lit === lit) return;
    el.__lit = lit;
    el.querySelectorAll('.w').forEach((w, i) => w.classList.toggle('on', i < lit));
  });
  return (
    <Tag ref={ref} className={`scroll-words ${className}`}>
      {words.map((w, i) => <span className="w" key={i}>{w} </span>)}
    </Tag>
  );
}

/** Bandeau défilant en continu ; sens inversé avec reverse. */
export function Marquee({ items, reverse = false, outline = false }) {
  const row = items.map((t, i) => <span key={i}>{t}<i aria-hidden="true">✦</i></span>);
  return (
    <div className={`marquee ${reverse ? 'reverse' : ''} ${outline ? 'outline' : ''}`} aria-hidden="true">
      <div className="marquee-track">{row}{row}</div>
    </div>
  );
}

/** Fine ligne de progression de lecture. */
export function ScrollProgress() {
  const ref = useRef(null);
  useFrame((y) => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  });
  return <div className="progress" ref={ref} aria-hidden="true" />;
}

/**
 * Bulle de curseur : au survol d'un lien ou d'un bouton, une pastille suit la
 * souris et annonce l'action (« voir », « ouvrir », « copier »…). Le texte vient
 * de data-cursor ; data-cursor="" la désactive. Souris uniquement.
 */
export function Cursor() {
  const { t } = usePrefs();
  const words = useRef(t.ui.cursor);
  words.current = t.ui.cursor;
  const wrap = useRef(null);
  const [label, setLabel] = useState('');
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  useEffect(() => setLabel(''), [t]);           // langue changée : on efface l'ancienne étiquette
  useEffect(() => {
    if (reduced || !fine) return;
    let x = -200, y = -200, bx = -200, by = -200, raf;
    const move = (e) => { x = e.clientX; y = e.clientY; };
    const over = (e) => {
      const t = e.target.closest?.('[data-cursor], a, button');
      const w = words.current;
      setLabel(t ? (t.dataset.cursor ?? (t.tagName === 'A' ? (t.target === '_blank' ? w.open : w.go) : w.click)) : '');
    };
    const leave = () => setLabel('');
    const loop = () => {
      bx += (x - bx) * 0.2; by += (y - by) * 0.2;
      wrap.current.style.transform = `translate(${bx}px, ${by}px)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over);
    document.documentElement.addEventListener('pointerleave', leave);
    loop();
    return () => {
      removeEventListener('pointermove', move); document.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf);
    };
  }, [reduced, fine]);
  if (reduced || !fine) return null;
  return (
    <div className="cursor-wrap" ref={wrap} aria-hidden="true">
      <span className={`cursor-bubble ${label ? 'on' : ''}`}>{label || ' '}</span>
    </div>
  );
}

/** Écran de chargement : compteur 0 → 100, puis le rideau se lève. */
export function Loader({ name, onDone }) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState(reduced ? 'gone' : 'count');
  useEffect(() => {
    if (reduced) { onDone?.(); return; }
    let raf; const t0 = performance.now(), D = 1300;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / D);
      setN(Math.round(100 * (1 - Math.pow(1 - p, 2.2))));
      if (p < 1) raf = requestAnimationFrame(step);
      else { setPhase('lift'); onDone?.(); setTimeout(() => setPhase('gone'), 1000); }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);
  if (phase === 'gone') return null;
  return (
    <div className={`loader ${phase}`} aria-hidden="true">
      <p className="loader-name">{name}</p>
      <p className="loader-n">{String(n).padStart(3, '0')}</p>
      <div className="loader-bar"><span style={{ transform: `scaleX(${n / 100})` }} /></div>
    </div>
  );
}

/** Change le titre de l'onglet quand le visiteur s'en va. */
export function AwayTitle({ text }) {
  useEffect(() => {
    let saved = '';
    const on = () => {
      if (document.hidden) { saved = document.title; document.title = text; }
      else if (saved) { document.title = saved; saved = ''; }
    };
    document.addEventListener('visibilitychange', on);
    return () => document.removeEventListener('visibilitychange', on);
  }, [text]);
  return null;
}

/** Lien ou bouton « aimanté » : il glisse légèrement vers le pointeur. */
export function Magnetic({ as: Tag = 'a', children, className = '', ...rest }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const move = (e) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
  };
  const leave = () => { ref.current.style.transform = ''; };
  return <Tag ref={ref} className={`magnetic ${className}`} onPointerMove={move} onPointerLeave={leave} {...rest}>{children}</Tag>;
}
