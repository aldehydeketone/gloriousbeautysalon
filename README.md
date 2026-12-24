# Glorious Beauty Salon Website

Responsive website for Glorious Beauty Salon, built with Vite and vanilla JavaScript.

## Project layout

- `index.html` — homepage entry page
- `pricing.html` — pricing page
- `404.html` — custom not found page
- `src/` — JavaScript and the site's stylesheet
- `public/` — images, favicon, `robots.txt`, and `sitemap.xml`; Vite copies these files to the published site root
- `vercel.json` — Vercel redirects and security headers
- `vite.config.js` — multi-page build configuration
- `package.json` — project scripts and dependencies

The HTML files stay in the repository root because they map directly to the public homepage, `/pricing.html`, and Vercel's 404 page.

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

Edit page content in the HTML files, styling in `src/style.css`, and shared browser behavior in `src/main.js`.
