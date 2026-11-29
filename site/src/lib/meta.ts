import type { Metadata } from 'next'

// Per-page metadata with a canonical URL and matching Open Graph tags.
// Child openGraph replaces the root one, so every page sets its own.
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: 'Pepper Me',
      title: `${title} | Pepper Me`,
      description,
      url: path,
      // A child openGraph drops the root share card, so name it again.
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Pepper Me: agents get the one-line task. Pepper Me gives them the kickoff meeting.' }],
    },
  }
}
