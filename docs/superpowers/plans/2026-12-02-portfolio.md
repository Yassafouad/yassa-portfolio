# Portfolio v2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy Yassa Fouad's new English portfolio: one conversion-focused home page plus statically generated case-study pages.

**Architecture:** Next.js App Router, fully static (SSG). All content lives in typed TS modules under `src/content`, read through helpers in `src/lib/projects.ts`. Each home section is one server component in `src/components/sections`. Only the services audience switch and the reveal wrapper are client components.

**Tech Stack:** Next.js (latest, App Router, TypeScript), Tailwind CSS v4, `geist` + `next/font/google` (Bricolage Grotesque), Vitest + @testing-library/react + jsdom, Playwright, Vercel.

**Spec:** `docs/superpowers/specs/2026-12-02-portfolio-design.md`

## Global Constraints

- Never include Dr Chemistry / ChemistryPlatform or its mobile app: no slug, title, text, image or stack mention matching `/chemistry/i`.
- All copy is English. Exact strings come from the spec's Sections list.
- No invented metrics, clients or testimonials. Proof strip = the 4 spec strings verbatim.
- Contact: email `yassayassa16@gmail.com`, WhatsApp `https://wa.me/201203160430`, LinkedIn `https://linkedin.com/in/yassa-fouad`, GitHub `https://github.com/Yassafouad`.
- Tokens (revised, see spec "Poster studio"): `--paper #ECEEE9`, `--ink #000000`, `--ultra #2A3BFF`, `--stone #5B615C`, `--rule #C8CCC4`, `--sky #DDE1FF`. Fonts: Bricolage Grotesque (display), Instrument Sans (body). No mono, no scroll-reveal (Task 7 `Reveal` is dropped; the hero load animation is CSS-only).
- No WebGL on the home page. Content visible without JS and under `prefers-reduced-motion`.
- Responsive from 360px. No horizontal scroll at any width ≥ 360px.
- External links: `target="_blank" rel="noopener noreferrer"`.
- This Next.js version may differ from training data: read `node_modules/next/dist/docs/` before using any Next API, and follow the deprecation notices.

## Review Focus

1. **JS disabled / reduced motion**: reveal animations must never leave content at `opacity: 0`. Expect all section headings visible. Test in Task 7.
2. **Unknown case-study slug** (`/work/does-not-exist`): expect a 404 page, not a crash. Test in Task 8.
3. **Missing or broken project image**: expect a neutral placeholder with the project title, not a broken-image icon or layout shift. Test in Task 5.
4. **Narrow phones (360px) with long stack lists and titles**: expect wrapping, no horizontal overflow. Test in Task 10.
5. **Keyboard users**: expect every interactive element to be reachable by Tab with a visible focus ring, and the audience switch to work with arrow keys. Tests in Tasks 3 and 6.

---

### Task 1: Scaffold, tooling and design tokens

**Files:**
- Create: project via `create-next-app` in `C:\Users\GYMAUII\Desktop\portfolio` (keep existing `assets/` and `docs/`)
- Create: `vitest.config.mts`, `vitest.setup.ts`, `playwright.config.ts`, `tests/unit/smoke.test.tsx`
- Modify: `src/app/layout.tsx`, `src/app/globals.css`
- Move: `assets/yassa.webp`, `assets/yassa.png` → `public/images/yassa.webp`, `public/images/yassa.png`

**Interfaces:**
- Produces: CSS variables from Global Constraints. Tailwind theme colors `bg surface text muted line accent`. Font CSS variables `--font-display`, `--font-sans`, `--font-mono`. npm scripts `test` (vitest run), `test:e2e` (playwright test).

- [ ] **Step 1:** `git init`, then `npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm`. Install `geist`, dev deps `vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event @playwright/test`, then `npx playwright install chromium`.
- [ ] **Step 2: Write the failing test** `tests/unit/smoke.test.tsx`: render `RootLayout` children `<p>hi</p>` and assert `screen.getByText('hi')` is in the document, and that `<html lang="en">`.
- [ ] **Step 3:** Run `npm test`. Expected: FAIL (vitest config missing).
- [ ] **Step 4:** Add the vitest config (jsdom, react plugin, `@` alias, setup imports jest-dom). In `layout.tsx` set `lang="en"` and load the three fonts as CSS vars. In `globals.css` define the tokens under `@theme`, with `body { background: var(--bg); color: var(--text) }` and a global `:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px }`.
- [ ] **Step 5:** Run `npm test && npm run build`. Expected: PASS and the build succeeds.
- [ ] **Step 6:** Commit: `chore: scaffold next app with tokens and test tooling`.

### Task 2: Content layer

**Files:**
- Create: `src/content/types.ts`, `src/content/site.ts`, `src/content/projects.ts`, `src/content/services.ts`, `src/content/timeline.ts`, `src/lib/projects.ts`
- Test: `tests/unit/content.test.ts`

**Interfaces:**
- Produces:
  ```ts
  type Platform = 'Web' | 'Desktop' | 'Mobile' | '3D' | 'Game'
  type ProjectKind = 'case-study' | 'client' | 'lab'
  interface Project { slug: string; kind: ProjectKind; order: number; title: string; summary: string;
    role: string; year: number; platforms: Platform[]; stack: string[]; cover?: string; gallery?: string[];
    live?: string; repo?: string; client?: string; problem?: string; solution?: string; highlights?: string[]; note?: string }
  type Audience = 'clients' | 'companies' | 'partners'
  interface Service { title: string; blurb: string; audiences: Audience[] }
  interface TimelineItem { role: string; org: string; period: string }
  site: { name; role; location; email; phone; whatsapp; linkedin; github; cvUrl: '/cv.pdf'; showClientNames: boolean; proof: string[]; availability: string }
  getProjects(kind?: ProjectKind): Project[]   // sorted by order asc
  getProject(slug: string): Project | undefined
  getAllSlugs(): string[]                       // case-study + client only
  clientLabel(p: Project): string               // p.client if site.showClientNames else 'Saudi travel agency'
  ```
- Content: case studies `eg-tech`(1), `parallax-commerce`(2), `neocity`(3), `mg-cyberster`(4). Client `saudi-travel-campaigns`(1) with `client: 'MyHotels.SA & ATTC'` and `live: 'https://taashira.vercel.app'`. Its `highlights` list the 6 spec pages (Saudi Travel Guide, Discover Makkah, Disneyland Paris (English), Umrah VVIP, Learn Arabic in Makkah, Yas Island) plus the hub `https://myhotels-full-pages.vercel.app`. Lab: `estateverse`, `abyss`, `pocket-rush`, `desert-runner` (live `https://camel-game-one.vercel.app`), `admin-dashboard` (live `https://dashboard-lake-alpha-60.vercel.app`). Copy, facts and the `note` disclaimers (NeoCity simulated data, MG not official) come verbatim from the spec. Read the local READMEs under `C:\Users\GYMAUII\Desktop\{egtech,CommercePlatform,work\website,work\3dwebsite,work\3D,work\apyss,PocketRush_Godot_Starter}` to write `problem/solution/highlights`. Never read from or mention `ChemistryPlatform`, `dr chemistry` or `mobile`.

- [ ] **Step 1: Write the failing tests**:
  - `no_chemistry`: `JSON.stringify({projects: getProjects(), site})` does not match `/chemistry/i`.
  - `unique_slugs`: `new Set(slugs).size === slugs.length`.
  - `featured_order`: `getProjects('case-study').map(p=>p.slug)` equals `['eg-tech','parallax-commerce','neocity','mg-cyberster']`.
  - `proof_verbatim`: `site.proof` equals the 4 spec strings.
  - `client_label`: `clientLabel` returns `'MyHotels.SA & ATTC'` when the flag is true, and `'Saudi travel agency'` when it's false (use `vi.spyOn` or pass an override).
  - `get_unknown`: `getProject('nope')` is `undefined`.
  - `slugs_exclude_lab`: `getAllSlugs()` contains no lab slug.
- [ ] **Step 2:** Run `npm test tests/unit/content.test.ts`. Expected: FAIL (modules missing).
- [ ] **Step 3:** Implement the modules above.
- [ ] **Step 4:** Run the tests. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: typed content layer`.

### Task 3: Chrome — Nav, Footer, WhatsApp button, Button

**Files:**
- Create: `src/components/ui/Button.tsx`, `src/components/layout/Nav.tsx`, `src/components/layout/Footer.tsx`, `src/components/layout/WhatsAppFab.tsx`, `src/components/ui/ExternalLink.tsx`
- Modify: `src/app/layout.tsx` (render Nav, children, Footer, WhatsAppFab)
- Test: `tests/unit/chrome.test.tsx`

**Interfaces:**
- Produces: `Button({href, variant: 'primary'|'ghost', children, external?: boolean})` renders `<a>`. `ExternalLink({href, children, className?})` always sets the target and rel from Global Constraints.

- [ ] **Step 1: Write the failing tests**: Nav has links `Work`→`#work`, `Services`→`#services`, `About`→`#about`, `Contact`→`#contact`, and `Hire me`→`site.whatsapp`. The FAB has `aria-label="Chat on WhatsApp"` and the href `https://wa.me/201203160430`. Every external anchor in the Footer has `rel="noopener noreferrer"`. Tabbing with `userEvent.tab()` through the Nav focuses the logo and then the 5 links in order.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement. The Nav is sticky with a blurred `--bg` and a mobile menu (`<details>`, so it works without JS). The Footer shows `© {year} Yassa Fouad` and the social links.
- [ ] **Step 4:** Run. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: site chrome`.

### Task 4: Hero and Proof strip

**Files:**
- Create: `src/components/sections/Hero.tsx`, `src/components/sections/ProofStrip.tsx`
- Test: `tests/unit/hero.test.tsx`

**Interfaces:**
- Consumes: `site`, `Button`.

- [ ] **Step 1: Write the failing tests**: h1 text is exactly `I build fast, reliable products for the web, desktop and 3D.` The sub copy is verbatim from the spec. The badge reads `Available for new projects`. `Start a project` links to the WhatsApp URL, and `See my work` links to `#work`. The portrait `img` has alt `Portrait of Yassa Fouad`, src `/images/yassa.webp` and `priority` (eager). ProofStrip renders the 4 `site.proof` items as `<li>`.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement with `next/image` and explicit width/height 1066×1264. The headline uses `--font-display` with `clamp(2.75rem, 7vw, 6.5rem)`. On mobile the portrait sits under the text.
- [ ] **Step 4:** Run. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: hero and proof strip`.

### Task 5: Project cards, Selected Work and Client Work

**Files:**
- Create: `src/components/project/ProjectImage.tsx`, `src/components/project/ProjectCard.tsx`, `src/components/sections/SelectedWork.tsx`, `src/components/sections/ClientWork.tsx`
- Test: `tests/unit/work.test.tsx`

**Interfaces:**
- Consumes: `getProjects`, `clientLabel`, `Project`.
- Produces: `ProjectImage({src?: string, alt: string, title: string})` renders a placeholder `<div role="img" aria-label={alt}>` with the title when `src` is missing or `onError` fires (client component). `ProjectCard({project, size: 'lg'|'sm'})` links to `/work/{slug}`.

- [ ] **Step 1: Write the failing tests**: SelectedWork (`id="work"`) renders 4 cards in the featured order, each linking to `/work/<slug>`. Each card lists its platforms and its first 4 stack items. ClientWork renders the `clientLabel` text and a link to `/work/saudi-travel-campaigns`. ProjectImage with no `src` renders the placeholder with the title. ProjectImage after `fireEvent.error(img)` renders the placeholder.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement. The cards are big editorial rows: index number in mono, title, summary, chips. Hover changes the accent only (no layout shift).
- [ ] **Step 4:** Run. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: work sections`.

### Task 6: Services (audience switch) and Process

**Files:**
- Create: `src/components/sections/Services.tsx`, `src/components/sections/AudienceTabs.tsx` (client), `src/components/sections/Process.tsx`
- Test: `tests/unit/services.test.tsx`

**Interfaces:**
- Consumes: `services`, `Audience`.
- Produces: `AudienceTabs({services: Service[]})` implements the WAI-ARIA tabs pattern, with labels `For clients`, `For companies`, `For partners`.

- [ ] **Step 1: Write the failing tests**: the section has `id="services"`. By default `For clients` is selected and only services whose `audiences` include `clients` are shown. Clicking `For companies` filters to companies. With focus on the selected tab, `ArrowRight` moves selection to the next tab. Process renders 4 steps in order: `Discover`, `Design`, `Build`, `Launch & support`.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement. The server-rendered HTML shows all services (the no-JS fallback). The client component filters after hydration.
- [ ] **Step 4:** Run. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: services and process`.

### Task 7: Lab, About & community, Contact; compose the home page

**Files:**
- Create: `src/components/sections/Lab.tsx`, `src/components/sections/About.tsx`, `src/components/sections/ContactCta.tsx`, `src/components/ui/Reveal.tsx` (client)
- Modify: `src/app/page.tsx`
- Test: `tests/unit/home.test.tsx`, `tests/e2e/home.spec.ts`

**Interfaces:**
- Consumes: everything above, plus `timeline`.
- Produces: `Reveal({children})` adds a CSS class that animates in. The default (SSR/no JS) state is fully visible. The animation only applies when the `.js` class is on `<html>`, and it's disabled under `prefers-reduced-motion`.

- [ ] **Step 1: Write the failing tests**:
  - unit: the home page renders section ids in order `work, client-work, services, process, lab, about, contact`. About renders the 6 timeline items verbatim from the spec and a `Download CV` link to `/cv.pdf`. ContactCta heading is `Let's build something.` and it shows the email as a `mailto:` link.
  - e2e (`javaScriptEnabled: false` and `reducedMotion: 'reduce'` contexts): every `section h2` has computed opacity `1`.
- [ ] **Step 2:** Run `npm test` and `npm run test:e2e`. Expected: FAIL.
- [ ] **Step 3:** Implement and compose `page.tsx`.
- [ ] **Step 4:** Run both. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: complete home page`.

### Task 8: Case-study pages

**Files:**
- Create: `src/app/work/[slug]/page.tsx`, `src/app/not-found.tsx`
- Test: `tests/unit/case-study.test.tsx`, `tests/e2e/case-study.spec.ts`

**Interfaces:**
- Consumes: `getProject`, `getAllSlugs`, `ProjectImage`, `clientLabel`.
- Produces: `generateStaticParams()` returns `getAllSlugs()`. `generateMetadata` returns the title `"{title} — Yassa Fouad"`. The page calls `notFound()` for unknown slugs or lab slugs.

- [ ] **Step 1: Write the failing tests**:
  - unit: the `eg-tech` page renders `problem`, `solution`, each highlight as `<li>`, the stack chips, and a "Next project" link to `/work/parallax-commerce`. The last case study's next link wraps to the first. The `neocity` page shows its `note` disclaimer.
  - e2e: `/work/does-not-exist` returns status 404 and shows the text `Page not found` with a link home. `/work/estateverse` (lab) returns 404.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: case study pages`.

### Task 9: SEO, OG image, sitemap, robots

**Files:**
- Create: `src/app/opengraph-image.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/lib/url.ts`
- Modify: `src/app/layout.tsx` (default metadata)
- Test: `tests/unit/seo.test.ts`

**Interfaces:**
- Produces: `siteUrl(): string`, which reads `process.env.NEXT_PUBLIC_SITE_URL` and falls back to `'http://localhost:3000'`.

- [ ] **Step 1: Write the failing tests**: `sitemap()` contains `siteUrl()` + `/` and one entry per `getAllSlugs()` item, and no lab slugs. `robots()` allows `/` and points to the sitemap. Layout metadata has the title template `%s — Yassa Fouad`, the default title `Yassa Fouad — Full-Stack Developer`, and a description.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement. The OG image is 1200×630: name and role on `--bg`, accent bar.
- [ ] **Step 4:** Run. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: seo metadata`.

### Task 10: Real media, responsive and quality gate, deploy

**Files:**
- Create: `scripts/capture.mjs`, `public/images/work/*.webp`, `public/cv.pdf`, `tests/e2e/responsive.spec.ts`
- Modify: `src/content/projects.ts` (`cover`/`gallery` paths)

**Interfaces:**
- Produces: `node scripts/capture.mjs <url> <out.webp> [width=1440] [height=900]` uses Playwright to screenshot a URL to WebP.

- [ ] **Step 1: Write the failing test** `responsive.spec.ts`: at widths 360, 768 and 1440, on `/` and on every case-study slug, `document.documentElement.scrollWidth <= window.innerWidth`.
- [ ] **Step 2:** Run. Expected: FAIL on any overflow, or PASS if the layout already holds. Fix any overflow.
- [ ] **Step 3:** Capture covers. Live: taashira, makah2, disney2-nu, myhotels-full-pages, camel-game-one, dashboard-lake-alpha-60. Local: start each project's dev server (`work/website`, `work/3dwebsite`, `work/3D`, `work/apyss`, `CommercePlatform`) and capture `http://localhost:<port>`. EG TECH and Pocket Rush screenshots come from the user. Get `cv.pdf` from the user.
- [ ] **Step 4:** Run `npm run build && npx lighthouse` against `npm start` on mobile. Expected: Performance, Accessibility, Best Practices and SEO all ≥ 90.
- [ ] **Step 5:** Run `npm test && npm run test:e2e`. Expected: all PASS.
- [ ] **Step 6:** Commit `feat: real media and quality gate`. Deploying to Vercel is outward-facing, so ask the user first, then set `NEXT_PUBLIC_SITE_URL` to the production URL.
