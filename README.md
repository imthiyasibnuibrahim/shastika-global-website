# Shastika Global Impex Private Limited — Website

Redesigned static frontend for **Shastika Global Impex Private Limited** (Erode, Tamil Nadu, India) built with a white-and-sage organic editorial design system.

## Pages
- `index.html` — Home (Hero, 5-tile Bento Grid, Interactive Export Showcase, Signature Produce Spotlight, Dark Forest Moss Band, Leadership Quote Strip)
- `products.html` — Full 6-product export catalog with category filtering, clickable variety chips, and specification modal
- `gallery.html` — Filterable farm, produce, and export operations gallery
- `about.html` — Company overview, Vision & Mission, 4 Core Pillars, and sourcing partner advantages
- `process.html` — 8-stage export choreography, packaging formats, and FCL shipping (Normal & Reefer containers)
- `certifications.html` — Verified registrations (`IEC ABPCS0605L`, `APEDA`, `UDYAM-TN-07-0110386`, `MSME`) and consignment documents
- `leadership.html` — Founder profiles (**D Ram Ragul** & **D Lakshmana Gokul**) plus 80% screen water-notch popup & single-leader spotlight modal
- `contact.html` — Head & Branch offices, all 4 phone lines, WhatsApp Export Desk, RFQ quote form, and all 7 FAQs

## Deploying to Vercel via GitHub
1. Push this repository to GitHub (main branch).
2. In Vercel, click **Add New Project** → import the GitHub repository.
3. Leave **Framework Preset** as `Other`, **Build Command** empty, and **Output Directory** as `.` (root), then click **Deploy**.

## Notes for Next Phase
- Replace placeholder gallery items with original farm/event photos inside `assets/`.
- Official Shastika Global Impex logo (`assets/logo.png` & `assets/favicon.png`) integrated across header, footer, and favicon.
- Connect `contact.html` RFQ form and footer email input to a live backend or form endpoint (currently uses direct `mailto:` and WhatsApp handoff).
