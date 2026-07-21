# Ellipsys Financial Markets website redesign

A high-fidelity, Vercel-ready redesign concept for [Ellipsys Financial Markets](https://www.elpmarkets.com/). The experience is built around **Institutional legacy. Modern market access.** It replaces retail-trading spectacle with a more controlled institutional language: deep maritime navy, FSC-derived antique gold, warm paper surfaces, editorial typography, disciplined rules, and a restrained market-structure graphic.

The source-led discovery and content decisions are recorded in [AUDIT.md](./AUDIT.md). The original extensionless `odl` file is unchanged and excluded from Git.

## Implemented pages

- `/` — complete homepage with regulatory utility bar, responsive navigation, hero, trust rail, legacy statement, account pathways, markets, Zen platforms, reasons to choose Ellipsys, three-step account journey, existing testimonials, callback prototype, risk disclosure, jurisdictional text, and corporate footer.
- `/about` — representative inner page with breadcrumb hero, company story, service philosophy, FSC regulation context, operating principles, and shared account/footer patterns.
- `/robots.txt` and `/sitemap.xml` — generated technical SEO routes.

Links to pages outside this two-route prototype deliberately resolve to the matching production Ellipsys page. Demo, live-account, fund-management, client-login, policy, social, and contact destinations therefore remain usable without false placeholder routes.

## Technology and architecture

- Next.js 16 App Router, React 19, and strict TypeScript.
- Static rendering for all implemented routes.
- Semantic HTML and one tokenized responsive CSS system; no UI framework.
- Locally hosted Poppins in two files plus a system serif stack.
- Optimized supplied logo, FSC, Zen, and platform assets; inline SVG icons and a code-native market visual.
- A small deferred vanilla script handles menus, Escape behavior, local form validation, confirmation, and reset.
- A post-build task removes unused App Router hydration payloads from these static HTML routes. Content, structured data, CSS, images, and the Ellipsys interaction script are retained. This is why full-document local links are intentional.
- Playwright coverage for Chromium, Firefox, WebKit, and mobile Chromium.

The production architecture is deliberately close to a lightweight WordPress theme: conventional links, server-rendered markup, global tokens, section-level components, and minimal JavaScript. See [WORDPRESS-HANDOFF.md](./WORDPRESS-HANDOFF.md).

## Local setup

Requirements: Node.js 22 LTS-compatible runtime and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm run start
```

Always use `npm run build`, rather than invoking `next build` directly, so the automatic `postbuild` static-runtime optimization runs. The build output contains no environment-specific URLs or secrets.

Useful verification commands:

```bash
npm run lint
npm run typecheck
npm run validate:html
npm run test:e2e
npm audit
```

Install the configured Playwright browsers first if the machine does not already have them:

```bash
npx playwright install chromium firefox webkit
```

## Vercel deployment

1. Import `https://github.com/lonadonia/Website-Redesign` into Vercel.
2. Keep the detected framework as Next.js.
3. Use `npm install` and `npm run build`; no environment variables are required.
4. Deploy from `main`.

The repository needs no code edits for a Vercel import. The callback form is intentionally preview-only and does not send data; production WordPress must connect it to an approved form/CRM workflow.

## Verification summary

Final QA was run against the optimized production server on 21 July 2026.

| Check | Result |
| --- | --- |
| Production build | Passed; `/`, `/about`, robots, and sitemap prerendered statically |
| ESLint | Passed with zero errors |
| TypeScript | Passed in strict no-emit mode |
| Playwright | 24/24 passed: Chromium, Firefox, WebKit, mobile Chromium |
| Runtime/console | No page or console errors in automated route checks |
| Responsive overflow | None at tested desktop, tablet, and mobile widths |
| Images | All images loaded with non-zero intrinsic dimensions |
| Local HTML validation | `/` and `/about` valid |
| Nu HTML Checker | Zero errors on both pages |
| Dependency audit | Zero vulnerabilities |

### Lighthouse

| Route / profile | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Homepage mobile | 100 | 100 | 100 | 100 |
| Homepage desktop | 100 | 100 | 100 | 100 |
| About mobile | 100 | 100 | 100 | 100 |
| About desktop | 100 | 100 | 100 | 100 |

Local Lighthouse results can vary slightly with machine load. The measured mobile LCP was 1.4 s on the homepage and 1.5 s on About; desktop LCP was 0.4 s and 0.3 s respectively.

## Facts requiring client approval

- Confirm the current registered-office address. The prototype uses `CentrePoint, Lot 02, Floor 1, Trianon, Mauritius - 11324`, which appears on the principal current pages and supplied capture, but other current/older pages conflict.
- Confirm whether the hard-coded “Serving Traders for 14 years” should be retained, updated with evidence, or removed. It is not used as a primary claim here.
- Reconfirm current service terms including 24-hour support, minimum account size, training, MAM, and the exact client-account handling wording.
- Reconfirm Zen platform/device availability and current download destinations.
- Confirm permission to republish the two existing named testimonials and their current attribution.
- Reconfirm all account, fund-management, social, policy, and regulatory-document URLs before production launch.
