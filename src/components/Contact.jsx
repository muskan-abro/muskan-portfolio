import { links } from '../data';
import { Asterisk } from './Icons';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div aria-hidden="true" className="float fa" style={{ top: -60, right: -40, width: 260, height: 260, borderRadius: 999, border: '2px solid rgba(250,247,242,.25)' }} />
      <div aria-hidden="true" className="float fb" style={{ bottom: -90, right: '22%', width: 180, height: 180, borderRadius: 999, background: 'rgba(250,247,242,.08)' }} />
      <Asterisk aria-hidden="true" className="float fc" color="#FAF7F2" size={56} style={{ top: '18%', right: '34%', opacity: 0.35 }} />
      <div className="wrap contact-in">
        <h2 className="head reveal">Let's work together.</h2>
        <div className="contact-row">
          <p>Hiring for a design or engineering role, or need a brand or website? I'd love to hear about it.</p>
          <div className="row" style={{ gap: 10 }}>
            <a className="btn btn-cream btn-xl" href={links.email}>Email me on Gmail</a>
            <a className="btn btn-line-cream btn-xl" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn btn-line-cream btn-xl" href={links.cv} download>Download CV</a>
          </div>
        </div>
      </div>
    </section>
  );
}
