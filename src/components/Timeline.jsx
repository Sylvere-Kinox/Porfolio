import { useRef } from 'react';
import { MaskTitle, Reveal, T } from './ui';
import { useProgress } from '../hooks';
import { usePrefs } from '../i18n';

// Une ligne verticale se remplit au fil du défilement ; un point lumineux
// marque l'endroit où l'on se trouve. Chaque étape s'allume quand le point l'atteint.
export default function Timeline() {
  const { t, lang } = usePrefs();
  const listRef = useRef(null);
  useProgress(listRef, 'through', (p, el) => {
    const r = el.getBoundingClientRect();
    const q = Math.min(1, Math.max(0, (innerHeight * 0.55 - r.top) / r.height));
    el.style.setProperty('--q', q.toFixed(4));
    el.querySelectorAll('.tl-step').forEach((li) => li.classList.toggle('lit', q >= li.offsetTop / r.height));
  });
  return (
    <section className="section timeline-section" id="parcours">
      <div className="wrap tl-grid">
        <div className="tl-side">
          <MaskTitle key={lang} lines={t.ui.journeyTitle} className="display xl" />
          <p className="lede">{t.ui.journeyLede}</p>
        </div>
        <ol className="tl" ref={listRef}>
          <li className="tl-line" aria-hidden="true"><span /><i /></li>
          {t.timeline.map((step) => (
            <Reveal as="li" className="tl-step" key={step.title}>
              <div className="tl-head">
                <h3>{step.title}</h3>
                <p className="tl-when"><T>{step.when}</T></p>
              </div>
              <p className="tl-gist">{step.gist}</p>
              <ul className="tl-items">
                {step.items.map((it) => (
                  <li key={it.t}>
                    <b>{it.t}</b>
                    <span><T>{it.d}</T></span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
