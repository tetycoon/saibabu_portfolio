# RP Saibabu — Portfolio

Animated personal portfolio for RP Saibabu, Corporate Trainer | Leadership Coach | BFSI Learning Consultant.

The animation system and component structure are adapted from
[Peach Portfolio](https://github.com/lohithadamisetti123/Peach-Portfolio) (MIT, see `LICENSE-peach-portfolio`).
All content comes from the two profile PDFs (`Saibabu BFSI profile.pdf` and `RP Sai Soft Skill.pdf`).

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # static site in dist/ (relative paths, works on any host or sub-folder)
npm run preview
```

## Edit

| What | Where |
|---|---|
| All text, numbers, journey, skills, programmes, logos, credentials | `src/data.js` (each item notes which PDF it came from) |
| Colours and fonts | `:root` at the top of `src/styles/global.css` |
| Photos | `public/img/photos`, `public/img/stickers`, `public/img/faces`, `public/img/logos` |

## Sections and signature animations

| Section | Animation (reference component) |
|---|---|
| Loader | Avatar elastic pop, progress bar, curtain wipe (Loader) |
| Hero | Masked letter reveal, squiggle draw, SplitText headline, interactive cut-out portrait |
| About | Clickable fanned photo stack with one role per photo (About) |
| Professional highlights | Staggered cards with rolling odometer numbers (Odometer) |
| Professional journey | Road that draws itself on scroll, avatar travelling along it, taped polaroids (Journey) |
| Core expertise | Draggable sticker board, Shuffle, group highlight legend (Skills) |
| Training portfolio | Scattered cards that tidy up as you scroll (Work) |
| Training moments | Polaroids that settle on scroll, "developing" photo reveal, lightbox |
| Organisations | Logo wall with random-order pop-in |
| Achievements & credentials | Certificate wall plus "by the numbers" odometers (Milestones) |
| Education | 3D flip-up diploma cards with tilt on hover |
| Contact | Card rise, swaying cut-out sticker, speech bubble (Contact) |

Curved wave edges between sections, Lenis smooth scrolling, `prefers-reduced-motion` support.
On touch screens, cursor-only effects are replaced: the portrait floats and reacts to taps, and
stickers scroll the page vertically but can be tossed sideways.

## Hero portrait

Peach Portfolio's hero swaps between ~29 transparent frames of a head turn. Only one cut-out photo
was available, so the hero leans toward the cursor in 3D with parallax layers and a spotlight instead
of faking a video sequence. To get the true head-turn effect, record 1–2 s of a slow head turn on a
plain background, export frames, remove the background, and swap `Portrait.jsx` for the reference's
`LookAt` canvas component.

## Content notes (flagged, not silently changed)

1. **Experience:** PDF 1 says "18+ years", PDF 2 says "25+ years". The site uses **25+** (PDF 2). The career start (Aug 2001) is consistent with this.
2. **Removed:** PDF 1's line about "plyometrics, core training and functional training" is fitness-training wording, so it is left out.
3. **Not published:** the home address in PDF 1, which is private information.
4. **Omitted:** "Type writing (Lower)" from PDF 1's certifications. The other PDF 1 certifications (PGDCA, SAS) are shown.
5. **Jana Small Finance Bank tenure:** Mar 2016 – Jan 2021 is shown as "4+ years" rather than rounded up to 5.
6. **Training-moment captions** describe only what is visible in each photo. No dates, places or clients are attached.
