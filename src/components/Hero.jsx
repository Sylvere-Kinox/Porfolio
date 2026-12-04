import { useEffect, useRef, useState } from 'react';
import {
  SiPython, SiPytorch, SiTensorflow, SiScikitlearn, SiNumpy, SiPandas,
  SiHuggingface, SiKeras, SiOpencv, SiJupyter, SiFastapi, SiCplusplus,
  SiOpenjdk, SiPostgresql, SiGit, SiLinux, SiDocker, SiLangchain,
} from 'react-icons/si';
import { useFrame, useReducedMotion } from '../hooks';
import { usePrefs, ACCENTS } from '../i18n';

const LINKS = ['about', 'projects', 'lab', 'journey', 'certs', 'contact'];
const HREF = { about: '#a-propos', projects: '#projets', lab: '#labo', journey: '#parcours', certs: '#certifications', contact: '#contact' };

// Les outils de mon parcours en IA, sur deux orbites autour du portrait.
export const INNER = [
  ['Python', SiPython], ['PyTorch', SiPytorch], ['TensorFlow', SiTensorflow],
  ['scikit-learn', SiScikitlearn], ['NumPy', SiNumpy], ['pandas', SiPandas],
];
export const OUTER = [
  ['Hugging Face', SiHuggingface], ['Keras', SiKeras], ['OpenCV', SiOpencv], ['Jupyter', SiJupyter],
  ['FastAPI', SiFastapi], ['C++', SiCplusplus], ['Java', SiOpenjdk], ['SQL', SiPostgresql],
  ['Git', SiGit], ['Linux', SiLinux], ['Docker', SiDocker], ['LangChain', SiLangchain],
];

/** Réglages : couleur d'accent et fond clair ou sombre. */
function ThemeMenu() {
  const { t, accent, setAccent, mode, setMode } = usePrefs();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const out = (e) => { if (!ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', out); addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', out); removeEventListener('keydown', esc); };
  }, [open]);
  return (
    <div className="theme" ref={ref}>
      <button type="button" className="chip-btn" aria-expanded={open} aria-controls="theme-panel" onClick={() => setOpen((o) => !o)}>
        <span className="swatch-now" aria-hidden="true" />{t.ui.theme}
      </button>
      <div className="theme-panel" id="theme-panel" role="dialog" aria-label={t.ui.themeTitle} hidden={!open}>
        <p className="theme-label">{t.ui.accent}</p>
        <div className="swatches" role="group" aria-label={t.ui.accent}>
          {ACCENTS.map((a) => (
            <button type="button" key={a} className={`swatch sw-${a}`} aria-pressed={accent === a} onClick={() => setAccent(a)}>
              <span aria-hidden="true" />{t.ui.accents[a]}
            </button>
          ))}
        </div>
        <p className="theme-label">{t.ui.mode}</p>
        <div className="seg" role="group" aria-label={t.ui.mode}>
          <button type="button" aria-pressed={mode === 'dark'} onClick={() => setMode('dark')}>{t.ui.dark}</button>
          <button type="button" aria-pressed={mode === 'light'} onClick={() => setMode('light')}>{t.ui.light}</button>
        </div>
      </div>
    </div>
  );
}

/** Barre de navigation : se cache en descendant, revient en remontant. */
export function Nav() {
  const { t, lang, setLang } = usePrefs();
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const last = useRef(0);
  useFrame((y) => {
    const el = ref.current; if (!el) return;
    if (y > last.current + 2 && y > 160 && !el.contains(document.activeElement)) el.classList.add('away');
    if (y < last.current - 2 || y < 160) el.classList.remove('away');
    el.classList.toggle('solid', y > 40);
    last.current = y;
  });
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open]);
  return (
    <nav className={`nav ${open ? 'open' : ''}`} ref={ref} aria-label="Sections">
      <a className="nav-logo" href="#top" data-cursor={t.ui.cursor.home}>SKK</a>
      <ul id="nav-links">
        {LINKS.map((k, i) => (
          <li key={k} style={{ '--i': i }}><a href={HREF[k]} onClick={() => setOpen(false)}>{t.ui.nav[k]}</a></li>
        ))}
      </ul>
      <div className="nav-tools">
        <button type="button" className="chip-btn" lang={lang === 'fr' ? 'en' : 'fr'} aria-label={t.ui.langSwitchLabel} onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}>
          {lang === 'fr' ? 'EN' : 'FR'}
        </button>
        <ThemeMenu />
        <button type="button" className="chip-btn nav-toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen((o) => !o)}>
          {open ? t.ui.close : t.ui.menu}
        </button>
      </div>
    </nav>
  );
}

/** Rôles qui se remplacent en glissant verticalement. */
export function RoleSwap({ roles }) {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setI((n) => (n + 1) % roles.length), 2200);
    return () => clearInterval(id);
  }, [reduced, roles.length]);
  return (
    <span className="roles" aria-label={roles.join(', ')}>
      <span className="roles-track" style={{ transform: `translateY(${-i * 1.3}em)` }} aria-hidden="true">
        {roles.map((r) => <span key={r}>{r}</span>)}
      </span>
    </span>
  );
}

/** Une orbite : les icônes sont posées sur le cercle et restent droites pendant la rotation. */
export function Ring({ items, className, offset = 0 }) {
  return (
    <div className={`ring ${className}`}>
      {items.map(([name, Icon], i) => (
        <span className="orb" key={name} style={{ '--a': `${offset + (360 / items.length) * i}deg` }}>
          <span className="orb-in" data-cursor={name}>
            <Icon aria-hidden="true" focusable="false" />
            <span className="orb-name">{name}</span>
          </span>
        </span>
      ))}
    </div>
  );
}
