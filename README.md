# Typeset — Word & Letter Counter

A precision text-measuring instrument, not just a word counter. Built with React and Vite, styled around a typesetter's measuring desk: a ruled paper sheet for input and a mechanical odometer-style readout for live stats.

## Features

- Live counters for **words, characters, sentences, and reading time** with a mechanical digit-roll animation
- Secondary readout: longest word, average word length, paragraph count, character count without spaces
- Light / dark theme toggle
- Copy to clipboard and download as `.txt`
- Fully responsive, keyboard-accessible, respects `prefers-reduced-motion`

## Tech stack

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)
- Plain CSS — custom design system via CSS variables, no UI framework

## Getting started

### Prerequisites
- Node.js 18 or later

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/typeset.git
cd typeset
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

### Build for production

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build locally
```

## Project structure
