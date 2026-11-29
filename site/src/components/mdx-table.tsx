import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'

type El = ReactElement<{ children?: ReactNode; role?: string; 'data-label'?: string }>

function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement(node)) return textOf((node as El).props.children)
  return ''
}

function elements(node: ReactNode): El[] {
  return Children.toArray(node).filter(isValidElement) as El[]
}

// A cell this long reads as prose, not as a value to compare across rows.
const PROSE_CELL = 32
const MAX_STACK_COLUMNS = 3

// MDX table. On narrow screens, tables of sentences stack into labelled cards; tables of
// short values to compare keep their grid and scroll, with the first column pinned.
export function Table({ children, ...props }: { children?: ReactNode }) {
  const parts = elements(children)
  const head = parts.find((p) => p.type === 'thead')
  const headers = head ? elements(elements(head.props.children)[0]?.props.children).map((th) => textOf(th).trim()) : []
  const body = parts.find((p) => p.type === 'tbody')
  const rows = body ? elements(body.props.children) : []
  const longest = Math.max(0, ...rows.flatMap((tr) => elements(tr.props.children).map((td) => textOf(td).trim().length)))
  const stack = headers.length <= MAX_STACK_COLUMNS && longest > PROSE_CELL
  // display: block on rows drops implicit table semantics in some browsers, so stacked
  // tables restate them with ARIA roles.
  const role = (r: string) => (stack ? { role: r } : {})

  const labelled = parts.map((part) => {
    if (part.type === 'thead') {
      return cloneElement(
        part,
        role('rowgroup'),
        elements(part.props.children).map((tr) =>
          cloneElement(tr, role('row'), elements(tr.props.children).map((th) => cloneElement(th, role('columnheader')))),
        ),
      )
    }
    if (part.type !== 'tbody') return part
    return cloneElement(
      part,
      role('rowgroup'),
      elements(part.props.children).map((tr) =>
        cloneElement(
          tr,
          role('row'),
          elements(tr.props.children).map((td, i) =>
            // One wrapper per cell, so a stacked cell has exactly two grid items:
            // the ::before label and this span, however much inline formatting it holds.
            cloneElement(
              td,
              { ...(headers[i] ? { 'data-label': headers[i] } : {}), ...role('cell') },
              <span className="cell">{td.props.children}</span>,
            ),
          ),
        ),
      ),
    )
  })

  const label = headers.length ? `Table: ${headers.join(', ')}` : 'Table'
  return stack ? (
    <div className="tablewrap" data-layout="stack">
      <table {...props} role="table" aria-label={label}>
        {labelled}
      </table>
    </div>
  ) : (
    <div className="tablewrap" data-layout="scroll" tabIndex={0} role="region" aria-label={label}>
      <table {...props}>{labelled}</table>
    </div>
  )
}
