# RP Saibabu — Cinematic Portfolio

React 19 + TypeScript + Vite + Tailwind CSS v4 + framer-motion + Lenis. This is the same stack as the
design reference (`lohithadamisetti123/cinematic-portfolio`).

```bash
npm install
npm run dev       # local development
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
```

Deploy `dist/` to any static host (Vercel, Netlify, Cloudflare Pages). There is no server code.

## Structure

```
src/
  data/profile.ts          all copy, sourced from the two profile PDFs; edit content here
  lib/motion.ts            shared easing (expo-out 0.16,1,0.3,1), stagger and fadeUp variants
  lib/SmoothScroll.tsx     global Lenis instance + scrollTo/stop/start
  lib/intro.ts             "ready" signal from the preloader to the hero entrance
  components/
    Preloader.tsx          name char reveal, live load counter, curtain lift
    Navbar.tsx             hide-on-scroll nav, active section, mobile curtain menu, progress bar
    CustomCursor.tsx       spring cursor (reference values), "View" label over photos
    ui/                    SplitText, Reveal (Stagger/Item/FadeUp), RevealImage, Counter,
                           SectionHeading, Button (magnetic + fill), ScrollStack
    sections/              Hero, Highlights, About, Journey, Expertise, Programs, Moments,
                           Philosophy, Organizations, Credentials (+Education), Contact
public/images/             photos and logos extracted from the PDFs (WebP/PNG)
```

## Motion notes

- The hero is `position: sticky`, so later sections slide over it, as the reference's fixed video
  layer does. While it is covered it recedes (scale, fade and a darkening veil).
- ScrollStack is a port of the reference component. It measures positions with `offsetTop`, so
  CSS transforms and late-loading images don't throw off where the cards pin.
- Everything respects `prefers-reduced-motion`: Lenis is disabled, reveals are instant, the
  marquees stop, and the logo marquee becomes a static grid.
