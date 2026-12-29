import { useEffect, useRef, useState } from 'react';
import { briefs, decisions, kai, kinds, type Brief, type WorkKind } from './products';
import { Xray } from './Xray';

function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="flow" aria-label="How it works">
      {steps.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ol>
  );
}

/** A drawing of the home-screen widgets: shapes only, no invented readings. */
function Widgets() {
  return (
    <div className="widgets" aria-hidden="true">
      <div className="widget widget--wide">
        <span>Today’s plan</span>
        <i className="bar-line" style={{ width: '82%' }} />
        <i className="bar-line" style={{ width: '58%' }} />
        <i className="bar-line" style={{ width: '70%' }} />
      </div>
      <div className="widget">
        <span>Hydration</span>
        <b className="ring" style={{ ['--v' as string]: '68%' }} />
      </div>
      <div className="widget widget--hot">
        <span>Fasting</span>
        <b className="ring" style={{ ['--v' as string]: '82%' }} />
      </div>
      <div className="widget">
        <span>Sleep</span>
        <em className="cols">
          {[40, 72, 55, 88, 64, 92, 76].map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} />
          ))}
        </em>
      </div>
      <div className="widget">
        <span>Cycle Sense</span>
        <em className="dots">
          {Array.from({ length: 21 }, (_, i) => (
            <i key={i} className={i > 6 && i < 12 ? 'is-on' : ''} />
          ))}
        </em>
      </div>
    </div>
  );
}

function Featured() {
  return (
    <article className="feature" aria-labelledby="kai-title">
      <div className="feature__copy">
        <p className="feature__kicker">{kai.kicker}</p>
        <Xray>
          <h3 className="feature__title" id="kai-title">
            {kai.title}
          </h3>
          <p className="feature__lead">{kai.lead}</p>
        </Xray>
        <p className="feature__about">{kai.about}</p>
        <h4 className="label">My part</h4>
        <ul className="chapter__wins">
          {kai.mine.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <p className="chapter__stack">{kai.stack}</p>
      </div>
      <div className="feature__side">
        <Widgets />
        <dl className="feature__proof">
          {kai.proof.map((p) => (
            <div key={p.label}>
              <dt>{p.label}</dt>
              <dd>{p.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <ul className="feature__apps">
        {kai.apps.map((a) => (
          <li key={a.name}>
            <strong>{a.name}</strong>
            <span>{a.note}</span>
            <p>
              {a.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer" aria-label={`${a.name} on ${l.label}`}>
                  {l.label} ↗
                </a>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </article>
  );
}

/** The full brief, in a native dialog: focus trap and Escape come with it. */
function BriefDialog({ brief, onClose }: { brief: Brief | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d || !brief) return;
    if (!d.open) d.showModal();
    d.scrollTop = 0;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    return () => void (root.style.overflow = '');
  }, [brief]);

  return (
    <dialog
      ref={ref}
      className="brief"
      aria-labelledby="brief-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      {brief && (
        <div className="brief__in">
          <button type="button" className="brief__close" aria-label="Close" onClick={() => ref.current?.close()}>
            ×
          </button>
          <p className="feature__kicker">{brief.status}</p>
          <h3 className="brief__title" id="brief-title">
            {brief.title}
          </h3>
          <Flow steps={brief.flow} />
          <p className="brief__about">{brief.about}</p>
          <h4 className="label">My part</h4>
          <ul className="chapter__wins">
            {brief.mine.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <p className="chapter__stack">{brief.stack}</p>
          {brief.links && (
            <div className="brief__links">
              {brief.links.map((l) => (
                <a
                  key={l.url}
                  className="btn btn--sm"
                  href={l.url}
                  {...(l.url.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}

export function Products() {
  const [kind, setKind] = useState<WorkKind | 'all'>('all');
  const [open, setOpen] = useState<Brief | null>(null);
  const shown = briefs.filter((b) => kind === 'all' || b.kinds.includes(kind));
  // Kai is a mobile product: it leads under "All" and "Mobile" only.
  const featured = kind === 'all' || kind === 'mobile';

  return (
    <section className="products" id="work" aria-labelledby="products-title">
      <div className="wrap">
        <Xray className="work-intro">
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title" id="products-title">
            Products I’ve built.
          </h2>
          <p className="section-lead">Shipped apps, business platforms and AI tools. Each brief says what it does and which part was mine.</p>
        </Xray>

        <div className="filters" role="group" aria-label="Filter work">
          {kinds.map((k) => (
            <button key={k.id} type="button" className="filter" aria-pressed={kind === k.id} onClick={() => setKind(k.id)}>
              {k.label}
              <span>{k.id === 'all' ? briefs.length + 1 : briefs.filter((b) => b.kinds.includes(k.id as WorkKind)).length + (k.id === 'mobile' ? 1 : 0)}</span>
            </button>
          ))}
        </div>

        {featured && <Featured />}

        <ul className="cards">
          {shown.map((b) => (
            <li className="card" key={b.id}>
              <p className="card__status">{b.status}</p>
              <h3 className="card__title">{b.title}</h3>
              <p className="card__summary">{b.summary}</p>
              <Flow steps={b.flow} />
              <button type="button" className="card__open" onClick={() => setOpen(b)} aria-haspopup="dialog">
                Read the brief <span aria-hidden="true">→</span>
                <span className="sr-only">: {b.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <BriefDialog brief={open} onClose={() => setOpen(null)} />
    </section>
  );
}

export function Design() {
  return (
    <section className="design" id="design" aria-labelledby="design-title">
      <div className="wrap">
        <Xray className="work-intro">
          <p className="eyebrow">UI / UX design</p>
          <h2 className="section-title" id="design-title">
            Designed, then built.
          </h2>
          <p className="section-lead">I design the interface and write the code behind it. Six calls from real products: what was wrong, and what I changed.</p>
        </Xray>
        <ul className="decisions">
          {decisions.map((d) => (
            <li className="decision" key={d.title}>
              <p className="card__status">{d.product}</p>
              <h3 className="decision__title">{d.title}</h3>
              <dl>
                <dt>Before</dt>
                <dd>{d.before}</dd>
                <dt className="is-after">After</dt>
                <dd className="is-after">{d.after}</dd>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
