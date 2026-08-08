# pongsakon.dev

Portfolio of **Pongsakon Chunchamfa** — Mobile & Web Developer.
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # eslint (react-compiler rules are enforced)
```

## Structure

```
src/
  app/                    routes — one page per nav item
    projects/[slug]/      generated case study per project
    api/contact/          form delivery endpoint
    opengraph-image.tsx   generated social card
    sitemap.ts robots.ts  SEO metadata routes
  components/
    layout/               navbar, footer, status bar, command palette, backdrop
    ui/                   terminal, scramble text, glow card, reveal, page header
    home/ experience/ projects/ skills/ contact/
  data/
    content.ts            ← all portfolio content lives here (bilingual)
    strings.ts            ← UI microcopy (bilingual)
  lib/                    language store, event bus, helpers
```

**Editing content never means touching a component.** Every fact — experience,
projects, skills, contact details — is a typed `{ en, th }` object in
`src/data/content.ts`. Add a project there and it appears in the grid, the
command palette, the sitemap and its own case-study route automatically.

## Design system

Dark-only, defined once as tokens in `src/app/globals.css`:

| Token | Use |
| --- | --- |
| `bg` `surface` `surface-2` | page, panels, raised panels |
| `line` `line-strong` | borders |
| `ink` `dim` `faint` | body text (all ≥ 4.5:1), decorative labels |
| `acid` `cyan` `magenta` `amber` | accent, links, errors, warnings |

Type: **Geist** for display, **Inter** for body, **JetBrains Mono** for labels and
code, **IBM Plex Sans Thai** backing every stack so Thai tone marks render
correctly instead of falling back to a system face.

Every animation is behind `prefers-reduced-motion` — one OS switch turns the
whole site calm.

## Interactions

- `⌘K` / `Ctrl+K` (or `/`) — command palette: navigate, copy email, open the CV,
  switch language
- Typing terminal in the hero, decrypt-on-reveal headings, pointer-tracking card
  glow, IDE-style status bar with a live Bangkok clock
- Konami code (`↑↑↓↓←→←→BA`) — matrix mode, `Esc` to exit

## Environment

Copy `.env.example` to `.env.local`:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | canonical origin for metadata, OG, sitemap |
| `RESEND_API_KEY` | contact form delivery — without it the API logs and returns success |
| `CONTACT_TO_EMAIL` | inbox for messages (defaults to the address in `content.ts`) |
| `CONTACT_FROM_EMAIL` | verified Resend sender |

The contact endpoint validates input, rejects bots with a honeypot field and a
submit-time trap, and rate-limits per IP. The limiter is in-process, so on
serverless it is a speed bump rather than a guarantee — move it to Redis if it
ever needs to be authoritative.
