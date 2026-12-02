---
name: anti-ai-design
description: >-
  Use when designing, building, redesigning or reviewing a marketing page that
  must not look AI-generated, when the owner says a page looks AI'd, generic or
  templated, or when motion feels too fast or busy. Gives layout, type, color,
  imagery, motion-pacing and copy rules, a checklist, and a 1-10 'looks human'
  score to run beside clarity, trust, taste and differentiation.
---
# Anti-AI design

Use this skill as a floor and a reviewer, not a brand direction. It draws on public design work: impeccable, emilkowalski/skill, Nutlope/hallmark, and anthropics/skills frontend-design, plus X posts by Oren John, Emil Kowalski, Rauno Freiberg and Jhey. For typography numbers and the marketing-page pass, see the unslop skill in this repo.

## When to use it
- Building or redesigning any public page, hero, landing page or comparison page.
- Every taste check before the owner sees a page.
- The owner says "looks AI'd", "template", "generic", "too busy" or "too fast".
- Writing motion for a page or a code-built video.
- Not for dashboards or dense app screens.

## Rules

### Layout
- Size the hero to its copy, not the viewport. No 100vh atmosphere. The next section should peek in.
- Lean the layout left or right, with at most one centred moment per page.
- Give each section its own composition. Never use the stock order of hero, logos, 3 features, testimonial, CTA.
- No 3-up icon cards, no card-in-card, no side-stripe cards, no ghost cards (a border plus a wide shadow). Prefer ruled lists and unequal columns.
- Use the count the content has, not three of everything.
- The hero holds one sub, one CTA and one quiet line, and nothing else.

### Type
- Pick a display face for the subject, not Inter, Roboto or Poppins. Use one or two families in total.
- Use five sizes, set far apart. Headlines are about five words, two lines at most.
- No single italic, coloured or underlined word inside a headline.
- No eyebrows, no tracked all-caps labels, no mono micro-labels, no 01/02/03 unless it's a real sequence.

### Color
- The brand color is a spot (the CTA and one mark), under about 5% of any viewport.
- Use tinted neutrals, not pure #000 or #fff. Use tokens, not inline hex.
- Avoid today's defaults: cream plus terracotta, near-black plus neon, and violet gradients.
- No gradient text, no aurora blobs, no glows, no decorative glass.

### Imagery
- Use real photos of the client's world, object-led and editorial, then a real cropped product fragment at true size.
- If you generate images, make them object-led with no people, no text and no brands. Flag them as generated in your notes, because real photos beat them.
- Grain lives in the photo file, not in a page overlay.
- No fake dashboards made of grey bars, no redrawn browser chrome, no CSS phones, no AI-illustration look.
- Label sample UI with a plain caption ("Sample rows, not a real client"), never an "Example" pill or badge.

### Motion pacing
- Anything a click or hover triggers stays fast: press 100-160ms, hover 150-240ms, menus 150-250ms, dialogs 250-400ms.
- Anything that just plays gets slower and sparser. The bigger the element and the farther it travels, the longer it takes: about 300ms for small items, 900-1000ms for large blocks, 1200ms for full-bleed openings. Reveals rise 8-24px.
- Use ease-out with a long tail: cubic-bezier(0.23, 1, 0.32, 1) for UI and cubic-bezier(0.16, 1, 0.3, 1) for reveals. When motion feels off, add more ease before anything else.
- Fade in by section: the heading first, then the rest as one group. Within a group, stagger 40-60ms, 4 items at most. No word-by-word hero text.
- One orchestrated hero moment, settled by about 1.2s. Reveal once. Animate only transform, opacity and clip-path. No bounce, no loops, no parallax.
- Every motion has a prefers-reduced-motion fallback, and content shows with no JS.

### Copy tells
- Hemingway grade 8-9, with no em or en dashes.
- No unlock, supercharge, seamless, elevate, effortless, streamline or all-in-one.
- No "not just X, it's Y" and no tricolon headlines.
- The CTA names the action. Never "Get started" or "Learn more".
- No invented numbers, logos, stars or quotes. Leave a labelled gap and ask the owner.

## Foundations first (KOPP-UNSLOP-2026-12-02)

From @koppkev's "How to Unslop Any Website" (https://x.com/koppkev/status/2127741631298252907). Fix type, spacing, clutter and images before any motion. Full rule list and the read-only probe script live in the unslop skill in this repo, section "Marketing-site pass", at `skills/unslop/scripts/type-probe.mjs`.
- Hero title 72px at most. Body 18px on marketing pages (16px floor). Buttons 14px at least.
- Two font families in total (one for headings, one for body). Weights 400 or 500 for headings, 400 for body. No 700 headings.
- Headings upright. No italic serif mixed into a sans headline.
- Bigger type gets tighter letter spacing and line height (about 1.0 to 1.1 on large headings). Balance wrapped headings with `text-wrap: balance`.
- Card text and button text sit 1px smaller than the text around them.
- Effort order: typography, imagery, spacing, easing first. Then color, section transitions, micro-interactions, nav. Page transitions, text and intro animations come after. Scroll animation, smooth scroll and image reveals are low value. Custom cursor, WebGL and custom scrollbars are skipped.
- No preloader on a money site (it delays first paint). No dark mode unless the brand wants it and contrast is checked.
- Where Kev centers the hero, we still lean it left or right.

## Checklist
Run it on rendered screenshots at 1440px and 390px.
- [ ] The hero ends where its copy ends, and the next section shows on a 13" laptop.
- [ ] The hero has one headline, one sub, one CTA and one quiet line.
- [ ] Brand color covers under about 5% of the hero viewport.
- [ ] There are zero eyebrows, pills, mono labels, status dots and section numbers.
- [ ] There are no 3-up icon cards, card-in-card, side stripes or ghost cards.
- [ ] The display face isn't a default, and no headline has a single italic or coloured word.
- [ ] Every image is real, or a real product fragment with a plain caption.
- [ ] Hero title is 72px or less, body is 16 to 18px, two font families, no 700 headings, no italic in headings.
- [ ] There are no gradients, blobs, glows or page-wide grain.
- [ ] Every number traces to the owner or a dated source.
- [ ] A grep for en and em dashes on the copy returns nothing.
- [ ] The copy reads at grade 8-9.
- [ ] Motion has one hero moment, section fades, staggers under 300ms, UI under 250ms, no bounce, and a reduced-motion fallback.
- [ ] You watched the motion once at 0.25x speed to catch abrupt stops.
- [ ] When a pattern is banned, you swept every page and shared component for it, not only the screenshotted pages.

## How to score
A fresh reviewer model (never the designer) scores five axes from 1 to 10 on the rendered screenshots: clarity, trust, taste, differentiation and looks human. It writes one line of evidence per axis and names the single change that would raise the lowest score. Run cheap yes/no image checks first (is there a pill, an eyebrow, uniform cards, a blob?) to catch regressions before the slow review.

Looks human anchors:
- 1-2: A template, like a gradient hero, 3 icon cards, eyebrows, a fake dashboard and "Get started".
- 3-4: The tells are gone but nothing replaced them. It's clean and empty, and could be any business.
- 5-6: Mostly specific, but two or more tells remain.
- 7: One tell is left, or nothing on the page could only be this client.
- 8: No tells, with real imagery, calm motion, plain copy and one true detail from the client's world.
- 9: A designer would guess a person made it and could name the choice that makes it this client's.
- 10: Memorable. One bold, odd, true idea, carried with discipline everywhere else.

## Anti-jobs
- It doesn't pick the brand direction or replace the taste skill.
- It doesn't invent ratings, prices, metrics, logos or testimonials.
- It doesn't slow UI feedback in the name of calm.
- It doesn't spend on image generation, publish anything or touch ads without the owner's yes.
- It doesn't ship a page that only removed tells and added no idea.
