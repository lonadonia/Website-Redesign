# Ellipsys website redesign — discovery audit

Audit completed 21 July 2026. This document records the evidence used to guide the coded concept. The original extensionless `odl` file was not changed; its SHA-256 is `C233C7B815C701DADE0D026549ED287C2392CE0814BDBC87B259242B5732BD52`.

## Business and audience

Ellipsys Financial Markets presents itself as a Mauritius-regulated investment dealer providing access to currencies, commodities, CFDs, futures and indices through Zen-branded trading platforms. The primary audiences are prospective traders learning in a demo environment, experienced retail clients, corporate clients, and organisations evaluating fund-management, liquidity or white-label services. The conversion paths are a demo account, a live account, fund management, platform information and direct support.

Trust depends on restrained communication of continuity, regulation, ethical conduct, client-oriented service, technology and support. This is a high-risk financial service; the experience must make risk and jurisdictional information clear and must not imply guaranteed outcomes.

## Current website strengths

- A broad and established information architecture: About, products, platforms, trading information, resources, account opening, policies and contact.
- The demo, live-account and fund-management paths are prominent.
- FSC Mauritius regulation, licence number `C111010125`, company number `107134`, risk disclosure and jurisdictional restrictions are repeated across the site.
- Zen Pro, Zen Trader, segregated client accounts, personalised support, MAM, market research and a three-step account journey are supported by source content.
- The sitemap exposes 75 internal links and a substantial library of policy, product and resource pages.

## Current website weaknesses

- The homepage is visually dated and dominated by a saturated stock-market background, a third-party ticker, floating social buttons and an aggressive account drawer.
- Navigation is dense, uses small type and duplicates CTAs. Mobile layouts shrink content rather than recompose it deliberately.
- Full-page captures contain large empty regions because reveal/lazy-load behaviours do not consistently expose content. Several below-fold headings are effectively absent from the initial visual flow.
- Copy is repetitive and often grammatically weak. Some SEO text overstates claims, for example “best platform” and “award winning,” without supporting evidence.
- The current sitemap includes a `Global.html` 404, duplicate case-sensitive URLs, non-page assets, and pages without H1 elements.
- Accessibility concerns include placeholder-led forms, missing/weak alternative text, small controls, hover-oriented menus, moving carousels and low-contrast small print.
- The stack loads Bootstrap, jQuery, Swiper, animation, icon-font, tracking, chat and ticker dependencies. This increases render cost and fragility.
- Published facts conflict: the homepage/About/contact/footer use `CentrePoint, Lot 02, Floor 1, Trianon, Mauritius - 11324`, while the current sitemap footer uses `2nd Floor, C&R Court, 49 Labourdonnais Street, Port Louis, Mauritius`. The old structured-data address is different again. Client verification is required.

## Proposed redesign strengths

- The proposed WordPress build recognises the desired black, white and gold direction and retains the Ellipsys logo, FSC context, account routes and content hierarchy.
- Account pathways are more clearly separated, the footer handles legal content more deliberately, and the About page has a reusable inner-page hero.
- The proposed homepage contains the expected sections in its Elementor data: audiences, reasons to choose Ellipsys, platforms, testimonials, three steps and blogs.

## Proposed redesign weaknesses

- The homepage uses Hello Elementor, Elementor Pro, Header Footer Elementor, Contact Form 7 and a WhatsApp plugin. A single response contains about 313 KB of HTML, 39 stylesheets and 29 scripts before external widgets.
- Desktop, tablet and mobile captures still show very large empty bands. Important sections fail to appear consistently because of animation/lazy-load layout behaviour.
- The mobile testimonial carousel is clipped horizontally; the tablet header retains desktop-sized account controls; dense legal text becomes extremely small.
- The gold/black direction is valid, but stock imagery, repeated card styling and the glowing chart hero still feel closer to a retail trading template than a premium regulated institution.
- The proposed hero changes the claim to “Serving Traders for 15 years” and adds a “15 years of excellence” badge. No supplied evidence authorises that update.
- The page keeps unsupported phrases such as “award winning platforms” and includes a simulated live ticker despite the brief explicitly preferring no fake or unnecessary market data.
- The long footer, duplicate link groups and moving payment/testimonial rows create noise and increase cognitive load.

## Content and asset inventory

The `odl` ZIP contains 125 files (about 7.38 MB extracted): one captured homepage, 21 scripts, 10 stylesheets, 16 WebP images, 18 PNG images, one JPG, local Poppins font files, multiple icon-font families and captured third-party assets.

Usable brand assets:

- Ellipsys light and dark logo variants (`main-logo.png`, `logo-two.png`, `footer-logo.png`).
- FSC Mauritius mark (`fscm.png`).
- Zen Trader and Zen Pro marks.
- A transparent platform/device composition and several compressed market images.
- Locally captured Poppins Latin font files.

Assets not recommended for the new visual core:

- Generic global-landmarks collage, glowing market screens, redundant wave bitmaps, icon fonts, old social pixels, chat scripts and third-party ticker code.
- Stock imagery that implies excitement or trading-floor spectacle rather than governance and service.

Verified or source-supported factual content includes the FSC Mauritius licence number, company number, products, Zen platforms, client-oriented service, technology, personalised support, MAM, segregated accounts as described by the current site, market research, support, and the existing attributed testimonials. “14 years,” “since 2012,” all office addresses, 24/7 support, award claims, minimum-deposit claims and platform/device availability should be reconfirmed before production publication.

## Recommended redesign direction

Creative concept: **Institutional legacy. Modern market access.**

Use deep maritime navy rather than template black, FSC-derived antique gold rather than bright yellow, warm paper surfaces, sharp typographic hierarchy, quiet rules and an architectural market grid. Serif display typography introduces institutional heritage; a self-hosted contemporary sans serif keeps navigation, body copy and forms clear. Graphics are code-native and abstract—market structure without live prices or speculative hype.

The design should preserve the logo, gold trust cue, regulation, account pathways and Zen products while removing the ticker, autoplay/carousel behaviours, reveal-dependent layouts, redundant CTAs and oversized empty bands.

## Homepage structure

1. Regulatory utility bar with FSC licence, client login and contact.
2. Responsive header with structured menus and demo/live account actions.
3. Concise hero using the approved concept, two account CTAs and visible FSC context.
4. Trust rail for regulation, professional market access, client service and Zen platforms.
5. Editorial legacy/service introduction.
6. Clear pathways for new traders, retail/corporate clients and fund management.
7. Products and global market access without a fake price feed.
8. Zen Trader and Zen Pro platform section.
9. Evidence-based reasons to choose Ellipsys.
10. Apply, fund and trade journey with risk awareness.
11. Reusable, non-rotating testimonial hook using existing attribution.
12. Accessible callback form that explicitly identifies the prototype state.
13. Prominent risk warning, jurisdictional restrictions and structured footer.

## Inner-page structure

`/about` is the representative inner page because it best demonstrates legacy, service and regulation without duplicating the homepage. It uses a compact breadcrumb hero, an Ellipsys overview, service philosophy, technology/support narrative, regulation panel, operating principles, a clear regulatory link and an account/contact CTA. Shared header, form, risk and footer patterns make future Services, Compliance, Products, Testimonials and Resources pages straightforward.

## Technical approach

- Next.js App Router, React and TypeScript, statically rendered throughout the two-page prototype.
- Semantic components and a single CSS token system; no UI framework and no icon library.
- Hydration-free production HTML with one small deferred vanilla script for accessible navigation and the prototype callback form.
- Self-host only the required Poppins weights; use a system serif stack for display type.
- Reuse supplied logo/FSC/platform assets; create the primary visual treatment with CSS and inline SVG.
- Native responsive layout, explicit image dimensions, below-fold lazy loading and no third-party scripts.
- Playwright checks for Chromium, Firefox and WebKit, plus lint, type checking, production build, HTML validation, console/error checks and Lighthouse review.
- WordPress translation: header/footer template parts, block patterns or ACF flexible sections, native navigation, editable global settings, reusable CTA/testimonial/service blocks and the same CSS tokens in a lightweight custom theme.

## Client verification required

1. Which registered-office address is current.
2. Whether “Serving Traders for 14 years” should remain, be updated with substantiation, or be removed. The concept removes the number from primary copy.
3. Whether “24 Hour/24/7 Support,” “No Minimum Account Size,” “Free Training,” “Free MAM” and “segregated client account as per FSC Regulations” remain current service terms.
4. Current Zen platform download/device links and whether MetaTrader 5 should continue to be branded as Zen Trader.
5. Permission to republish the existing named testimonials and their current job/company attribution.
6. Current account-opening, fund-management, social and regulatory-document URLs.
