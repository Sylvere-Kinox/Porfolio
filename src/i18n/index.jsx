import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import fr from './fr';
import en from './en';

// Langue (fr / en) et couleurs (accent + fond), choisies par le visiteur et
// mémorisées dans son navigateur quand c'est possible.

const DICT = { fr, en };
export const ACCENTS = ['or', 'corail', 'menthe', 'lilas', 'azur'];

const read = (k, fallback) => { try { return localStorage.getItem(k) || fallback; } catch { return fallback; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* stockage indisponible : on ignore */ } };

const Ctx = createContext(null);

export function PrefsProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = read('skk-lang', '');
    if (saved === 'fr' || saved === 'en') return saved;
    return typeof navigator !== 'undefined' && /^en\b/i.test(navigator.language || '') ? 'en' : 'fr';
  });
  const [accent, setAccent] = useState(() => { const a = read('skk-accent', 'or'); return ACCENTS.includes(a) ? a : 'or'; });
  const [mode, setMode] = useState(() => (read('skk-mode', 'dark') === 'light' ? 'light' : 'dark'));

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    document.title = DICT[lang].meta.title;
    write('skk-lang', lang);
  }, [lang]);
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.accent = accent; root.dataset.mode = mode;
    write('skk-accent', accent); write('skk-mode', mode);
  }, [accent, mode]);

  const value = useMemo(() => ({ lang, setLang, t: DICT[lang], accent, setAccent, mode, setMode }), [lang, accent, mode]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** { lang, setLang, t, accent, setAccent, mode, setMode } */
export function usePrefs() { return useContext(Ctx); }

/** Choisit la bonne langue dans une valeur { fr, en } ; renvoie la valeur telle quelle sinon. */
export function tr(v, lang) { return v && typeof v === 'object' && !Array.isArray(v) && ('fr' in v || 'en' in v) ? (v[lang] ?? v.fr) : v; }

/** Lit une variable CSS du thème courant (pour les dessins en canvas). */
export function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
