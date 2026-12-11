# OLÉ 2027 — RANGREZ

Single-page website for OLÉ 2027 (theme: RANGREZ). React + Vite, frontend only.

## Run it

1. Extract the ZIP and open the `ole-2027-rangrez` folder in VS Code.
2. Open the integrated terminal (`` Ctrl+` ``).
3. Install dependencies (needs Node.js 18+):
   ```bash
   npm install
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open the URL Vite prints (usually http://localhost:5173).

Production build: `npm run build` (output in `dist/`), preview it with `npm run preview`.

## Edit content — one file

All text, links, contacts and image paths are in **`src/data/content.js`**:

| What | Key |
|---|---|
| Theme write-up (paste the original here) | `theme.writeUp` (set `theme.placeholder` to `false`) |
| About / history | `about` |
| Previous editions (year, description, image) | `editions` |
| Gallery photos + captions | `gallery` |
| Dates, venue, event registration links | `eventInfo` |
| Phone numbers / emails | `contacts`, `emails` |
| Copyright line | `site.copyright` |

Text in `[square brackets]` is a placeholder — replace it with organiser-approved content.

## Replace images

1. Put photos in `public/images/<folder>/` (`hero`, `about`, `theme`, `editions`, `gallery`).
2. In `content.js`, set `src` (or `image` for editions) to the path, e.g. `src: '/images/gallery/01.jpg'`.
3. `src: null` shows the designed placeholder.

Use web-sized JPG/WebP (about 1600px on the long side). Gallery photos lazy-load.

## Structure

```
public/
  logo/     OLÉ 27 Rangrez badge (cut out), favicon, original artwork
  fonts/    self-hosted fonts (Bricolage Grotesque, Fraunces, Space Mono, Yatra One — SIL OFL)
  images/   photo folders
src/
  components/  Navbar, Hero, Ticker, About, Theme, Editions, Gallery, EventInfo, Contact, Footer, Media, Motifs
  data/        content.js (all content)
  hooks/       scroll reveal + smooth scroll helpers
  styles/      global, fonts, animations, responsive, sections/*.css
```

## Notes

- Registration uses the official Google Forms (open in a new tab). No backend.
- Respects "reduce motion" system setting.
