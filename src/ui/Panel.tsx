import { useEffect } from 'react'
import { ui, type Lang } from '../content'
import type { Focus } from '../scene/focus'
import { About, Education, Experience, Projects } from './Sections'
import { Chat } from './Chat'

export function Panel({ focus, lang, onClose }: { focus: Focus; lang: Lang; onClose: () => void }) {
  const t = ui[lang]
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const title = focus === 'chat' ? t.chatTitle : t.sections[focus]
  return (
    <aside className="panel" key={focus} role="dialog" aria-label={title}>
      <header className="panel-head">
        <h2>{title}</h2>
        <button className="icon-btn" onClick={onClose} aria-label={t.close}>
          ✕
        </button>
      </header>
      <div className="panel-body">
        {focus === 'about' && <About lang={lang} />}
        {focus === 'experience' && <Experience lang={lang} />}
        {focus === 'education' && <Education lang={lang} />}
        {focus === 'projects' && <Projects lang={lang} />}
        {focus === 'chat' && <Chat lang={lang} />}
      </div>
    </aside>
  )
}
