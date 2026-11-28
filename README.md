# Su Shwe Sin Win — Portfolio

A Next.js App Router portfolio built around the concept **Engineered, thoughtfully**: ink and ivory, restrained copper accents, editorial typography, and purposeful 3D.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:3000`. Production builds use `npm run build` and `npm run start`.

Persistent Turbopack development caching is disabled in `next.config.ts` because the local disk was repeatedly filling up. Re-enable `experimental.turbopackFileSystemCacheForDev` after freeing sufficient disk space. Cold development starts may be slower; the portfolio content and production behavior are unchanged.

## Architecture

```text
app/
  page.tsx                    Section composition
  layout.tsx                  Fonts, SEO, social preview, existing PWA setup
  projects/[slug]/page.tsx     Statically generated project case studies
  sitemap.ts                  Homepage and case-study URLs
components/
  portfolio-nav.tsx           Existing navigation and contact drawer
  portfolio/
    Hero.tsx                  Editorial hero, lanyard card and CTAs
    About.tsx                 Career-transition narrative
    Skills.tsx                Accessible category controls and technology lists
    Projects.tsx              Featured work and case-study links
    Experience.tsx            Verified career timeline and education
    Contact.tsx               Accessible email-draft form
    Reveal.tsx                GSAP/ScrollTrigger progressive reveals
    SceneSupport.tsx          Shared visibility, motion and error handling
    HeroSculpture.tsx          Lazy sculpture host and static fallback
    ProjectDevice.tsx         Lazy device host and HTML screenshot fallback
    scenes/                   React Three Fiber scene logic only
lib/
  portfolio-data.ts           Existing roles, dates, education and project sources
  project-cases.ts            Case-study copy and links derived from those sources
  portfolio-skills.ts        Categorized technology names
  contact.ts                 Encoded mailto draft builder
public/
  hero-sculpture.webp         Local static sculpture
  project-previews/          Optimized 1280×720 screenshots
  portfolio-og.webp           1200×630 social preview
```

The homepage displays the editorial hero with the original draggable lanyard card on the right, followed by About, Tech Arsenal, Selected Work, Experience, and Contact. The metallic sculpture components remain available for reuse.

## Motion and rendering

- Three.js, React Three Fiber and Drei power the selectable skill objects and project laptops. The hero card uses its existing SVG rope and HTML faces.
- Scenes load dynamically on mobile and desktop when reduced motion is off and the scene enters view. Mobile and coarse-pointer devices render at a pixel ratio of 1; desktop rendering is capped at 1.5.
- A single shared visibility hook pauses rendering outside the viewport and when the document is hidden.
- Reduced-motion and unsupported-WebGL environments retain static HTML/image presentations. All navigation and skill selection work independently of WebGL.
- Scenes use local textures, bounded geometry, no real-time shadow passes, and no downloaded HDR environments.
- GSAP and ScrollTrigger provide progressive section reveals. The hero retains its opening animation and lanyard physics without an additional scroll offset. Scrolling remains native.

## Content and contact

Keep employment facts in `lib/portfolio-data.ts` and edit the curated case studies in `lib/project-cases.ts`. No impact metrics or unlisted professional projects have been invented. Operations is described only at the level supplied in the brief.

The contact form validates input and opens an email draft. It does **not** deliver a message or store submissions. Sending requires an email application. A direct email link is always available. The form has a native mailto fallback when JavaScript is disabled.

The canonical domain in `app/layout.tsx` and `app/sitemap.ts` is the existing `https://ssswdev-portfolio.vercel.app`; update both if hosting changes.

## Assets and verification

```sh
node scripts/render-hero-sculpture.mjs       # Rebuild static sculpture and social image
node scripts/optimize-project-previews.mjs   # Rebuild optimized project screenshots
node --test tests/portfolio-hero.test.mjs tests/portfolio-site.test.mjs
npx eslint components/portfolio app/page.tsx app/layout.tsx app/sitemap.ts 'app/projects/[slug]/page.tsx' lib/contact.ts lib/project-cases.ts lib/portfolio-skills.ts
npm run build
```

The asset scripts assert image dimensions and size budgets. Server-rendering tests cover the main sections, no-WebGL content, résumé download, encoded email drafts, case-study routes, 404 behavior and sitemap coverage. Browser interaction and visual QA require an available browser connection.
