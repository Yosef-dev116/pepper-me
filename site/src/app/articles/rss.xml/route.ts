import { AUTHOR, getArticles, lastUpdated } from '@/lib/articles'
import { SITE_URL } from '@/lib/site'

export const dynamic = 'force-static'

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export function GET() {
  const articles = getArticles()
  const items = articles
    .map((a) => {
      const url = `${SITE_URL}/articles/${a.slug}`
      return `    <item>
      <title>${esc(a.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(a.description)}</description>
      <pubDate>${new Date(`${a.date}T00:00:00Z`).toUTCString()}</pubDate>
      <dc:creator>${esc(`${AUTHOR.name}, ${AUTHOR.org}`)}</dc:creator>
    </item>`
    })
    .join('\n')
  const built = articles.length ? new Date(`${lastUpdated(articles[0])}T00:00:00Z`).toUTCString() : undefined

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Pepper Me articles</title>
    <link>${SITE_URL}/articles</link>
    <description>How to give AI agents the context they need to do their best work.</description>
    <language>en-us</language>
    <atom:link href="${SITE_URL}/articles/rss.xml" rel="self" type="application/rss+xml" />${built ? `\n    <lastBuildDate>${built}</lastBuildDate>` : ''}
${items}
  </channel>
</rss>
`
  return new Response(body, { headers: { 'content-type': 'application/rss+xml; charset=utf-8' } })
}
