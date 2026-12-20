import { heroWords, links, tools } from '../data';
import { useReducedMotion, useTicker } from './hooks';
import StudioTile from './StudioTile';
import { ArrowRight, Asterisk, BehanceIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

function AvailableTile({ reduce }) {
  const tick = useTicker(600, !reduce);
  const bob = !reduce && tick % 2 === 1;
  return (
    <div className="tile tile-available lift">
      <span className="eyebrow"><span className="dot-live" />Available</span>
      <div className="dancer" aria-hidden="true">
        <img
          src="/images/portfolio/character.png"
          alt=""
          width="180"
          height="180"
          style={{ transform: `translateY(${bob ? -10 : 0}px) rotate(${bob ? -4 : 4}deg)` }}
        />
        <span className="shadow" style={{ width: bob ? '55%' : '72%' }} />
      </div>
      <p className="tile-big-text head">Open to full-time &amp; freelance work</p>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const wi = useTicker(2200, !reduce) % heroWords.length;
  const word = reduce ? heroWords[0] : heroWords[wi];

  return (
    <section id="top" className="wrap hero">
      <div aria-hidden="true" className="float fa" style={{ top: -6, right: '3%', width: 84, height: 84, borderRadius: 999, border: '2px solid var(--accent)', opacity: 0.35 }} />
      <Asterisk aria-hidden="true" className="float fc" color="var(--accent)" style={{ top: '46%', left: '0.5%', opacity: 0.45 }} />
      <svg aria-hidden="true" className="float fb" width="26" height="26" viewBox="0 0 24 24" style={{ top: 4, left: '44%', opacity: 0.5 }}>
        <path d="M12 4v16M4 12h16" stroke="var(--text)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      <div className="tile tile-intro lift">
        <p className="eyebrow">Graphic designer · Software engineer</p>
        <h1 className="head">
          I design{' '}
          <em key={word} className="word word-in">{word}</em>
          <span className="sr-only"> (brands, logos, social posts and websites)</span>{' '}
          and build what they run on.
        </h1>
        <div className="row">
          <a className="btn btn-cream btn-lg" href="#work">See my work <ArrowRight /></a>
          <a className="btn btn-ghost-dark btn-lg" href="#contact">Get in touch</a>
        </div>
      </div>

      <StudioTile reduce={reduce} />
      <AvailableTile reduce={reduce} />

      <div className="tile tile-surface tile-social lift">
        <p className="eyebrow">Find me on</p>
        <div className="pills">
          <a className="pill" href={links.github} target="_blank" rel="noreferrer"><GitHubIcon />GitHub</a>
          <a className="pill" href={links.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon />LinkedIn</a>
          <a className="pill" href={links.behance} target="_blank" rel="noreferrer"><BehanceIcon />Behance</a>
          <a className="pill" href={links.email}><MailIcon />Gmail</a>
        </div>
      </div>

      <div className="tile tile-surface tile-tools lift">
        <p className="eyebrow">Toolkit</p>
        <div className="chips">
          {tools.design.map((t) => <span key={t} className="chip chip-accent">{t}</span>)}
          {tools.code.map((t) => <span key={t} className="chip">{t}</span>)}
        </div>
        <p className="small muted">BS Software Engineering · Usman Institute of Technology (NED University), 2025</p>
      </div>
    </section>
  );
}
