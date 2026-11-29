// Articles on /articles. Each entry loads its body from src/content/articles/<slug>.mdx.
// Articles aren't about the open-source project, so PRODUCT.md's copy rules don't apply.
// Their claim rule: opinion can stand without a source. Stats and outside facts need a
// dated, linked source. Pepper Me facts trace to the repo. Nothing invented.

import type { ComponentType } from 'react'

export type FaqItem = { q: string; a: string }

export type Article = {
  slug: string
  title: string
  description: string
  // ISO dates, YYYY-MM-DD.
  date: string
  updated?: string
  // Mirror the article's FAQ section word for word. It becomes FAQPage structured data.
  faq?: FaqItem[]
  // Which skill page the article's end links to. Defaults to pepper-me.
  skill?: 'pepper-me' | 'pepper-me-init'
  // Static import path, e.g. () => import('@/content/articles/my-slug.mdx').
  body: () => Promise<{ default: ComponentType }>
}

export const AUTHOR = {
  name: 'Ron Myers',
  org: 'Optionality.vc',
  url: 'https://optionality.vc',
} as const

export const DISCLOSURE = 'Drafted with AI, edited and fact-checked by a person before posting.'

const ARTICLES: Article[] = []

// Fail the build on a bad registry entry instead of publishing "Invalid Date".
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/
for (const a of ARTICLES) {
  for (const d of [a.date, a.updated]) {
    if (d !== undefined && (!ISO_DATE.test(d) || Number.isNaN(Date.parse(`${d}T00:00:00Z`)))) {
      throw new Error(`Article "${a.slug}": bad date "${d}". Use YYYY-MM-DD.`)
    }
  }
}
if (new Set(ARTICLES.map((a) => a.slug)).size !== ARTICLES.length) {
  throw new Error('Duplicate article slug in lib/articles.ts')
}

export function getArticles(): Article[] {
  return [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date))
}

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug)
}

export function lastUpdated(a: Article): string {
  return a.updated ?? a.date
}

export function formatDate(iso: string, month: 'long' | 'short' = 'long'): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month,
    day: 'numeric',
    timeZone: 'UTC',
  })
}
