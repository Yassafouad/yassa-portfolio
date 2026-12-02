# Yassa Fouad — Portfolio v2 Design Spec

**Date:** 2026-12-02 · **Status:** approved content scope, design direction proposed

## Goal
A brand-new English portfolio that turns visitors into leads. Three audiences:
1. **Freelance clients** (businesses wanting a site/app) — want proof of real client work, speed, a clear way to start.
2. **Companies hiring** — want engineering depth (full-stack, desktop, 3D), a CV, GitHub.
3. **Project partners** (agencies, startups) — want range and a reliable process.

Nothing from the old site's design is reused. Its text is only a content source.

## Hard content rules
- **Never** include Dr Chemistry / ChemistryPlatform or its Flutter app, in any form (no name, screenshot, stack mention).
- English only.
- No invented numbers, clients or testimonials. Stats must be countable facts.
- EG TECH: may say "sold to and running in a real mobile-phone shop". No user/shop counts.

## Identity
- Name: Yassa Fouad · Role line: "Full-Stack Developer" · Location: Cairo, Egypt (works remotely, GCC & worldwide)
- Email: yassayassa16@gmail.com · Phone/WhatsApp: +20 120 316 0430 (`https://wa.me/201203160430`)
- LinkedIn: https://linkedin.com/in/yassa-fouad · GitHub: https://github.com/Yassafouad
- Portrait: `assets/yassa.webp` (transparent cutout, 1066×1264), fallback `assets/yassa.png`
- Education: Modern Academy, Faculty of Computer Science, class of 2026

## Sections (single long home page + case-study pages)
1. **Nav**: logo "YF", anchors Work · Services · About · Contact, primary button "Hire me".
2. **Hero**: headline `I build fast, reliable products for the web, desktop and 3D.` Sub: `Full-stack developer in Cairo, working with startups, agencies and businesses across the GCC and beyond.` Availability badge `Available for new projects`. CTAs: **Start a project** (WhatsApp) and **See my work** (#work). Portrait on the right.
3. **Proof strip** (facts only): `10+ shipped projects` · `2 Saudi travel brands served` · `4 years teaching & leading dev communities` · `Speaker — Cairo Dev Summit 2024`.
4. **Selected work** (case studies, in this order):
   - **EG TECH** — offline desktop POS & inventory for mobile shops (Electron, React, SQLite). Sold to a real shop. 17 reports, IMEI tracking, repairs, debts, backups.
   - **Parallax Commerce** (CommercePlatform) — storefront with Next.js, Supabase, Stripe.
   - **NeoCity** — interactive 3D smart-city digital twin (Next.js, React Three Fiber, GSAP). All data simulated.
   - **MG Cyberster Atelier** — real-time 3D car configurator (React 19, R3F, Drei, GSAP, Vite). Procedural design study, not an official MG asset.
5. **Client work**: one case study "Travel campaign pages for Saudi agencies" — MyHotels.SA & ATTC. Hero items: Saudi Travel Guide (taashira.vercel.app), Discover Makkah (makah2.vercel.app). Also: Disneyland Paris packages (English), Umrah VVIP, Learn Arabic in Makkah, Yas Island. Hub: myhotels-full-pages.vercel.app. Points: bilingual AR/EN, RTL/LTR, WhatsApp & booking conversion, static and fast.
6. **Services** with an audience switch (Clients / Companies / Partners). Offers: Landing pages & marketing sites · E-commerce · Dashboards & internal tools · Desktop apps · 3D & interactive web · Full-stack MVPs.
7. **Process**: Discover → Design → Build → Launch & support (one line each).
8. **Lab**: EstateVerse, Abyss, Pocket Rush (Godot), Desert Runner (camel-game-one.vercel.app), Admin Dashboard (dashboard-lake-alpha-60.vercel.app).
9. **About & community**: short bio + timeline: GDSC Web Instructor 2022–2024 · Enactus Web Instructor 2022–2023 · Enactus Head of Technical 2023–2024 · GDG Head of Technical 2025–2026 · Bootcamp mentor 2024–present · Speaker, Cairo Dev Summit 2024. Download CV button.
10. **Contact CTA + footer**: big "Let's build something." with WhatsApp, email and LinkedIn. Floating WhatsApp button on every page.

Case-study page `/work/[slug]`: title, one-line summary, role, year, platforms, stack, problem → solution → highlights, gallery, live/repo links, next-project link.

## Design update — "Night & gold" hero (2026-12-02, user feedback)
The user rejected the poster hero (giant name, ultramarine, felt empty). They chose: dark hero with lighting.
- Hero is dark (`--night #0B0D0C`) with a warm gold key light (`--gold #F2B33D`): rim light on the portrait, a breathing halo behind it, bottom of the portrait fading into the night.
- Headline: "I build ___ that businesses run on." The word rotates (web apps, desktop apps, online stores, 3D experiences) in pure CSS. Screen readers get the full sentence. Reduced motion shows the first word only.
- The name appears once, small: "Yassa Fouad, full-stack developer in Cairo".
- Chips beside the portrait link to EG TECH, NeoCity and MyHotels.SA & ATTC.
- Ultramarine is removed site-wide. Dark blocks (contact, next project) use night + gold. Accent text on paper uses `--gold-ink #8A5D00` for contrast. Placeholders use `--sand #E3DFD2`.

## Design direction — "Poster studio" (revised 2026-12-02, superseded for the hero and accent colour)
Revised from "Editorial dark": near-black with one orange accent and mono labels is the most common generated-portfolio look, and most dev portfolios are dark. This version is a light, poster-like page with one bold move.

- **The memorable thing:** the hero is a poster. "Yassa Fouad" is set enormous across the full width, and the cutout portrait stands *in front of* the letters on a solid ultramarine field. Everything else stays quiet and disciplined.
- **Palette:** Paper `#ECEEE9` (cool grey-green off-white, not cream) · Ink `#000000` · Ultramarine `#2A3BFF` (the signature, used for the hero field, the contact block and links) · Stone `#5B615C` (secondary text) · Rule `#C8CCC4` (dividers) · Sky `#DDE1FF` (ultramarine tint for selection/focus backgrounds).
- **Type:** **Bricolage Grotesque** for display (heavy, tight tracking, used big as a graphic element), **Instrument Sans** for body. No monospace, no all-caps labels, no single-word accent colouring.
- **Layout:** left-aligned on a 12-column grid. Work is an index of large full-bleed rows (image + text alternating), not a card grid. Numbering only where the content really is a sequence (Process, timeline).
- **Motion:** one orchestrated page-load in the hero (the name rises, then the portrait). Pure CSS, skipped under `prefers-reduced-motion`. No scroll fade-ins on sections. Hover changes link underline/colour only.
- No live WebGL on the home page (performance). 3D projects show screenshots.

## Non-functional
- Lighthouse mobile ≥ 90 for Performance, Accessibility, Best Practices and SEO.
- Per-page metadata, OG image, `sitemap.xml`, `robots.txt`.
- Responsive from 360px wide, no horizontal scroll.
- Deploy on Vercel.

## Open items (need the user)
- Client names: OK to show "MyHotels.SA" and "ATTC" by name? Default is yes (config flag `showClientNames`).
- Screenshots for EG TECH (Electron app) are captured manually by the user.
- Latest CV PDF.
- Later, separate plan: 2–3 new demo builds (e.g. SaaS landing + dashboard, restaurant/clinic booking).
