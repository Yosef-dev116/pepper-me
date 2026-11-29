# Articles

Each article is one `<slug>.mdx` file here, plus an entry in `src/lib/articles.ts`. The entry holds the title, description, dates, FAQ and a `body` loader: `() => import('@/content/articles/<slug>.mdx')`. The page renders the title, byline, dates and AI disclosure, so the MDX file holds only the body. Start it with the answer block, not an H1.

The writing standards and the AEO, GEO and SEO checklist are tracked in Linear (PEP-22).

## Writing conventions

- Show a You/Agent exchange with `<Exchange beats={[...]} />`, not a code block. It uses the same two voices as the home page transcript. Each beat follows the `Beat` type in `src/lib/skills.ts`.
- Tag commands to run as ```` ```sh ````. Only shell blocks get the red Copy button. Untagged blocks get a quiet Copy and no label.
- Tables pick their own phone layout. A table with 3 or fewer columns and sentence-length cells stacks into cards, headed by the first cell. Any other table scrolls sideways with its first column pinned. Keep header text short, because each header becomes a row label.
- Set `skill: 'pepper-me-init'` in the registry entry when the article is about project context. The end-of-article link then goes to that skill's page.
- Link the call to install as `/#install`. The page itself adds the closing block (disclosure, Install, more articles).
