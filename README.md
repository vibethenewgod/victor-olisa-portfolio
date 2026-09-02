# Victor Olisa — Portfolio

A monochrome editorial portfolio. Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lenis.

```bash
npm run dev     # http://localhost:4321
npm run build
npm run start
```

---

## Where the content lives

Everything on the site is driven by plain TypeScript objects in `/data`. You should never need to
open a component to change what the site says.

| File | Controls |
| --- | --- |
| `data/site.ts` | Your name, roles, the hero statement, **email, phone, Instagram, CV path**, and the nav |
| `data/projects.ts` | Every project — videography, web and creative direction |
| `data/collaborations.ts` | Brands, companies and projects you've worked with |
| `data/sections.ts` | **Which homepage sections are switched on** |
| `data/capabilities.ts` | The four capability groups |
| `data/lab.ts` | Lab experiments |
| `data/experience.ts` | Roles and dates |
| `data/notes.ts` | Notes / writing |

### First things to replace

1. `data/site.ts` — `contact.cv` (drop the PDF into `/public`) and `site.url` (the live domain).
2. Drop your CV at `public/victor-olisa-cv.pdf` (or change `contact.cv`).
3. `data/experience.ts` — verify the first entry and add the rest.
4. Replace every entry marked `placeholder: true` with real work, then delete the flag.

> Anything with `placeholder: true` renders as an empty editorial plate and shows a small
> "add your content here" hint. Both disappear on their own once the flag is gone — the hints
> are conditional, so nothing leaks to a live visitor once the data is real.

---

## Adding work

### A film

```ts
{
  slug: "lagos-nights",
  title: "Lagos Nights",
  category: "videography",
  year: "2025",
  description: "One line about the piece.",
  services: ["Direction", "Camera", "Edit"],
  video: { provider: "youtube", id: "dQw4w9WgXcQ", aspect: "16 / 9" },
  externalUrl: "https://youtube.com/watch?v=...",
  featured: true,
}
```

- `provider` is `youtube`, `vimeo` or `file` (a path under `/public` for a self-hosted mp4).
- `aspect` is any CSS ratio — use `"9 / 16"` for vertical work and it lays out in a narrow column.
- Nothing is requested from YouTube or Vimeo until a visitor presses play.

### A web or creative-direction project

Fill in `overview`, `role`, `whatIDid`, `tools`, `images` and `liveUrl`. Each one gets its own
case-study page automatically at `/work/web/<slug>` or `/work/creative-direction/<slug>`.

### Images

Put files in `public/images/` and reference them as `"/images/name.jpg"` in `thumbnail` or `images`.
Your portrait goes in `components/sections/About.tsx` — uncomment the `src` line on the `Plate`.

---

## The design system

- **Two canvases.** `canvas-ink` (near-black) and `canvas-paper` (warm off-white). Sections
  alternate between them; the inversions mark changes of subject. Components never hard-code a
  colour — they use `bg-bg`, `text-fg`, `text-muted`, `border-line`, which resolve from whichever
  canvas wraps them.
- **One typeface.** Archivo for everything, JetBrains Mono for metadata labels only.
- **Fluid type.** `text-mega` → `text-label` are all `clamp()`-based; they scale continuously
  rather than jumping at breakpoints.
- **Spacing is the design.** `py-section`, `py-section-sm`, `--spacing-gutter`. Widen these before
  you add decoration.
- **One entrance gesture.** `<Reveal>` for blocks, `<TextReveal>` for headings. Everything shares
  the same 0.9s `cubic-bezier(0.16, 1, 0.3, 1)` rise so the page has a single temperament.
- **Reduced motion** is respected everywhere: Lenis is disabled, reveals become fades, the
  marquee stops, the custom cursor never mounts.

### Two things to know before editing CSS

`.mask-word` (the per-word reveal clip box) needs `white-space: nowrap` and `width: max-content`,
and the animated span inside it must be `block`, not `inline-block` — nested inline-blocks resolve
their width against an unresolved parent and collapse, which clips the word being revealed.
`text-wrap: balance` triggers the same collapse, so it is opt-in via `.balance` rather than applied
to headings globally.

---

## Routes

```
/                             home (12 sections, in brief order)
/work/videography             the video portfolio
/work/web                     web index → /work/web/[slug]
/work/creative-direction      index  → /work/creative-direction/[slug]
/lab                          filterable experiments
/notes                        notes index → /notes/[slug]
```

---

## Showing and hiding sections

`data/sections.ts` holds one switch per homepage section:

```ts
{ id: "lab", label: "The Lab", enabled: false },
```

Flipping `enabled` does three things at once: the section leaves the page, its
link leaves the nav and footer, and **the numbering of every later section closes
up** so the index never shows a gap. `/lab` and `/notes` also stop resolving as
URLs while their section is off, so nothing half-finished is reachable.

The Lab and Notes are currently **off**. Turn either back on by setting
`enabled: true` — the content already waiting in `data/lab.ts` and
`data/notes.ts` will appear.

---

---

## Videography

Two views of the same set of films:

- **Homepage** — the ten marked `featured: true` in `data/projects.ts`, shown as
  a staggered wall. Change which ten by moving the flag; the order on the page
  is the order in the file.
- **`/work/videography`** — the full archive, filterable by series.

Each tile shows a still. Hovering starts the real clip, muted, in place, so the
work itself becomes the hover state. Clicking opens it full height with sound,
and the arrow keys move between films.

Nothing costly loads up front: tiles paint from a JPEG, and no video is fetched
until a pointer actually lands on one.

### Posters

`scripts/posters.mjs` grabs a frame from every film and writes it to
`public/images/films/`. These **are** committed — they are small, and the tiles
depend on them.

```bash
npm run dev                                   # in another terminal
node scripts/posters.mjs                      # frame at 1.5s
AT=4 ONLY=vlog-01 node scripts/posters.mjs    # retake one, later frame
```

Needs puppeteer (`npm i -D puppeteer`). Re-run after adding footage.

### `scripts/faststart.py`

Camera exports put the `moov` atom (the index) at the *end* of the file, so a
browser has to download the whole clip before it can play or seek. This script
moves it to the front — a byte-level remux, no re-encoding, no quality loss.
It took metadata loading on these files from "download 34MB" to 24ms.

```bash
python3 scripts/faststart.py <folder> --out public/videos --rename
```

Run it on any new footage before adding it.

### Getting the videos onto the live site

**The `.mp4` files are deliberately not committed.** They are 863MB of
camera-quality exports — 30–80MB each. Committing them would bake that into the
repo history permanently, and GitHub warns above 50MB per file.

The posters mean the page looks right regardless, but hover previews and
playback need the files. Pick one:

1. **Compress them**, if you want to keep them self-hosted. With ffmpeg
   (`brew install ffmpeg`), roughly 8-10x smaller with no visible loss:

   ```bash
   for f in public/videos/*.mp4; do
     ffmpeg -i "$f" -vf scale=1080:-2 -c:v libx264 -crf 26 -preset slow \
       -c:a aac -b:a 128k -movflags +faststart "${f%.mp4}-web.mp4"
   done
   ```

   Then drop `public/videos/*.mp4` from `.gitignore` and commit the `-web` files.

2. **Host them elsewhere** — Vimeo, YouTube, Cloudflare Stream or Mux — and
   switch each entry over:

   ```ts
   video: { provider: "vimeo", id: "123456789", aspect: "9 / 16" },
   ```
