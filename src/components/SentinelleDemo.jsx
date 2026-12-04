import { useEffect, useMemo, useState } from 'react';
import { usePrefs } from '../i18n';

// Démonstration simplifiée : quelques règles lisibles, en français et en anglais.
// Le projet réel vise des modèles entraînés sur des messages collectés localement.
const RULES = [
  { id: 'urgence', w: 25, re: /(urgent\w*|imm[ée]diatement|tout de suite|dernier d[ée]lai|sinon|bloqu\w+|suspendu\w*|immediately|right now|or your|blocked|suspended)/gi },
  { id: 'secret', w: 35, re: /(code (secret|pin|de confirmation)|pin code|\bpin\b|mot de passe|password|\botp\b)/gi },
  { id: 'lien', w: 30, re: /(https?:\/\/\S+|\b\S+\.(xyz|top|click)\b\S*)/gi },
  { id: 'gain', w: 20, re: /(gagn[ée]\w*|f[ée]licitations|cadeau\w*|bonus|loterie|congratulations|you won|winner|prize|lottery)/gi },
  { id: 'transfert', w: 35, re: /(renvoy\w+|transf[ée]r\w+|par erreur|by mistake|send it back|send back|transfer\w*)/gi },
];

function analyse(text) {
  const ranges = [], signals = [];
  let score = 0;
  for (const rule of RULES) {
    const hits = [...text.matchAll(rule.re)];
    if (!hits.length) continue;
    score += rule.w; signals.push(rule.id);
    for (const m of hits) ranges.push([m.index, m.index + m[0].length]);
  }
  ranges.sort((a, b) => a[0] - b[0]);
  const parts = []; let at = 0;
  for (const [s, e] of ranges) {
    if (s < at) continue;
    if (s > at) parts.push({ t: text.slice(at, s) });
    parts.push({ t: text.slice(s, e), hit: true }); at = e;
  }
  if (at < text.length) parts.push({ t: text.slice(at) });
  score = Math.min(100, score);
  const level = score >= 60 ? 'high' : score >= 25 ? 'mid' : 'low';
  return { parts, signals, score, level };
}

export default function SentinelleDemo() {
  const { t, lang } = usePrefs();
  const S = t.sen;
  const [text, setText] = useState(S.samples[0]);
  const [scanning, setScanning] = useState(false);
  const result = useMemo(() => analyse(text), [text]);

  useEffect(() => { setText(S.samples[0]); }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    setScanning(true);
    const id = setTimeout(() => setScanning(false), 700);
    return () => clearTimeout(id);
  }, [text]);

  return (
    <div className="demo sen-demo">
      <p className="demo-note">{S.note}</p>
      <div className="sen-samples" role="group" aria-label={S.samplesLabel}>
        {S.samples.map((s, i) => (
          <button type="button" key={i} aria-pressed={text === s} onClick={() => setText(s)}>{S.sample} {i + 1}</button>
        ))}
      </div>
      <div className="sen-grid">
        <div>
          <label htmlFor="sen-input">{S.paste}</label>
          <textarea id="sen-input" rows="4" value={text} onChange={(e) => setText(e.target.value)} />
        </div>
        <div className={`sen-result level-${result.level} ${scanning ? 'scanning' : ''}`} aria-live="polite">
          <p className="sen-bubble">{result.parts.map((p, i) => (p.hit ? <mark key={i}>{p.t}</mark> : <span key={i}>{p.t}</span>))}</p>
          <div className="sen-meter"><span style={{ width: `${scanning ? 0 : result.score}%` }} /></div>
          <p className="sen-verdict"><b>{scanning ? S.analysing : S.levels[result.level]}</b>{!scanning && <span>{S.score(result.score)}</span>}</p>
          {!scanning && result.signals.length > 0 && <ul>{result.signals.map((id) => <li key={id}>{S.rules[id]}</li>)}</ul>}
        </div>
      </div>
    </div>
  );
}
