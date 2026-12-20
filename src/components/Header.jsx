import { links } from '../data';
import { SunIcon, MoonIcon } from './Icons';

export default function Header({ theme, onToggleTheme }) {
  const dark = theme === 'dark';
  return (
    <header className="header">
      <div className="wrap header-in">
        <a href="#top" className="logo head"><span className="logo-mark" />muskan abro</a>
        <nav className="nav" aria-label="Main">
          <a href="#work">Work</a>
          <a href="#design">Design</a>
          <a href="#reviews">Reviews</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
          <a className="btn btn-accent btn-sm" href={links.cv} download>Download CV</a>
        </div>
      </div>
    </header>
  );
}
