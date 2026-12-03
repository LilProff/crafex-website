# Craféx Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A five-page Craféx Creative site in `clc\crafex`, redesigned around "the accent", holding only real client content, with enquiries that genuinely reach the client.

**Architecture:** Single-page React app with client-side routes. Pages are thin; all wording lives in `src/content/*.js`, all enquiry logic in `src/lib/enquiry.js`, all look-and-feel tokens in `tailwind.config.js` and `src/index.css`. Hosting rewrites every path to `index.html`.

**Tech Stack:** React 18, Vite 5, Tailwind 3, react-router-dom 6, GSAP + ScrollTrigger, Lenis, `@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/instrument-sans`, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-02-crafex-redesign-design.md`

## Global Constraints

- No invented client, award, number, quote or person. Team tiles use initials, never stock faces.
- Every stand-in picture is registered in `src/content/images.js` with `standIn: true` and renders a visible "Stand-in photo" tag.
- Colours: paper `#F3EEE4`, ink `#1B1022`, purple `#643D91`, lilac `#D9CCF0`, yellow `#FFC629`. No gradients, glow or glass.
- Fonts: Bricolage Grotesque (headlines), Instrument Sans (text), self-hosted.
- All motion off under `prefers-reduced-motion: reduce`. Pinned sideways section only at `min-width: 1024px`.
- One orchestrated motion moment (the hero accent window). No fade-up on every section.
- No all-caps tracked labels, no arrows appended to links, no numbering except the six process steps (a real sequence).
- The form never shows success unless delivery was confirmed by the form service.
- Phone `+234 903 852 0854` (WhatsApp `2349038520854`), email `crafexcreative@gmail.com`, Ikeja, Lagos, Nigeria.
- No commits or pushes (owner rule). Old folder `crafex-portfolio` untouched.
- Owner-facing screens use plain words.

## Review Focus

- Opening `/work`, `/services`, `/about`, `/contact` directly or refreshing: page loads, not "not found". Pinned by `vercel.json` rewrite (Task 1) and an unknown path showing the NotFound page (Task 6).
- Enquiry message containing `&`, `#`, emoji, or line breaks: arrives intact in WhatsApp and email links. Pinned in `tests/enquiry.test.js` (Task 3).
- Form service down or no key set: visitor is told plainly and offered WhatsApp; never a false "sent". Pinned in `tests/enquiry.test.js` (Task 3).
- A review with no quote, or an empty booking link: nothing renders for it. Pinned in `tests/content.test.js` (Task 2).
- 360px-wide phone: no sideways scrolling, headline does not overflow. Checked in the browser (Task 8).

---

## File map

```
index.html  package.json  vite.config.js  tailwind.config.js  postcss.config.js  vercel.json  .gitignore
public/  logo.png  standins/*.jpg  robots.txt
src/main.jsx          entry, font imports
src/App.jsx           routes, smooth scroll, page-change wipe, scroll reset
src/index.css         tokens, base type, shared utility classes
src/content/site.js   name, punchline, contact, socials, booking terms, beliefs, story
src/content/services.js   six services, engagement types, platforms
src/content/work.js   clients, events, reviews, publishedReviews()
src/content/team.js   four people
src/content/process.js    six steps
src/content/faqs.js   20 questions in four groups
src/content/images.js stand-in picture registry
src/lib/enquiry.js    message building, links, validation, sending
src/lib/motion.js     reducedMotion(), useLines()
src/components/       Accent, Wordmark, Nav, Footer, Picture, Button, PageHead, ServiceList, ProcessRail, Faq, CtaBand
src/pages/            Home, Work, Services, About, Contact, NotFound
tests/enquiry.test.js  tests/content.test.js
```

### Task 1: Project shell

**Files:** Create `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `vercel.json`, `.gitignore`, `index.html`, `src/main.jsx`, `src/index.css`, `public/logo.png` (copied from `crafex-portfolio\logo.png`).

**Produces:** Tailwind colour names `paper`, `ink`, `purple`, `lilac`, `sun`; font families `font-display`, `font-sans`; scripts `dev`, `build`, `preview`, `test`.

- [ ] Write config files with the Global Constraints values. `vercel.json`: `{"rewrites":[{"source":"/(.*)","destination":"/index.html"}]}`.
- [ ] `npm install`, then `npm run build`. Expected: build completes, `dist/index.html` exists.

### Task 2: Content

**Files:** Create `src/content/{site,services,work,team,process,faqs,images}.js`, `tests/content.test.js`.

**Produces:** `site`, `services` (6 items `{slug,name,line,includes[]}`), `clients`, `events`, `reviews`, `publishedReviews()`, `team` (4 `{name,role,initials}`), `steps` (6 `{n,title,body,note}`), `faqGroups` (4 groups, 20 items `{q,a}`), `images` (map of key to `{src,alt,standIn}`).

- [ ] Write `tests/content.test.js`: service names equal the six in the spec, in order; `faqGroups` flattens to 20; `team` has 4 and no `photo`; every `images` entry has `standIn === true` and non-empty `alt`; `publishedReviews()` returns `[]` while quotes are empty; `site.bookingUrl === ''`.
- [ ] Run `npm test`. Expected: fails (modules missing).
- [ ] Write the content files from the client's form. Run `npm test`. Expected: pass.

### Task 3: Enquiries

**Files:** Create `src/lib/enquiry.js`, `tests/enquiry.test.js`.

**Produces:**
- `validateEnquiry(form) -> { ok: boolean, errors: Record<string,string> }` (name, contact and message required; contact must look like an email or a phone number)
- `buildEnquiryText(form) -> string` (labelled lines, skips empty fields)
- `whatsappUrl(form) -> string` (`https://wa.me/2349038520854?text=` + encoded text)
- `mailtoUrl(form) -> string`
- `sendEnquiry(form, { key, fetchImpl }) -> Promise<{ ok: boolean, reason?: 'no-key' | 'failed' }>` (POST JSON to `https://api.web3forms.com/submit`; ok only when response JSON has `success: true`)

- [ ] Write tests: empty form fails with three errors; text with `&`, `#`, emoji and a line break round-trips through `decodeURIComponent` of both links; `sendEnquiry` with no key resolves `{ok:false, reason:'no-key'}` without calling fetch; rejected fetch and `success:false` both resolve `{ok:false, reason:'failed'}`; `success:true` resolves `{ok:true}`.
- [ ] Run, see fail; implement; run, see pass.

### Task 4: Shared pieces and pictures

**Files:** Create `src/lib/motion.js`, `src/components/*.jsx`, `public/standins/*.jpg`.

**Produces:** `<Accent className />` (the leaning stroke), `<Wordmark className />` ("Craféx" with the drawn accent), `<Picture name ratio cut />` (reads `images[name]`, shows the tag when `standIn`), `<Button to|href variant>`, `<PageHead title lead />`, `<ServiceList />`, `<ProcessRail />`, `<Faq groups />`, `<CtaBand />`, `<Nav />`, `<Footer />`; `useLines(ref)`, `reducedMotion()`.

- [ ] Download stand-in pictures (freely licensed), resize to at most 1600px wide, register in `images.js`.
- [ ] Build components. `npm run build` passes.

### Task 5: Home

**Files:** Create `src/pages/Home.jsx`, `src/App.jsx`.

- [ ] Sections in order: hero (punchline, accent window), statement, services, worked-with band, how we work, invitation.
- [ ] Hero accent window opens to full width on scroll (desktop), static on phones and reduced motion.

### Task 6: Work, Services, About, NotFound

**Files:** Create `src/pages/{Work,Services,About,NotFound}.jsx`; routes in `src/App.jsx`.

- [ ] Work shows clients and events; reviews section renders only when `publishedReviews().length > 0`.
- [ ] Unknown path renders NotFound with a link home.

### Task 7: Contact

**Files:** Create `src/pages/Contact.jsx`.

- [ ] Form uses `validateEnquiry`; "Send enquiry" calls `sendEnquiry` with `import.meta.env.VITE_WEB3FORMS_KEY`; on `no-key` or `failed` it says so plainly and offers the WhatsApp and email links built from the same form. "Send on WhatsApp" is always available.
- [ ] Booking terms and all 20 questions shown.

### Task 8: Check everything

- [ ] `npm test` passes; `npm run build` passes.
- [ ] In a browser at 1440px and 390px (and 360px): every page, no sideways scroll, no console errors, direct load of each route works under `npm run preview`.
- [ ] Reduced-motion check: content visible with motion off.
- [ ] Search the source for leftovers from the old site (`Adeyemi`, `PayBridge`, `901 234`, `unsplash.com` hot-links): none.
