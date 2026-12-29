import { useState } from 'react';
import { useTheme } from '../site/hooks';
import { Art } from './Art';
import { kai, maxaix, me, nbt, nbtWork, own, sendMePls, skills, web3creation, web3Work, type Client, type Feature, type Work } from './data';
import './home.css';

document.documentElement.classList.add('home');

const external = (url: string) => (url.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {});

function Header() {
  const [theme, toggle] = useTheme();
  const label = theme === 'light' ? 'Use dark colours' : 'Use light colours';
  return (
    <header className="top">
      <div className="box top__in">
        <a className="top__name" href="#main">
          {me.name}
        </a>
        <nav aria-label="Main">
          <a className="top__link" href="#work">
            Work
          </a>
          <a className="top__link" href="#experience">
            Experience
          </a>
          <a className="top__link" href="#skills">
            Skills
          </a>
          <a className="top__link top__link--keep" href="#contact">
            Contact
          </a>
          <button type="button" className="top__theme" onClick={toggle} aria-label={label} title={label}>
            {theme === 'light' ? '☾' : '☀'}
          </button>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="box intro">
      <div>
        <p className="tag">{me.role}</p>
        <h1>
          Hi, I’m Karan.
          <span>{me.title}</span>
        </h1>
        <p className="intro__text">{me.intro}</p>
        <div className="buttons">
          <a className="button button--main" href="#work">
            See my work
          </a>
          <a className="button" href={me.resume} download>
            Download resume
          </a>
        </div>
        <ul className="intro__links">
          <li>
            <a href={`mailto:${me.email}`}>Email</a>
          </li>
          <li>
            <a href={me.linkedin} {...external(me.linkedin)}>
              LinkedIn
            </a>
          </li>
          <li>
            <a href={me.github} {...external(me.github)}>
              GitHub
            </a>
          </li>
        </ul>
      </div>
      <div className="intro__phones">
        <img src="./projects/kai-her-1.jpg" alt="Kai Her app home screen" width={480} height={1040} />
        <img src="./projects/kai-3.jpg" alt="Kai app meal ideas screen" width={480} height={1040} />
      </div>
    </section>
  );
}

function Featured({ item }: { item: Feature }) {
  return (
    <article className="kai">
      <div className="kai__top">
        <div>
          <p className="type">{item.type}</p>
          <h3>{item.name}</h3>
          <p className="kai__about">{item.about}</p>
          {item.did && (
            <>
              <h4>What I did</h4>
              <ul className="ticks">
                {item.did.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </>
          )}
          {item.tools && (
            <ul className="chips">
              {item.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </div>
        <ul className="apps">
          {item.apps.map((a) => (
            <li key={a.name}>
              <img src={a.icon} alt="" width={52} height={52} />
              <div>
                <strong>{a.name}</strong>
                <span>{a.note}</span>
                <p>
                  {a.links.map((l) => (
                    <a key={l.url} href={l.url} {...external(l.url)} aria-label={`${a.name} on ${l.label}`}>
                      {l.label} ↗
                    </a>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <ul className="shots" tabIndex={0} aria-label={`${item.name} screens`}>
        {item.shots.map((s) => (
          <li key={s.src}>
            <img src={s.src} alt={s.alt} width={480} height={1040} loading="lazy" />
          </li>
        ))}
      </ul>
    </article>
  );
}

function Card({ work }: { work: Work }) {
  return (
    <li className="card">
      {work.image ? (
        <div className="art art--photo">
          <img src={work.image} alt={`${work.name} home page`} loading="lazy" />
        </div>
      ) : (
        <Art kind={work.art} />
      )}
      <div className="card__body">
        <p className="type">{work.type}</p>
        <h3>{work.name}</h3>
        <p>{work.about}</p>
        <h4>What I did</h4>
        <ul className="ticks">
          {work.did.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <div className="card__end">
          <ul className="chips">
            {work.tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {work.link && (
            <a className="more" href={work.link.url} {...external(work.link.url)}>
              {work.link.label} ↗
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

function ClientCard({ work }: { work: Client }) {
  return (
    <li className="client">
      {work.shots ? (
        <div className="client__shots">
          {work.shots.map((s) => (
            <img key={s.src} src={s.src} alt={s.alt} loading="lazy" />
          ))}
        </div>
      ) : (
        work.art && <Art kind={work.art} />
      )}
      <div className="client__body">
        <p className="type">{work.type}</p>
        <h3>{work.name}</h3>
        <p>{work.about}</p>
        <ul className="apps">
          {work.apps.map((a) => (
            <li key={a.name}>
              <img src={a.icon} alt="" width={52} height={52} loading="lazy" />
              <div>
                <strong>{a.name}</strong>
                <span>{a.note}</span>
                {a.links.length > 0 && (
                  <p>
                    {a.links.map((l) => (
                      <a key={l.url} href={l.url} {...external(l.url)} aria-label={`${a.name}: ${l.label}`}>
                        {l.label} ↗
                      </a>
                    ))}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function Experience() {
  return (
    <section className="box section" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <ol className="jobs">
        <li>
          <p className="jobs__when">Now</p>
          <div>
            <h3>Maxaix</h3>
            <p className="jobs__role">{me.role}</p>
            <p>I build mobile apps, business websites and AI tools.</p>
          </div>
        </li>
        <li>
          <p className="jobs__when">Before</p>
          <div>
            <h3>Web3creation</h3>
            <p className="jobs__role">{web3creation.role}</p>
            <p>{web3creation.about}</p>
          </div>
        </li>
        <li>
          <p className="jobs__when">Before</p>
          <div>
            <h3>NBT (Next Big Technology)</h3>
            <p className="jobs__role">{nbt.role}</p>
            <p>{nbt.about}</p>
          </div>
        </li>
      </ol>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(me.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${me.email}`;
    }
  };
  return (
    <section className="box section" id="contact" aria-labelledby="contact-title">
      <div className="talk">
        <h2 id="contact-title">Let’s work together</h2>
        <p>Have an app or website in mind? Send me a message.</p>
        <a className="talk__mail" href={`mailto:${me.email}`}>
          {me.email}
        </a>
        <div className="buttons">
          <button type="button" className="button button--main" onClick={copy}>
            {copied ? 'Copied' : 'Copy email'}
          </button>
          <a className="button" href={me.linkedin} {...external(me.linkedin)}>
            LinkedIn
          </a>
          <a className="button" href={me.github} {...external(me.github)}>
            GitHub
          </a>
          <a className="button" href="./resume.html">
            Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />

        <section className="box section" id="work" aria-labelledby="work-title">
          <h2 id="work-title">My work at Maxaix</h2>
          <p className="lead">Products I work on with my team.</p>
          <Featured item={kai} />
          <Featured item={sendMePls} />
          <ul className="cards">
            {maxaix.map((w) => (
              <Card key={w.id} work={w} />
            ))}
          </ul>
          <p className="note">Some products are private, so their pictures are drawings and not real screens.</p>
        </section>

        <section className="box section" id="web3creation" aria-labelledby="web3-title">
          <h2 id="web3-title">My work at Web3creation</h2>
          <p className="lead">Apps I worked on there.</p>
          <ul className="clients">
            {web3Work.map((w) => (
              <ClientCard key={w.id} work={w} />
            ))}
          </ul>
        </section>

        <section className="box section" id="nbt" aria-labelledby="nbt-title">
          <h2 id="nbt-title">My work at NBT</h2>
          <p className="lead">Apps I worked on there.</p>
          <ul className="clients clients--two">
            {nbtWork.map((w) => (
              <ClientCard key={w.id} work={w} />
            ))}
          </ul>
        </section>

        <Experience />

        <section className="box section" aria-labelledby="own-title">
          <h2 id="own-title">My own projects</h2>
          <p className="lead">
            Things I build in my free time. You can also see my{' '}
            <a href="?city">GitHub as a 3D city</a>.
          </p>
          <ul className="own">
            {own.map((p) => (
              <li key={p.name}>
                <p className="type">{p.tool}</p>
                <h3>{p.name}</h3>
                <p>{p.about}</p>
                {p.link ? (
                  <a className="more" href={p.link.url} {...external(p.link.url)}>
                    {p.link.label} ↗
                  </a>
                ) : (
                  <span className="more more--off">Private code</span>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="box section" id="skills" aria-labelledby="skills-title">
          <h2 id="skills-title">Skills</h2>
          <div className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <h3>{s.group}</h3>
                <ul className="chips">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <Contact />
      </main>
      <footer className="box foot">
        <span>
          © {new Date().getFullYear()} {me.name}
        </span>
        <a href="#main">Back to top ↑</a>
      </footer>
    </>
  );
}
