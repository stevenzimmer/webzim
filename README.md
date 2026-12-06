### Frameworks

- [Next.js](https://nextjs.org/) – React framework for building performant apps with the best developer experience

### Platforms

- [Vercel](https://vercel.com/) – Easily preview & deploy changes with git
- [Railway](https://railway.app/) – Easily provision a PostgreSQL database (no login required)

### UI

- [Tailwind CSS](https://tailwindcss.com/) – Utility-first CSS framework for rapid UI development
- [Radix](https://www.radix-ui.com/) – Primitives like modal, popover, etc. to build a stellar user experience
- [Framer Motion](https://framer.com/motion) – Motion library for React to animate components with ease
- [Lucide](https://lucide.dev/) – Beautifully simple, pixel-perfect icons
- [`@next/font`](https://nextjs.org/docs/basic-features/font-optimization) – Optimize custom fonts and remove external network requests for improved performance
- [`@vercel/og`](https://vercel.com/docs/concepts/functions/edge-functions/og-image-generation) – Generate dynamic Open Graph images on the edge

### Code Quality

- [TypeScript](https://www.typescriptlang.org/) – Static type checker for end-to-end typesafety
- [Prettier](https://prettier.io/) – Opinionated code formatter for consistent code style
- [ESLint](https://eslint.org/) – Pluggable linter for Next.js and TypeScript
- [Vitest](https://vitest.dev/) – Unit testing for utilities and synchronous React components
- [Playwright](https://playwright.dev/) – End-to-end browser testing against the local Next.js app

### Miscellaneous

- [Vercel Analytics](https://vercel.com/analytics) – Track unique visitors, pageviews, and more in a privacy-friendly way

## Testing

- `npm run test` starts Vitest in watch mode.
- `npm run test:unit` runs the Vitest suite once.
- `npm run test:e2e` runs the Playwright suite against a local Next.js dev server.

The current Vitest toolchain in this repo uses Vite 8, which requires Node `^20.19.0 || >=22.12.0`. If unit tests fail to boot on older Node versions, upgrade Node before running the Vitest commands.

## Google Analytics 4

The production build uses the portfolio’s public GA4 web-stream ID for
`https://webdevzim.com`. To replace it, set `NEXT_PUBLIC_GA4_MEASUREMENT_ID`
for **Production** in Vercel and redeploy. Set the same variable to `off`
to disable the tag. Keep Vercel’s system environment variables exposed so
`VERCEL_ENV` is available. The tag does not load on previews, localhost,
other hostnames, or when Global Privacy Control is enabled.

Enable history-based page changes in the GA4 web stream to measure
client-side navigation. Review optional Enhanced Measurement features
such as site search and forms before enabling them.

| Event              | Trigger                                                                       |
| ------------------ | ----------------------------------------------------------------------------- |
| `contact_click`    | Email link activation; not a message or lead confirmation                     |
| `resume_click`     | Résumé PDF link activation; not a confirmed download                          |
| `case_study_click` | Internal link to a case study; sends only the case-study slug as `case_study` |

Custom events don’t attach raw hrefs, email addresses, or query strings.
To break down case-study clicks by slug in GA4 reports, add the optional
event-scoped custom dimension `case_study`. Confirm events with DebugView
or Realtime, and mark `contact_click` as a key event only if you want to
treat an email click as a proxy for contact intent.
