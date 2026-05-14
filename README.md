# Service des Antiquités de l'Égypte — 1899–1911

Lightweight Vite site visualising the finances and personnel of the Egyptian Antiquities Service under Gaston Maspero, drawn from the *Rapports sur la marche du Service des antiquités, 1899–1910* (Le Caire: Imprimerie nationale, 1912; BnF Gallica `ark:/12148/bpt6k5773307g`).

## Provenance cascade

The site is built around an explicit, human-readable data cascade so every figure is traceable:

1. **Raw OCR** — `public/elaine1.txt` (BnF Gallica transcript, ~3,258 lines, frozen).
2. **Source register** — `src/sources.js`. One entry per passage cited, with `{ page, line, quote, note }`.
3. **Structured data** — `src/data.js`. Each numeric series carries a `src` pointer to a register entry.
4. **Visualisation** — chart tooltips, KPI cards, and the org-chart all surface the source pill (`§ source`) for one-click verification against the OCR.

Click any §-pill or chart point to open a modal with the verbatim French quote and ±5 lines of OCR context.

## Known source anomalies (documented in `data.js`)

- **1908 budget total**: printed table says L.E. 23,276; the four subchapter components sum to 23,376. Likely an original typesetting error.
- **1911 budget total**: printed table says L.E. 26,180; Maspero's prose on the same page says **26,130**, which matches the component sum exactly. We follow the prose.
- **Sébakh sales 1906 / 1908**: the standalone sébakh table and the all-streams summary table give different values. We use the summary table figures because they reconcile with the printed column totals; flagged in `sources.js` for re-verification against the original PDF.

## Develop

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # → dist/
npm run preview
```

## Deploy

Auto-detected by Vercel (Vite framework preset). No `vercel.json` needed.
- Build command: `npm run build`
- Output directory: `dist`
