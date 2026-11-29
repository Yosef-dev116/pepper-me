'use client'
import { useId, useRef, useState } from 'react'
import { CopyButton } from './CopyButton'
import { EVENTS } from '@/lib/events'
import { rovingIndex } from '@/lib/roving'
import { track } from '@/lib/track'
import { REPO_URL } from '@/lib/site-urls'

type Id =
  | 'skills' | 'plugin' | 'gemini' | 'copilot' | 'codex' | 'cursor' | 'antigravity' | 'devin' | 'droid'
  | 'grok' | 'kimi' | 'opencode' | 'pi' | 'qwen' | 'hermes' | 'muse' | 'manual'

// `notes` names the per-agent tool-notes file in skills/pepper-me/references/.
const OTHERS: { id: Exclude<Id, 'skills'>; label: string; note?: string; notes?: string }[] = [
  { id: 'plugin', label: 'Claude Code plugin', note: 'Two commands inside Claude Code. Installs every skill in the repo.' },
  { id: 'codex', label: 'Codex', note: 'Same command as the recommended one. Or copy a folder from skills/ into ~/.agents/skills/.', notes: 'codex' },
  { id: 'cursor', label: 'Cursor', note: 'Same command as the recommended one.', notes: 'cursor' },
  { id: 'gemini', label: 'Gemini CLI', notes: 'gemini' },
  { id: 'copilot', label: 'GitHub Copilot CLI', notes: 'copilot' },
  { id: 'antigravity', label: 'Antigravity', notes: 'antigravity' },
  { id: 'devin', label: 'Devin CLI', notes: 'devin' },
  { id: 'droid', label: 'Factory Droid', notes: 'droid' },
  { id: 'grok', label: 'Grok Build CLI', notes: 'grok' },
  { id: 'kimi', label: 'Kimi Code', notes: 'kimi' },
  { id: 'opencode', label: 'OpenCode', note: 'Use the absolute path of your clone.', notes: 'opencode' },
  { id: 'pi', label: 'Pi', notes: 'pi' },
  { id: 'qwen', label: 'Qwen Code', notes: 'qwen' },
  { id: 'hermes', label: 'Hermes Agent', notes: 'hermes' },
  { id: 'muse', label: 'Muse Code', notes: 'muse' },
  { id: 'manual', label: 'Manual copy', note: 'Copy any folder from skills/ into ~/.claude/skills/ for Claude Code, or ~/.agents/skills/ for Codex.' },
]

function CodeBlock({ id, text }: { id: Id; text: string }) {
  return (
    <div className="code">
      <div className="codebar">
        <span>{id === 'manual' ? 'shell' : 'terminal'}</span>
        <CopyButton text={text} what="install command" event={EVENTS.copyInstall(id)} />
      </div>
      <pre tabIndex={0}>
        <code>{text}</code>
      </pre>
    </div>
  )
}

/** Recommended answer first, then one compact picker for every other agent. */
export function InstallPicker({ commands }: { commands: Record<Id, string> }) {
  const [active, setActive] = useState<Exclude<Id, 'skills'> | null>(null)
  const base = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const cur = OTHERS.find((o) => o.id === active)

  function pick(id: Exclude<Id, 'skills'>) {
    if (id === active) return
    setActive(id)
    track(EVENTS.installTab(id))
  }

  function onKey(e: React.KeyboardEvent, i: number) {
    const n = rovingIndex(e.key, i, OTHERS.length)
    if (n === null) return
    e.preventDefault()
    pick(OTHERS[n].id)
    refs.current[n]?.focus()
  }

  const focusable = Math.max(0, OTHERS.findIndex((o) => o.id === active))

  return (
    <div className="install">
      <div className="install-rec">
        <p className="install-head">
          <span className="install-name">skills.sh</span>
          <span className="opt-rec">Recommended</span>
        </p>
        <p className="note">
          Run it in your terminal. One command installs every skill for Claude Code, Codex, Cursor and other agents.
        </p>
        <CodeBlock id="skills" text={commands.skills} />
      </div>

      <div className="install-other">
        <p className="install-q" id={`${base}-q`}>
          Using another agent?
        </p>
        <div role="radiogroup" aria-labelledby={`${base}-q`} className="agents">
          {OTHERS.map((o, i) => (
            <button
              key={o.id}
              ref={(el) => {
                refs.current[i] = el
              }}
              type="button"
              role="radio"
              aria-checked={active === o.id}
              tabIndex={i === focusable ? 0 : -1}
              onClick={() => pick(o.id)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {o.label}
            </button>
          ))}
        </div>
        <label className="agent-select">
          <span className="sr-only">Your agent</span>
          <select value={active ?? ''} onChange={(e) => e.target.value && pick(e.target.value as Exclude<Id, 'skills'>)}>
            <option value="" disabled>
              Pick your agent
            </option>
            {OTHERS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </label>

        <div className="install-pick" aria-live="polite">
          {cur ? (
            <>
              {(cur.note || cur.notes) && (
                <p className="note">
                  {cur.note}
                  {cur.note && cur.notes && ' '}
                  {cur.notes && (
                    <a href={`${REPO_URL}/blob/stable/skills/pepper-me/references/${cur.notes}-tools.md`}>
                      {cur.label} tool notes
                    </a>
                  )}
                </p>
              )}
              <CodeBlock id={cur.id} text={commands[cur.id]} />
            </>
          ) : (
            <p className="note dim">
              Pick your agent to see its command. Every method is also in the{' '}
              <a href={`${REPO_URL}#other-agents`}>README</a>.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
