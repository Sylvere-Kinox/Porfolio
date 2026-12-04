import { useEffect, useState } from 'react';
import { usePrefs } from '../i18n';

// Démonstration illustrative : un avis fictif, et l'extraction rejouée pas à pas.
// Le texte de l'avis et les champs viennent de i18n (fr.js / en.js, clé dao).
export default function DaoDemo() {
  const { t, lang } = usePrefs();
  const D = t.dao;
  const [step, setStep] = useState(0);           // nombre de champs extraits
  const [running, setRunning] = useState(false);
  const done = step > D.fields.length;

  useEffect(() => { setStep(0); setRunning(false); }, [lang]);
  useEffect(() => {
    if (!running) return;
    if (step > D.fields.length) { setRunning(false); return; }
    const id = setTimeout(() => setStep((s) => s + 1), 520);
    return () => clearTimeout(id);
  }, [running, step, D.fields.length]);

  const found = new Set(D.fields.slice(0, step).map((f) => f[0]));
  const start = () => { setStep(0); setRunning(true); };

  return (
    <div className="demo dao-demo">
      <p className="demo-note">{D.note}</p>
      <div className="dao-grid">
        <p className={`dao-doc ${running ? 'scanning' : ''}`}>
          {D.doc.map((s, i) => (s.k ? <mark key={i} className={found.has(s.k) ? 'hit' : ''}>{s.t}</mark> : <span key={i}>{s.t}</span>))}
        </p>
        <div className="dao-card">
          <dl>
            {D.fields.map(([k, label, value]) => (
              <div key={k} className={found.has(k) ? 'on' : ''}>
                <dt>{label}</dt><dd>{found.has(k) ? value : '…'}</dd>
              </div>
            ))}
          </dl>
          <p className={`dao-verdict ${done ? 'on' : ''}`} aria-live="polite">
            {done ? <><b>{D.verdict}</b> {D.verdictText}</> : D.waiting}
          </p>
        </div>
      </div>
      <button type="button" className="btn btn-accent" onClick={start} disabled={running}>
        {running ? D.running : step ? D.replay : D.run}
      </button>
    </div>
  );
}
