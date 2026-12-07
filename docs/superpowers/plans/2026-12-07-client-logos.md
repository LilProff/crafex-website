# Client logos and write-ups Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show all 17 Craféx client brands (a moving logo stream on Home, a still grid on Work) and replace the empty write-ups with the client's own words.

**Architecture:** Logos are converted once, offline, from the client's JPEGs into one-colour transparent PNGs by a small Python script. Content lives in `src/content/work.js`; a pure sizing helper gives every logo the same visual weight; two components (`BrandTile`, `LogoStream`) render the brands. The stream is CSS-only motion (two copies of the row sliding left), with a pause button and a still layout for people who have turned motion off.

**Tech Stack:** React 18 + Vite, Tailwind 3 and `src/index.css`, Vitest. Python 3 + Pillow for the one-off logo conversion. No new npm packages.

**Spec:** `docs/superpowers/specs/2026-12-07-client-logos-design.md`

## Global Constraints

- Nothing invented: brands show name and logo only; write-ups are the client's words with typing slips fixed.
- Plain language on screen; no short forms.
- Logo colour is site ink `#1B1022`; lettering is Mona Sans (already loaded).
- No new npm packages. Motion must stop for `prefers-reduced-motion: reduce`.
- "Two Shoes Production" becomes "Two Shoes Productions"; "Parcel Nigeria" is always "Parcels Nigeria".
- This folder (`clc\crafex`) is not a git repo. Commits happen only in Task 5, in `C:\Users\Trucksoft IT\dev\crafex-website`.

## Review Focus

1. Phone width (375px): the stream must not make the page scroll sideways; long names (United Sports of Africa) stay inside their tile. Checked in Task 5, step 3.
2. Motion turned off: a still, wrapped grid; the hidden second copy and the pause button do not show. Checked in Task 5, step 3.
3. Screen readers: the second copy is hidden from them; each logo is described by its brand name; the heading is a real heading. Checked in Task 5, step 3 (markup assertions in the browser).
4. Loop seam: no visible jump when the loop restarts (each copy carries its own trailing gap). Checked in Task 5, step 3.
5. Faint parts of logos survive the one-colour redraw (Larry Exotic's car outline, Iris Express's gold "S", Velanta's gradient) and Regville's pale box does not show as a rectangle. Checked in Task 1, step 4.

---

### Task 1: One-colour logo files

**Files:**
- Create: `scripts/make-logo.py`
- Create: `public/logos/<slug>.png` (12 files)

**Interfaces:**
- Produces: PNG files named by slug in `public/logos/`, and a printed `slug ratio` line per file (width ÷ height, 2 decimals) that Task 2 copies into `brands`.

Source pictures are staged, numbered, in `C:\Users\TRUCKS~1\AppData\Local\Temp\claude\s\571561300324\scratchpad\logos-in\all\` (originals: `Downloads\logos and stuffs`). Slugs: 01 `next-page-tutors`, 02 `the-chefs-table`, 03 `zylus-homes-property`, 04 `larry-exotic-autos`, 05 `regville-associates`, 06 `the-wealth-foundation`, 07 `iris-express`, 08 `virtual-focus-accountants`, 09 `velanta-solutions`, 10 `finnovo`, 11 `tadd-events`, 12 `parcels-nigeria`.

- [ ] **Step 1: Write `scripts/make-logo.py <input> <output.png>`** using this method (colour distance, so dark-background logos like TADD need no special case):

```text
bg     = median RGB of the outer 3px frame
dist   = Euclidean RGB distance of each pixel from bg, divided by 441.7
alpha  = clamp((dist - 0.06) / 0.30, 0, 1)
crop   = bounding box of alpha > 0.04, plus 2% padding
colour = every pixel #1B1022, alpha as above
resize = fit inside 640 x 200 (Lanczos), never enlarge
save   = PNG, optimised; print "<slug> <width/height rounded to 2 dp>"
```

- [ ] **Step 2: Run it on all 12** with `python -I scripts/make-logo.py <in> public/logos/<slug>.png`. Expected: 12 lines printed, 12 files, each under 40 KB.
- [ ] **Step 3: Make a check sheet**: all 12 outputs drawn on the site's paper colour `#F8F7FC`, 4 across, saved to the scratchpad.
- [ ] **Step 4: Look at the sheet** (Review Focus 5). Every logo is readable; no rectangle behind Regville; Larry's car outline and Iris's "S" are visible. If a faint part is lost, lower the 0.30 divisor for that file only and rerun.

### Task 2: Brands and write-ups in the content file

**Files:**
- Modify: `src/content/work.js`
- Create: `src/lib/logos.js`
- Modify: `tests/content.test.js`
- Create: `tests/logos.test.js`

**Interfaces:**
- Produces: `export const brands: Array<{ name: string, logo: string, ratio: number }>` (`logo` is the slug or `''`; `ratio` is 0 when no logo). Clients and events swap their one-line `note`/`what` for `story: string[]` (empty array = no write-up). `export function logoSize(ratio: number, area = 2600, maxH = 64, maxW = 200): { width: number, height: number }`: equal-area sizing, rounded to whole pixels; height clamped first, then width (clamping one recomputes the other from the ratio).

- [ ] **Step 1: Write the failing tests.**

`tests/logos.test.js`:
```js
expect(logoSize(1)).toEqual({ width: 51, height: 51 })
expect(logoSize(4)).toEqual({ width: 102, height: 25 })
expect(logoSize(0.5)).toEqual({ width: 32, height: 64 })   // height clamped
expect(logoSize(20)).toEqual({ width: 200, height: 10 })   // width clamped
```

`tests/content.test.js`, new `it` blocks:
```js
it('lists all seventeen brands once each', ...)
  // brands.length === 17; names unique; includes each of:
  // 'Virtual Focus Accountants','Finnovo','Next Page Tutors','The Chef’s Table','Fly With Feyi',
  // 'TADD Events','Fundlush','GamesHut','Zylus Homes & Property','Larry Exotic Autos',
  // 'Regville Associates','The Wealth Foundation','Iris Express','Velanta Solutions',
  // 'United Sports of Africa','Parcels Nigeria','Two Shoes Productions'
it('has a file and a shape for every brand logo', ...)
  // brands with logo: exactly 12; fs.existsSync(public/logos/<logo>.png); ratio > 0
  // brands without logo: exactly Fly With Feyi, Fundlush, GamesHut,
  // United Sports of Africa, Two Shoes Productions; ratio === 0
it('carries the client’s write-ups', ...)
  // every client story has 2 paragraphs; events[0] (FGC) story has 2 paragraphs
  // clients[2].name === 'Two Shoes Productions'
  // JSON of clients+events contains no 'Parcel Nigeria', no '\uFFFD', no double space
```

- [ ] **Step 2: Run `npm test`.** Expected: FAIL (`brands` undefined, `logoSize` missing).
- [ ] **Step 3: Implement `logoSize` in `src/lib/logos.js`** (h = √(area/ratio), w = √(area·ratio); clamp h to maxH, then w to maxW).
- [ ] **Step 4: Update `src/content/work.js`.** Add `brands` in this order (names spread among logos): Virtual Focus Accountants, Finnovo, Fly With Feyi, Next Page Tutors, The Chef’s Table, United Sports of Africa, TADD Events, Zylus Homes & Property, Fundlush, Parcels Nigeria, Larry Exotic Autos, GamesHut, The Wealth Foundation, Iris Express, Two Shoes Productions, Regville Associates, Velanta Solutions. Ratios from Task 1's printout. Replace client `note` and FGC `what` with `story`, word for word as below; the camp event keeps its one line as a one-item `story`.

United Sports of Africa:
1. While a good brand will have an online profile, it also requires a defined brand personality and an appropriate strategy that appeals to the correct market. We enhanced the brand profile of United Sports of Africa using social media, brand and event packaging. We aimed to produce a unified brand experience which effectively conveyed the brand vision and increased awareness and engagement with the brand’s work and projects.
2. Alongside the social media management, we analysed how the brand should portray itself. Ensuring that its digital, visual and event-based profiles were all aligned, we analysed, developed and presented the brand in order to create a distinctive brand which could engage with and develop better links with its target audience and effectively convey its added benefits.

Parcels Nigeria:
1. While we recognised that it was important for Parcels Nigeria to maintain an active social media profile, our main aim was to produce highly relevant social media content. This was so that the right audience could engage with the brand. We recognised that although awareness can be raised via social media, this does not automatically result in income being generated.
2. Therefore, we developed purposeful content to firstly capture the interest of prospective clients, and then to stimulate and promote sales. Our strategic content and audience-orientated communication enabled Parcels Nigeria to successfully progress from merely engaging with its audience via social media, to using social media to support tangible business development.

Two Shoes Productions:
1. Every great film includes a story and how this is told can be key. Throughout the project, we produced interesting content for Two Shoes Productions which reflected the film and enabled the brand to further tell its story to its target market.
2. We analysed the creative nature of the project, and then developed content to successfully tell the brand’s vision. It was essential that this content was both interesting and allowed for a connection with the target audience.

FGC Skill Acquisition Program:
1. We believe that knowledge can be further enhanced when it is disseminated. In order to provide students with hands-on digital knowledge, we have therefore worked with the FGC Skill Acquisition Program. We ran training sessions exploring areas such as social media, content development and basic digital profiling.
2. As well as analysing and conveying theoretical information, we introduced students to the industry by incorporating our agency experience to explain how digital marketing is actually applied. For us, working with the FGC Skill Acquisition Program was not purely about providing skills. We wished to inspire and empower the future generation and display how beneficial it can be to merge creativity with digital knowledge.

- [ ] **Step 5: Run `npm test`.** Expected: all pass.

### Task 3: Brand tile and logo stream

**Files:**
- Create: `src/components/BrandTile.jsx`
- Create: `src/components/LogoStream.jsx`
- Modify: `src/index.css` (append a `/* Logo stream */` block)

**Interfaces:**
- Consumes: `brands`, `logoSize` (Task 2).
- Produces: `<BrandTile brand={brand} decorative={false} />` renders `<img src="/logos/<logo>.png" alt="<name>" width height loading="lazy">` sized by `logoSize(ratio)` and scaled by CSS variable `--logo-scale` (1 on wide screens, 0.8 under 640px), or, with no logo, the name in Mona Sans semibold, `nowrap`. `decorative` sets `alt=""`. `<LogoStream />` takes no props and renders the whole section.

- [ ] **Step 1: Build `BrandTile`.**
- [ ] **Step 2: Build `LogoStream`.** A `<section aria-labelledby="trusted">` with heading "Brands that have trusted us", a pause button (visible text "Pause" / "Play", `aria-pressed`, accessible name "Pause the moving logos"), and a viewport containing a track of two identical `<ul>`s; the second has `aria-hidden="true"` and decorative tiles. Each `<ul>` carries its own right padding equal to the gap so `translateX(-50%)` loops without a jump. One loop: 50 seconds, linear, infinite. Paused by the button, by `:hover` on the viewport, and by `:focus-within` on the section. Edge fade with `mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)`. Under `prefers-reduced-motion: reduce`: no animation, first list wraps and centres, the second list and the pause button are `display: none`. The viewport has `overflow: hidden`.
- [ ] **Step 3: Run `npm run build`.** Expected: builds with no errors.

### Task 4: Put it on the pages

**Files:**
- Modify: `src/pages/Home.jsx` (stream after `<Hero />`; band heading becomes "Work we can tell you about")
- Modify: `src/pages/Work.jsx` (`ClientText` renders `story` paragraphs or "Write-up to come."; classroom cards render `story`; new section after the three write-ups)

- [ ] **Step 1: Make the changes.** The Work page's new section: heading "Every brand we have worked with" with the count "17 brands" beside it (from `brands.length`), then all `BrandTile`s in a still, wrapped grid on the paper ground.
- [ ] **Step 2: Run `npm test` and `npm run build`.** Expected: all pass, build clean.

### Task 5: Check in the browser, hand over, ship

**Files:**
- Modify: `README.md` (how to add a logo; remove the write-ups and the "OK to name clients" items from "Still waiting")

- [ ] **Step 1: Start `npm run dev`** (port 5183).
- [ ] **Step 2: Check Home and Work at 1440px wide** by eye: the stream moves, pauses on hover and with the button; logos look evenly weighted; the Work grid shows 17.
- [ ] **Step 3: Check at 375px and with motion turned off** (Review Focus 1 to 4): `document.documentElement.scrollWidth === innerWidth` on both pages; screenshot the loop seam; emulate reduced motion and confirm one still list with no pause button; confirm with a page script that the second list is `aria-hidden` and every visible logo's `alt` equals its brand name.
- [ ] **Step 4: Update the README.**
- [ ] **Step 5: Copy to the git working copy and ship.** In `C:\Users\Trucksoft IT\dev\crafex-website`: switch to `main`, pull, branch `client-logos-2026-12`, copy changed and new files across (not `node_modules`, `dist`, or the two old `crafex design` HTML files), run `npm test` and `npm run build` there, commit, push, open a pull request, merge it, and wait for the Vercel deployment.
- [ ] **Step 6: Verify live:** fetch `https://crafex-website.vercel.app/` and `/work`, and confirm the stream and the 17-brand grid show in a real browser.
