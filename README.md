# AK Clear Coating & Construction – Website

Next.js 14 (App Router) · React · JavaScript · Tailwind CSS · Lucide React · Framer Motion · next/image.
No backend: the contact form opens WhatsApp Click to Chat (`https://wa.me/919971238318`) with a prefilled message.

## Run
```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL to your real domain
npm run dev                  # http://localhost:3000
npm run build && npm start
```

## Edit content (no component changes needed)
- Business details, phone, WhatsApp number, social links: `src/config/site.js`
- Services / products / projects / experts / testimonials / menu: `src/data/*.js`

## Add real images
Put files in `public/images/<hero|services|products|projects|team>/` and set the `image` field in the matching
`src/data/*.js` item, e.g. `image: "/images/services/terrace.jpg"`. Until then a placeholder box is shown.
Images are served optimized by `next/image`.

## SEO included
Per-page metadata + canonical URLs, Open Graph/Twitter tags, LocalBusiness and FAQ JSON-LD, `sitemap.xml`, `robots.txt`,
semantic headings, alt text, `lang="en-IN"`. After deploy, submit `/sitemap.xml` in Google Search Console
and add a Google Business Profile.

## Structure
`src/components/{layout,home,common,forms}` · `src/data` · `src/config` · `src/lib` · `src/app` (routes)
