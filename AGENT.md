# AGENT.md — OLÉ 2027 RANGREZ: handoff

Status as of 2026-12-10. Read `README.md` first for how to run and edit the site.

## Project facts
- React 18 + Vite 5, frontend only. `npm install` → `npm run dev` (port 5173).
- All content lives in `src/data/content.js`. Components only read from it.
- One component per section in `src/components/`. CSS is in `src/styles/`, with one file per section under `sections/`.
- Fonts are self-hosted in `public/fonts`. Logo badge is in `public/logo` (cut from the organiser artwork; `ole27-rangrez-original.webp` = source).
- 26 Google Form links were pulled from the PDF's **link annotations**. The PDF's visible text has broken URLs. Don't re-copy from that text.
- Rules from the brief: never invent facts (years, history, theme text). Use placeholders. No backend, registration, login or social links. No "Nivanth" branding, except the footer credit the user asked for on 2026-12-12 ("Made by Snehil Singh from NIVANTH" → nivanth.com).

## Done
- [x] All 9 sections built: Navbar (hamburger overlay), Hero, About, Theme, Editions, Gallery (+lightbox), EventInfo (dept tabs + Register links), Contact (tel/mailto), Footer
- [x] Scroll reveal, smooth scroll, reduced-motion support
- [x] `npm run build` passes. Dev console: no errors or warnings.
- [x] Desktop (1440) and mobile (375/390) visual check of every section. No horizontal overflow.
- [x] Menu: opens and closes, link scrolls to the section and closes the menu, Esc closes
- [x] Lightbox: opens, arrow keys go next/prev, Esc closes. Event tabs filter.
- [x] Links: 26 form links (`target=_blank` + `noopener`), 4 `tel:`, 3 `mailto:`. No broken `#` anchors.
- [x] Fixes made: About grid overlap, overflow (`overflow-x: clip`), faded edition names (`--ink` override), menu button invisible on dark Contact section, sleeve tag hidden behind vinyl
- [x] Screenshots: `screenshots/desktop-*.jpg`, `screenshots/mobile-*.jpg` (one per section + open menu)
- [x] README.md, ZIP (`../ole-2027-rangrez.zip`)

## Left to do

### 1. Testing gaps (minor)
- [ ] Tablet width (768px) not visually checked. Its CSS breakpoint is 860px.
- [ ] Real devices / Safari not tested (only Chromium was used)
- [ ] Re-run all checks after real photos and content are added

### 2. Screenshots
- [ ] Re-take them after real content is in. Script idea: headless Chrome via DevTools protocol (scroll to each section id, then `Page.captureScreenshot`).

### 3. Content waiting on organisers (placeholders now)
- [x] `theme.writeUp`: original Rangrez write-up added (2026-12-12)
- [ ] `eventInfo.details`: dates, venue
- [ ] `editions[]`: year / description / image, only from original records. The display order is unconfirmed.
- [x] `about.body`: shortened from the organisers' OLÉ write-up (2026-12-11)
- [ ] `site.copyright`: organisation name and wording
- [ ] Photos: hero campaign photo, about, theme ×3, gallery ×10 (set `src` in content.js)
- [ ] Optional: a clean/transparent logo file to replace the auto-cut badge

### 4. Polish (optional)
- [ ] Compress `public/logo/ole27-rangrez-badge.webp` (~520 KB) further
- [ ] Add Open Graph meta / share image to `index.html`

### 5. Final
- [ ] Rebuild ZIP after the fixes. Exclude `node_modules` and `dist`:
  `cd .. && zip -rq ole-2027-rangrez.zip ole-2027-rangrez -x "ole-2027-rangrez/node_modules/*" "ole-2027-rangrez/dist/*" "*/.DS_Store"`
