import { useRef } from 'react';
import { MaskTitle, ScrollWords, Reveal } from './ui';
import { useProgress } from '../hooks';
import { usePrefs } from '../i18n';
import { PHOTO } from '../data/assets';

export default function About() {
  const photoRef = useRef(null);
  useProgress(photoRef, 'enter');                     // --p ouvre le cadre de la photo
  const { t, lang } = usePrefs();
  const ABOUT = t.about;
  const [lead, ...rest] = ABOUT.paragraphs;
  return (
    <section className="section about" id="a-propos">
      <div className="wrap about-grid">
        <div className="about-photo" ref={photoRef} data-cursor="">
          <img src={PHOTO} alt={t.profile.photoAlt} width="480" height="640" />
        </div>
        <div className="about-text">
          <MaskTitle key={lang} lines={[ABOUT.title]} className="display" />
          <ScrollWords key={lang} text={lead} className="about-lead" />
          {rest.map((p, i) => <Reveal as="p" delay={60 * i} key={i}>{p}</Reveal>)}
          <dl className="facts">
            {ABOUT.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}

/** Ce que je fais : trois domaines qui s'ouvrent au survol (ou au toucher). */
export function Expertise() {
  const { t, lang } = usePrefs();
  return (
    <section className="section expertise" aria-label={t.ui.expertiseTitle.join(' ')}>
      <div className="wrap">
        <MaskTitle key={lang} lines={t.ui.expertiseTitle} className="display xl" />
        <div className="xp-grid">
          {t.expertise.map((x, i) => (
            <Reveal as="article" className="xp" delay={80 * i} key={x.title} tabIndex={0} data-cursor="">
              <svg className="xp-dash" aria-hidden="true"><rect x="1" y="1" rx="18" /></svg>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
              <ul className="tags">{x.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
