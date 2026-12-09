# Nishant Kumar | Portfolio

Personal portfolio for a C++ / EDA software engineer (Siemens EDA, Tessent DFT), covering experience, shipped projects and skills.

**Live:** https://nkofficial07.github.io/Portfolio-Website/

## Sections

- **Hero**: role, headline metrics and a rotating C++ optimisation snippet
- **About**: bio, education, mentoring and volunteering
- **Experience**: timeline with expandable bullet points
- **Projects**: four case studies with live demos, source links, screenshots and a lightbox
- **Playground**: smaller practice projects, including a hosted pathfinding visualizer
- **Skills**: grouped by area
- **Contact**: email (with copy-to-clipboard), resume download and social links

## Stack

- React 17 on Create React App, plain CSS (no UI framework)
- `react-icons` for icons; everything else is hand-written
- Fonts (Inter, JetBrains Mono) self-hosted from `public/fonts`
- Project screenshots served as WebP
- Deployed to GitHub Pages with `gh-pages`

## Design notes

- Dark "silicon" look: near-black base, a faint die-grid, indigo and mint accents, amber used sparingly
- Liquid-glass surfaces (blur, saturation, edge highlights) with a pointer-following sheen
- Card tilt and magnetic buttons on fine pointers only
- Respects `prefers-reduced-motion` and `prefers-reduced-transparency`
- Skip link, labelled landmarks, visible focus states

## Development

```bash
npm install
npm start          # dev server on http://localhost:3000/Portfolio-Website
npm run build      # production build
npm run deploy     # build and publish to the gh-pages branch
```

## Structure

```
src/App.js        components (Nav, Hero, About, Experience, Projects, ...)
src/data.js       all content: profile, experience, projects, skills
src/styles.css    design tokens, layout, glass layer, responsive rules
public/           index.html, fonts, project images, resume, social preview
```

Content lives in `src/data.js`, so most edits do not touch the components.

&copy; Nishant Kumar
