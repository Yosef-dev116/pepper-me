import type { Beat } from '@/lib/skills'

// One beat of a You/Agent exchange. Shared by the animated home-page Transcript and
// the static Exchange used in articles, so both speak in the same two voices.
export function BeatBody({ beat }: { beat: Beat }) {
  return (
    <>
      <span className="who">{beat.from === 'you' ? 'You' : 'Agent'}</span>
      {beat.from === 'you' ? (
        <p className="bubble">{beat.text}</p>
      ) : (
        <div className="bubble">
          {beat.lines.map((l, j) => (
            <p key={j}>{l}</p>
          ))}
          {beat.note && <p className="note">{beat.note}</p>}
          {beat.chips && (
            <ul className="chips" aria-label="Answer options">
              {beat.chips.map((c) => (
                <li key={c.label} className="chip" data-rec={c.recommended || undefined}>
                  {c.label}
                  {c.recommended && <span className="rec"> (Recommended)</span>}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </>
  )
}

// Static exchange for MDX articles: <Exchange beats={[...]} />. No animation, so it
// reads the same with or without JavaScript and with reduced motion.
export function Exchange({ beats, label = 'Sample pepper me session' }: { beats: Beat[]; label?: string }) {
  return (
    <ol className="beats exchange" aria-label={label}>
      {beats.map((b, i) => (
        <li key={i} className={`beat ${b.from}`} data-visible>
          <BeatBody beat={b} />
        </li>
      ))}
    </ol>
  )
}
