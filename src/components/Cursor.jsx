import { useEffect, useRef } from 'react';

// Diamond cursor with a trailing ring. Only on devices with a mouse.
export default function Cursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    let fine = false;
    let reduce = false;
    try {
      fine = window.matchMedia('(pointer: fine)').matches;
      reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) { /* old browser */ }
    if (!fine) return undefined;

    let tx = 0; let ty = 0; let rx = 0; let ry = 0; let raf = null;
    const k = reduce ? 1 : 0.18;

    const tick = () => {
      const ring = ringRef.current;
      if (!ring) { raf = null; return; }
      rx += (tx - rx) * k; ry += (ty - ry) * k;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = (Math.abs(tx - rx) > 0.3 || Math.abs(ty - ry) > 0.3) ? requestAnimationFrame(tick) : null;
    };
    const onMove = (e) => {
      const ring = ringRef.current; const dot = dotRef.current;
      if (!ring || !dot) return;
      if (ring.style.opacity !== '1') { rx = e.clientX; ry = e.clientY; }
      tx = e.clientX; ty = e.clientY;
      ring.style.opacity = '1'; dot.style.opacity = '1';
      dot.style.transform = `translate(${tx}px, ${ty}px)`;
      const hit = e.target && e.target.closest ? e.target.closest('a, button, input, textarea, label') : null;
      ring.classList.toggle('big', !!hit);
      dot.classList.toggle('hide', !!hit);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onDown = () => ringRef.current && ringRef.current.classList.add('down');
    const onUp = () => ringRef.current && ringRef.current.classList.remove('down');
    const onLeave = () => {
      if (ringRef.current) ringRef.current.style.opacity = '0';
      if (dotRef.current) dotRef.current.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cur-ring" aria-hidden="true"><span className="cur-shape" /></div>
      <div ref={dotRef} className="cur-dot" aria-hidden="true"><span className="cur-pip" /></div>
    </>
  );
}
