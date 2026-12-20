import { useEffect, useRef } from 'react';
import { ArrowUp } from './Icons';

const LEN = 163.4; // circle length for r=26

export default function BackToTop() {
  const btn = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (btn.current) btn.current.classList.toggle('show', y > 500);
      if (ring.current) ring.current.style.strokeDashoffset = String(LEN * (1 - Math.min(1, y / max)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      ref={btn}
      type="button"
      className="totop"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0 })}
    >
      <svg className="ring" width="58" height="58" viewBox="0 0 58 58" aria-hidden="true">
        <circle cx="29" cy="29" r="26" fill="none" stroke="var(--ring-track)" strokeWidth="2.5" />
        <circle ref={ring} cx="29" cy="29" r="26" fill="none" stroke="var(--ring-col)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={LEN} strokeDashoffset={LEN} />
      </svg>
      <ArrowUp className="arr" />
    </button>
  );
}
