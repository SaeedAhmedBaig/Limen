# Limen

The website is split into two independent applications:

- `frontend/` — Next.js App Router website
- `backend/` — Express API service

## Run locally

Install dependencies in each folder, then start each app in its own terminal:

```powershell
cd frontend
npm install
npm run dev
```

```powershell
cd backend
npm install
npm run dev
```

The frontend runs on `http://localhost:3000`; the API runs on `http://localhost:4000`.
Set `NEXT_PUBLIC_API_URL` in the frontend environment to change the API URL.

The contact endpoint validates requests but deliberately returns `503` until a
delivery integration is configured. Set `CONTACT_WEBHOOK_URL` in the backend
environment to forward enquiries, and set `FRONTEND_ORIGIN` to the deployed
frontend origin before production use.

## Brand and experience direction

The visual system follows the Limen Brand Book palette: Blue (`#0054D1`), Deep
Blue (`#0139B0`), Light Grey (`#F3F5F7`), White (`#FFFFFF`), and Ink
(`#1A1D21`). Muted text uses the specified light and dark variants to preserve
contrast in both themes. Geist is the primary typeface, with system sans-serif
fallbacks.

The Next.js app serves crawlable path-based pages for the product overview and
individual products, solutions and industry workflows, resources and practical
briefings, company/about/team/careers, pricing, and contact. Each page has a
specific title and description, with Open Graph metadata on detail routes.
Pages include a fixed header and theme toggle, scroll-triggered reveals, tabbed
product details, a scroll-driven results strip, and native FAQ disclosures.
Shared column guides and full-width section rules keep the grid aligned;
content stays inset from guide lines at desktop, tablet, and mobile breakpoints.
Product and industry pages explain workflows and integration considerations;
resource articles include practical review checklists. Pricing describes scope
inputs without inventing rates or savings. Text colors and the slim custom
scrollbar follow the active theme, and motion respects reduced-motion
preferences. Lucide icons are used for navigation and actions.

Product data visualizations use Chart.js and are explicitly labeled as
illustrative sample data. Supporting photography uses Unsplash image URLs. The
hero loop uses a 10-second cargo-port clip by Cyriac von Czapiewski from Pexels
(video 15187012, Pexels Free License:
https://www.pexels.com/video/containers-at-a-port-15187012/); it is muted,
uses a poster fallback, and is disabled for reduced-motion preferences. The
supplied Limen logo is used in the header, footer, and results graphic;
its wordmark adapts to the active theme while the threshold bar retains the
brand blue. Custom inline SVG illustrations have been replaced while Lucide
interface icons remain.
