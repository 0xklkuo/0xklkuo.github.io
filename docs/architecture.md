# Architecture

## System Goals

- Stay static-first and operationally small
- Keep route behavior explicit
- Centralize locale-aware decisions instead of duplicating them per page
- Keep optional integrations replaceable
- Make future enhancements incremental instead of rewrite-driven

## Core Subsystems

### 1. Site Configuration and Locale Metadata

- `src/lib/site.ts` stores site-wide constants and locale metadata.
- `src/lib/i18n.ts` handles locale validation, pathname normalization, locale switching, and localized route building.
- Locale-specific shell copy (navigation, blog labels, footer) lives in `src/lib/site-content.ts`.
- Home and Founding copy lives in typed zh/en maps under `src/lib/content/` (`home.ts`, `founding.ts`), guarded by `content.test.ts` (no prices, required notices, locale parity).
- `src/lib/booking.ts` owns the Cal.com fit-call URL, the fit-call length, button labels, booking placements, Umami event names, and the offer prefill.
- Locale-specific full-page content remains readable in `src/pages/en/` and `src/pages/zh/`, with `about` in MDX and `privacy` / `terms` in Markdown.

### 2. Layout and Shared Shell

- `src/layouts/BaseLayout.astro` owns global metadata, canonical and alternate links, global theme bootstrapping, and analytics injection.
- `src/layouts/SiteLayout.astro` composes the shared shell. Pages pass `fullWidth` to render full-bleed block sections; other pages keep the centered container.
- `src/layouts/MarkdownPageLayout.astro` keeps locale-specific Markdown/MDX pages aligned with the same shell and resolves optional `socialImage` frontmatter (`~/assets/images/...` or a public image URL) for sharing metadata.
- `src/components/site/` contains reusable navigation, footer, theme toggle, icons, analytics, social links, `BookingButton`, and `LinkButton`.
- `src/components/blocks/` contains the page blocks (`Section`, `Headline`, `Hero`, `Content`, `Cards`, `Card`, `CallToAction`, `Checklist`). Pages compose them with `<Fragment slot="content|actions|image">`, the block-fragment style carried over from the archived site.

### 3. Content and Blog Model

- `src/content/post/` stores blog content.
- `src/content.config.ts` defines the blog collection schema.
- `src/lib/markdown.mjs` adds build-time reading time and opens external HTTP(S) links in Markdown/MDX in a new tab with `noopener noreferrer`, leaving same-origin and non-web links unchanged.
- `src/lib/blog.ts` normalizes entries into blog posts, tag archives, alternate links, and related-post inputs.

### 4. Route Layer

- `src/pages/index.astro` redirects `/` to the default locale (`/zh/`).
- `src/pages/[locale]/` contains the shared locale-aware implementations for home, founding, blog index, post detail, and tag archive routes.
- `src/pages/en/` and `src/pages/zh/` contain the locale-specific full-page Markdown/MDX documents such as `about`, `privacy`, and `terms`.
- `src/pages/404.astro` provides a static recovery page with locale entry links.

### 5. Client-Side Behavior

The site intentionally keeps client behavior small:

- theme preference persistence
- optional analytics script loading in production; booking clicks are tracked declaratively with Umami `data-umami-event` attributes, so no extra script is needed
- Astro opt-in prefetching on selected internal links such as primary navigation, blog cards, tags, legal links, and recovery links

## Routing Model

- `/` → redirect page to `/zh/`
- `/[locale]/` → locale home page (hub)
- `/[locale]/about/` → locale-specific about page
- `/[locale]/founding/` → founding offers page (anchors: `#intentutorapcs`, `#genesiskills`, `#lifecogamer`, `#gatheread`)
- `/[locale]/privacy/` and `/[locale]/terms/` → locale-specific Markdown pages under `src/pages/en/` and `src/pages/zh/`
- `/[locale]/blog/` → locale blog index
- `/[locale]/[slug]/` → locale blog post detail route
- `/[locale]/tag/[tag]/` → locale tag archive

Reserved top-level slugs prevent blog posts from colliding with fixed site routes.

## Booking and Measurement

Every booking button links to `https://cal.com/klkuo/fit-call` in a new tab and carries:

- `data-umami-event="book-call-<placement>"` and `data-umami-event-locale`
- `utm_source=klkuo.guru` and `utm_content=<placement>` for Cal.com's UTM tracking
- on the Founding offer buttons, `offer=<option label>` to prefill the Cal.com booking question whose identifier is `offer`

Placements: `header`, `home-hero`, `about`, `founding-top`, `founding-intentutorapcs`, `founding-genesiskills`, `founding-lifecogamer`, `founding-gatheread`, `founding-bottom`. Umami records the page URL with each event, so header clicks can be split by page.

Offer keys and names live in `src/lib/booking.ts`:

| Key              | zh (Cal.com option) | en                          |
| ---------------- | ------------------- | --------------------------- |
| `intentutorapcs` | APCS 衝刺           | APCS prep                   |
| `intentutorepo`  | 學習歷程陪跑        | Learning portfolio coaching |
| `genesiskills`   | AI 轉型顧問         | AI transformation advisory  |
| `lifecogamer`    | 能量管理教練        | Energy management coaching  |
| `gatheread`      | 讀書私董會          | Book mastermind             |

`FOUNDING_OFFERS` lists the offers with a block and button on Founding. `intentutorepo` is reserved for when 學習歷程陪跑 opens: add it to `FOUNDING_OFFERS`, add a `founding-intentutorepo` placement, and add its Founding copy. Founding card categories and titles read from these labels, and a test blocks short forms (「能量管理」 without 教練, 「AI 轉型」 without 顧問) on public pages.

If the Cal.com question identifier or option labels change, update `bookingOfferOptionLabels`; Cal.com ignores prefill values that don't match.

## Locale and Alternate-Link Behavior

- The locale switch only points to a translated sibling route when one exists.
- If a translated sibling post or tag archive does not exist, the locale switch falls back to that locale’s blog index.
- Default alternate links are generated from the canonical route, while blog routes can override them with route-aware alternates.

## Performance Model

- All pages are statically built.
- Images use Astro’s asset pipeline.
- Prefetching is opt-in and only applied to likely next clicks.
- Reading time is computed at build time instead of on the client.
- Analytics is omitted entirely when production configuration is absent.

## Validation Model

- `npm run format` and `npm run format:check` for formatting
- `npm run lint` for linting
- `npm run check` for Astro diagnostics
- `npm run test` for behavior-focused helper tests
- `npm run build` for static production output
- `npm run validate` as the single local and CI verification command

## Deployment Model

- The current deployment target is GitHub Pages.
- `public/CNAME` keeps the custom domain pinned.
- `.github/workflows/ci.yml` validates pushes and pull requests.
- `.github/workflows/deploy.yml` uses `withastro/action@v6` to install dependencies, run `npm run validate`, build the site, upload the Pages artifact, and then publish with `actions/deploy-pages@v5`.
- Public analytics variables are declared in `astro.config.mjs` so local development, validation, and deployment stay aligned.

## Change Guidance

When extending the site:

- add shared locale-aware behavior in the helper layer before duplicating route logic
- prefer structured content maps or content collections for mirrored pages
- keep provider-specific integrations behind small adapters
- update `docs/spec.md` when scope or guardrails change
- update `README.md` only for quick-start or deployment-facing changes
