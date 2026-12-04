import { useEffect, useState } from 'react';
import { MaskTitle, Reveal, Magnetic, Marquee, ScrollWords } from './ui';
import { useInView, useCountUp } from '../hooks';
import { usePrefs } from '../i18n';

const EMAIL = 'sylkinko@gmail.com';
const GITHUB = 'https://github.com/Sylvere-Kinox';
const LINKEDIN = 'https://www.linkedin.com/in/sylv%C3%A8re-kinox-kouffossi-059951340/';

export function Journal() {
  const { t, lang } = usePrefs();
  const J = t.journal;
  const [ref, inView] = useInView();
  const n = useCountUp(J.pages, inView);
  return (
    <section className="section journal-section" id="recherche">
      <div className="wrap journal" ref={ref}>
        <p className="journal-n" aria-label={`${J.pages} ${t.ui.pages}`}><span>{n}</span><small>{t.ui.pages}</small></p>
        <div className="journal-text">
          <MaskTitle key={lang} lines={[J.title]} className="display" />
          <Reveal as="p" delay={80}>{J.text}</Reveal>
          <p><Magnetic className="btn btn-ghost" href={J.link} target="_blank" rel="noopener noreferrer" data-cursor={t.ui.cursor.read}>{t.ui.readJournal}</Magnetic></p>
        </div>
      </div>
    </section>
  );
}

export function Community() {
  const { t, lang } = usePrefs();
  const names = t.community.map((o) => o.name);
  return (
    <section className="section community" id="communaute">
      <div className="wrap">
        <MaskTitle key={lang} lines={[t.ui.communityTitle]} className="display xl" />
        <p className="lede">{t.ui.communityLede}</p>
      </div>
      <div className="double-marquee">
        <Marquee items={names} />
        <Marquee items={names} reverse outline />
      </div>
      <div className="wrap">
        <ul className="orgs">
          {t.community.map((o, i) => (
            <Reveal as="li" key={o.name} delay={50 * (i % 4)}>
              <b>{o.name}</b>
              <span className="org-role">{o.role}</span>
              <span className="org-text">{o.text}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Testimonial() {
  const { t, lang } = usePrefs();
  const Q = t.testimonial;
  return (
    <section className="section quote-section" aria-label={t.ui.quoteLabel}>
      <figure className="wrap quote">
        <span className="quote-mark" aria-hidden="true">“</span>
        <blockquote><ScrollWords key={lang} text={Q.quote} /></blockquote>
        <figcaption><b>{Q.author}</b><span>{Q.title}</span></figcaption>
      </figure>
    </section>
  );
}

/** Heure locale à Cotonou, mise à jour régulièrement. */
function LocalTime({ lang }) {
  const fmt = () => new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Porto-Novo' }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => { setTime(fmt()); const id = setInterval(() => setTime(fmt()), 20000); return () => clearInterval(id); }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  return <time>{time}</time>;
}

export function Contact() {
  const { t, lang } = usePrefs();
  const [copied, setCopied] = useState('');
  useEffect(() => setCopied(''), [lang]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(t.ui.copied); }
    catch { setCopied(t.ui.copyFail); }
  };
  return (
    <footer className="section contact" id="contact">
      <div className="wrap">
        <MaskTitle key={lang} lines={t.contact.title} className="display xxl" />
        <p className="lede">{t.contact.text}</p>
        <a className="contact-mail" href={`mailto:${EMAIL}`} data-cursor={t.ui.cursor.write}>{EMAIL}</a>
        <div className="contact-row">
          <button type="button" className="btn btn-accent" onClick={copy} data-cursor={t.ui.cursor.copy}>{copied || t.ui.copy}</button>
          <Magnetic className="btn btn-ghost" href={GITHUB} target="_blank" rel="noopener noreferrer" data-cursor={t.ui.cursor.open}>GitHub</Magnetic>
          <Magnetic className="btn btn-ghost" href={LINKEDIN} target="_blank" rel="noopener noreferrer" data-cursor={t.ui.cursor.open}>LinkedIn</Magnetic>
        </div>
        <div className="footer-bar">
          <p>{t.ui.localTime} <LocalTime lang={lang} /></p>
          <p>{t.ui.colophon}</p>
          <a href="#top" data-cursor={t.ui.cursor.top}>{t.ui.backTop}</a>
        </div>
      </div>
    </footer>
  );
}

/** Barre de relecture : compte les passages à compléter. Disparaît quand il n'y en a plus. */
export function ReviewBar() {
  const { t } = usePrefs();
  const [count, setCount] = useState(0);
  useEffect(() => {
    const tick = () => setCount(document.querySelectorAll('mark.todo').length);
    tick();
    const mo = new MutationObserver(tick);
    mo.observe(document.getElementById('root') || document.body, { childList: true, subtree: true, characterData: true });
    return () => mo.disconnect();
  }, []);
  if (!count) return null;
  return <div className="review">{t.ui.draft(count)}</div>;
}
