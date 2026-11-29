import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { type Article, AUTHOR, DISCLOSURE, formatDate, getArticle, getArticles, lastUpdated } from '@/lib/articles'
import { SITE_URL } from '@/lib/site'

// One optional catch-all serves /articles (no slug) and /articles/<slug>. With
// output: export, a plain [slug] route can't build while no article exists yet.
type Props = { params: Promise<{ slug?: string[] }> }

export const dynamicParams = false

export function generateStaticParams() {
  return [{ slug: [] }, ...getArticles().map((a) => ({ slug: [a.slug] }))]
}

async function resolve(params: Props['params']): Promise<{ index: true } | { index: false; article: Article }> {
  const slug = (await params).slug
  if (!slug || slug.length === 0) return { index: true }
  const article = slug.length === 1 ? getArticle(slug[0]) : undefined
  if (!article) notFound()
  return { index: false, article }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await resolve(params)
  if (r.index) {
    return {
      title: 'Articles',
      description: 'Articles on giving AI agents the context they need: briefs, context files, skills and kickoffs.',
      alternates: { canonical: '/articles', types: { 'application/rss+xml': '/articles/rss.xml' } },
      // An empty index has nothing worth indexing.
      robots: getArticles().length === 0 ? { index: false } : undefined,
    }
  }
  const { article } = r
  const path = `/articles/${article.slug}`
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: path, types: { 'application/rss+xml': '/articles/rss.xml' } },
    authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
    // Next replaces the parent openGraph object, so restate siteName and the image.
    openGraph: {
      type: 'article',
      siteName: 'Pepper Me',
      images: ['/opengraph-image'],
      url: path,
      title: article.title,
      description: article.description,
      publishedTime: article.date,
      modifiedTime: lastUpdated(article),
      authors: [AUTHOR.name],
    },
  }
}

function jsonLd(article: Article) {
  const url = `${SITE_URL}/articles/${article.slug}`
  const graph: object[] = [
    {
      '@type': 'Article',
      headline: article.title,
      description: article.description,
      datePublished: article.date,
      dateModified: lastUpdated(article),
      mainEntityOfPage: url,
      url,
      author: {
        '@type': 'Person',
        name: AUTHOR.name,
        url: AUTHOR.url,
        affiliation: { '@type': 'Organization', name: AUTHOR.org, url: AUTHOR.url },
      },
      publisher: { '@type': 'Organization', name: 'Pepper Me', url: SITE_URL },
    },
  ]
  if (article.faq?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: article.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    })
  }
  // Escape "<" so article text can never close the script tag.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

function Index() {
  const articles = getArticles()
  return (
    <div className="page doc">
      <h1>Articles</h1>
      <p className="lede">How to give AI agents the context they need to do their best work.</p>
      {articles.length === 0 ? (
        <p className="fine">The first articles are on the way.</p>
      ) : (
        <ul className="grid articles">
          {articles.map((a) => (
            <li key={a.slug} className="panel">
              <h2>
                <Link href={`/articles/${a.slug}`}>{a.title}</Link>
              </h2>
              <p>{a.description}</p>
              <p className="meta fine">
                <time dateTime={lastUpdated(a)}>{formatDate(lastUpdated(a))}</time>
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default async function ArticlesPage({ params }: Props) {
  const r = await resolve(params)
  if (r.index) return <Index />
  const { article } = r
  const { default: Body } = await article.body()
  const updated = lastUpdated(article)

  return (
    <article className="page doc article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(article) }} />
      <header>
        <h1>{article.title}</h1>
        <p className="lede">{article.description}</p>
        <p className="byline fine">
          By {AUTHOR.name}, <a href={AUTHOR.url}>{AUTHOR.org}</a> · Last updated{' '}
          <time dateTime={updated}>{formatDate(updated)}</time>
          {updated !== article.date && (
            <>
              {' '}
              · First published <time dateTime={article.date}>{formatDate(article.date)}</time>
            </>
          )}
        </p>
      </header>
      <div className="prose">
        <Body />
      </div>
      <p className="disclosure fine">{DISCLOSURE}</p>
    </article>
  )
}
