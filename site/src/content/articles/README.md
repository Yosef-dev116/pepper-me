# Articles

Each article is one `<slug>.mdx` file here, plus an entry in `src/lib/articles.ts`. The entry holds the title, description, dates, FAQ and a `body` loader: `() => import('@/content/articles/<slug>.mdx')`. The page renders the title, byline, dates and AI disclosure, so the MDX file holds only the body. Start it with the answer block, not an H1.

The writing standards and the AEO, GEO and SEO checklist are tracked in Linear (PEP-22).
