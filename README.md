# Penguin Birthday 💌

An interactive, single-page birthday website with a hand-drawn, paper-craft feel —
inspired by the "penguin birthday" template. Built with React 19 + Vite, no backend.

The whole experience is one flow:

```
gift → "why did you click no?" → birthday → choose a penguin
        ↳ a letter  ↳ our memories  ↳ a question → miss you → I love you
```

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the production build
```

## Make it yours

Almost everything lives in **`src/content.js`** — names, messages, answers, button
labels and photo slots.

### Add photos

1. Drop images into `src/assets/photos/` (square-ish works best).
2. Uncomment the matching `import` lines at the top of `src/content.js`.
3. Replace `null` with the imported name, e.g. `photo: letterPhoto`.

Photo slots:

| Slot | Where it appears |
| --- | --- |
| `letter.photo` | the letter page |
| `memories.items[0..3].photo` | the four polaroids |
| `valentine.photo` | the "Will you be mine?" page |

Until a photo is added, a soft illustrated placeholder is shown.

### Change the look

- **Colours & fonts** — CSS variables at the top of `src/index.css`
  (Google Fonts are loaded in `index.html`).
- **Layout & animation** — `src/App.css`
- **Penguin artwork** — `src/components/Penguin.jsx`, `PenguinPeek.jsx`

## Structure

```
src/
  content.js          ← all copy + photo slots
  App.jsx             ← screen state machine
  screens.jsx         ← one component per screen
  components/         ← penguins, polaroids, confetti, doodles
  App.css / index.css ← styles
  assets/photos/      ← put your photos here
```

## Notes

- Responsive down to small phones, and respects `prefers-reduced-motion`.
- No analytics, no network calls at runtime — fonts are the only external asset.
