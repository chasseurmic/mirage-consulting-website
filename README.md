# mirage.consulting

Website of Mirage Consulting, the IT and digital transformation brand of Mirage Capital Ventures FZE.

Built with Next.js 16, React 19, Tailwind CSS 4 and three.js.

## Run locally

```bash
npm install
npm run dev
```

The site opens at http://localhost:3000.

## Where things live

- `src/content/` holds the copy: services, industries, hubs and contact details.
- `src/content/brand.ts` picks the logo (`LOGO_VARIANT`). Header, footer, favicon, app icon and social image follow it.
- `src/app/opengraph-image.tsx`, `icon.tsx` and `apple-icon.tsx` generate the share image and icons at build time.
- `public/media/` holds the stock stills and clips (Mixkit, free licence).

## Deploy

AWS Amplify builds and serves the site from `main` (build settings in `amplify.yml`). The domain is in Route 53.

The contact form posts to Formspree and is protected by Cloudflare Turnstile. The Turnstile widget must list every hostname that serves the form.
