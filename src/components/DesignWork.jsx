import { designs, links } from '../data';

export default function DesignWork() {
  return (
    <section id="design" className="design">
      <div className="wrap design-wrap">
        <div className="design-top reveal">
          <div style={{ maxWidth: 640 }}>
            <p className="eyebrow">Design work</p>
            <h2 className="head">Brands, posts &amp; print</h2>
          </div>
          <a className="btn btn-cream btn-lg" href={links.behance} target="_blank" rel="noreferrer">Full case studies on Behance ↗</a>
        </div>

        {designs.map((d, i) => {
          const flip = i % 2 === 1;
          const shot = (
            <a className="proj-shot dshot" href={d.link} target="_blank" rel="noreferrer" aria-label={`Open ${d.title} on Behance`}>
              <img src={d.image} alt={`${d.title} cover`} loading="lazy" width="828" height="646" draggable="false" onContextMenu={(e) => e.preventDefault()} />
              <span className="viewpill" aria-hidden="true">View on Behance ↗</span>
            </a>
          );
          const info = (
            <div className="proj-info">
              <span className="proj-num head">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="head">{d.title}</h3>
              <p className="dtype">{d.type}</p>
              <p className="dmuted">{d.description}</p>
              <p className="stack">{d.tags}</p>
              <div className="row" style={{ gap: 10, marginTop: 6 }}>
                <a className="btn btn-cream btn-sm" href={d.link} target="_blank" rel="noreferrer">View on Behance ↗</a>
              </div>
            </div>
          );
          return (
            <article key={d.id} className={`proj proj-dark${flip ? ' flip' : ''}`} style={{ top: 110 + i * 24, zIndex: i + 1 }}>
              {flip ? <>{info}{shot}</> : <>{shot}{info}</>}
            </article>
          );
        })}
      </div>
    </section>
  );
}
