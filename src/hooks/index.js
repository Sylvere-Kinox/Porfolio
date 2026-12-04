import { useEffect, useRef, useState } from 'react';

// Moteur d'animation maison, sans dépendance.
// Principe : une seule boucle requestAnimationFrame partagée lit la position de
// défilement et appelle les abonnés. Les composants écrivent des variables CSS
// (--p, --v…) directement sur leurs éléments : aucun re-rendu React par image.

const subscribers = new Set();
let loopRaf = 0;
let lastY = 0;
let velocity = 0;

function loop() {
  const y = window.scrollY;
  const v = y - lastY;
  lastY = y;
  velocity += (v - velocity) * 0.18;           // vitesse lissée, en px par image
  for (const fn of subscribers) fn(y, velocity);
  loopRaf = requestAnimationFrame(loop);
}
export function subscribe(fn) {
  subscribers.add(fn);
  if (!loopRaf) { lastY = window.scrollY; loopRaf = requestAnimationFrame(loop); }
  return () => {
    subscribers.delete(fn);
    if (!subscribers.size) { cancelAnimationFrame(loopRaf); loopRaf = 0; }
  };
}

/** Appelle fn(scrollY, vitesse) à chaque image. */
export function useFrame(fn) {
  const saved = useRef(fn);
  saved.current = fn;
  useEffect(() => subscribe((y, v) => saved.current(y, v)), []);
}

/**
 * Progression 0 → 1 d'un élément à travers l'écran, écrite dans la variable CSS --p.
 * mode 'through' : de l'entrée par le bas à la sortie par le haut.
 * mode 'pin'     : pendant que l'élément (plus haut que l'écran) est épinglé.
 * mode 'enter'   : de l'entrée par le bas jusqu'au milieu de l'écran.
 */
export function useProgress(ref, mode = 'through', onChange) {
  useFrame(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const h = innerHeight;
    let p;
    if (mode === 'pin') p = -r.top / Math.max(1, r.height - h);
    else if (mode === 'enter') p = (h - r.top) / (h * 0.6);
    else p = (h - r.top) / (h + r.height);
    p = Math.min(1, Math.max(0, p));
    if (el.__p !== p) { el.__p = p; el.style.setProperty('--p', p.toFixed(4)); onChange?.(p, el); }
  });
}

/** true quand l'utilisateur demande moins d'animations. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

/** true sur un appareil avec souris (pas sur écran tactile). */
export function useFinePointer() {
  const [fine] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches);
  return fine;
}

/** [ref, visible] : visible passe à true dès que l'élément entre dans l'écran. */
export function useInView({ once = true, margin = '0px 0px -12% 0px' } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); if (once) io.disconnect(); }
      else if (!once) setInView(false);
    }, { rootMargin: margin });
    io.observe(node);
    return () => io.disconnect();
  }, [once, margin]);
  return [ref, inView];
}

/** Compte de 0 à `to` quand `start` devient vrai. */
export function useCountUp(to, start, duration = 1400) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!start || reduced) { setN(to); return; }
    let raf; const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / duration);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    setN(0); raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, start, duration, reduced]);
  return n;
}

/**
 * Défilement fluide à la molette (inertie), comme Lenis, en ~60 lignes.
 * Le clavier, le tactile, la barre de défilement et la recherche dans la page
 * gardent le comportement natif ; on se resynchronise dessus.
 */
export function useSmoothScroll() {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  useEffect(() => {
    if (reduced || !fine) return;
    let target = scrollY, current = scrollY, raf = 0, animating = false;
    const max = () => document.documentElement.scrollHeight - innerHeight;
    const tick = () => {
      current += (target - current) * 0.1;
      if (Math.abs(target - current) < 0.5) { current = target; animating = false; }
      window.scrollTo(0, current);
      if (animating) raf = requestAnimationFrame(tick);
    };
    const go = (y) => {
      target = Math.max(0, Math.min(max(), y));
      if (!animating) { animating = true; current = scrollY; raf = requestAnimationFrame(tick); }
    };
    const onWheel = (e) => {
      if (e.ctrlKey || e.defaultPrevented) return;
      // laisser défiler nativement les zones qui ont leur propre défilement
      for (let n = e.target; n && n !== document.body; n = n.parentElement) {
        if (n.tagName === 'DIALOG' || n.tagName === 'TEXTAREA') return;
        const st = getComputedStyle(n);
        if (/(auto|scroll)/.test(st.overflowY) && n.scrollHeight > n.clientHeight) return;
      }
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1;
      go((animating ? target : scrollY) + e.deltaY * unit);
    };
    const onScroll = () => { if (!animating) { target = current = scrollY; } };
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a || e.metaKey || e.ctrlKey) return;
      const id = a.getAttribute('href').slice(1);
      const el = id ? document.getElementById(id) : document.body;
      if (!el) return;
      e.preventDefault();
      go(el.getBoundingClientRect().top + scrollY);
      history.replaceState(null, '', id ? `#${id}` : location.pathname);
      el.setAttribute('tabindex', el.getAttribute('tabindex') ?? '-1');
      el.focus({ preventScroll: true });
    };
    addEventListener('wheel', onWheel, { passive: false });
    addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onClick);
    return () => {
      removeEventListener('wheel', onWheel); removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClick); cancelAnimationFrame(raf);
    };
  }, [reduced, fine]);
}
