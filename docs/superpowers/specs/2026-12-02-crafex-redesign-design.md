# Craféx Creative website: redesign (approved 2026-12-02)

## Why

The current site (`Documents\crafex-portfolio`) is a skeleton filled with invented
content and a generic look: purple glow, glass cards, handwriting font, counting-up
numbers, every section pinning the scroll. The client has now sent real details.
The owner wants the same skeleton rebuilt into a site that can stand next to the
best agency sites anywhere, using only what is true.

## Goals

- Five pages: Home, Work, Services (new), About, Contact.
- Every word on the site comes from the client's form, or is a plain restatement of it.
- A look that is recognisably Craféx and not a template.
- Enquiries reach the client for real (WhatsApp, email, form).
- Direct links to any page work (the old site gives "page not found").
- All wording, team, services, work and questions live in one content folder, so an
  editing screen can be attached later without rebuilding pages.

## Not in this round

- The editing screen and blog (owner decision: after the client approves the look).
- Connecting crafexcreative.com and official email (needs the domain login).
- Real photos, project write-ups, client quotes, team bios (client has not sent them).

## Would make this a failure

- Any invented client, award, number, quote or person shown as real.
- Stock photos of strangers presented as the Craféx team.
- A form that pretends to send.
- Text unreadable or layout broken on a phone.

## Approaches considered

1. **Reskin the old pages in place.** Fastest, but the old structure is the problem:
   every section is a full-screen pinned poster, and the old folder cannot build
   (OneDrive damage to its `.git` and `node_modules`). Rejected.
2. **Fresh build in `clc\crafex`, same tools, same page skeleton, new design system.**
   Chosen. Keeps what the owner knows (React, Vite, Tailwind, GSAP, Lenis, hosting on
   Vercel from GitHub) and replaces the look, content and motion.
3. **Move to a different framework with a built-in editing screen now.** More work
   before the client sees anything; owner chose to do editing after approval. Deferred.

## The design (owner approved: "Yes, build it")

**Idea: the accent.** The mark over the "é" in Craféx is a short stroke leaning up and
to the right. The logo's two C shapes are cut at the same lean. That stroke becomes
the site's signature. It reads as direction ("Creativity with Direction" is the
client's own sign-off line).

Where it appears: as the window the hero picture sits in, which opens to full width
as you scroll; as the small marker before section labels; as the cut corner on
pictures; as the leaning edge on the page-change wipe; and in the large wordmark at
the foot of every page.

**Colour.** Warm off-white paper `#F3EEE4`; deep aubergine ink `#1B1022`; the logo
purple `#643D91` as the one strong colour; a pale lilac `#D9CCF0` for tints; and
Lagos-bus yellow `#FFC629` used in small amounts as the spark. No gradients, no glow,
no glass.

**Lettering.** Bricolage Grotesque for headlines (heavy, tight, large). Instrument
Sans for reading text. Both stored with the site (no outside font service). No serif
italic, no handwriting font.

**Movement.** Few and deliberate: headline lines rise into place; the hero accent
window opens on scroll; the "how we work" steps move sideways while pinned on large
screens; pages change with a leaning wipe. Everything is still for visitors who ask
their device for reduced motion, and the sideways section becomes a normal list on phones.

**Pictures.** Owner chose stand-in stock pictures for now. Each carries a visible
"Stand-in photo" tag and is listed in one file for swapping. Team members get
initials tiles, never stock faces.

## Pages

- **Home:** punchline "Creativity that connects"; what Craféx does; the six services;
  who they've worked with; how they work; invitation to a free first chat.
- **Work:** the three named clients and the two teaching events, with stand-in
  pictures. Write-ups marked as awaited. Reviews section stays hidden until real quotes exist.
- **Services:** six services (from the client's own questions-and-answers list:
  Social Media Management, Content Creation and Production, Digital Marketing and
  Strategy, Creative Campaigns, Brand Storytelling, Social Media Strategy), monthly or
  one-off, platforms, pricing by quote.
- **About:** Mide's story (2023), "Quality & Precision", team of four, Lagos to worldwide.
- **Contact:** enquiry form (name, business, service, budget, deadline, message),
  WhatsApp button, email, booking terms (free first chat, reply within 24 hours, 70%
  deposit, bank transfer, 2 rounds of changes), and the client's 20 questions and answers.

## Builder's calls (not owner decisions)

- Form delivery: sends by email through a form service when a key is set; until then
  the form opens WhatsApp or the visitor's email app with the message filled in. It
  never shows a false "sent".
- Booking calendar button stays hidden until the client supplies a link.
- Client names are shown as text (no logos supplied). Owner to confirm the three are happy to be named.
- Phone shown as +234 903 852 0854.
- Old folder `crafex-portfolio` is left untouched.
- No commits or pushes until the owner asks.
