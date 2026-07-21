# WordPress handoff

## Recommended production stack

Use the current stable WordPress release on a supported PHP version with a lightweight custom block theme. Use Gutenberg, `theme.json`, native navigation, semantic PHP template parts, and vanilla JavaScript. Add ACF Pro only if the editorial team genuinely needs flexible section assembly beyond native block patterns.

The Vercel project is a coded design prototype, not a finished WordPress installation. Its markup, tokens, responsive behavior, and content hierarchy are the implementation reference for the final theme.

## Prototype-to-theme mapping

| Prototype element | WordPress implementation |
| --- | --- |
| `app/layout.tsx` | `header.php`, `footer.php`, document metadata hooks, and global theme settings |
| `components/Header.tsx` | Header template part plus registered desktop/mobile menus |
| `components/Footer.tsx` | Footer, risk, jurisdiction, and policy-link template parts |
| `app/page.tsx` | `front-page.php` assembled from locked block patterns or ACF sections |
| `app/about/page.tsx` | `page-about.php` or a reusable inner-page template |
| `SectionHeading` | Reusable heading block/pattern with light/dark and alignment options |
| Account pathways | Repeater or curated block with account type, copy, and approved destination |
| Markets and services | Reusable service-list block linked to WordPress pages |
| Platform section | Platform block with logo, verified metadata, image, and CTA |
| Testimonials | Optional testimonial post type or controlled repeater; hidden when empty |
| Callback form | Server-backed, nonce-protected form or approved form plugin integration |
| `globals.css` tokens | `theme.json` settings plus theme CSS custom properties |
| `ellipsys-ui.js` | Enqueued, deferred theme script for navigation and simple enhancements |

## Editable content model

Create a small global “Ellipsys settings” model for the details that must remain consistent:

- FSC regulator name and licence number.
- Company number and approved registered-office address.
- Risk warning and jurisdictional restriction text, revision date, and policy URLs.
- Demo, live-account, fund-management, and client-login URLs.
- Contact email, telephone if approved, and social URLs.
- Header/footer CTA labels.
- Zen platform labels, verified technology/device statements, images, and destinations.

Homepage sections should expose heading, concise body copy, approved CTA label/URL, and media fields without allowing arbitrary layout controls. Prefer registered block patterns with constrained style variations. If ACF Flexible Content is used, limit it to the approved section library and keep spacing/color choices in the theme, not in editor fields.

Suggested content structures:

- Standard Pages for About, Compliance, Products, Resources, Contact, and policy content.
- Optional `service` or `market` post type only if editors need independent reuse and ordering.
- Optional `testimonial` post type with quote, person, role/company, approval status, and display order. Never show unapproved entries.
- Native menus for primary, utility, footer, policies, and account links.

## Forms, privacy, and compliance

The preview callback form never transmits data. In WordPress, select one reputable, maintained form solution only after the client confirms routing, retention, consent language, spam controls, and CRM/email requirements. Use server-side validation, nonces, explicit labels, accessible error summaries, privacy logging where required, and a truthful success state. Do not load marketing or CAPTCHA scripts site-wide when they are only needed on the form page.

Legal and regulatory copy must be treated as controlled content. Restrict editing permissions, retain revision history, and add an internal review step before changes go live. Do not calculate the “years served” claim automatically.

## Performance strategy

- Preserve server-rendered content and progressive enhancement; do not introduce a client-side page-builder runtime.
- Self-host the two required Poppins files and keep the system serif stack.
- Generate responsive AVIF/WebP derivatives through WordPress, with explicit dimensions and appropriate `sizes`.
- Preload only the logo or true LCP asset; lazy-load below-the-fold media.
- Inline the small critical token layer only if field testing proves useful; otherwise use one versioned theme stylesheet.
- Enqueue the navigation script with `defer` and only enqueue block assets where the block exists.
- Avoid third-party tickers, autoplay media, animation libraries, icon fonts, chat widgets, and global form scripts.
- Choose one host-compatible page-cache/object-cache setup after hosting is known. Do not stack multiple cache/minification plugins.
- Preserve Core Web Vitals monitoring after launch and retest when plugins or consent tools change.

## Useful plugin categories

Keep the dependency set intentionally small:

- One established SEO plugin, configured to use the theme’s title, canonical, Open Graph, sitemap, and schema hooks without duplicate output.
- ACF Pro only if native blocks/patterns cannot support the agreed editing workflow.
- One accessible form plugin if a small custom form endpoint is not appropriate.
- One host-recommended caching solution, selected after the production host is confirmed.
- A security/backup service only where the host does not already provide equivalent controls.

Avoid Elementor or another general-purpose page builder for this design, duplicate SEO/caching/security plugins, slider packages, ticker widgets, broad icon libraries, all-in-one animation suites, and plugins that inject assets on every page.

## Accessibility and QA parity

Retain the skip link, landmarks, one H1 per page, heading order, visible focus states, 44 px minimum touch targets, keyboard-operable menus, Escape behavior, native form labels, error relationships, reduced-motion rules, and non-rotating testimonials. Test the final theme on current Chrome, Firefox, Safari/WebKit, Edge, iOS, and Android, including zoom, keyboard-only operation, and screen-reader spot checks.

Before launch, repeat the repository’s route, interaction, console, responsive screenshot, HTML validation, and Lighthouse checks on the real WordPress host. Confirm that cookie consent, analytics, SEO, caching, and form plugins do not reduce any Lighthouse category below the agreed target.
