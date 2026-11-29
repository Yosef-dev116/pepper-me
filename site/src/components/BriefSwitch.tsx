'use client'
import { useId, useRef, useState } from 'react'
import { SIZES, briefFor, toMarkdown, type Size } from '@/lib/brief'
import { CopyButton } from './CopyButton'
import { EVENTS } from '@/lib/events'
import { rovingIndex } from '@/lib/roving'
import { track } from '@/lib/track'

export function BriefSwitch() {
  const [size, setSize] = useState<Size>('card')
  const id = useId()
  const b = briefFor(size)
  const info = SIZES.find((s) => s.id === size)!
  const md = toMarkdown(size)
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  function pick(next: Size) {
    if (next === size) return
    setSize(next)
    track(EVENTS.briefSize(next))
  }

  function onKey(e: React.KeyboardEvent, i: number) {
    const n = rovingIndex(e.key, i, SIZES.length)
    if (n === null) return
    e.preventDefault()
    pick(SIZES[n].id)
    refs.current[n]?.focus()
  }

  return (
    <div className="briefswitch">
      <div role="radiogroup" aria-label="Brief size" aria-describedby={`${id}-c`} className="sizes">
        {SIZES.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="radio"
            aria-checked={size === s.id}
            tabIndex={size === s.id ? 0 : -1}
            className="size"
            onClick={() => pick(s.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {s.id}
          </button>
        ))}
      </div>
      <p className="contains" id={`${id}-c`}>
        <code>{size}</code>: {info.contains}.
      </p>
      <div className="duo">
        <article className="sheetcard" aria-label="Rendered brief">
          <h3>{b.title}</h3>
          {size === 'line' ? (
            <p>{b.line}</p>
          ) : (
            <>
              <dl>
                {b.lead.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              {b.sections.map((s) => (
                <section key={s.heading} data-empty={s.empty || undefined}>
                  <h4>{s.heading}</h4>
                  {s.empty ? (
                    <p className="dim">Filled in when the task has them.</p>
                  ) : (
                    <ul>
                      {s.items!.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </>
          )}
        </article>
        <div className="code">
          <div className="codebar">
            <span>.pepper-me/brief.md</span>
            <CopyButton text={md} what="brief markdown" event={EVENTS.copyBrief(size)} />
          </div>
          <pre tabIndex={0}>
            <code>{md}</code>
          </pre>
        </div>
      </div>
      <p className="fine">Illustrative. Sample task from the README; empty sections are dropped in a real brief.</p>
    </div>
  )
}
