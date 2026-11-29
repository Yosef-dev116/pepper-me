import { CopyButton } from './CopyButton'
import { EVENTS } from '@/lib/events'

export function HeroInstall({ text, event = EVENTS.copyHeroInstall }: { text: string; event?: string }) {
  return (
    <div className="heroinstall">
      <pre>
        <code>{text}</code>
      </pre>
      <CopyButton text={text} label="Copy install" what="command" event={event} />
    </div>
  )
}
