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

/** Experience pinned to the corkboard, CV style: one note per project (or per job), in chronological order. */
export function CorkNotes({ lang }: { lang: Lang }) {
  const notes = experience.flatMap((j) =>
    j.projects?.length
      ? j.projects.map((p) => ({ date: p.period[lang], role: j.role[lang], where: `${j.company} · ${p.name}`, text: p.summary[lang] }))
      : [{ date: j.period[lang], role: j.role[lang], where: `${j.company} · ${j.place[lang]}`, text: j.summary[lang] }],
  ).reverse() // content lists newest first; the board reads oldest → newest, left to right
  return (
    <div className="cork" style={{ gridTemplateColumns: `repeat(${notes.length}, 1fr)` }}>
      {notes.map((n, i) => (
        <div key={i} className={`note ${i === notes.length - 1 ? 'dark' : ['cream', 'white'][i % 2]}`} style={{ transform: `rotate(${[-1, 1.2, -0.6][i % 3]}deg)` }}>
          <span className="pin" />
          <span className="note-date">{n.date}</span>
          <strong>{n.role}</strong>
          <span className="note-company">{n.where}</span>
          <p>{n.text}</p>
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

/** About me + stack, said by my avatar in a speech bubble. */
export function AboutSpeech({ lang }: { lang: Lang }) {
  const t = ui[lang]
  return (
    <div className="about-speech">
      {about[lang].map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <h3>{t.skills}</h3>
      <div className="about-skills">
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
