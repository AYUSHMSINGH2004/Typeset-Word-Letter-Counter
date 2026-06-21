# Typeset — Word & Letter Counter

A polished, instrument-panel-styled word and character counter, built with React + Vite. Originally a BCSE203E Web Programming Lab mini project (Ayush M Singh, 23BDS0033) — rebuilt here as a production-ready, Vercel-deployable app.

## Features

- Live word, character, sentence, and reading-time counters with a mechanical "odometer" digit-roll animation
- Secondary readout: longest word, average word length, paragraph count, character count without spaces
- Light / dark theme toggle
- Copy to clipboard and download as `.txt`
- Fully responsive, keyboard-accessible, respects `prefers-reduced-motion`

## Tech stack

- React 18
- Vite 5
- Plain CSS (custom design system via CSS variables — no framework)

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # optional: preview the production build locally
```

The build output goes to `dist/`.

## Deploy

See the deployment walkthrough provided alongside this project, or deploy in one click by importing this folder as a project on [vercel.com](https://vercel.com) — Vercel auto-detects Vite and needs no extra configuration.
