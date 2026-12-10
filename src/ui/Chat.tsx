import { useEffect, useRef, useState } from 'react'
import { ui, type Lang } from '../content'

interface Msg {
  role: 'user' | 'assistant'
  content: string
}

export function Chat({ lang }: { lang: Lang }) {
  const t = ui[lang]
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const log = useRef<HTMLDivElement>(null)

  // Scroll only the conversation, never the page around it.
  useEffect(() => {
    const el = log.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [messages, busy])

  async function send(text: string) {
    const q = text.trim()
    if (!q || busy) return
    const next: Msg[] = [...messages, { role: 'user', content: q }]
    setMessages(next)
    setInput('')
    setBusy(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-8), lang }),
      })
      const data = (await res.json().catch(() => ({}))) as { answer?: string; error?: string }
      setMessages([...next, { role: 'assistant', content: res.ok && data.answer ? data.answer : data.error || t.chatError }])
    } catch {
      setMessages([...next, { role: 'assistant', content: t.chatError }])
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="chat">
      <div className="chat-log" ref={log}>
        <div className="bubble assistant">{t.chatIntro}</div>
        {messages.map((m, i) => (
          <div key={i} className={`bubble ${m.role}`}>
            {m.content}
          </div>
        ))}
        {busy && (
          <div className="bubble assistant typing" aria-label="…">
            <span />
            <span />
            <span />
          </div>
        )}
      </div>
      {messages.length === 0 && (
        <div className="suggestions">
          {t.suggestions.map((s) => (
            <button key={s} className="chip button" onClick={() => send(s)}>
              {s}
            </button>
          ))}
        </div>
      )}
      <form
        className="chat-form"
        onSubmit={(e) => {
          e.preventDefault()
          send(input)
        }}
      >
        <input
          value={input}
          maxLength={400}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.chatPlaceholder}
          aria-label={t.chatPlaceholder}
        />
        <button className="btn primary" disabled={busy || !input.trim()}>
          {t.chatSend}
        </button>
      </form>
      <p className="chat-note">{t.chatNote}</p>
    </div>
  )
}
