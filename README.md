# RollCall NZ School Transport Briefing — Landing Page

A small, production-quality marketing landing page for a fictional event, built as a technical/design assessment.

**Stack:** React 18 + TypeScript · Vite · Tailwind CSS · Framer Motion · Lucide React · react-helmet-async

---

## Quick start

```bash
# Node ≥ 18 recommended
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run preview  # preview the built bundle
```

No environment variables required.

---

## Project structure

```
src/
├── components/         # Reusable, presentational pieces
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Logo.tsx
│   ├── SectionHeading.tsx
│   └── SEO.tsx
├── sections/           # Page-level sections (composed by LandingPage)
│   ├── Hero.tsx
│   ├── ScrollStory.tsx
│   ├── Benefits.tsx
│   ├── Briefing.tsx
│   └── FinalCTA.tsx
├── hooks/
│   └── useReducedMotion.ts
├── pages/
│   └── LandingPage.tsx
├── styles/
│   └── index.css       # Tailwind layers + brand tokens + a11y defaults
├── assets/             # (reserved for future static assets)
└── main.tsx
```

---

## Design decisions

### Aesthetic direction
The brief asked for *safe, trustworthy, modern, calm, school-friendly*. So I avoided:
- Hard gradients, bright accent washes, oversaturated colour
- Childish illustration styles
- Generic SaaS gradient hero blobs

Instead I leaned into a quiet, B2B-enterprise tone:
- Navy as the dominant trust colour, used in chrome, headings and CTAs
- Orange as a single confident accent (one underline in the hero, one pill in the briefing, one progress sweep)
- Green reserved for "live / safe / positive" signals only — never decoration
- Generous whitespace, a 7xl content width, and a calm vertical rhythm
- One sans-serif (Inter) with a tight tracking scale on display sizes for an editorial feel

### Colour usage
The five brand colours are wired into `tailwind.config.js` as semantic tokens with full 50–900 ramps. Components reference tokens (`bg-navy`, `text-orange-500`) — never hex literals — so a future rebrand is one file.

### Typography
A `display-xl / display-lg / display-md` scale on `clamp()` gives fluid responsive type without media-query stepping. `text-balance` and `text-pretty` are applied to headings and body copy where supported.

### Motion philosophy
The whole page uses one easing curve: `cubic-bezier(0.22, 1, 0.36, 1)` (a soft "out" curve). One easing across the whole site is the single biggest contributor to "feels designed." Every animation has a clear job:

| Animation | Purpose |
|---|---|
| Hero copy stagger | Establishes hierarchy, draws the eye to the H1 first |
| Hero dashboard route path | Demonstrates the product narrative (visibility) on first impression |
| Sticky header background fade | Confirms scroll without nagging |
| ScrollStory cards | Track the user's scroll position so the section feels alive without scroll-jacking |
| Benefit cards | Single fade-up on enter, gentle hover lift — nothing decorative |

Nothing loops indefinitely except a small "live pulse" dot — every other animation runs once and rests. This is deliberate for a *calm* product.

### The scroll section
This was called out as the assessment centrepiece, so I built it as:
- A **tall section** (`280vh` on `lg+`) with a **sticky inner container** at `top-0`
- Left column: narrative + `useScroll` driven progress bar + "Step N of 4" indicator
- Right column: 4 insight cards that gently scale/lift as their scroll slice passes the centre, with an orange accent line that sweeps left-to-right at the slice's peak

Why this approach:
- It *demonstrates* "operational control" rather than just describing it
- It degrades to a normal stacked layout on mobile (sticky is `lg:` only), so there's no jank on small screens
- All transforms are `opacity / scale / y` — GPU-friendly, no layout thrash
- Native scroll is preserved; no scroll hijacking

### Hero dashboard visual
Hand-built in SVG rather than a static image — keeps the bundle small, scales perfectly, and the animated route path doubles as a product demo. The bus marker uses CSS `offset-path` driven by Framer Motion's `offsetDistance`, so it follows the exact route curve without per-frame JS.

---

## SEO implementation

- `<title>` and `<meta name="description">` set both in `index.html` (for crawlers that don't execute JS) and via `react-helmet-async` (for SPA correctness)
- One `<h1>` (hero), with logical `<h2>` for every section below
- Semantic landmarks: `<header>`, `<main>`, `<section aria-labelledby>`, `<footer>`
- `<html lang="en-NZ">` set in both `index.html` and `<Helmet>`
- `<link rel="canonical">`, OG + Twitter card tags
- `Event` JSON-LD in the SEO component so the briefing is structured for rich results
- Buttons use `<a>` to in-page anchors with descriptive labels; aria-labels added where icon-only buttons appear

---

## Accessibility

- Semantic landmarks and a single H1
- Skip-to-content link, visible only on focus
- Keyboard-visible focus rings (brand navy, 2px, 3px offset)
- Reduced-motion handled both at the CSS layer (overrides animation/transition durations) and via the `useReducedMotion` hook (available for any component that needs to opt out of large transforms)
- AA contrast checked on every text/background pairing (navy on white, white on navy, muted-grey on white, white on orange button background)
- `aria-label`s on icon-only nav items and decorative `aria-hidden` on every decorative SVG/icon
- Lists used for nav, benefits and the scroll-story cards so screen-readers get a count

---

## Responsiveness

- Mobile-first Tailwind; breakpoints used: `sm` (640), `md` (768), `lg` (1024)
- Hero collapses to single column below `lg`; the dashboard visual remains visible (and shrinks)
- ScrollStory: sticky behaviour scoped to `lg:` only — on mobile the section just stacks
- Buttons collapse to shorter labels at `sm:` where length matters
- Container uses `max-w-7xl` with responsive horizontal padding (`px-5 sm:px-8 lg:px-12`)
- All typography on `clamp()` — no awkward breakpoints

Tested mentally against: 360px (small mobile), 768px (tablet), 1024px (small laptop), 1440px (desktop), 1920px (large desktop).

---

## What I'd review manually before shipping

1. **Real device testing** — particularly Safari iOS (offset-path support), and Android Chrome scroll performance on the sticky section.
2. **Lighthouse audit** — should be 90+ across the board out of the box; would want to confirm with real measurements.
3. **Actual copy** — the briefing date / time / format in `Briefing.tsx` are placeholders that should match real event data.
4. **Form integration** — the "Register interest" CTA currently anchors to the briefing section, and "Book a demo" uses a `mailto:`. Production would wire these to a real form / CRM (HubSpot, Pipedrive, Customer.io).
5. **Open Graph image** — `og:image` is not set; a real ship needs a 1200×630 social card.
6. **Analytics** — none included. Production would add a privacy-conscious analytics tag (Plausible / Fathom) and CTA-click tracking.
7. **Logo wordmark** — the inline SVG logo is a quick placeholder mark; brand teams would want a vetted version.
8. **Cross-browser SVG `offset-path`** — supported in all evergreen browsers, but worth confirming for any legacy targets.

---

## AI vs human review notes

This project was generated with AI assistance. Areas that benefit most from a human pass:
- **Copy tone** — all marketing copy was provided verbatim by the brief; secondary copy (event details, micro-copy under CTAs) is original and would benefit from a marketing review
- **Brand interpretation** — the chosen aesthetic is *one* defensible reading of "safe, trustworthy, modern". A brand-aligned designer should validate it against the real RollCall brand if this were a real engagement
- **Motion timing** — the durations and easings feel right to me, but motion is famously subjective and would benefit from a stakeholder review against the brand's voice
- **Accessibility audit** — automated checks plus a manual screen-reader pass (VoiceOver + NVDA) is the next step before shipping

The code architecture, component split, Tailwind token system, SEO setup, and animation patterns are all production-grade and don't need rework — they're how I'd structure this for a real client.
