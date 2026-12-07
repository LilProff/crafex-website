# Client logos and write-ups (7 December 2026)

Short design. Owner decisions are marked as theirs; everything else is the builder's call.

## Why

The client sent eight more brands to show (owner's message, 7 Dec), a folder of logos, and a
document with real write-ups for four pieces of work. The site went live on 3 December showing
only three clients, two of them as "Write-up to come". This change shows the full client list
as proof and replaces the empty write-ups with the client's own words.

## Goals

- Show all 17 brands Craféx has worked with (owner confirmed all 17 are real clients):
  - From the owner's list: Virtual Focus Accountants, Finnovo, Next Page Tutors, The Chef's
    Table, Fly With Feyi, TADD Events, Fundlush, GamesHut.
  - From the logo folder (owner confirmed: "crafex worked with them all"): Zylus Homes &
    Property, Larry Exotic Autos, Regville Associates, The Wealth Foundation, Iris Express,
    Velanta Solutions.
  - Already on the site: United Sports of Africa, Parcels Nigeria, Two Shoes Productions.
- Home page: a moving stream of logos headed "Brands that have trusted us", directly under the
  opening section (owner chose this placement).
- Work page: the three full write-ups stay at the top, followed by a still grid of all 17 brands.
- Fill in the write-ups for United Sports of Africa, Parcels Nigeria, Two Shoes Productions and
  the FGC Skill Acquisition Program from `Downloads\Crafex Website .docx`.

## Non-goals

- No photos for the new brands. Real project photos are still owed; stand-ins stay tagged.
- No new pages per brand. A brand gets a full write-up only once the client sends one.

## Anti-goals (a failure even if it works)

- Stock pictures chosen to "represent" a brand. They would read as Craféx's work for that client.
- Invented descriptions, dates or results for any brand. A brand shows its name and logo only.
- Logos in their original mixed colours, which would clash with each other and the site.
- A stream that can't be stopped, or that moves for people who have turned motion off.

## Approaches considered (for the home page stream)

1. **Stream under the opening, purple band keeps the three full write-ups** (owner picked
   this). Proof is seen on first scroll. The purple band is retitled "Work we can tell you about"
   and keeps its large names, linking to the write-ups.
2. **Stream replaces the name list inside the purple band.** Only one place changes, but the
   logos come late in the page. Not picked.

Logo versus picture (owner asked): logos now, real pictures later, and only for brands whose
real work photos arrive.

## Design

- **Logos:** each logo is redrawn from the client's JPEG as a one-colour image (site ink on a
  see-through background) and cropped tight. Light-on-dark logos (TADD) are inverted first.
  The files go in `public/logos/`.
- **Brands without a logo** (Fly With Feyi, Fundlush, GamesHut, United Sports of Africa, Two Shoes
  Productions) show their name in the site lettering, sized to sit evenly beside the logos.
  When a logo arrives, add the file and set it in the content file.
- **Content:** a `brands` list in `src/content/work.js` (name, logo file or none). Client
  write-ups become a list of paragraphs. "Write-up to come" stays for any client without one.
- **Stream:** two copies of the row sliding left on a loop, the second copy hidden from screen
  readers. Edges fade out. It pauses while a mouse pointer is over it, and a Pause button
  stops it for everyone, keyboard and phone users included. (Built this way: the logos can't
  be tabbed to, so the button is the keyboard control.)
  For people who have turned motion off, it is a still, wrapped grid. Each logo has its brand
  name as its description.
- **Work page grid:** the same tiles, still, under the three write-ups, headed with the full
  count, for example "Every brand we have worked with".
- **Write-up text:** the client's words, with only typing slips fixed (double spaces, broken
  apostrophes, "Parcel Nigeria" changed to "Parcels Nigeria" to match the logo and the first
  form). The FGC write-up replaces the one-line text in "In the classroom".
- **Name:** "Two Shoes Production" becomes "Two Shoes Productions", the spelling in the
  client's newer document. (Builder's call, flagged to the owner.)

## Left to the builder

Brand order in the stream (logos and name-only tiles mixed so the names don't bunch), speed,
logo sizing so wide and square marks look equally weighted, and checks that every brand with a
logo has its file. Ships to the live site when it passes checks, following the usual route
(edit in `clc\crafex`, copy to `dev\crafex-website`, pull request, merge).
