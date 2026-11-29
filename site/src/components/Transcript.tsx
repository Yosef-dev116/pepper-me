'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { TRANSCRIPT } from '@/lib/skills'
import { BeatBody } from './Exchange'

export function Transcript() {
  const [shown, setShown] = useState(TRANSCRIPT.length) // SSR + no-JS: full transcript
  const [reduced, setReduced] = useState(true)
  const ref = useRef<HTMLDivElement>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const clear = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  const play = useCallback(() => {
    clear()
    setShown(0)
    TRANSCRIPT.forEach((_, i) => {
      timers.current.push(setTimeout(() => setShown(i + 1), 500 + i * 1500))
    })
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    if (mq.matches) return
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect()
          play()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      clear()
    }
  }, [play])

  return (
    <div className="transcript" ref={ref}>
      <ol className="beats" aria-label="Sample pepper me session">
        {TRANSCRIPT.map((b, i) => {
          const visible = i < shown
          return (
            <li key={i} className={`beat ${b.from}`} data-visible={visible || undefined} aria-hidden={visible ? undefined : true}>
              <BeatBody beat={b} />
            </li>
          )
        })}
      </ol>
      {!reduced && (
        <button type="button" className="replay" onClick={play}>
          Replay
        </button>
      )}
    </div>
  )
}
