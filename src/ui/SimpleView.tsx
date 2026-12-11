import { useState } from 'react'
import { profile, ui, type Lang } from '../content'
import { About, ContactLinks, Education, Experience, Projects } from './Sections'
import { Chat } from './Chat'

/** Plain, fast page with all the content: phones, no WebGL, or recruiters in a hurry. */
export function SimpleView({ lang }: { lang: Lang }) {
  const t = ui[lang]
  return (
    <main className="simple">
      <section className="hero">
        <Photo />
        <div>
          <h1>{profile.name}</h1>
          <p className="subtitle">{profile.title[lang]}</p>
          <p className="meta">{profile.location[lang]}</p>
          <ContactLinks lang={lang} />
        </div>
      </section>
      <section>
        <h2>{t.sections.projects}</h2>
        <Projects lang={lang} />
      </section>
      <section>
        <h2>{t.sections.experience}</h2>
        <Experience lang={lang} />
      </section>
      <section>
        <h2>{t.sections.about}</h2>
        <About lang={lang} />
      </section>
      <section>
        <h2>{t.sections.education}</h2>
        <Education lang={lang} />
      </section>
      <section>
        <h2>{t.chatTitle}</h2>
        <Chat lang={lang} />
      </section>
    </main>
  )
}

function Photo() {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className="photo initials">{profile.initials}</div>
  return <img className="photo" src={profile.photo} alt={profile.name} width={120} height={120} onError={() => setFailed(true)} />
}
