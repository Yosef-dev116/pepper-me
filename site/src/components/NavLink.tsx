'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Header link that marks itself as the current page, including child routes
// (/articles/<slug> marks Articles).
export function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const path = usePathname()
  const current = !href.includes('#') && (path === href || (href !== '/' && path.startsWith(`${href}/`)))
  return (
    <Link href={href} aria-current={current ? 'page' : undefined}>
      {children}
    </Link>
  )
}
