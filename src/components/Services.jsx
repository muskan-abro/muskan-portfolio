import { services } from '../data';

export default function Services() {
  return (
    <section id="services" className="wrap services">
      <div className="sec-title reveal">
        <h2 className="head">Services</h2>
        <span>Design and code, under one roof</span>
      </div>
      {services.map((s, i) => (
        <div key={s.title} className="srow reveal">
          <span className="srow-num">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="head">{s.title}</h3>
          <p>{s.text} <b>{s.tools}</b></p>
        </div>
      ))}
      <div className="about reveal">
        <p className="head">I care how it looks and how it works.</p>
        <div className="about-text">
          <p>I'm a graphic designer and software engineer with a BS in Software Engineering from Usman Institute of Technology (NED University), 2025. I design brand identities, packaging and social media, and build the websites that bring them together.</p>
          <p>Working on both sides means fewer hand-off gaps: I know what a design needs to be buildable, and what a build needs to feel good.</p>
        </div>
      </div>
    </section>
  );
}
