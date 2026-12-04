import { useRef } from 'react';
import { useProgress, useFrame, useReducedMotion } from '../hooks';
import { usePrefs } from '../i18n';

// Section épinglée : les grands mots traversent l'écran de droite à gauche
// pendant que l'on défile. Les lettres sautillent selon la vitesse du défilement.

export default function HorizontalWords() {
  const sectionRef = useRef(null), trackRef = useRef(null);
  const reduced = useReducedMotion();
  const { t } = usePrefs();

  useProgress(sectionRef, 'pin', (p) => {
    const track = trackRef.current; if (!track || reduced) return;
    const vw = innerWidth, travel = track.scrollWidth + vw * 0.15;
    track.style.transform = `translate3d(${vw * 0.9 - p * travel}px, 0, 0)`;
  });
  useFrame((_, v) => {
    if (trackRef.current && !reduced) trackRef.current.style.setProperty('--v', Math.max(-40, Math.min(40, v)).toFixed(2));
  });

  let k = 0;
  return (
    <section className="hwords" id="verbes" ref={sectionRef} aria-label={t.verbsLabel}>
      <div className="hwords-sticky">
        <div className="hwords-track" ref={trackRef} aria-hidden="true">
          {t.verbs.map((verb, i) => (
            <span className={`hword ${i % 2 ? 'outline' : ''}`} key={verb}>
              {[...verb].map((ch, j) => {
                const kk = Math.sin(++k * 12.9898) * 0.9;          // décalage pseudo-aléatoire stable par lettre
                return <span className="hl" key={j} style={{ '--k': kk.toFixed(2) }}>{ch}</span>;
              })}
              <i className="hstar">✦</i>
            </span>
          ))}
        </div>
        <p className="hwords-caption">{t.verbsCaption}</p>
      </div>
    </section>
  );
}
