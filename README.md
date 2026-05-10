# Farras Ghaly — Portfolio

Personal portfolio for **Farras Ghaly**, Environmental Meteorology Enthusiast (BSc Atmospheric and Planetary Sciences, Institut Teknologi Sumatera).

Showcase: AMDAL & Pertek Emisi consultancy projects, WRF-Chem and AERMOD modelling, academic publications, technical modules, teaching activities, and field documentation across Indonesia.

**Tagline:** From Sky to Data.

---

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19** + **TypeScript**
- **Tailwind CSS 4** (CSS-based `@theme`)
- **MapLibre GL 5** — interactive project map
- **react-pageflip** + **pdfjs-dist** — flipbook viewers (CV, technical modules, merged credentials)
- **simplex-noise** — hero contour + wind field animations
- Hanken Grotesk display + Inter body via `next/font/google`

## Sections

| Tag | Section | Description |
|---|---|---|
| `01 / OBSERVER` | About | Portrait + skills (slide-in panel) + CV (slide-in flipbook) |
| `02 / PROJECT` | Catalogue | 17 projects: AMDAL, Pertek Emisi, WRF-Chem, publications |
| `03 / FIELD COVERAGE` | Map (overlay) | 17 pins across Indonesia, hover/click for project popups |
| `04 / DOCUMENTATION` | Field & Lab | 7 activities, 17 photos: GAW Bukit Kototabang, OAIL ITERA, teaching assistantships, brand work |
| `05 / CREDENTIALS` | Certificates | 16-page flipbook: asisten praktikum, pelatihan, prestasi nasional |
| `06 / CONTACT` | Contact | Email, LinkedIn, phone |

## Local development

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Production build

```bash
npm run build
npm run start
```

## Deploy

Hosted on **Vercel** with auto-deploy on push to `main`.

## Design system

Aligned with the *Atmospheric Design System* spec (Swiss Minimalist, charcoal foundation, teal-slate secondary, hazy backdrops). Orange (`aqi-unhealthy #ff7043`) reserved for AQI-style signaling: project-site pins, status indicators, and the small mono caps tags.

## License

Source code is open for reference. Personal content (photos, CV, certificates, written copy) remains the property of Farras Ghaly.
