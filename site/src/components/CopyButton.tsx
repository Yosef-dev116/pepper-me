'use client'
import { useEffect, useRef, useState } from 'react'
import { track } from '@/lib/track'

type State = 'idle' | 'done' | 'failed'

/** Copies text. `what` names the thing for screen readers ("install command"); the visible label stays short. */
export function CopyButton({
  text,
  label = 'Copy',
  what,
  event,
}: {
  text: string
  label?: string
  what?: string
  event: string
}) {
  const [state, setState] = useState<State>('idle')
  const t = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => void (t.current && clearTimeout(t.current)), [])

  function settle(next: State, ms: number) {
    setState(next)
    if (t.current) clearTimeout(t.current)
    t.current = setTimeout(() => setState('idle'), ms)
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      settle('done', 2000)
      track(event)
    } catch {
      settle('failed', 4000)
    }
  }

  return (
    <>
      <button type="button" className="copy" data-state={state === 'idle' ? undefined : state} onClick={copy}>
        {state === 'done' ? 'Copied' : state === 'failed' ? 'Select and copy' : label}
        {state === 'idle' && what && <span className="sr-only"> {what}</span>}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === 'done' ? 'Copied to clipboard' : state === 'failed' ? "Couldn't copy. Select the text and copy it." : ''}
      </span>
    </>
  )
}
