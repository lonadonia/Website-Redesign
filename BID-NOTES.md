# Ellipsys website redesign — proposal notes

## Understanding of the goal

Ellipsys needs a polished corporate refresh that communicates legacy, regulation, stability, and modern access to financial markets without looking like a speculative trading funnel. The work should improve trust, hierarchy, conversion clarity, mobile usability, accessibility, and performance while remaining practical to maintain in WordPress.

The design direction is **Institutional legacy. Modern market access.** It retains recognisable Ellipsys equity—logo, deep financial-services tones, gold trust cues, FSC context, Zen platforms, account routes, and client service—while replacing template effects, fake ticker behavior, excessive motion, and generic trading imagery with a restrained editorial system.

## Proposed stack

- Current stable WordPress.
- Lightweight custom block theme with Gutenberg and `theme.json`.
- ACF Pro only where structured flexible fields materially improve editing.
- Semantic PHP templates, responsive CSS custom properties, and small vanilla JavaScript enhancements.
- Native responsive images and a host-appropriate caching layer.
- One SEO integration and one approved form solution, avoiding duplicate plugin functionality.

The supplied Next.js/TypeScript prototype is the approved visual and responsive reference; it is not represented as the finished WordPress installation.

## Main deliverables

- Discovery and content/regulatory audit.
- Approved responsive design system for color, typography, spacing, controls, forms, cards, imagery, and inner-page patterns.
- Complete homepage implementation.
- Representative About page implementation.
- Accessible desktop dropdown and mobile navigation.
- Account, platform, market, testimonial, contact, risk, and footer modules.
- WordPress template/block mapping and editable-content plan.
- Responsive browser QA, HTML validation, Lighthouse optimization, and launch-readiness review.
- Vercel-compatible coded preview and GitHub source repository.

## Estimated timeline

Allow approximately **7–10 business days**, subject to consolidated client feedback, legal review, and content readiness:

1. Day 1: discovery, source review, factual/content inventory.
2. Days 2–3: design direction, homepage and inner-page approval.
3. Days 4–6: custom WordPress theme and reusable block implementation.
4. Days 7–8: content population, responsive refinement, form and navigation integration.
5. Days 9–10: cross-browser QA, performance/accessibility work, client review fixes, and launch preparation.

## Testing and performance approach

The coded preview is statically rendered, uses local fonts/assets, avoids third-party scripts and animation libraries, and progressively enhances only essential interactions. QA covers Chrome/Chromium, Firefox, Safari/WebKit, mobile Chromium, keyboard operation, forms, routes, console errors, image loading, horizontal overflow, linting, type checking, HTML validation, dependency audit, and mobile/desktop Lighthouse profiling. The final measured preview scores 100 in all four Lighthouse categories on both implemented pages and profiles.

## Portfolio

[INSERT REAL CORPORATE PORTFOLIO URL]
