import { useTicker } from './hooks';

// Small app window made of lines (no names). A job goes from brief to delivered, then loops.
const Bar = ({ w, c = '#8F8882', h = 5, style }) => (
  <span className="st-bar" style={{ width: w, height: h, background: c, ...style }} />
);

const Folder = ({ c }) => (
  <svg width="13" height="11" viewBox="0 0 13 11" className="st-none">
    <path d="M0 2a1.5 1.5 0 0 1 1.5-1.5h3l1.5 1.5h5.5A1.5 1.5 0 0 1 13 3.5v6A1.5 1.5 0 0 1 11.5 11h-10A1.5 1.5 0 0 1 0 9.5z" fill={c} />
  </svg>
);
const Ring = () => <span className="st-ring" />;
const Dot = () => <span className="st-dot" />;
const Branch = () => (
  <svg width="10" height="12" viewBox="0 0 10 12" className="st-none" fill="none" stroke="#6B8E23" strokeWidth="1.6" strokeLinecap="round">
    <circle cx="2" cy="2" r="1.4" /><circle cx="2" cy="10" r="1.4" /><circle cx="8" cy="4" r="1.4" />
    <path d="M2 3.4v5.2M8 5.4c0 2-2 2.4-6 3.2" />
  </svg>
);

const Group = ({ c, w }) => (
  <div className="st-group"><Folder c={c} /><Bar w={w} c="#7A746F" h={4} /></div>
);
const Item = ({ w, icon = <Ring />, active, dark }) => (
  <div className={`st-item${active ? ' on' : ''}`}>{icon}<Bar w={w} c={active || dark ? '#3A3A40' : '#8F8882'} /></div>
);

const Check = ({ show }) => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#5B8C2A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" className="st-abs" style={{ opacity: show ? 1 : 0 }}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
const Spinner = ({ show }) => (
  <svg width="12" height="12" viewBox="0 0 24 24" className="st-abs st-spin" style={{ left: 1, top: 1, opacity: show ? 1 : 0 }}>
    <circle cx="12" cy="12" r="9" fill="none" stroke="#D8D0C6" strokeWidth="3.5" />
    <path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke="#2A9D96" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);
const Task = ({ w, faded, done, loading }) => (
  <div className="st-task" style={{ opacity: faded ? 0.4 : 1 }}>
    <span className="st-tick"><Check show={done} /><Spinner show={loading} /></span>
    <Bar w={w} />
  </div>
);
const FileRow = ({ w, fill, status }) => (
  <div className="st-file">
    <span className="st-doc" />
    <span style={{ flex: '1 1 auto', minWidth: 0 }}><Bar w={w} c="#7A746F" /></span>
    <span className="st-track"><span style={{ width: fill }} /></span>
    <span className="st-status" style={{ background: status }} />
  </div>
);

export default function StudioTile({ reduce }) {
  const tick = useTicker(1100, !reduce);
  const st = reduce ? 5 : Math.min(tick % 7, 5);
  const done = (n) => st >= n;
  const green = '#5B8C2A';
  const empty = '#E6DED3';

  return (
    <div className="tile tile-surface tile-studio lift" aria-hidden="true">
      <div className="st-win">
        <div className="st-top"><span className="st-url"><Bar w="45%" c="#6B6560" h={4} /></span></div>
        <div className="st-body">
          <div className="st-side">
            <span className="st-new">
              <svg width="9" height="9" viewBox="0 0 10 10"><path d="M5 1v8M1 5h8" stroke="#FAF7F2" strokeWidth="2" strokeLinecap="round" /></svg>
              <Bar w="30px" c="#FAF7F2" h={4} />
            </span>
            <Group c="#C98A4B" w="38%" />
            <Item w="68%" active />
            <Item w="56%" />
            <Group c="#7A4FA0" w="30%" />
            <Item w="72%" icon={<Dot />} dark />
            <Group c="#2F6FB5" w="34%" />
            <Item w="52%" />
            <Item w="60%" icon={<Branch />} />
            <Group c="#5B8C2A" w="40%" />
            <Item w="64%" icon={<Dot />} />
            <Item w="48%" />
            <div className="st-foot">
              <Bar w="70%" c="#B7AFA6" h={4} />
              <span className="st-track" style={{ width: '100%' }}><span style={{ width: done(4) ? '78%' : '46%' }} /></span>
            </div>
          </div>
          <div className="st-main">
            <Bar w="62%" c="#1F1F23" h={7} />
            <div className="st-msg"><Bar w="90%" c="#7A746F" h={4} /><Bar w="62%" c="#7A746F" h={4} /></div>
            <div className="st-swatches">
              <span style={{ background: done(1) ? '#0E5E5A' : '#FFFFFF' }} />
              <span style={{ background: done(1) ? '#6FD1C8' : '#FFFFFF', transitionDelay: '.15s' }} />
              <span style={{ background: done(2) ? '#C98A4B' : '#FFFFFF' }} />
              <span style={{ background: done(2) ? '#1F1F23' : '#FFFFFF', transitionDelay: '.15s' }} />
            </div>
            <div className="st-tasks">
              <Task w="72%" done={done(1)} loading={!done(1)} />
              <Task w="58%" faded={!done(1)} done={done(2)} loading={done(1) && !done(2)} />
              <Task w="66%" faded={!done(2)} done={done(4)} loading={done(2) && !done(4)} />
            </div>
            <div className="st-card">
              <FileRow w="82%" fill={done(2) ? '100%' : '0%'} status={done(2) ? green : empty} />
              <FileRow w="70%" fill={done(4) ? '100%' : done(3) ? '55%' : '0%'} status={done(4) ? green : done(3) ? '#D9534F' : empty} />
            </div>
            <div className="st-previews">
              {[0, 1, 2].map((i) => (
                <span key={i} className={done(3 + (i > 1 ? 1 : 0)) ? 'on' : ''} style={{ transitionDelay: `${i * 0.15}s` }}>
                  <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true"><circle cx="5" cy="4" r="2" fill="currentColor" /><path d="M1 13l5-5 3 3 3-4 5 6z" fill="currentColor" /></svg>
                </span>
              ))}
            </div>
            <div className="st-reply" style={{ opacity: done(4) ? 1 : 0, transform: `translateY(${done(4) ? 0 : 6}px)` }}>
              <Bar w="88%" c="#0E5E5A" h={4} /><Bar w="56%" c="#0E5E5A" h={4} />
            </div>
            <div className="st-input">
              <span style={{ flex: '1 1 auto', minWidth: 0 }}>
                <Bar w={done(5) ? '70%' : '40%'} c={done(5) ? '#5E5A57' : '#D3CBC1'} h={4} style={{ transition: 'width .5s ease, background .3s ease' }} />
              </span>
              <span className="st-sent" style={{ opacity: done(5) ? 1 : 0, transform: `scale(${done(5) ? 1 : 0.6})` }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FAF7F2" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
