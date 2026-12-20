import { links } from '../data';

export default function Footer() {
  return (
    <footer className="wrap footer">
      <span>© {new Date().getFullYear()} Muskan Abro</span>
      <div>
        <a href={links.behance} target="_blank" rel="noreferrer">Behance</a>
        <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={links.email}>Gmail</a>
      </div>
    </footer>
  );
}
