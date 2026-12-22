# Abhijit Kumar — portfolio

A compact personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, next-themes, Motion, Lucide React, and Simple Icons. The homepage is a server component; the theme toggle is the only interactive client component.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`. Run `npm run lint`, `npm run typecheck`, and `npm run build` before deploying. Vercel can deploy the repository with the standard Next.js preset; no server secrets are required.

## Content and sources

- `public/abhijit-kumar-resume.pdf` is copied from the latest local resume (`Documents/abhijit_resume.pdf`, dated 22 December 2026).
- Project details in `src/data/projects.ts` and `src/content/projects/*.mdx` are based on the public READMEs of [Murphy](https://github.com/abhijit1859/Murphy), [Dispatch](https://github.com/abhijit1859/Dispatch-Distributed-Job-Execution-Engine), [Distributed Job Processing Platform](https://github.com/abhijit1859/Distributed-Job-Processing-Platform), and [isKribble](https://github.com/abhijit1859/isKribble).
- The short engineering notes in `src/content/notes/*.mdx` discuss mechanisms documented in those repositories. They use the Markdown subset of MDX and are rendered on the server.
- The contribution chart refreshes from GitHub every 12 hours. If GitHub is unavailable during a build, it displays a dated snapshot captured from the public profile on 22 December 2026.
- The avatar comes from the public GitHub profile. Replace it with a photograph in `src/app/page.tsx` when available.

Visual direction and the three browser review passes are documented in [DESIGN.md](DESIGN.md) and `docs/`.
