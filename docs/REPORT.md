# Redesign v2: report

Branch: `redesign-v2` (from `main` @ `32bfb73`). Not pushed and not deployed.
Start with [`AUDIT.md`](AUDIT.md): it lists every problem this work addresses.

---

## 1. Design direction and rationale

**Idea: "signal from noise."** Umang's work turns messy inputs (voice notes, handoffs, complaints, market data) into decisions. The site is built around that one idea, not a stack of trend effects.

- **Signature moment: the signal field.** It is a full-width Canvas 2D band under the hero. About 1,500 points start as noise and settle into three fitted curves, scattered with Gaussian residuals like real observations around a model. Moving the cursor through it adds noise back, a live "noise %" readout tracks the effect, and the field always settles again. It is the one memorable interactive element, and it says what the work is.
- **Editorial typography.** Instrument Serif for display text, Inter for body text, JetBrains Mono for labels and metadata. Big serif headlines with a single italic accent word, mono section indices ("03 / Skills") and hairline rules give a magazine rhythm without decoration.
- **Restrained palette.** Warm paper (`#f6f3ee`) and near-black ink, one indigo accent, and a true dark theme rather than an inverted copy. The accent is reserved for the thing that matters in each block.
- **Proof over adjectives.** Stats come only from the resume (40→100% recall, 1.3 s from 7.5 s, 4 placings, 2 papers). Skill groups link to the projects that use them instead of showing self-rated bars.

**Considered and rejected:**

| Option | Why not |
| --- | --- |
| Three.js / WebGL hero | About 150 KB for a 2D effect, plus GPU and battery cost on phones. Canvas 2D does it in about 8 KB of code. |
| GSAP, Lenis, Framer Motion | Scroll smoothing is scroll hijacking, which the brief rules out. CSS keyframes, scroll-driven animations and one IntersectionObserver cover everything with no dependency. |
| Custom cursor | Hurts usability and accessibility for no information gain. |
| Testimonials / client logos | None exist, so none are shown. Nothing invented. |
| HackerRank badges | Weak signal for the target roles. Kept off the page (see the audit). |

Research inputs (Dec 2026): Awwwards recent winners; Webflow, Netguru and Bubble 2026 trend pieces; Colorlib and Elementor developer-portfolio round-ups. What we took from them: editorial and kinetic type limited to the hero, CSS-driven scroll effects, scroll-jacking and stock AI imagery on the way out, projects first, and one memorable interaction.

## 2. Section by section

| Section | Before | After |
| --- | --- | --- |
| Nav | Static links | Auto-hiding header, sliding active-section pill, scroll progress bar, ⌘K palette, full-height mobile sheet |
| Hero | Gradient, generic copy | Kinetic serif headline, sharper one-liner, signal field, proof row from real numbers |
| Work | Cards; "Code" linked to the GitHub profile | Alternating case studies with visuals, plus a deep-linkable case-study sheet showing previously hidden architecture and lessons data. 12 projects now link to their real repositories (verified against the GitHub API). |
| About | Two text blocks | Portrait (4:5 WebP), "Currently" facts, journey / direction / principle, services |
| Skills | Tag cloud | Grouped toolkit with highlighted core tools and "Used in → project" evidence (whole-word matching, unit-tested) |
| Experience | Flat list | Newest-first timeline with impact lines and skill chips, plus a leadership grid |
| Awards | List | Placings grid (the win highlighted) and publication list |
| GitHub | None | New: live API data, language bar, recently pushed repos, skeleton / rate-limit / offline states |
| Contact | Links | Large closing statement with email, WhatsApp, copy, Calendly, phone and socials |

## 3. Architecture

- **Prerendering.** `vite build --ssr src/entry-server.tsx` renders the app to a string, and `scripts/prerender.mjs` injects it into `dist/index.html` (about 98 KB of real HTML) and preloads the two hero fonts. `main.tsx` hydrates when markup is present. Crawlers and no-JS visitors get the full page.
- **Hydration safety.** Render output never depends on the theme or on `window`. Theme icons switch through `dark:` classes, and the theme script in `<head>` sets `.dark` and `.js` before paint. Reveal animations only hide content under `.js`.
- **Routing without a router.** Case studies use `#project/<id>` read with `useSyncExternalStore`, so back/forward and shared links work with no dependency.
- **Dialogs.** Native `<dialog>` with `showModal()` provides the focus trap, Escape and inert background for free. `lib/dialog.ts` falls back to the `open` attribute where the modal API is missing.
- **GitHub data.** Unauthenticated REST (60 requests/hour per IP), fetched only when the section comes within 600 px of the viewport, cached in `sessionStorage` for 30 minutes. `summarize()` is pure and unit-tested (forks and archived repos excluded, profile-README repo skipped).
- **Signal field.** DPR capped at 2. Point count scales with width. The loop pauses off-screen (IntersectionObserver) and in hidden tabs. Colours re-read on theme change. Reduced motion draws a single settled frame.

## 4. Dependency changes

| Added | Why |
| --- | --- |
| `@fontsource/instrument-serif` | Self-hosted display face (replaces third-party font CDNs) |
| `@fontsource-variable/inter` | Self-hosted variable body face (previously loaded but never applied, see the audit) |
| `@fontsource-variable/jetbrains-mono` | Self-hosted variable mono face |

Nothing else was added. No animation, state or router libraries.

## 5. SEO

- Full prerendered HTML, one `h1`, ordered `h2` sections.
- Rewritten title and description.
- New 1200×630 `og-image.jpg` with `og:image` width, height and alt.
- JSON-LD `ProfilePage` + `Person`: removed the stale `worksFor`; added `alumniOf`, `knowsAbout`, `award` and `sameAs`.
- Canonical URL, sitemap `lastmod` updated, `apple-touch-icon`, and a new monogram favicon with a dark-mode variant.

## 6. Performance

Measured on the production build (`npm run preview`, local, desktop, warm cache):

| Metric | Value |
| --- | --- |
| First contentful paint | ~180 ms |
| Largest contentful paint | ~180 ms (hero headline) |
| Cumulative layout shift | 0.012 |
| JS (gzip) | 90.2 KB |
| CSS (gzip) | 13.0 KB |
| Requests on load | 6 + fonts |

These are local numbers, not field data. To measure properly once deployed:

```bash
npx lighthouse https://portfolio-umangjaiswal.vercel.app --view
```

Other measures:
- Fonts are self-hosted and the two hero fonts are preloaded.
- The portrait is served as 4:5 WebP at 480 and 800 px (24 KB and 48 KB, down from a 95 KB landscape JPEG that was preloaded and then cropped).
- The OG image is a JPEG.
- `vercel.json` adds immutable caching for hashed assets and a week of caching for images.

## 7. Accessibility (WCAG 2.2 AA)

- **Contrast**, computed: muted text 5.6:1 (light) / 7.4:1 (dark); accent text 6.3:1 / 7.7:1; button text on accent 7.0:1 / 7.7:1; WhatsApp button 7.5:1. Every pair passes AA.
- **Navigation:** skip link; visible focus styles; mobile menu closes on Escape.
- **Dialogs:** native focus trap. Focus returns to the trigger on close (checked in the browser).
- **Live regions:** an `aria-live` region announces copy-to-clipboard. The GitHub section uses `aria-busy`, and its errors use `role="alert"`.
- **Labels:** buttons and links that repeat visible text ("Read the case study", "Source", "Live site") carry screen-reader-only project names. External links announce "(opens in a new tab)". The h1 has the full sentence as its accessible name.
- **Motion:** `prefers-reduced-motion` turns off reveals, word animation, the ping dot and view transitions, and the signal field renders as a static frame. Nothing hijacks scrolling.
- **Hidden controls:** the WhatsApp button is `aria-hidden` and `tabIndex=-1` while hidden.

## 8. Testing

| Check | Result |
| --- | --- |
| `tsc -b` | pass |
| `eslint .` | pass |
| `vitest` | **18 / 18 pass** (3 files) |
| `npm run build` (with prerender) | pass |

Tests cover:
- every nav target exists exactly once;
- there is a single h1 with the correct name;
- featured case studies render;
- SSR renders without browser APIs;
- case studies open from the hash, show architecture, link the right repo, and close back to the page;
- unknown project ids are ignored;
- the GitHub section's loaded, rate-limited and offline states;
- project ids are unique;
- repo links are genuine;
- `summarize()` and `relativeTime()`;
- the whole-word skill-evidence matcher.

Manual browser checks:
- Breakpoints: 1440×900 (light and dark), 768×1024 tablet and 375×812 mobile, with no horizontal overflow.
- Interactions: the case-study sheet via click, palette and Escape; the palette's search and Enter; the mobile menu; the theme toggle.
- Production build: hydration attaches to the prerendered markup with no console errors.

Bugs found and fixed during QA:
- I had written "four placings in sixteen months" myself; the real span is ten months, so the copy now gives exact dates.
- The skill matcher could have credited "RAG" for "Cloud Storage".
- Accessible names of repeated buttons were identical.
- An empty cell appeared in the three-metric grid.
- GitHub stats wrapped to three lines on mobile.
- The mobile menu was partial-height.
- The About heading repeated a quote that appears just below it.

## 9. Remaining limitations

- **Lighthouse and axe** were not run in this environment. Run the command above after deploying.
- **Reduced motion** was verified by code review and CSS, not by emulating the media query in a browser.
- **GitHub API**: unauthenticated, so heavy users on a shared IP can hit the 60 requests/hour limit. They see a clear message and a link to GitHub. A token would need a serverless proxy.
- **Case-study visuals** exist for the five featured projects. Sentinel and Melody Wings show measured results; the CoalMind visual is labelled "Illustrative" and the Supply-Chain one "Example request", because they are mock-ups, not screenshots.
- **Project content** was refreshed from the GitHub READMEs on 21 Dec 2026 (Sentinel SOC, Supply-Chain Copilot, CoalMind, MW StockMarket Analytics, AgriLens, PrepVise, YouTube MCP Server; MedRelay corrected to the 12 agents its README documents).
- **Content still needed from Umang:** real screenshots or short clips for featured projects, a live URL for any deployed demo, and any testimonial he can attribute by name.
