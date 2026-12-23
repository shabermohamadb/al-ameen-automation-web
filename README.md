# Al Ameen Automation — Corporate Website

Premium multi-page corporate website for **Al Ameen Automation** (*Smart Access • Strong Security*).

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **React Router DOM v7**
- **Framer Motion** (subtle viewport & transition animations, reduced-motion aware)
- **Lucide React** (minimal line iconography)
- **Typography**: `Sora` (headings) + `Manrope` (body & UI)

## Pages

- `/` — Home (Hero, Services Strip, About Preview, Complete Solutions, Projects Carousel, Why Choose Us, WhatsApp CTA Banner)
- `/about` — Company story, stats, and values
- `/solutions` — All 6 automation solutions + benefits section
- `/solutions/:slug` — Detailed pages for Rolling Shutters, Sliding Gate Automation, Boom Barriers, Retractable Gates, Access Control, and Glass Door Fittings
- `/projects` — Category-filterable portfolio (`All`, `Residential`, `Commercial`, `Industrial`) with detail modal
- `/contact` — Contact info, enquiry form with WhatsApp handoff, and embedded location map
- `*` — Custom branded 404 page

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Contact Configuration

Company details, phone numbers, WhatsApp links, services, and project entries are centralized in `src/data/siteData.ts`.
