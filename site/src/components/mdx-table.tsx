import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'

type El = ReactElement<{ children?: ReactNode; 'data-label'?: string }>

function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement(node)) return textOf((node as El).props.children)
  return ''
}

function elements(node: ReactNode): El[] {
  return Children.toArray(node).filter(isValidElement) as El[]
}

// MDX table with its column names carried onto each cell (data-label), so narrow
// screens can stack rows into labelled cards instead of scrolling sideways.
export function Table({ children, ...props }: { children?: ReactNode }) {
  const parts = elements(children)
  const head = parts.find((p) => p.type === 'thead')
  const headers = head ? elements(elements(head.props.children)[0]?.props.children).map((th) => textOf(th).trim()) : []

  const labelled = parts.map((part) =>
    part.type !== 'tbody'
      ? part
      : cloneElement(
          part,
          undefined,
          elements(part.props.children).map((tr) =>
            cloneElement(
              tr,
              undefined,
              elements(tr.props.children).map((td, i) =>
                // One wrapper per cell, so a stacked mobile cell has exactly two grid items:
                // the ::before label and this span, however much inline formatting it holds.
                cloneElement(td, headers[i] ? { 'data-label': headers[i] } : {}, <span className="cell">{td.props.children}</span>),
              ),
            ),
          ),
        ),
  )

  return (
    <div
      className="tablewrap"
      tabIndex={0}
      role="region"
      aria-label={headers.length ? `Table: ${headers.join(', ')}` : 'Table'}
    >
      <table {...props}>{labelled}</table>
    </div>
  )
}
