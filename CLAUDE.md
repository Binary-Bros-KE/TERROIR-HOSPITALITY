# Terroir Hospitality Group website

Marketing site for an on-site hospitality training company in East Africa (wine, coffee, mixology, hospitality, leadership). Tagline: The science of hospitality. Currently a pitch prototype.

## Commands
- `npm run dev`, `npm run build` (output in `dist/`), `npm run preview`

## Structure
- Static multi-page Vite site, plain HTML/CSS/JS. Each page is `<name>/index.html`; a new folder with an `index.html` becomes a page automatically.
- `src/partials/` header and footer, pulled in with `<!-- include:name -->` (see `vite.config.js`)
- `src/data/content.js` the five disciplines and the programs. Edit copy here first: it feeds every page.
- `src/stage.js` the 3D turning table (three 0.149), the second section of the home page, below the video hero. Keep that version unless you retest colours and lighting.
- `src/home.js` home sections and the pour test, `src/order.js` order ticket and contact form, `src/pages.js` inner pages and the gallery
- `src/film.js` the muted video loops (hero, home mosaic, gallery); clips and posters in `src/media/`
- `src/photos/` the photo library (captions in `GALLERY`), `USE` in `src/photos.js` maps slots to photos; `src/scenes.js` draws the placeholder for empty slots. See PHOTOS.md.
- `raw-uploads/` the client's original files, git-ignored. Never serve them from `public/`.

## Design rules
- Black and gold belong to the logo: use them for header, footer and small accents. Each discipline owns a flat colour: wine #7A1733, coffee #5B3526, mixology #CF4520, hospitality #DDA83A, leadership #17443B.
- White ground, large flat colour fields. No gradients, drop shadows, cream backgrounds or scroll fade-ins.
- Young Serif for headings, Hanken Grotesk for text, DM Mono only on the order ticket. Sentence case.
- Respect `prefers-reduced-motion`. Check 390, 720 and 1440 px widths.

## Never publish
The client's strategy deck is internal. Keep pricing, deposits, shareholding, sponsorship income, targets and the roadmap off the site.

## Still sample or missing
- Phone, email, social links; trainer names, certifications and portraits
- Photo captions are descriptive guesses: confirm venues and events with the client. Several photos show other brands (Arobisca, Novotel, Wines of South Africa) and `wine-seminar` carries a Malong Wines watermark: check permission before launch
- All scores in the assessment sheet; the certificate design
- "How we measure it" lines and program details need the client's confirmation
- The contact form does not send (`startContact` in `src/order.js`)
- `noindex` is set in every page head: remove at launch
