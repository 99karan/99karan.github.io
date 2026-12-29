import type { Art as Kind } from './data';

/**
 * Small drawings for products whose screens are private. They are shapes only:
 * no names, figures or layouts copied from the real app.
 */
const Line = ({ w }: { w: number }) => <i className="a-line" style={{ width: `${w}%` }} />;

function Scene({ kind }: { kind: Kind }) {
  switch (kind) {
    case 'legal':
      return (
        <div className="a-window">
          {['Family law', 'Property', 'Consumer'].map((s, i) => (
            <div className="a-card" key={s}>
              <i className="a-dot" />
              <div>
                <Line w={[70, 56, 64][i]} />
                <Line w={[44, 36, 40][i]} />
              </div>
              <b className="a-pill">{s}</b>
            </div>
          ))}
        </div>
      );
    case 'payroll':
      return (
        <div className="a-window">
          {['Ready', 'Checking', 'Ready', 'Approved'].map((s, i) => (
            <div className="a-row" key={i}>
              <i className="a-dot" />
              <Line w={[34, 26, 40, 30][i]} />
              <b className={`a-pill ${s === 'Checking' ? 'is-warn' : ''}`}>{s}</b>
            </div>
          ))}
        </div>
      );
    case 'charts':
      return (
        <div className="a-window">
          <div className="a-tiles">
            <i />
            <i />
            <i />
          </div>
          <div className="a-bars">
            {[46, 62, 54, 78, 66, 90, 72, 84].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      );
    case 'mail':
      return (
        <div className="a-window">
          <div className="a-bubble">
            <Line w={80} />
            <Line w={55} />
          </div>
          <div className="a-bubble is-me">
            <Line w={70} />
            <Line w={40} />
          </div>
          <div className="a-row">
            <b className="a-pill">Meeting booked</b>
          </div>
        </div>
      );
    case 'tenders':
      return (
        <div className="a-window">
          {[72, 58, 66].map((w, i) => (
            <div className="a-card" key={w}>
              <div>
                <Line w={w} />
                <Line w={w - 24} />
              </div>
              <b className={`a-pill ${i === 2 ? 'is-warn' : ''}`}>{i === 2 ? 'Check' : 'Apply'}</b>
            </div>
          ))}
        </div>
      );
    case 'stocks':
      return (
        <div className="a-window">
          <svg viewBox="0 0 200 80" preserveAspectRatio="none" className="a-chart">
            <path d="M0 62 L22 54 L40 60 L62 40 L84 46 L108 28 L130 36 L156 18 L178 24 L200 8" />
          </svg>
          <div className="a-row">
            <b className="a-pill">Buy</b>
            <b className="a-pill is-off">Hold</b>
            <b className="a-pill is-off">Sell</b>
          </div>
        </div>
      );
    default:
      return (
        <div className="a-window">
          <div className="a-hero">
            <Line w={60} />
            <Line w={44} />
            <b className="a-pill">Ask for care</b>
          </div>
          <div className="a-tiles">
            <i />
            <i />
            <i />
          </div>
        </div>
      );
  }
}

export function Art({ kind }: { kind: Kind }) {
  return (
    <div className={`art art--${kind}`} aria-hidden="true">
      <Scene kind={kind} />
    </div>
  );
}
