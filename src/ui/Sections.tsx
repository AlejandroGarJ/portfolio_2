import { about, education, experience, profile, projects, skills, ui, type Lang } from '../content'

export function About({ lang }: { lang: Lang }) {
  return (
    <>
      {about[lang].map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <h3>{ui[lang].skills}</h3>
      <div className="skills">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="skill-group">
            <span className="skill-label">{group}</span>
            <div className="chips">
              {items.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export function Experience({ lang }: { lang: Lang }) {
  return (
    <div className="timeline">
      {experience.map((j) => (
        <article key={j.company} className="card">
          <header>
            <h3>
              {j.role[lang]} <span className="at">· {j.company}</span>
            </h3>
            <p className="meta">
              {j.period[lang]} · {j.place[lang]}
            </p>
          </header>
          <ul>
            {j.points[lang].map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}

export function Education({ lang }: { lang: Lang }) {
  return (
    <div className="timeline">
      {education.map((s) => (
        <article key={s.school + s.period.en} className="card">
          <h3>{s.title[lang]}</h3>
          <p className="meta">
            {s.school} · {s.period[lang]}
          </p>
        </article>
      ))}
    </div>
  )
}

export function Projects({ lang }: { lang: Lang }) {
  const t = ui[lang]
  return (
    <div className="projects">
      {projects.map((p) => (
        <article key={p.name} className="card project">
          <h3>{p.name}</h3>
          <p className="tagline">{p.tagline[lang]}</p>
          <p>{p.description[lang]}</p>
          <div className="chips">
            {p.stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
          <div className="links">
            {p.demo && (
              <a className="btn primary" href={p.demo} target="_blank" rel="noreferrer">
                {t.demo} ↗
              </a>
            )}
            {p.repo && (
              <a className="btn" href={p.repo} target="_blank" rel="noreferrer">
                {t.code} ↗
              </a>
            )}
            {p.package && (
              <a className="btn" href={p.package} target="_blank" rel="noreferrer">
                {t.package} ↗
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  )
}

export function ContactLinks({ lang }: { lang: Lang }) {
  return (
    <div className="contact" aria-label={ui[lang].contact}>
      <a href={profile.linkedin} target="_blank" rel="noreferrer">
        LinkedIn
      </a>
      <a href={profile.github} target="_blank" rel="noreferrer">
        GitHub
      </a>
      <a href={`mailto:${profile.email}`}>Email</a>
    </div>
  )
}
