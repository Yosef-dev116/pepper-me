# Share-card fonts

TrueType copies of Anton (400) and JetBrains Mono (500) from Google Fonts, both under the SIL Open Font License 1.1.
Only `src/app/opengraph-image.tsx` reads them, at build time. The site itself loads its fonts through `next/font`.
`ImageResponse` cannot read WOFF2, which is why these are TTF files.
