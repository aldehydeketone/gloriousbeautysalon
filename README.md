# Glorious Beauty Salon Website

Responsive website for Glorious Beauty Salon, built with Vite and vanilla JavaScript.

## Project layout

- `src/pages/` — homepage, pricing page, and custom 404 page
- `src/` — shared browser JavaScript and stylesheet
- `public/` — images, favicon, `robots.txt`, and `sitemap.xml`; Vite copies these to the published site root
- `package.json` and `package-lock.json` — scripts and dependencies
- `vite.config.js` — multi-page source and build configuration
- `vercel.json` — Vercel redirects and security headers
- `README.md` — project notes

The page sources live in `src/pages/`, while Vite builds them to the site root so the public URLs remain `/`, `/pricing.html`, and Vercel's `/404.html`.

## Local development

```bash
npm ci
npm run dev
```

## Production build and preview

```bash
npm run build
npm run preview
```

Edit page content in `src/pages/`, styling in `src/style.css`, and shared browser behavior in `src/main.js`.
