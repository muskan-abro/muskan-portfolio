import { projects } from '../data';

export default function Projects() {
  return (
    <section id="work" className="wrap work">
      <div className="sec-title reveal">
        <h2 className="head">Selected work</h2>
        <span>{String(projects.length).padStart(2, '0')} projects</span>
      </div>

      {projects.map((p, i) => {
        const link = p.live || p.code;
        const shot = (
          <a className="proj-shot" href={link} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}>
            <img src={p.image} alt={`${p.title} website`} loading="lazy" width="1100" height="687" />
            <span className="viewpill" aria-hidden="true">View project ↗</span>
          </a>
        );
        const info = (
          <div className="proj-info">
            <span className="proj-num head">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="head">{p.title}</h3>
            <p className="muted">{p.description}</p>
            <p className="stack">{p.stack}</p>
            <div className="row" style={{ gap: 10, marginTop: 6 }}>
              {p.live && <a className="btn btn-dark btn-sm" href={p.live} target="_blank" rel="noreferrer">Live site ↗</a>}
              {p.code && <a className="btn btn-line btn-sm" href={p.code} target="_blank" rel="noreferrer">Code</a>}
            </div>
          </div>
        );
        const flip = i % 2 === 1;
        return (
          <article key={p.id} className={`proj${flip ? ' flip' : ''}`} style={{ top: 110 + i * 24, zIndex: i + 1 }}>
            {flip ? <>{info}{shot}</> : <>{shot}{info}</>}
          </article>
        );
      })}
    </section>
  );
}
