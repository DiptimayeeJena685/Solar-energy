# SolarVista

SolarVista is a premium, frontend-only renewable energy website built as a portfolio and client-presentation demo. It uses a dark-green and solar-lime visual system, original local SVG artwork, meaningful sample content, and interactive client-side experiences without a backend, database, authentication system, or paid API.

## Features

- App Router pages for home, about, solutions, products, product details, calculator, projects, project details, dashboard, sustainability, journal, FAQ, contact, privacy, terms, and a custom 404.
- Responsive sticky navigation with Solutions dropdown, mobile menu, active-route styling, theme toggle, accessible quote modal, and reduced-motion support.
- Functional solar savings calculator with validation, transparent assumptions, animated result presentation, reset, and opt-in local save.
- Product catalogue with search, category, price, power, efficiency, sorting, grid/list view, local comparison state, and side-by-side comparison for up to three products.
- Project portfolio with category filtering, search, responsive editorial grid, accessible image lightbox, and static project detail routes.
- Simulated monitoring dashboard with Recharts, daily/weekly/monthly/yearly views, KPI cards, system status, CSV download, and explicit Demo Data labeling.
- Sustainability impact model with adjustable generation assumptions and clearly labeled illustrative equivalencies.
- Frontend-only blog with eight complete articles, categories, search, featured content, reading progress, table of contents, related posts, and browser sharing where available.
- Contact form and multi-step quote modal with frontend validation, loading state, reset, and an explicit “not sent to a server” message.
- Local JSON data for products, projects, articles, FAQs, and testimonials.
- Original SVG visuals in `public/images`; no unreliable remote image URLs are required.
- Metadata API, sitemap, robots route, semantic HTML, labels, focus styles, and keyboard-friendly interactive controls.

## Technology stack

- Next.js 14 App Router and React 18
- JavaScript (no TypeScript)
- Framer Motion for reveal and counter motion
- GSAP and ScrollTrigger for lightweight scroll orchestration
- Lenis for opt-in smooth scrolling
- Recharts for the monitoring dashboard
- Lucide React for icons
- CSS variables and a single global design system in `app/globals.css`
- Local JSON and browser Local Storage for demo data and preferences

## Installation

Prerequisites: Node.js 18.17+ and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm run start
```

The project is configured with `output: 'export'`, `trailingSlash: true`, and unoptimized local images so the generated `out/` directory can be deployed to a static host such as Vercel, Netlify, or any static web server.

## Testing and linting

```bash
npm test
npm run lint
```

The automated calculation tests cover positive defaults, bounded output, and invalid/negative input protection. Browser acceptance should additionally check navigation, mobile menu, theme persistence, calculator save/reset, catalogue comparison, dashboard range changes and CSV download, form validation, FAQ keyboard interaction, and lightbox close behavior.

## Calculation assumptions

The calculator is intentionally illustrative:

- System efficiency defaults to 82% and is clamped to a safe range.
- Usable roof area is estimated as 86% for residential and 92% for commercial inputs.
- A simplified 0.14 kW per square metre roof density is used.
- Residential installation cost defaults to ₹70,000/kW; commercial uses ₹62,000/kW.
- Carbon impact uses 0.7 kg CO₂ avoided per generated kWh.
- Monthly generation is limited by the modeled monthly usage so savings do not exceed the entered bill.

These figures are not a quote, engineering design, financial advice, or a guarantee of savings or generation.

## Demo limitations

- All partner names, projects, testimonials, equipment, monitoring readings, statistics, and prices are fictional sample content.
- Contact and quote submissions never reach a server. Contact details are held in memory only during the interaction; calculator and product comparison state is saved to Local Storage only when the user chooses a save/add action.
- The monitoring dashboard is simulated and clearly labeled. It is not connected to an inverter, utility meter, or live API.
- `hello@solarvista.demo`, phone numbers, and social links are safe demonstration destinations, not real customer-service channels.
- Original SVG artwork is used as a documented local alternative to downloaded photographic assets so the project is self-contained and deployment-safe.

## Project structure

```text
app/                  App Router pages, metadata, sitemap, robots, styles
components/           Shared layout, UI, home, calculator, catalogue, dashboard, forms, blog, and solution components
data/                 Local JSON content
public/images/        Original local SVG visuals
utils/                Calculator and storage helpers
tests/                Jest calculation coverage
```

## Design notes

The interface uses SolarVista’s palette: `#102A24` dark green, `#BCEB43` solar lime, `#F5B942` solar yellow, `#F3F6EF` soft background, and `#111827` dark text. The copy labels demonstration statistics and illustrative calculations directly in the UI so the portfolio can be presented without implying real partnerships, projects, or live system readings.
