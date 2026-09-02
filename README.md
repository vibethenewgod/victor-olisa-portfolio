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

### The pipeline

Three steps turn a camera export into something a browser can serve. All three
use tools already on macOS — no ffmpeg, no Homebrew.

```bash
# 1. Move the moov atom to the front so the file streams progressively.
python3 scripts/faststart.py "<source folder>" --out public/videos --rename

# 2. Compress to ~608x1080 at 1100kbps (about a quarter the size).
./scripts/compress-all.sh 1080 1100 public/videos/web
mv public/videos/web/*.mp4 public/videos/ && rmdir public/videos/web

# 3. Grab a poster frame from each film (needs the dev server running).
node scripts/posters.mjs
```

**`faststart.py`** — camera exports put the `moov` atom (the index) at the *end*
of the file, so a browser has to download the whole clip before it can play or
seek. This moves it to the front: a byte-level remux, no re-encoding, no quality
loss. It took metadata loading from "download 34MB" to 24ms.

**`compress.swift` / `compress-all.sh`** — transcodes with AVFoundation, which
ships with macOS. The eighteen films went from 863MB to 250MB with no visible
loss at the sizes they are displayed. Run one file directly to experiment:

```bash
swift scripts/compress.swift in.mp4 out.mp4 1080 1100   # longEdge, kbps
```

**`posters.mjs`** — pulls a frame from each film through headless Chrome and
writes it to `public/images/films/`. Needs puppeteer (`npm i -D puppeteer`).

```bash
AT=4 ONLY=vlog-01 node scripts/posters.mjs   # retake one, later frame
```

If a poster catches an awkward transition, either retake it as above or set
`posterAt` on that entry in `data/projects.ts`.

### What is and isn't committed

The compressed films in `public/videos/*.mp4` **are** committed (250MB total,
largest file 21MB) along with their posters, so the site works from a fresh
clone and on any deploy. The camera-quality masters are not.

If you would rather not carry the video in git, move the files to Vimeo,
YouTube, Cloudflare Stream or Mux and change one line per film:

```ts
video: { provider: "vimeo", id: "123456789", aspect: "9 / 16" },
```

---

## Before sharing the link

A few switches exist so nothing unfinished is ever visible:

- `data/sections.ts` — The Lab and Notes are off. Their pages 404 while off.
- `contact.cvReady` in `data/site.ts` — `false` hides the CV link everywhere
  rather than pointing at a missing PDF. Flip it once the file is in `/public`.
- `site.portrait` — empty, so About runs as type only instead of showing an
  empty frame. Set a path to bring the photo in.
- Web and Creative Direction have no case studies yet, so they present
  themselves and point at contact rather than showing empty entries.
