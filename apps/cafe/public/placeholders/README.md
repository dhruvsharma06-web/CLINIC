# Photo and video slots for a real client

The demo uses Mixkit stock footage and stills (see `public/media/CREDITS.md`). For a real café, replace them with the client's own, keeping the same file names in `public/media/`, and update sizes/alt text in `src/content/cafe.ts` → `photos`.

- Hero film: `pour.mp4` (landscape, ~1600px, 10–15s, no audio, H.264, < 2 MB) and `pour-m.mp4` (portrait 720×1280), plus a still for each (`pour-poster.webp`, `pour-poster-m.webp`). A slow pour into the café's own cup on a dark background works best.
- `barista.webp`: the owners behind the counter (Story section)
- `counter.webp` (large tile), `latte.webp`, `beans.webp`, `regulars.webp`, `terrace.webp`, `breakfast.webp`: gallery and Instagram strip
- Menu items: the illustrations in `components/art/FoodArt.tsx` stay until there is one photo per item
