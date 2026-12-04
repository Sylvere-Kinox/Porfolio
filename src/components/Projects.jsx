import { MaskTitle, Reveal, T } from './ui';
import DaoDemo from './DaoDemo';
import SentinelleDemo from './SentinelleDemo';
import { usePrefs } from '../i18n';

const DEMOS = { dao: DaoDemo, sentinelle: SentinelleDemo };

// Mise en page en deux colonnes : à gauche l'identité du projet reste épinglée,
// à droite l'étude de cas défile (démo, problème, fonctionnement, résultats).
function Project({ p, index, total }) {
  const Demo = DEMOS[p.id];
  const { t, lang } = usePrefs();
  return (
    <article className="project" id={p.id}>
      <div className="wrap project-grid">
        <header className="project-side">
          <p className="project-count"><span>{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}</p>
          <MaskTitle key={lang} as="h3" lines={[p.name]} className="display lg" />
          <p className="project-tagline">{p.tagline}</p>
          <dl className="project-facts">
            {p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><T>{v}</T></dd></div>)}
          </dl>
          <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        </header>

        <div className="project-main">
          <Reveal><Demo /></Reveal>
          {p.award && (
            <Reveal className="award">
              <span className="award-star" aria-hidden="true">✦</span>
              <p>{p.award}</p>
            </Reveal>
          )}
          <Reveal className="project-block">
            <h4>{t.ui.problem}</h4>
            {p.problem.map((t, i) => <p key={i}>{t}</p>)}
          </Reveal>
          <Reveal className="project-block">
            <h4>{t.ui.how}</h4>
            <ol className="steps">
              {p.steps.map(([title, text]) => <li key={title}><b>{title}</b><span><T>{text}</T></span></li>)}
            </ol>
          </Reveal>
          <Reveal className="project-block">
            <h4>{t.ui.status}</h4>
            <dl className="outcomes">
              {p.outcomes.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><T>{v}</T></dd></div>)}
            </dl>
          </Reveal>
          <Reveal as="blockquote" className="learned">{p.learned}</Reveal>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const { t, lang } = usePrefs();
  const PROJECTS = t.projects;
  return (
    <section className="section projects" id="projets" aria-label={t.ui.projectsTitle}>
      <div className="wrap projects-head">
        <MaskTitle key={lang} lines={[t.ui.projectsTitle]} className="display xl" />
        <p className="lede">{t.ui.projectsLede}</p>
      </div>
      {PROJECTS.map((p, i) => <Project p={p} index={i} total={PROJECTS.length} key={p.id} />)}
    </section>
  );
}
