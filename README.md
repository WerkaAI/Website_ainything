# Ainything Website

Ainything turns AI chaos into structured product reality. This is the source code for the Ainything marketing website, built with Next.js App Router, TypeScript, Tailwind CSS, shadcn/Radix UI, and MDX.

## Documentation

- Central index: [docs/README.md](docs/README.md)
- Cleanup tracker: [docs/foundation/MEETING_12_REPO_CLEANUP.md](docs/foundation/MEETING_12_REPO_CLEANUP.md)
- Repo readiness gate: [docs/foundation/MEETING_13_REPO_READINESS_GATE.md](docs/foundation/MEETING_13_REPO_READINESS_GATE.md)
- Core team model: [docs/foundation/AINYTHING_CORE_TEAM.md](docs/foundation/AINYTHING_CORE_TEAM.md)

Kept by default:
- Architecture decisions: `docs/adr/**`
- Foundation/process docs: `docs/foundation/**`
- Security documentation: `docs/security/**`

## Requirements

- Node.js 20+

## Setup

```bash
npm install
cp .env.local.example .env.local
# Edit .env.local with your Ainything credentials
```

## Scripts

```bash
npm run dev          # start dev server
npm run build        # production build
npm run start        # run production server
npm run lint         # eslint
npm run typecheck    # typescript check
npm run browserslist:update  # optional, update caniuse db
npm run test:smoke    # smoke test for critical routes
npm run test:contact-form  # browser check for landing + /kontakt forms
npm run test:csp      # CSP lifecycle gate check
npm run test:boundary # CoreStarter vs PerProject boundary check
npm run security:inventory # security inventory snapshot
```

To analyze bundle sizes:

```bash
ANALYZE=true npm run build
```

## Content authoring

- Blog posts live in `content/blog/*.mdx` with frontmatter (`title`, `description`, `date`, `tags`, `cover`, `draft`)
- Tutorials live in `content/tutorials/*.mdx`; required fields are described in `content/tutorials/README.md`
- MDX headings are auto-linkable; mapping is in `mdx-components.tsx`

## Images

- Use `next/image`. Remote patterns allow `images.unsplash.com`.
- OG image available at `/og-image.jpg` (rewritten to a dynamic generator at `/opengraph-image`).

## SEO

- `metadataBase` uses `NEXT_PUBLIC_SITE_URL`
- `robots.txt` and `sitemap.xml` are generated under `/robots.txt` and `/sitemap.xml`

## CI

- GitHub Actions workflow runs typecheck, lint, tests, and build on PRs and pushes to `main`.

## Architecture

This project was spawned from the CoreStarter template per [ADR-0009](docs/adr/ADR-0009-project-spawning-strategy.md). Reusable improvements should be backported to the template repository.

## Repository hygiene

- Keep repository content minimal: source code, required assets, and key documentation only.
- Do not commit local artifacts (`.next/`, logs, temporary reports, local caches).
- Historical documentation with legacy references (from previous template clients) is preserved per [ADR-0007](docs/adr/ADR-0007-historical-docs-legacy-references-policy.md).

## Notes

- The OG image route uses Edge runtime.
- MDX content is sanitized via `rehype-sanitize` with a strict schema.
