# Craféx Creative website

Rebuilt 2 to 3 December 2026 from the client's filled information form. Five pages: Home,
Work, Services, About, Contact. The old site in `Documents\crafex-portfolio` is untouched.

## See it on this computer

Open a terminal in this folder and run:

    npm install      (first time only)
    npm run dev      (then open http://localhost:5183)

Other commands: `npm test` runs the checks, `npm run build` makes the files that go online.

## Where things are

| To change | Open |
|---|---|
| Name, punchline, phone, email, socials, story, booking terms | `src/content/site.js` |
| The six services | `src/content/services.js` |
| Clients, brand logos, events, reviews | `src/content/work.js` and `public/logos/` |
| Team | `src/content/team.js` |
| The six steps | `src/content/process.js` |
| Questions and answers | `src/content/faqs.js` |
| Pictures | `src/content/images.js` and `public/photos/` |
| Colours, lettering, the look | `src/index.css` and `tailwind.config.js` |

Design decisions are written down in `docs/superpowers/specs/2026-12-02-crafex-redesign-design.md`
and `.impeccable/surfaces/src-pages-home-jsx.md`. Lettering is Mona Sans (chosen by the owner on
3 December 2026), stored with the site, so no outside font service is used.

## Link previews

`public/share.png` is the picture WhatsApp, Instagram and others show when the site is shared.
The full address of that picture is written in `index.html`; change
the address there if the site ever moves again. It already uses `https://www.crafexcreative.com`
(the domain was connected on 20 December 2026; the bare `crafexcreative.com` forwards to `www`).

## Adding or changing a picture

Every picture on the site is the client's own. No stock photos and no "Stand-in photo" tags are
in use (a check in `tests/content.test.js` keeps it that way).

1. Put the real photo in `public/photos/`.
2. In `src/content/images.js`, add or change an entry: the file in `src`, and a true `alt`
   description. Leave `standIn` as `false`.

A brand with no photo of its work shows its logo instead (see Two Shoes Production in
`src/content/work.js`). The opening picture on the home page is printed in purple on purpose.

## Adding a client logo

Every brand in `brands` (in `src/content/work.js`) shows in the moving row on the home page and
in the grid on the Work page. A brand without a logo shows its name until one arrives.

1. Save the logo picture anywhere (a WhatsApp photo or screenshot on a plain background is fine).
2. In a terminal in this folder, run
   `python -I scripts/make-logo.py "<the picture>" public/logos/<brand-name>.png`
   (needs Python with Pillow). It redraws the logo in the site's dark ink and prints a number.
   Look at the result (open the new file in `public/logos/`). Two options if it looks wrong:
   - **Light lettering on a dark circle or square** (a badge, like Grace’s Cuisine or Two Shoes)
     comes out as a solid blob. Add `--knockout` at the end: the dark shape becomes ink and the
     lettering is cut out of it.
   - **Thin or pale parts missing** (a faint outline): add a smaller fade number at the end,
     for example `... public/logos/<brand-name>.png 0.2` (the usual is 0.3).
3. In `brands`, set that brand's `logo` to `<brand-name>` and its `ratio` to the printed number.
4. Run `npm test`; it checks every logo file is there.

A new brand is one more line in `brands`. Only add brands the client has confirmed.

## Showing a client review

In `src/content/work.js`, type the client's words into the empty `quote`. The "What clients
say" section on the Work page appears once at least one quote is filled in.

## Switching on email delivery for the contact form

Until this is done, the form sends through WhatsApp or the visitor's own email app (both
really reach Craféx; nothing is faked).

1. Go to web3forms.com, enter `crafexcreative@gmail.com`, and they email an access key to
   that inbox. It is free.
2. In Vercel, open the project, then Settings, then Environment Variables. Add one named
   `VITE_WEB3FORMS_KEY` with that key as the value, and redeploy.

The key is not a password, but still keep it out of this folder and out of chat.

## Booking calendar

When the client has a booking link, paste it into `bookingUrl` in `src/content/site.js`. A
"Book a free first chat" link then appears on the Contact page.

## The blog

Posts live in `src/content/posts.js` (the shape at the top of that file explains each field). The
three posts there are **sample posts**, marked "Sample post" on the page. Delete them, or set
`sample` to `false` after rewriting them, when the team writes real ones. The blog is built so
that moving it into Sanity later means replacing that one file with a fetch.

## The Gallery

Photos live in `src/content/gallery.js`. Prepare each new picture with
`python -I scripts/make-photo.py "<picture>" <album-folder> <short-name>`, then add a line with
the size it prints and a true description.

## Still waiting on the client

- More photos and videos (they have videos; a picture can be cut from them), and the logo's original design file
- Photos of the team, and a few lines about each member (the client says soon)
- Facebook page address (LinkedIn and YouTube if they have them)
- Booking calendar link (the client will make one; until then the phone number is shown), opening hours
- Who has the login for crafexcreative.com

## Not built yet (agreed)

- The editing screen for the client, and the blog. To be done after the client approves the look.
- Putting the site on crafexcreative.com and setting up official email.
- The site's code lives in GitHub (LilProff/crafex-website). The working copy for git is
  `C:\Users\Trucksoft IT\dev\crafex-website`, outside OneDrive, because OneDrive damages git
  folders. This folder (`clc\crafex`) is where the site was built; copy changes across before
  committing.
