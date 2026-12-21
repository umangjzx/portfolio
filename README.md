# Umang Jaiswal — portfolio

Personal site of Umang Jaiswal, AI/ML engineer. Live at **https://portfolio-umangjaiswal.vercel.app**.

React 19 · TypeScript · Vite 8 · Tailwind CSS v4 · Canvas 2D · prerendered at build time · deployed on Vercel.

## What's on the page

| Section | Notes |
| --- | --- |
| Hero | Kinetic serif headline plus the **signal field**: a canvas of noisy points that settle into three fitted curves. Moving the cursor through it adds noise back. |
| Work | Four featured case studies and a full project index. Every project opens a deep-linkable case-study sheet (`/#project/<id>`) with problem, build, outcome, architecture, lessons and stack. |
| About | Story, current focus, and the services I offer. |
| Skills | Grouped toolkit. Each group links to the projects that actually use those tools; no self-rated percentages. |
| Experience | Timeline of work and education, then leadership. |
| Awards | Hackathon placings and publications. |
| GitHub | Live data from the GitHub REST API: repo count, languages, last push, recently pushed repos. Loading, rate-limit and offline states are handled. |
| Contact | Email, WhatsApp, copy-to-clipboard, Calendly, phone and socials. |

Also included: a ⌘K / Ctrl+K command palette, light and dark themes (with a View Transitions reveal), a floating WhatsApp button, and a scroll progress bar.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # vitest + Testing Library
npm run lint
npm run typecheck
npm run build      # typecheck → client build → SSR build → prerender into dist/index.html
npm run preview    # serve the production build at http://localhost:4173
```

## Editing content

All content lives in `src/data/` and is typed by `src/types.ts`:

- `profile.ts`: name, one-liner, story, links, availability
- `projects.ts`: projects and case-study fields (`problem`, `solution`, `impact`, `architecture`, `lessons`, `metrics`, `githubUrl`, `liveUrl`). Set `featured: true` to promote a project.
- `milestones.ts`: experience, education, leadership
- `recognition.ts`: awards and publications
- `skills.ts`: skill groups (`core` items are highlighted)
- `nav.ts`: header navigation

Add only facts you can back up. A test checks that every repository link points to `github.com/umangjzx`.

## How it's built

```
index.html                  theme + `js` flag set before first paint, meta / OG / JSON-LD
src/main.tsx                hydrateRoot when prerendered HTML exists, createRoot in dev
src/entry-server.tsx        renderToString for the build-time prerender
scripts/prerender.mjs       injects the HTML into dist/index.html and preloads the two hero fonts
src/App.tsx                 page shell
src/components/
  Header, Footer, CommandPalette, ProjectDialog, ProjectVisual, SignalField, ui
  sections/                 Hero, Work, About, Skills, Experience, Recognition, GitHubActivity, Contact
src/lib/
  hooks.ts                  theme, reveal, active section, magnetic hover, project hash routing
  github.ts                 GitHub API client, 30-min sessionStorage cache, pure summarize()
  dialog.ts                 <dialog> helpers with a fallback for environments without the modal API
  evidence.ts               whole-word skill to project matching
  links.ts, icons.tsx
```

More detail is in [`docs/REPORT.md`](docs/REPORT.md) (design rationale, architecture, performance, accessibility, SEO, testing) and [`docs/AUDIT.md`](docs/AUDIT.md) (the audit this redesign started from).
