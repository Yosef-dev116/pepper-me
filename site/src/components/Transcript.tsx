'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { TRANSCRIPT } from '@/lib/skills'
import { BeatBody } from './Exchange'

const FIRST = 250 // ms before the user's line lands
const LAND = 700 // ms the user's line needs to land
const LEAD = 120 // ms between an agent's speaker tag and its first line
const CHAR = 9 // ms per character typed; two characters per step
const AFTER = 450 // ms for the note and chips to settle

// Each agent line types in over its own length, one line after another.
type Typed = { text: string; delay: number; ms: number; steps: number }
const TYPED: Typed[][] = TRANSCRIPT.map((b) => {
  if (b.from === 'you') return []
  let t = LEAD
  return b.lines.map((text) => {
    const line = { text, delay: t, ms: text.length * CHAR, steps: Math.ceil(text.length / 2) }
    t += line.ms
    return line
  })
})
const typedEnd = (i: number) => TYPED[i].reduce((end, l) => l.delay + l.ms, LEAD)
const beatMs = (i: number) => {
  const b = TRANSCRIPT[i]
  if (b.from === 'you') return LAND
  return typedEnd(i) + (b.chips || b.note ? AFTER : 150)
}

// When each beat starts, and when the whole sequence has settled.
const START = TRANSCRIPT.map((_, i) => FIRST + TRANSCRIPT.slice(0, i).reduce((t, __, j) => t + beatMs(j), 0))
const END = START[START.length - 1] + beatMs(TRANSCRIPT.length - 1)

/**
 * The signature moment: the user's line lands large, then each agent reply types in small.
 * SSR, no-JS and reduced motion show the whole conversation. The reveal only arms while the
 * transcript is still below the fold, so text a reader can already see never disappears.
 */
export function Transcript() {
  const [shown, setShown] = useState(TRANSCRIPT.length)
  const [state, setState] = useState<'static' | 'armed' | 'playing' | 'done'>('static')
  const ref = useRef<HTMLDivElement>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const clear = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  const play = useCallback(() => {
    clear()
    setShown(0)
    setState('playing')
    TRANSCRIPT.forEach((_, i) => {
      timers.current.push(setTimeout(() => setShown(i + 1), START[i]))
    })
    timers.current.push(setTimeout(() => setState('done'), END))
  }, [])

  const replay = () => {
    const el = ref.current
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' })
    play()
  }

  const showAll = () => {
    clear()
    setShown(TRANSCRIPT.length)
    setState('done')
  }

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    if (!el) return
    // Already on screen (reload mid-page, deep link): leave it readable and offer Replay.
    if (el.getBoundingClientRect().top < window.innerHeight) {
      setState('done')
      return
    }
    setShown(0)
    setState('armed')
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect()
          play()
        }
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      clear()
    }
  }, [play])

  return (
    <div className="transcript" ref={ref} data-state={state}>
      <ol className="beats" aria-label="Sample pepper me session">
        {TRANSCRIPT.map((b, i) => (
          <li key={i} className={`beat ${b.from}`} data-visible={i < shown || undefined}>
            <span className="who">{b.from === 'you' ? 'You' : 'Agent'}</span>
            {b.from === 'you' ? (
              <p className="bubble">{b.text}</p>
            ) : (
              <div className="bubble" style={{ '--after': `${typedEnd(i)}ms` } as React.CSSProperties}>
                {TYPED[i].map((l, j) => (
                  <p
                    key={j}
                    className="line"
                    style={{ '--d': `${l.delay}ms`, '--t': `${l.ms}ms`, '--s': l.steps } as React.CSSProperties}
                  >
                    {l.text}
                  </p>
                ))}
                {b.note && <p className="note">{b.note}</p>}
                {b.chips && (
                  <ul className="chips" aria-label="Answer options">
                    {b.chips.map((c) => (
                      <li key={c.label} className="chip" data-rec={c.recommended || undefined}>
                        {c.label}
                        {c.recommended && <span className="rec"> (Recommended)</span>}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </li>
        ))}
      </ol>
      {state === 'playing' && (
        <button type="button" className="replay" onClick={showAll}>
          Show it all
        </button>
      )}
      {state === 'done' && (
        <button type="button" className="replay" onClick={replay}>
          Replay
        </button>
      )}
    </div>
  )
}
