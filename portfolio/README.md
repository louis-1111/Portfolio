# Louis Gaspal — Interactive Animated Portfolio

An interactive, responsive, animated personal portfolio built with **Tailwind CSS v4** and vanilla JavaScript based on Louis Gaspal's resume.

## Features

- **Dark / Light Theme Toggle** with `localStorage` persistence and no flash on load
- **Interactive Network Mesh Canvas** in the hero reacting to mouse movement
- **Kinetic Hero IDE Card** (`Profile.java`, `skills.sql`, `honeypot.sh`) with 3D hover tilt and simulated `▶ Run` output
- **Scroll-Driven Animations**: progress hairline, scroll-drawn Education timeline, reveal transitions, count-up stat counters, and animated skill bars
- **Filterable Technical Skills Matrix** with mouse-tracking spotlight cards
- **Interactive Honeypot Concept Simulation** demonstrating the Final Year Project workflow (Probe → AI Decoy → Threat Analysis → IP Block)
- **Project Architecture Modal** with animated SVG data-flow diagram
- **Interactive CLI Terminal Modal** (`Ctrl+K` or bottom-right `>_` button) with commands (`help`, `about`, `skills`, `project`, `experience`, `education`, `certs`, `contact`, `simulate`, `theme`, `clear`)
- **One-Click Copy** for email/phone with toast feedback, **mailto draft composer**, and **Print Resume** support (`@media print`)

## Opening & Editing

- Open `index.html` directly in any browser (CSS is pre-compiled in `dist/styles.css`).
- To rebuild Tailwind CSS after editing classes or `src/input.css`:

```bash
npm install
npm run build:css
```

- For live CSS watching during edits:

```bash
npm run dev
```

## Deploying to GitHub Pages

Push the contents of this `portfolio/` folder to a GitHub repository (such as `louis-1111.github.io`) and enable **GitHub Pages** from the `main` branch root.
