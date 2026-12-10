// The content that appears on the room's objects when you focus them.
import { useState } from 'react'
import { about, education, experience, projects, skills, ui, type Lang } from '../content'

/** Projects as an app on the monitor: a grid, and a detail view per project. */
export function ProjectsScreen({ lang }: { lang: Lang }) {
  const t = ui[lang]
  const [open, setOpen] = useState<number | null>(null)
  const p = open === null ? null : projects[open]
  return (
    <div className="screen">
      <div className="screen-bar">
        <span className="lights">
          <i />
          <i />
          <i />
        </span>
        <span className="path">
          {t.projectsPath}
          {p ? `/${p.name}` : ''}
        </span>
      </div>
      {!p ? (
        <div className="screen-grid">
          {projects.map((pr, i) => (
            <button key={pr.name} className="screen-card" onClick={() => setOpen(i)}>
              <span className="screen-card-name">
                <b>›</b> {pr.name}
              </span>
              <span className="screen-card-tag">{pr.tagline[lang]}</span>
              <span className="screen-chips">
                {pr.stack.slice(0, 4).map((s) => (
                  <em key={s}>{s}</em>
                ))}
              </span>
              <span className="screen-more">{t.details} →</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="screen-detail">
          <button className="screen-back" onClick={() => setOpen(null)}>
            {t.backToList}
          </button>
          <h3>{p.name}</h3>
          <p className="screen-card-tag">{p.tagline[lang]}</p>
          <p className="screen-desc">{p.description[lang]}</p>
          <span className="screen-chips">
            {p.stack.map((s) => (
              <em key={s}>{s}</em>
            ))}
          </span>
          <div className="screen-links">
            {p.demo && (
              <a className="primary" href={p.demo} target="_blank" rel="noreferrer">
                {t.demo} ↗
              </a>
            )}
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noreferrer">
                {t.code} ↗
              </a>
            )}
            {p.package && (
              <a href={p.package} target="_blank" rel="noreferrer">
                {t.package} ↗
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

/** Experience as one note per job pinned to the corkboard, CV style. */
export function CorkNotes({ lang }: { lang: Lang }) {
  return (
    <div className="cork">
      {experience.map((j, i) => (
        <div key={j.company} className={`note ${i === 0 ? 'dark' : 'white'}`} style={{ transform: `rotate(${i % 2 ? 1.2 : -1}deg)` }}>
          <span className="pin" />
          <span className="note-date">{j.period[lang]}</span>
          <strong>{j.role[lang]}</strong>
          <span className="note-company">
            {j.company} · {j.place[lang]}
          </span>
          <p>{j.summary[lang]}</p>
        </div>
      ))}
    </div>
  )
}

/** One education item, printed on a diploma standing on a shelf. */
export function Diploma({ lang, index }: { lang: Lang; index: number }) {
  const s = education[index]
  return (
    <div className="diploma">
      <span className="diploma-seal" />
      <strong>{s.title[lang]}</strong>
      <span>{s.school}</span>
      <em>{s.period[lang]}</em>
    </div>
  )
}

/** About me + stack, as a poster on the wall. */
export function AboutPoster({ lang }: { lang: Lang }) {
  const t = ui[lang]
  return (
    <div className="poster">
      <h2>{t.sections.about}</h2>
      {about[lang].map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <h3>{t.skills}</h3>
      <div className="poster-skills">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <b>{group}</b>
            <span>{items.join(' · ')}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
