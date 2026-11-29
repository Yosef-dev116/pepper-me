import fs from 'node:fs'
import path from 'node:path'
import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'
export const alt = 'Pepper Me: agents get the one-line task. Pepper Me gives them the kickoff meeting.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// The hero, as a share card: the user's line in ink, the echo in red, the install command in mono.
const PAPER = '#fafaf7'
const INK = '#0b0b0b'
const RED = '#c93418'
const CODE_FG = '#f2f0e8'

const font = (file: string) => fs.readFileSync(path.join(process.cwd(), 'assets/og', file))

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column', background: PAPER, color: INK,
          padding: '48px 64px 56px', fontFamily: 'Anton',
        }}
      >
        <div
          style={{
            display: 'flex', alignItems: 'center', gap: 14, fontSize: 36, lineHeight: 1, letterSpacing: 1,
            paddingBottom: 22, borderBottom: `1px solid ${INK}`,
          }}
        >
          <div style={{ width: 20, height: 20, borderRadius: 10, background: RED }} />
          PEPPER ME
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 34 }}>
          <div style={{ fontSize: 132, lineHeight: 0.88 }}>AGENTS GET THE</div>
          <div style={{ fontSize: 132, lineHeight: 0.88 }}>ONE-LINE TASK.</div>
          <div style={{ fontSize: 54, lineHeight: 0.98, color: RED, marginTop: 22 }}>
            PEPPER ME GIVES THEM THE KICKOFF MEETING.
          </div>
        </div>
        <div
          style={{
            display: 'flex', marginTop: 'auto', alignSelf: 'flex-start', background: INK, color: CODE_FG,
            fontFamily: 'JetBrains Mono', fontSize: 26, padding: '16px 24px',
          }}
        >
          npx skills add ron-myers/pepper-me
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Anton', data: font('Anton.ttf'), weight: 400, style: 'normal' },
        { name: 'JetBrains Mono', data: font('JetBrainsMono.ttf'), weight: 500, style: 'normal' },
      ],
    },
  )
}
