# Sarika Care Packers & Movers (sarikacarepackersandmovers.in)

- Next.js site. Benchmark site: https://nehalogistics.com
- **Read `MEMORY.md` first in every session.** It is the master page pipeline: all 60 benchmark pages, their primary and secondary keywords, and the build status of each page.
- After building or changing a page, update that page's Status, the progress summary and the change log in `MEMORY.md`.
- Also add or update the page in `src/content/pages.ts` (`livePages`, with the `updated` date). That list drives `/sitemap.xml`, `/llms.txt` and `/llms-full.txt`; add the page's text to `buildLlmsFullTxt` in `src/content/llms.ts` too.
- Content must be fully unique to the Sarika Care brand. Never copy or paraphrase nehalogistics.com text.
- Logo: `Logo/IMG_2919.PNG` (red + black on white). Web versions: `public/brand/logo.png` (transparent) and `public/brand/logo-light.png` (for dark backgrounds).
- Design: match `design-reference/home-reference-wander.webp` (Outfit font, inset rounded panels, pill buttons, glass effects). Keep it premium and minimal. The logo red is an accent only: never flood a page with red or pink. Design tokens and rules are in MEMORY.md section 9A.
- Next.js 16 with Cache Components: read `AGENTS.md` and `node_modules/next/dist/docs/` before using unfamiliar APIs.
