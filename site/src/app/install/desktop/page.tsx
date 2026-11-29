import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Panel } from '@/components/Panel'
import { EVENTS } from '@/lib/events'
import { REPO_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Install in desktop apps',
  description: 'How to add Pepper Me to Claude Desktop, the ChatGPT desktop app, Cursor and Windsurf, with what each app’s docs say.',
}

const DOWNLOADS = [
  { slug: 'pepper-me', note: 'The kickoff. Type pepper me.', primary: true },
  { slug: 'pepper-me-init', note: 'Writes PROJECT.md. Type pepper me init.', primary: false },
  { slug: 'pepper-me-feedback', note: 'Send feedback on Pepper Me from your agent.', primary: false },
]

function Steps({ children }: { children: ReactNode }) {
  return <ol className="howto">{children}</ol>
}

function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <p className="source">
      Source: <a href={href}>{children}</a>
    </p>
  )
}

export default function DesktopInstall() {
  return (
    <>
      <section className="page lead" aria-labelledby="h-desktop">
        <h1 id="h-desktop">Install in desktop apps</h1>
        <p className="lede">
          Pepper Me is a set of skills. Download a skill, add it to your app, then type <code>pepper me</code>. These are
          install steps only: we have not run the skills in each app. If a label differs in your version, follow the app’s
          own doc, linked on each card. For terminal agents, see <Link href="/#install">Install</Link>.
        </p>
      </section>

      <section className="page" aria-labelledby="h-download">
        <h2 id="h-download">Download the skill</h2>
        <p className="lede">
          Each ZIP holds the skill folder, named as the app expects. Most people need only <code>pepper-me</code>.
        </p>
        <ul className="grid downloads">
          {DOWNLOADS.map((d) => (
            <Panel
              as="li"
              key={d.slug}
              tab="ZIP"
              tone={d.primary ? 'yellow' : 'paper'}
              title={d.slug}
              summary={d.note}
              extra={
                <a
                  className={d.primary ? 'dl primary' : 'dl'}
                  href={`/downloads/${d.slug}.zip`}
                  download
                  data-track={EVENTS.download(d.slug)}
                >
                  Download {d.slug}.zip
                </a>
              }
            />
          ))}
        </ul>
        <p className="lede after">
          Prefer git? <code>git clone {REPO_URL}.git</code> gives you the same folders in <code>skills/</code>.
        </p>
      </section>

      <section className="page" aria-labelledby="h-apps">
        <h2 id="h-apps">Add it to your app</h2>
        <ul className="grid apps">
          <Panel
            as="li"
            tab="Needs code execution"
            tone="yellow"
            title="Claude Desktop"
            summary="Claude takes a skill as a ZIP that contains the skill folder. The folder name must match the skill name, which is why the download is built that way."
            extra={
              <>
                <Steps>
                  <li>
                    In <b>Settings &gt; Capabilities</b>, turn on <b>Code execution and file creation</b> (shown as{' '}
                    <b>Create and edit files</b> in newer layouts). Skills need it.
                  </li>
                  <li>
                    Go to <b>Customize &gt; Skills</b>. Click <b>+</b>, then <b>+ Create skill</b>, then <b>Upload a skill</b>.
                  </li>
                  <li>
                    Choose <code>pepper-me.zip</code>. Check the skill is toggled on, then start a chat and type{' '}
                    <code>pepper me</code>.
                  </li>
                </Steps>
                <p className="fine">
                  Free, Pro, Max, Ultra, Team and Enterprise plans. On Team and Enterprise, an owner can turn off
                  user-created skills, which blocks the upload.
                </p>
                <Source href="https://support.claude.com/en/articles/12512180-use-skills">Use skills in Claude</Source>
              </>
            }
          />
          <Panel
            as="li"
            tab="Some workspaces only"
            title="ChatGPT desktop app"
            summary="ChatGPT can load skills, but only for some plans and workspaces."
            extra={
              <>
                <Steps>
                  <li>
                    In the sidebar, select <b>Plugins</b>. In the <b>Plugin Directory</b>, open the <b>Skills</b> tab.
                  </li>
                  <li>
                    Select <b>Add</b>, then <b>Upload from your computer</b>. Choose <code>pepper-me.zip</code>.
                  </li>
                  <li>ChatGPT scans the upload before it becomes available. Wait for the scan to finish.</li>
                </Steps>
                <p className="fine">
                  For eligible Business, Enterprise, Healthcare and Edu users, subject to workspace settings. An admin
                  controls whether members can upload skills. Free and Plus are not mentioned. The doc doesn’t say whether
                  to upload a ZIP or a folder, and gives no separate steps for the desktop app. Follow the doc for the file
                  format.
                </p>
                <Source href="https://help.openai.com/en/articles/20001066-skills-in-chatgpt">Skills in ChatGPT</Source>
              </>
            }
          />
          <Panel
            as="li"
            tab="Reads folders from disk"
            title="Cursor"
            summary="Cursor reads skill folders from disk, so there is nothing to upload."
            extra={
              <>
                <Steps>
                  <li>
                    Run <code>npx skills add ron-myers/pepper-me</code> in a terminal. Or unzip <code>pepper-me.zip</code>{' '}
                    into <code>~/.cursor/skills/</code> or <code>~/.agents/skills/</code> for all projects, or into{' '}
                    <code>.cursor/skills/</code> inside one project.
                  </li>
                  <li>
                    Restart Cursor. Open <b>Customize</b> in the sidebar, then <b>Skills</b>, and check that{' '}
                    <code>pepper-me</code> is listed.
                  </li>
                  <li>
                    In Agent chat, type <code>pepper me</code>.
                  </li>
                </Steps>
                <p className="fine">
                  Cursor’s docs don’t install a bare skill from a GitHub URL. Tool notes:{' '}
                  <code>skills/*/references/cursor-tools.md</code>.
                </p>
                <Source href="https://cursor.com/docs/skills">Cursor skills</Source>
              </>
            }
          />
          <Panel
            as="li"
            tab="Reads folders from disk"
            title="Windsurf"
            summary="Windsurf also reads skill folders from disk. Its docs describe no menu to install one."
            extra={
              <>
                <Steps>
                  <li>
                    Unzip <code>pepper-me.zip</code> into <code>~/.agents/skills/</code> for all projects, or into{' '}
                    <code>.agents/skills/</code> inside one project. Windsurf reads both. Its own folders are{' '}
                    <code>~/.config/devin/skills/</code> and <code>.devin/skills/</code>.
                  </li>
                  <li>
                    Open <b>Customize</b> in the agent sidebar and check the <b>Skills</b> tab for <code>pepper-me</code>.
                  </li>
                  <li>
                    Type <code>pepper me</code>, or <code>/pepper-me</code>.
                  </li>
                </Steps>
                <p className="fine">The doc link now redirects to the Devin docs.</p>
                <Source href="https://docs.windsurf.com/windsurf/cascade/skills">Cascade skills</Source>
              </>
            }
          />
        </ul>
      </section>

      <section className="page" aria-labelledby="h-expect">
        <h2 id="h-expect">What to expect</h2>
        <ul className="grid skills">
          <Panel
            as="li"
            tab="The brief"
            title="Shown in chat"
            summary={
              <>
                <code>pepper me</code> shows the brief in chat. By default it also saves it to{' '}
                <code>.pepper-me/brief.md</code> when the folder is writable. It reads <code>PROJECT.md</code> when
                researching. A project folder, as in Cursor or Windsurf, gives it somewhere to save.
              </>
            }
          />
          <Panel
            as="li"
            tab="Other sessions"
            title="Claude Code only"
            summary={
              <>
                Looking up other sessions reads Claude Code transcripts, so it works only in Claude Code. The{' '}
                <code>deep</code> and <code>audit</code> presets try it. Set <code>other_sessions.enabled</code> to{' '}
                <code>false</code> to stop that.
              </>
            }
          />
        </ul>
        <p className="lede after">
          <Link href="/#install">Install in terminal agents</Link> · <a href={REPO_URL}>Source</a> ·{' '}
          <Link href="/changelog">Changelog</Link>
        </p>
      </section>
    </>
  )
}
