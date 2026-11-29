import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

export const dynamic = 'force-static'

// One wildcard allow rule, so search and AI search crawlers (OAI-SearchBot,
// Claude-SearchBot, PerplexityBot and the rest) can all read the site.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
