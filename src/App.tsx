import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { profile, ui, type Lang } from './content'
import type { Focus } from './scene/focus'
import { SimpleView } from './ui/SimpleView'
import { ContactLinks } from './ui/Sections'

// three.js only downloads when the 3D view is actually shown.
const Scene = lazy(() => import('./scene/Scene').then((m) => ({ default: m.Scene })))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

function initialLang(): Lang {
  const q = new URLSearchParams(location.search).get('lang')
  if (q === 'es' || q === 'en') return q
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}

function initialView(webgl: boolean): '3d' | 'simple' {
  const q = new URLSearchParams(location.search).get('view')
  if (!webgl) return 'simple'
  if (q === 'simple' || q === '3d') return q
  return window.matchMedia('(max-width: 760px)').matches ? 'simple' : '3d'
}

export default function App() {
  const [webgl] = useState(hasWebGL)
  const [lang, setLang] = useState<Lang>(initialLang)
  const [view, setView] = useState<'3d' | 'simple'>(() => initialView(webgl))
  const [focus, setFocus] = useState<Focus | null>(null)
  const [ready, setReady] = useState(false)
  const [arrived, setArrived] = useState<Focus | null>(null)
  const t = ui[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    const url = new URL(location.href)
    url.searchParams.set('lang', lang)
    url.searchParams.set('view', view)
    history.replaceState(null, '', url)
  }, [lang, view])

  const close = useCallback(() => setFocus(null), [])
  const closeOnClick = useRef(false)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close])
  const labels: Record<Focus, string> = { ...t.sections, chat: t.chat }

  return (
    <div className={`app ${view}`}>
      <header className="topbar">
        <div className="brand">
          <span className="dot" />
          <div>
            <strong>{profile.name}</strong>
            <span className="role">{profile.title[lang]}</span>
          </div>
        </div>
        <div className="actions">
          {view === '3d' && <ContactLinks lang={lang} />}
          <button className="btn small" onClick={() => setLang(lang === 'es' ? 'en' : 'es')} aria-label="Language">
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
          {webgl && (
            <button
              className="btn small primary"
              onClick={() => {
                setFocus(null)
                setView(view === '3d' ? 'simple' : '3d')
              }}
            >
              {view === '3d' ? t.simple : t.view3d}
            </button>
          )}
        </div>
      </header>

      {!webgl && <p className="notice">{t.webglMissing}</p>}

      {view === 'simple' ? (
        <SimpleView lang={lang} />
      ) : (
        <>
          <div
            className="stage"
            // With something open, a click anywhere on the room (not on the open content) goes back.
            // Decide on pointer down: the click that opens an object must not also close it.
            onPointerDown={(e) => {
              closeOnClick.current = focus !== null && e.target instanceof HTMLCanvasElement
            }}
            onClick={() => {
              if (closeOnClick.current) close()
              closeOnClick.current = false
            }}
          >
            <Suspense fallback={null}>
              <Scene
                lang={lang}
                focus={focus}
                labels={labels}
                onSelect={setFocus}
                onReady={() => setReady(true)}
                onArrive={setArrived}
              />
            </Suspense>
          </div>
          {!ready && (
            <div className="loader">
              <span className="spinner" />
              {t.loading}
            </div>
          )}
          {/* Same destinations as the objects, for keyboard users and the impatient */}
          <nav className={`dock ${focus ? 'hidden' : ''}`} aria-label="Sections">
            <p className="hint">{t.hint}</p>
            <div className="dock-buttons">
              {(['projects', 'experience', 'education', 'about', 'chat'] as Focus[]).map((f) => (
                <button key={f} className={`btn small ${f === 'chat' ? 'primary' : ''}`} onClick={() => setFocus(f)}>
                  {labels[f]}
                </button>
              ))}
            </div>
          </nav>
          {focus && arrived !== focus && (
            <div className="focus-loader" role="status">
              <span className="spinner" />
              {t.opening}
            </div>
          )}
          {focus && (
            <button className="btn back-btn" onClick={close}>
              ← {t.back}
            </button>
          )}
        </>
      )}
    </div>
  )
}
