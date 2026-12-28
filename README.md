# Ridoy Mojumder — Premium Portfolio (Next.js demo)

Minimal, creative portfolio demo. Route A from the analysis:
TRIONN colour combination (v2, 29 Dec 2026): near-black canvas, silver type,
light-grey chapters, sparse ember accent. One real Three.js hero object,
dark "Work in motion" chapter with hover media preview.

## Run locally
```bash
cd ~/workspace/premium-portfolio-nextjs
npm install
npm run dev        # http://localhost:3000
```
Production check: `npm run build && npm run start`

## Stack
Next.js 15 App Router · React 19 · TypeScript · Three.js (plain, lazy-loaded)
GSAP ScrollTrigger · Lenis smooth scroll · Archivo + Playfair Display (next/font)

## Structure
- `data/content.ts` — typed projects / services / experience (edit content here)
- `components/` — one component per file (Nav, Hero, HeroCanvas, Statement,
  Work, Services, Proof, About, Contact, Motion)
- `app/globals.css` — TRIONN tokens: canvas #040508, page #0C0C0C, surface
  #111214, graphite #272727/#2F3135, silver #D8D8D8, secondary #9C9C9C,
  hairline #434343, light chapter #E6E4E2, ember #D9432B + glow #E8641E
  (sparse only). Max-width 1440, insets 40/20/16, radius 8px.
  No gradients, no blue. Chapter rhythm: dark hero, light statement,
  dark work, light services, graphite proof, dark about/contact.

## Notes
- Hero canvas: DPR capped at 2, pauses off-screen, disposes on unmount,
  static frame for prefers-reduced-motion, CSS ring fallback without WebGL.
  Canvas is pointer-events:none — touch scroll is never trapped.
- About uses a typographic R. monogram (the saved profile image was not a
  portrait of Ridoy). Swap in a real portrait when available.
- Nothing is deployed. Publish only on Ridoy's word.

## Routes (v3, 29 Dec 2026)
- `/` home — hero 3D, statement, work, services, proof, about, contact + form
- `/work` work index · `/work/[slug]` case pages (kairo, vino, velora-smile,
  bon-bon-shop, agentic-bazaar) with static params + per-project metadata
- `/contact` contact form · `/free-fix` free-fix page with form variant
- `/opengraph-image` OG image (next/og) · `/sitemap.xml` · `/robots.txt`
- Custom 404, short page-transition fade (reduced-motion safe)

## Form behaviour (honest)
No email provider is wired up. Forms validate in the browser, then compose a
`mailto:` to hridoymoju463@gmail.com with subject/body prefilled and open the
visitor's own mail app. Nothing is sent by the site and no fake "sent" state
is shown. Wire a provider (e.g. Resend/Formspree) later if Ridoy wants
in-page sending.

## Deploy notes
Nothing is deployed. Deploy only on Ridoy's word (e.g. Vercel preview first).
Before deploying set `NEXT_PUBLIC_SITE_URL` to the real domain so sitemap,
robots and OG URLs are correct.
