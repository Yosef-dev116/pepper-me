'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { EVENTS } from '@/lib/events'
import { REPO_URL } from '@/lib/site-urls'

const LINKS = [
  { href: '/#skills', label: 'Skills', match: '/skills' },
  { href: '/#install', label: 'Install' },
  { href: '/install/desktop', label: 'Desktop apps', match: '/install/desktop' },
  { href: '/install/personal-agents', label: 'Personal agents', match: '/install/personal-agents' },
  { href: '/articles', label: 'Articles', match: '/articles', articles: true },
  { href: '/changelog', label: 'Changelog', match: '/changelog' },
]

export function MainNav({ hasArticles = false }: { hasArticles?: boolean }) {
  const path = usePathname()
  return (
    <nav aria-label="Main">
      {LINKS.filter((l) => hasArticles || !l.articles).map((l) => (
        <Link key={l.href} href={l.href} aria-current={l.match && path.startsWith(l.match) ? 'page' : undefined}>
          {l.label}
        </Link>
      ))}
      <a href={REPO_URL} data-track={EVENTS.githubHeader}>
        GitHub
      </a>
    </nav>
  )
}
