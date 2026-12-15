# Portfolio audit — December 2026

Audit of `main` at `32bfb73` (the lean single-page rebuild), written before the `redesign-v2` work. Severity: **H** high, **M** medium, **L** low.

## 1. Architecture and stack

| Area | Finding | Sev |
|---|---|---|
| Framework | React 19 + Vite 8 + TypeScript + Tailwind v4. Fits a single-page portfolio, so migrating to Next.js is not justified: there is one route, no server data and no CMS. | — |
| Rendering | Client-only SPA. `<div id="root">` is empty until JS runs: crawlers that skip JS see nothing, and LCP waits on the JS bundle. | **H** |
| Folder structure | `src/data` (content), `src/components` (2 large files), `src/lib`. `Sections.tsx` holds 7 sections in ~350 lines, which is hard to maintain. | M |
| Dependencies | Lean (React, Tailwind, test tooling). No animation libraries. | — |
| Tests | One smoke test (3 cases). No coverage of data rules or interactive behaviour. | M |
| Deployment | Vercel, SPA rewrite to `/index.html`, immutable caching for `/assets`. | — |

## 2. Assets, fonts, SEO

| Area | Finding | Sev |
|---|---|---|
| Fonts | `index.html` still loads the **old site's** Fontshare (Clash Display, Satoshi) and a 7-weight Inter set, plus the new Google Fonts link: three font requests from two third-party origins. | **H** |
| Fonts | An inline `<style>` at the end of `<body>` sets `body { font-family: system-ui… }`, which overrides the stylesheet: **Inter is never applied.** | **H** |
| Images | `profile.jpg` is 1280×960 landscape (95 KB) shown as a ~360 px portrait crop. No modern format, no `srcset`, and it is preloaded even though it is not the LCP element. | M |
| OG image | `og-image.png` is byte-for-byte the profile photo (a JPEG with a `.png` name). Social previews show an uncropped selfie with no name or role. | **H** |
| Metadata | Title and description are fine. JSON-LD still says `worksFor: profitstory.ai` (the internship ended in Nov 2026). | M |
| Sitemap | `lastmod` is 2026-06-10. | L |
| Headings | One `h1`; sections use `h2`; cards use `h3`. Correct. | — |

## 3. Section by section

### Navigation and header
- Works on desktop and mobile, with a scroll-based active state. **M:** the active pill jumps between items rather than sliding, so there is no sense of position.
- **L:** the theme toggle swaps instantly with no transition.

### Hero
- Clear name, role, headline and proof strip. **H:** nothing in the first screen is memorable. It is a well-set page of text plus a photo card: competent, but indistinguishable from thousands of templates. The headline promise ("messy data → intelligent products") is told, never shown.
- **M:** the entrance relies on JS-driven `.reveal`, so the `h1` is invisible until hydration (LCP cost).

### About
- The pull quote works. **M:** the two paragraphs are generic ("I work the full stack of intelligence"), and the stated direction (MLOps, LLM engineering, RAG, automation) is missing.

### Skills
- Accurate, grouped from the resume, no fake percentages. **L:** visually it is a long run of chips; it doesn't show what the skills were *used for*.

### Experience
- Newest-first, with real metrics for ProfitStory.ai. **M:** there is no visual timeline; the education entry still reads "2023" with no end date (the course runs 2023–2028).

### Featured projects
- Four case studies with visuals. **H:** the depth stops at one card. `architecture` and `lessons` fields exist in the data but are never shown, so there is no way to read *how* something was built, which is what engineers look for.
- **M:** "Code" links for MedRelay, CivicPulse and Equity go to the GitHub **profile**, not a repository. They should be labelled honestly.

### Project index
- Scannable. **L:** the categories ("Web Design", "Analytics / BI") are inconsistent.

### Achievements
- Strong. **L:** no link between awards and the related projects.

### Education
- Only inside the Experience list. **L:** CGPA and duration are not shown next to it.

### Leadership
- A compact grid, appropriate weight. **L:** dates only, no one-line description.

### GitHub integration
- **H (missing):** none. The previous site used a third-party calendar widget. There is no live evidence of ongoing coding activity.

### Certifications
- Three HackerRank basics certificates on the resume. Deliberately **not** promoted: they are weaker than everything else on the page and would dilute it. Kept off.

### Testimonials
- None exist, so none are shown (no fabrication).

### Contact
- Email, WhatsApp, copy email, Calendly and phone. **L:** the copy-email confirmation is visual only (no live region for screen readers).

### Footer
- Minimal. **L:** no "back to top" link.

## 4. Accessibility

| Finding | Sev |
|---|---|
| Copy-email and theme changes are not announced to screen readers. | M |
| The command palette is `role="dialog"` but does not trap focus or restore it on close. | M |
| `--muted` on `--bg` is ~5.0:1 (passes AA). Dark mode `--muted` passes. | — |
| Reduced motion is respected for reveals; the hero ping animation still runs. | L |

## 5. Performance (estimated before measurement)

| Finding | Sev |
|---|---|
| ~80 KB gzipped JS. Good, but LCP still waits for it because nothing is server-rendered. | **H** |
| Three render-blocking or late font stylesheets from two third-party origins. | **H** |
| A 95 KB JPEG is preloaded; WebP at the displayed size would be ~25 KB. | M |

## 6. Priorities for redesign-v2

1. **Signature hero:** make "messy data → intelligent products" something you can *see and play with*. A lightweight interactive canvas, not a Three.js scene, because the effect is 2D and the cost of three.js (~150 KB gzipped) buys nothing here.
2. **Prerender** the page to static HTML at build time, then hydrate. This fixes SEO for non-JS crawlers and lets LCP paint without JS.
3. **Project case-study dialogs** that expose architecture, challenges and stack, deep-linkable by URL.
4. **Live GitHub section** from the public REST API, with caching, loading, error and rate-limit states. No fabricated numbers.
5. **Fonts:** self-host only the faces used; remove the old font stacks and the override.
6. **Images:** a portrait-cropped WebP with `srcset`, and a real 1200×630 OG card.
7. **Accessibility:** focus trap and restore for dialogs, live-region announcements, reduced-motion coverage.
8. **Content:** sharpen the About section around the stated direction (LLM engineering, RAG, MLOps, automation) using only facts already on the resume.
