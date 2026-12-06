# Ronit Roy — Full Stack Java Developer Portfolio

Architectural monograph-style portfolio showcasing the skills, experience, engineering case studies, and academic credentials of **Ronit Roy** (`Spring Boot · React.js · REST APIs · MySQL · JUnit`).

## Architecture & Features

- **System-Aware Light & Dark Themes:** Uses `<meta name="color-scheme" content="light dark">`, CSS `light-dark()`, and a manual theme toggle supporting system defaults without flash of unthemed content.
- **Engineering Case Studies:** Accessible tabbed breakdowns (`role="tablist"` / `role="tabpanel"` with keyboard navigation) covering:
  - **CodeArena:** Isolated OS subprocess runner, 64 KB output cap, Semaphore(3), per-user rate limiting, 11 REST APIs across 4 MySQL entities, and 25 JUnit 5 & MockMvc automated tests.
  - **Meridian:** 4 core e-commerce user flows, 10+ RESTful endpoints on MySQL, and AWS (EC2, RDS) + Nginx deployment topology.
- **Interactive Skills Filter:** Semantic `<search>` filter and category toggles across all 7 skill groups.
- **Native Curriculum Vitae Dialog:** `<dialog>` modal with `showModal()`, `closedby="any"` (plus pointer-outside fallback), and clean `@media print` styling.

## Local Development

```bash
npm install
npm run dev      # Start Vite dev server
npm run lint     # Run oxlint checks
npm run build    # Produce production build in dist/
npm run preview  # Preview production build locally
```
