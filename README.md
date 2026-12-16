# Qahwa & Co. — Motion

A 21-second logo reveal and promo film for a fictional Algiers coffee house, built entirely with SVG and Framer Motion. There is no video file: the film is sharp at any size and renders in both 16:9 and 9:16.

**Live demo:** https://elhaithemsaidberarma.github.io/qahwa-motion/

![The player](docs/screenshot.png)

## The film

| # | Scene | Time | What happens |
|---|---|---|---|
| 1 | Logo reveal | 0:00 – 0:05.4 | The arch draws in stroke by stroke, the cup fills, the zellige star keystone drops, steam rises, and the wordmark lands. |
| 2 | Slow coffee | 0:05.4 – 0:10 | A circle wipe opens on espresso, rain falls, and “Café lent. Âme d’Alger.” appears in French, English and Arabic. |
| 3 | Winter menu | 0:10 – 0:15.2 | Three colour panels wipe in: tamina latte, cinnamon djezva, mint and orange blossom tea. |
| 4 | Come in | 0:15.2 – 0:21 | A horseshoe-arch wipe, a zellige bloom, the lock-up, the address and the “Saha!” call to action. |

![Frames, 16:9](docs/frames.png)
![Frames, 9:16](docs/vertical.png)

## Features

- **One clock**: a single Framer Motion value drives every path, letter and panel. Play, pause, scrub and seek are frame-accurate, and the film renders identically every time.
- **SVG path animation**: the logo draws itself, the steam flows upward in a seamless loop (`pathOffset`), rain falls, masked text rises, and there are circle and arch-shaped wipes.
- **Player**: scrubber with scene markers, replay, loop, fullscreen, and keyboard shortcuts (Space, R, ← →, L, F).
- **16:9 and 9:16**: each scene has its own layout for landscape and vertical. The choice is remembered and kept in the URL.
- **Recording mode**: a clean full-screen output with no UI and no cursor. It holds the first frame for 1.5 s so you can start a screen recorder, then plays once (R to retake, Esc to leave).
- **Reduced motion**: with `prefers-reduced-motion` the page shows a static poster frame and offers *Play anyway*.
- **Live storyboard and motion spec**: clickable frames, the scene timings, and the two easing curves.
- Uses the brand system from [qahwa-brand-identity](https://elhaithemsaidberarma.github.io/qahwa-brand-identity/).

## Recording an MP4

1. Choose 16:9 or 9:16, then click **Recording mode**.
2. Record the screen with OBS (1920×1080 or 1080×1920 canvas, 60 fps), Xbox Game Bar (Win + Alt + R) or macOS (⇧⌘5).
3. Trim the 1.5 s lead-in and export as H.264 MP4.

## Tech stack

Vite · React · TypeScript · Tailwind CSS v4 · Framer Motion · React Router (HashRouter) · GitHub Pages

## Run locally

```bash
git clone https://github.com/ElhaithemSaidBerarma/qahwa-motion.git
cd qahwa-motion
npm install
npm run dev
```

## Data

Data is stored locally in your browser (`localStorage`): only your preferred aspect ratio. No account, no server.

---

Qahwa & Co. is a fictional brand created for this portfolio. Motion design and code by **El haithem Said Berarma**. MIT licensed.
