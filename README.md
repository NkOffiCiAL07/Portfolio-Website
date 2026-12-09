# Nishant Kumar | Portfolio

Personal portfolio for a C++ / EDA software engineer (Siemens EDA, Tessent DFT), covering experience, shipped projects and skills.

**Live:** https://nkofficial07.github.io/Portfolio-Website/

## Concept

The page is a die coming alive: near-black silicon, a blueprint grid, hairline rules, mint signal traces and amber for the hot path. Flat and editorial, with big type and mono labels instead of boxed cards.

## What's in it

- **Boot sequence**: a short compile log on first visit (skippable, once per session)
- **Hero**: a canvas of circuit traces with signal pulses that speed up near the cursor, a name that decodes from noise, count-up metrics, and a rotating C++ optimisation snippet
- **Command palette**: press Cmd/Ctrl+K to jump to any section, open a live demo or source, copy the email or download the resume
- **Stage rail**, scroll progress bar and a live Noida clock
- **Experience** as an expandable ledger, **Projects** as case studies with a screenshot lightbox, **Playground**, **Skills** and a **Contact** section with copy-to-clipboard

## Stack

- React 17 on Create React App, plain CSS (no UI framework), `react-icons`
- Canvas 2D for the circuit background; no animation libraries
- Fonts (Inter, JetBrains Mono) self-hosted; project screenshots served as WebP
- Deployed to GitHub Pages with `gh-pages`

## Accessibility and motion

- Skip link, labelled landmarks, keyboard-operable palette, ledger and lightbox
- `prefers-reduced-motion` turns off the boot sequence, canvas pulses, decoding name, count-up, cursor and reveal animations
- Custom cursor and magnetic buttons only apply to fine pointers

## Development

```bash
npm install
npm start          # dev server on http://localhost:3000/Portfolio-Website
npm run build      # production build
npm run deploy     # build and publish to the gh-pages branch
```

## Structure

```
src/App.js              app shell: boot, palette, effects, section order
src/components/         Nav, Hero, CircuitCanvas, Sections, Gallery, CommandPalette, ...
src/data.js             all content: profile, experience, projects, skills
src/styles.css          design tokens, layout and responsive rules
public/                 index.html, fonts, project images, resume, social preview
```

Content lives in `src/data.js`, so most edits do not touch the components.

&copy; Nishant Kumar
