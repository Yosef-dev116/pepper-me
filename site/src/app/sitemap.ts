import type { MetadataRoute } from 'next'
import { getArticles, lastUpdated } from '@/lib/articles'
import { SITE_URL } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getArticles()
  const pages: MetadataRoute.Sitemap = ['', '/skills/pepper-me', '/skills/pepper-me-init', '/changelog'].map((p) => ({
    url: `${SITE_URL}${p}`,
  }))
  if (articles.length === 0) return pages
  return [
    ...pages,
    { url: `${SITE_URL}/articles`, lastModified: lastUpdated(articles[0]) },
    ...articles.map((a) => ({ url: `${SITE_URL}/articles/${a.slug}`, lastModified: lastUpdated(a) })),
  ]
}
