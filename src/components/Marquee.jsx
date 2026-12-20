import { tools } from '../data';

export default function Marquee() {
  const all = [...tools.design, ...tools.code];
  const loop = [...all, ...all]; // doubled so the strip scrolls without a gap
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track head">
        {loop.map((t, i) => <span key={i}>{t}<i /></span>)}
      </div>
    </div>
  );
}
