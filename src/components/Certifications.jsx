import { useEffect, useMemo, useRef, useState } from 'react';
import { MaskTitle, T } from './ui';
import { CERTS, CAT_KEYS, kindOf, srcOf } from '../data/certs';
import { usePrefs, tr } from '../i18n';

const IconExternal = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9" /></svg>
);
const IconExpand = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4" /></svg>
);

/** Une carte. Son comportement dépend de kindOf(cert). */
function CertCard({ cert, onOpen }) {
  const { t, lang } = usePrefs();
  const C = t.certs;
  const kind = kindOf(cert);
  const title = tr(cert.title, lang), issuer = tr(cert.issuer, lang);
  const brand = tr(cert.short, lang) || issuer.split(' × ').pop();
  const meta = (action) => (
    <span className="cert-meta">
      <span className="cert-issuer"><T>{issuer}</T></span>
      <span className="cert-name"><T>{title}</T></span>
      {action && <span className="cert-act">{action}</span>}
    </span>
  );
  if (kind === 'link') {
    return (
      <a className="cert" href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" data-cursor={t.ui.cursor.verify}>
        <span className="cert-thumb linked">{brand}</span>
        {meta(<><IconExternal />{C.verifyOn(issuer.split(' × ').pop())}</>)}
      </a>
    );
  }
  if (kind === 'image') {
    return (
      <button type="button" className="cert" aria-haspopup="dialog" onClick={() => onOpen(cert.id)} data-cursor={t.ui.cursor.zoom}>
        <span className="cert-thumb"><img src={srcOf(cert)} alt="" loading="lazy" /></span>
        {meta(<><IconExpand />{C.open}</>)}
      </button>
    );
  }
  if (kind === 'progress') {
    return (
      <div className="cert inactive">
        <span className="cert-thumb linked"><span className="badge">{C.inProgress}</span>{brand}</span>
        {meta(C.inProgressNote)}
      </div>
    );
  }
  return (
    <div className="cert inactive plain">
      <span className="cert-thumb linked">{brand}</span>
      {meta(null)}
    </div>
  );
}

/** Visionneuse plein écran. <dialog> natif : piège à focus, Échap et retour du focus sont gérés par le navigateur. */
function Lightbox({ items, index, onStep, onClose }) {
  const { t, lang } = usePrefs();
  const C = t.certs;
  const ref = useRef(null);
  const [zoom, setZoom] = useState(false);
  const cert = index >= 0 ? items[index] : null;

  useEffect(() => {
    const dlg = ref.current;
    if (cert && !dlg.open) dlg.showModal();
    if (!cert && dlg.open) dlg.close();
  }, [cert]);
  useEffect(() => setZoom(false), [index]);

  const close = () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); onClose(); };
  const fullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else ref.current.requestFullscreen?.().catch(() => {});
  };
  const onKey = (e) => { if (e.key === 'ArrowLeft') onStep(-1); if (e.key === 'ArrowRight') onStep(1); };
  const onBackdrop = (e) => { if (e.target === ref.current || e.target.tagName === 'FIGURE') close(); };
  const title = cert && tr(cert.title, lang), issuer = cert && tr(cert.issuer, lang);

  return (
    <dialog className="lightbox" ref={ref} aria-label={C.viewer} onClose={onClose} onKeyDown={onKey} onClick={onBackdrop}>
      {cert && (
        <div className="lb">
          <div className="lb-bar">
            <span className="lb-pos">{index + 1} {C.of} {items.length}</span>
            <div>
              {cert.verifyUrl && <a className="lb-btn" href={cert.verifyUrl} target="_blank" rel="noopener noreferrer">{C.verifyOnline}</a>}
              <button type="button" className="lb-btn" onClick={fullscreen}>{C.fullscreen}</button>
              <button type="button" className="lb-btn" onClick={close}>{C.close}</button>
            </div>
          </div>
          <div className="lb-stage">
            <button type="button" className="lb-btn lb-arrow" onClick={() => onStep(-1)} aria-label={C.prev} hidden={items.length < 2}>‹</button>
            <figure>
              <img key={cert.id} src={srcOf(cert)} alt={`${C.certificate} ${title}, ${issuer}`} className={zoom ? 'zoomed' : ''} onClick={() => setZoom((z) => !z)} />
            </figure>
            <button type="button" className="lb-btn lb-arrow" onClick={() => onStep(1)} aria-label={C.next} hidden={items.length < 2}>›</button>
          </div>
          <div className="lb-cap"><strong>{title}</strong><span>{issuer}</span></div>
        </div>
      )}
    </dialog>
  );
}

export default function Certifications() {
  const { t, lang } = usePrefs();
  const C = t.certs;
  const [filter, setFilter] = useState('all');
  const [openIndex, setOpenIndex] = useState(-1);

  const list = useMemo(() => CERTS.filter((c) => filter === 'all' || c.cat === filter), [filter]);
  const images = useMemo(() => list.filter((c) => kindOf(c) === 'image'), [list]);   // ce que la visionneuse parcourt

  const open = (id) => setOpenIndex(images.findIndex((c) => c.id === id));
  const step = (d) => setOpenIndex((i) => (i + d + images.length) % images.length);

  return (
    <section className="section certifications" id="certifications">
      <div className="wrap">
        <MaskTitle key={lang} lines={[C.title]} className="display xl" />
        <p className="lede">{C.lede}</p>
        <div className="filters" role="group" aria-label={C.filterLabel}>
          {CAT_KEYS.map((k) => (
            <button type="button" key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>{C.cats[k]}</button>
          ))}
        </div>
        <p className="cert-count" aria-live="polite">{C.count(list.length)}</p>
        <ul className="certs">
          {list.map((c, i) => <li key={c.id} style={{ '--i': i }}><CertCard cert={c} onOpen={open} /></li>)}
        </ul>
      </div>
      <Lightbox items={images} index={openIndex} onStep={step} onClose={() => setOpenIndex(-1)} />
    </section>
  );
}
