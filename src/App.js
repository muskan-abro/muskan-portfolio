import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Projects from './components/Projects';
import DesignWork from './components/DesignWork';
import Reviews from './components/Reviews';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import Cursor from './components/Cursor';
import { useReveal } from './components/hooks';

function startTheme() {
  const t = document.documentElement.getAttribute('data-theme');
  return t === 'dark' ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState(startTheme);
  useReveal();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#1A1A1E' : '#FAF7F2');
  }, [theme]);

  // When the device switches light/dark (e.g. at sunset), follow it
  // unless the visitor picked a mode themselves during this visit.
  useEffect(() => {
    let mq;
    try { mq = window.matchMedia('(prefers-color-scheme: dark)'); } catch (e) { return undefined; }
    const onChange = () => {
      let picked = null;
      try { picked = sessionStorage.getItem('theme'); } catch (e) { /* ignore */ }
      if (!picked) setTheme(mq.matches ? 'dark' : 'light');
    };
    mq.addEventListener ? mq.addEventListener('change', onChange) : mq.addListener(onChange);
    return () => (mq.removeEventListener ? mq.removeEventListener('change', onChange) : mq.removeListener(onChange));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark';
      try { sessionStorage.setItem('theme', next); } catch (e) { /* private mode */ }
      return next;
    });
  }, []);

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Marquee />
        <Projects />
        <DesignWork />
        <Reviews />
        <Services />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <Cursor />
    </>
  );
}
