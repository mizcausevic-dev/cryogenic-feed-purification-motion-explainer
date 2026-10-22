# Cryogenic Feed Purification — 1,020-Frame Anatomical Motion Explainer & Engineering Guide

**GitHub About:** Code-driven 34s (30 fps, 1,020-frame) anatomical motion explainer of cryogenic air separation feed purification, with an SEO/AEO engineering guide.

**GitHub Topics:** `cryogenics`, `air-separation`, `molecular-sieve`, `motion-explainer`, `process-engineering`, `react`, `typescript`, `industrial-gases`, `scientific-visualization`, `vite`

---

## Overview

This repository contains a deterministic, code-driven **34-second, 30 fps, 1,020-frame (indexed `0–1019`)** anatomical motion explainer illustrating **cryogenic feed purification** (upstream removal of water vapor `H₂O`, carbon dioxide `CO₂`, and trace hydrocarbons prior to a cryogenic air separation cold box), paired with a complete SEO/GEO/AEO-optimized Medium technical article and custom Hero schematic.

### Visual & Semantic Direction
- **Stage Background (`#0B1019`):** High-contrast dark technical canvas
- **Neutral Vessel Material (`#344257`):** Physically plausible metallic pressure vessels, piping manifolds, and cold box enclosure
- **Primary Transport / Signal (`#00E5FF`):** Purified dry, `CO₂`-free gas pathway and nitrogen product stream
- **Energy / Actuation (`#FFD166`):** Regeneration heater thermal input and counter-current waste purge desorption stream
- **Control / State (`#9D4EDD`):** Sequence controller (`SEQ-PLC`), automated valves (`KV-101`), bed differential pressure (`ΔP`), and trace analyzer (`AT-201`)

*All colors operate as non-emissive explanatory overlays rather than literal physical light emission.*

---

## Camera & Frame Schedule (`0–1019` @ `30 fps`)

| Frames | Time | Stage Focus |
| :--- | :--- | :--- |
| **`0–149`** | `0–5s` | **Stage 01:** Reveal abstract adsorbent vessels upstream of the cold box; establish full assembly, then execute a measured three-quarter push toward the active region. |
| **`150–299`** | `5–10s` | **Stage 02:** Remove selected water (`H₂O`) and `CO₂` via a sectional close-up of `Vessel A`, identifying the basal moisture zone, molecular sieve zone, and qualitative concentration profile (`C/C₀`). |
| **`300–509`** | `10–17s` | **Stage 03:** Track purified feed (`#00E5FF`) through outlet isolation valve and particulate dust filter while keeping control/analyzer overlays (`#9D4EDD`) distinct. |
| **`510–749`** | `17–25s` | **Stage 04:** Show separate parallel regeneration state conceptually in `Vessel B` using heated dry `O₂`-enriched waste gas (`#FFD166`) with a time-compressed qualitative thermal/loading inset. |
| **`750–1019`** | `25–34s` | **Stage 05:** Protect downstream low-temperature equipment (Main Heat Exchanger & Distillation Column inside the vacuum can); pull back to a stable system overview retaining visible losses (`ΔP`, `Q̇_regen`) and selectivity limits. |

---

## Key Repository Artifacts

- `src/data/explainerSpec.ts` — Frame-accurate `0–1019` camera choreography, stage definitions, mass/energy accounting notes, and interactive hotspot callout data.
- `src/components/CryoAnatomyStage.tsx` — Layered SVG anatomical cutaway stage with deterministic particle kinematics, qualitative insets, and non-emissive semantic overlays.
- `src/components/MediumArticleView.tsx` & `article-Medium-Claude.md` — Complete SEO/AEO-optimized Medium engineering article with Hero image (`/public/assets/cryogenic-feed-purification-hero.jpg`).
- `public/dashboard-Claude.html` — Standalone single-file 7-theme Product & Architecture Strategy Dashboard with `localStorage` persistence.

---

## Local Development & Build

```bash
# Install dependencies
npm install

# Start development server (binds to port 43123)
npm run dev

# Type-check, lint, and build static bundle into dist/
npm run lint
npm run build
```

---

## Mechanism Reference & Scope Disclaimer

- **Mechanism Reference:** [Air Products — Cryogenic Air Separation (PRISM® On-site Cryogenic Nitrogen Plants)](https://www.airproducts.com/supply-modes/gen-gas-on-site/onsite-nitrogen-generation/cryogenic-nitrogen-plant)
- **Reference Scope:** The reference supports the underlying industrial process architecture. Camera moves, palette, cutaways, and timing are original illustrative directions, not experimentally validated observations. This project is not a certified engineering design, simulation result, or operational manual for hazardous equipment.
