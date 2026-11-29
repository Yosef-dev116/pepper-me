import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { type Article, AUTHOR, DISCLOSURE, formatDate, getArticle, getArticles, lastUpdated } from '@/lib/articles'
import { EVENTS } from '@/lib/events'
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
      image: `${SITE_URL}/opengraph-image`,
      author: {
        '@type': 'Person',
        name: AUTHOR.name,
        url: AUTHOR.url,
        affiliation: { '@type': 'Organization', name: AUTHOR.org, url: AUTHOR.url },
      },
      publisher: { '@type': 'Organization', name: 'Pepper Me', url: SITE_URL, logo: `${SITE_URL}/icon.svg` },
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

function Dates({ article }: { article: Article }) {
  const updated = lastUpdated(article)
  return (
    <>
      <span>
        <time dateTime={article.date}>{formatDate(article.date, 'short')}</time>
      </span>
      {updated !== article.date && (
        <span>
          Updated <time dateTime={updated}>{formatDate(updated, 'short')}</time>
        </span>
      )}
    </>
  )
}

function ArticleCards({ articles, level }: { articles: Article[]; level: 'h2' | 'h3' }) {
  const H = level
  return (
    <ul className="grid articles">
      {articles.map((a) => (
        <li key={a.slug} className="panel">
          <H>
            <Link href={`/articles/${a.slug}`}>{a.title}</Link>
          </H>
          <p>{a.description}</p>
          <p className="meta fine">
            <Dates article={a} />
          </p>
          {/* The whole card is the link (the title's ::after), so this is a visual cue only. */}
          <span className="act" aria-hidden="true">
            Read
          </span>
        </li>
      ))}
    </ul>
  )
}

function Index() {
  const articles = getArticles()
  return (
    <div className="page doc articles-index">
      <h1>Articles</h1>
      <p className="lede">How to give AI agents the context they need to do their best work.</p>
      {articles.length === 0 ? (
        <p className="fine">The first articles are on the way.</p>
      ) : (
        <>
          <ArticleCards articles={articles} level="h2" />
          <p className="fine feed">
            <a href="/articles/rss.xml">RSS feed</a>
          </p>
        </>
      )}
    </div>
  )
}

function ArticleEnd({ current }: { current: Article }) {
  const more = getArticles()
    .filter((a) => a.slug !== current.slug)
    .slice(0, 2)
  const skill = current.skill ?? 'pepper-me'
  const all = <Link href="/articles">All articles</Link>
  return (
    <footer className="article-end">
      <p className="disclosure fine">{DISCLOSURE}</p>
      <nav className="next" aria-label="Next steps">
        <a className="go" href="/#install" data-track={EVENTS.articleInstall}>
          Install Pepper Me
        </a>
        <Link href={`/skills/${skill}`}>How {skill} works</Link>
        {more.length === 0 && all}
      </nav>
      {more.length > 0 && (
        <section aria-labelledby="h-more">
          <h2 id="h-more">More articles</h2>
          <ArticleCards articles={more} level="h3" />
          <p className="next">{all}</p>
        </section>
      )}
    </footer>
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
      <ArticleEnd current={article} />
    </article>
  )
}
