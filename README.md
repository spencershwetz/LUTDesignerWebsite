# LUT Designer Website

Marketing website for LUT Designer, built with Vite, React, and TypeScript for Cloudflare Pages.

## Development

```bash
npm ci
npm run dev
```

## Production

```bash
npm run build
```

Vite writes separate entries for `/`, `/support/` and `/privacy/` to `dist/`.
The build then runs `scripts/prerender.mjs` to include the full React content
in each HTML file before JavaScript loads. Use `npm run preview` to check the
built HTML and links with JavaScript disabled.
Cloudflare Pages uses the headers and RecList rewrites in `public/_headers` and
`public/_redirects`. The deploy script in `package.json` targets Pages. The older
`vercel.json` does not control that deployment.

Google Analytics is optional. The existing client in `src/analytics.ts` loads GA4
only when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is supplied at build time.
