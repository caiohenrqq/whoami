# Changelog

## 3.0.0 (2026-11-29)

Software engineer at Celcoin, a calmer look and a proper repository.

- **New role:** Celcoin is the current position, and every job matches the latest CVs in English and Portuguese.
- **New CVs:** software engineer CVs in both languages. The old CV links redirect to them.
- **One source of truth:** all content lives in `src/data/profile.ts`, and both languages render from it. Years of experience, job durations and age are computed.
- **New sections:** `/impact` with count-up numbers, an experience timeline, and `/stack`.
- **Navbar:** sticky, with more room between links, an underline on the current section and a compact `EN | PT` switch. It's the same on every page.
- **Alignment and rhythm:** one container rule gives the navbar, headings and content the same edges at every width, and every section uses the same spacing.
- **Calmer look:** one accent colour, a slower and dimmer background, quiet text tags, `// comment` metadata, a block caret on the greeting and a small `↗` on external links.
- **SEO:** share image, `Person` and `ProfilePage` structured data, a sitemap with language alternates, and canonical URLs that match it.
- **Accessibility:** pinch zoom works again, a skip link, visible focus rings, and reduced motion is respected everywhere.
- **Fixes:** the Portuguese journey showed the English contact block; the mobile menu icon never switched to close; the cursor dot drifted while hovering links; the favicon broke on nested pages; short sections could stay invisible.
- **Repository:** README, changelog, MIT license for the code, and a CI build.

## 2.0.0 (2025-08-25)

- **Portuguese:** every page in Portuguese, with a language switch.
- **Journey:** the story of overcoming two cancers, with a photo gallery.
- **Navigation:** smooth transitions between pages and a mobile menu.
- **Insights:** Vercel Web Analytics and Speed Insights.
- **Fixes:** redirects and page routing on Vercel, and animations that stopped after visiting the journey.

## 1.0.0 (2025-08-19)

First release.

- **The portfolio:** about, experience, projects and contact.
- **Stack:** Astro, React, Tailwind CSS, GSAP and Lenis, deployed on Vercel.
