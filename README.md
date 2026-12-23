# Aaron Chung — Portfolio

An animated, data-driven portfolio built with **React 19 · TypeScript · Vite · Tailwind v4 · Framer Motion · D3**.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build → dist/
npm run preview   # serve the production build
```

## Editing content

All copy lives in **`src/data/resume.ts`**: profile, stats, experience, expertise, skills and the
tech-by-company matrix that drives the charts. Update that file and every section follows.

## Sections & motion highlights

| Section | What's animated |
| --- | --- |
| Hero | D3 force-simulated particle network on canvas (quadtree neighbour links, cursor repulsion), letter-stagger name, rotating role text, typed code card, scroll parallax |
| About | Word-by-word text reveal, spring counters, "decode" scramble stat |
| Expertise | Infinite tech marquee, 3D tilt cards with pointer sheen |
| Experience | Scroll-linked gradient timeline, spring-in nodes, expandable highlight grids with layout animation |
| Systems | Animated SVG architecture diagram: edges draw in, data packets flow, hover tracing |
| Skills | Draggable D3 force graph (categories anchored on an ellipse) with filter chips + hover focus; D3 swimlane chart of the stack across each company |
| Global | Scroll progress bar, hide-on-scroll glass navbar with shared-layout pill, cursor spotlight, film grain |

`prefers-reduced-motion` is respected (Framer `MotionConfig reducedMotion="user"`, and the particle field renders a static frame).

## Structure

```
src/
  data/resume.ts            # content
  components/
    d3/                     # ParticleNetwork, SkillGraph, StackEvolution
    sections/               # Navbar, Hero, About, Expertise, Experience, Systems, Skills, Contact
    ui/                     # SectionHeading, Magnetic, TiltCard, CursorGlow
  hooks/useElementSize.ts   # ResizeObserver for responsive charts
```

## Deploy

Static output in `dist/`, so it works on Vercel, Netlify, Cloudflare Pages or GitHub Pages with no config
(for GitHub Pages under a sub-path, set `base` in `vite.config.ts`).
