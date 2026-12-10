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

const tilt = [-1.6, 1.2, -0.8, 1.8, -1.2, 0.9, -1.8, 1.4]
const noteColor = ['dark', 'white', 'green', 'white', 'cream', 'white', 'dark', 'cream']

/** Experience as notes pinned to the corkboard. */
export function CorkNotes({ lang }: { lang: Lang }) {
  const notes: { kind: 'title' | 'point'; title?: string; sub?: string; text?: string }[] = []
  for (const j of experience) {
    notes.push({ kind: 'title', title: j.role[lang], sub: `${j.company}\n${j.period[lang]} · ${j.place[lang]}` })
    if (j.points[lang].length > 2) j.points[lang].forEach((text) => notes.push({ kind: 'point', text }))
    else notes.push({ kind: 'point', text: j.points[lang].join('\n\n') })
  }
  return (
    <div className="cork">
      {notes.map((n, i) => (
        <div key={i} className={`note ${noteColor[i % noteColor.length]}`} style={{ transform: `rotate(${tilt[i % tilt.length]}deg)` }}>
          <span className="pin" />
          {n.kind === 'title' ? (
            <>
              <strong>{n.title}</strong>
              <span className="note-sub">{n.sub}</span>
            </>
          ) : (
            <p>{n.text}</p>
          )}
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
