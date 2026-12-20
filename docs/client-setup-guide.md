# Craféx Creative: setting up your email, your enquiry form and your content

This guide takes you through three free accounts. You create them in your company's name, so
you own them for good. We are invited in afterwards so we can set things up for you.

| # | What it is for | Tool | Cost |
|---|---|---|---|
| 1 | Email addresses ending in @crafexcreative.com | Zoho Mail | Free plan |
| 2 | Receiving the messages people send from your website's enquiry form | Render | Free workspace (see the note in Part 2) |
| 3 | Where you write and change your events, blog posts and work | Sanity | Free plan |

## Three rules before you start

1. **Never send us a password.** Not in WhatsApp, not by email. You do not need to. In every part
   below you add us with an **invite**, and we sign in with our own login.
2. **Use one company email for all three accounts** (for example the Zoho address you create in
   Part 1, or your Gmail until then). Write the sign-in details in a safe place that two people at
   Craféx can reach.
3. **Switch on two-step sign-in** (a code on your phone) wherever the tool offers it. It is
   usually under Security in the account settings.

Where you see `[OUR EMAIL]`, use the email address we send you with this guide.

---

## Part 1. Business email with Zoho Mail (free)

Your domain, crafexcreative.com, is bought through Squarespace. You will need to sign in to
Squarespace for one step (adding records). If you would rather not do that part alone, we can do
it together on a short call while you stay signed in.

### A. Create the account

1. Open this page: <https://www.zoho.com/mail/zohomail-pricing.html>
2. Scroll below the paid plans and choose the **Forever Free Plan**. It is easy to miss, because
   it is a small link or button. Click **Sign up**.
3. Choose to sign up **with your own domain**, and type `crafexcreative.com`.
4. Create the first address, for example `hello@crafexcreative.com`. Choose a strong password and
   save it in your safe place.

What the free plan gives you (Zoho can change this, so check its page): one domain, up to five
users, 5 GB for each user. It does **not** include IMAP, POP or Exchange ActiveSync, which means
you read and send mail on Zoho's own website or app, not inside Outlook or Apple Mail.

### B. Prove the domain is yours

Zoho shows you one record to add (a TXT or a CNAME). Keep that Zoho page open.

1. Open Squarespace and sign in. Go to **Domains**, click `crafexcreative.com`, then **DNS**, then
   **DNS settings**, then **Custom records**.
2. Add the record exactly as Zoho shows it: the type, the host, the value, copied and pasted.
3. Go back to Zoho and click **Verify**. This can take an hour or more. If it fails, wait and try
   again later.

### C. Point your email at Zoho (the "MX" records)

Zoho will show three "mail" records. They are usually `mx.zoho.com`, `mx2.zoho.com` and
`mx3.zoho.com`, in that order of priority. Squarespace may also offer a **Zoho Mail** shortcut
that fills these in for you. Use whichever is easier, and check the result against Zoho's page.

- If you had email set up somewhere else before, delete the **old MX records** only.
- **Do not delete** the other records that make your website work (the A and CNAME records).

### D. Protect your email from being faked (SPF and DKIM)

In Zoho's admin area, open **Domains**, then your domain, then **Email Configuration**.

- **SPF:** add the TXT record Zoho shows. If your domain already has an SPF record (it starts
  with `v=spf1`), do not add a second one. Add Zoho's part to the one you have.
- **DKIM:** Zoho generates a name and a long value. Add them as a TXT record, copied exactly.

Records can take up to 24 to 48 hours to spread. Send a test email in both directions to confirm.

### E. Create the other addresses

Add up to four more people or roles, for example `info@` or a person's own name.

**Tell us when this works.** We will then change the contact address on the website from the
Gmail address to your new one.

---

## Part 2. The enquiry form, with Render

Render is where the small service that receives your form messages will live.

1. Open <https://render.com> and click **Get Started**. Sign up with your company email.
2. Confirm your email and switch on two-step sign-in.
3. Give the workspace a name such as "Crafex Creative".
4. **Add us:** in the Render dashboard, open your workspace **Settings**, then **Members**, then
   **Invite members**. Type `[OUR EMAIL]` and send it. We accept from our side.

**Important note on the free workspace.** Render's free "Hobby" workspace holds only one person,
so the invite button may be locked or refused. If that happens, **do not upgrade yet**. Tell us.
There are two ways forward and we will choose with you: you upgrade to a paid workspace that
allows more people (see the price on render.com/pricing), or we run the form service from our own
account for you. Either way, never send us your password.

---

## Part 3. Your content, with Sanity

Sanity is where you will write and change your **events**, **blog posts** and **work** without
needing us each time.

1. Open <https://www.sanity.io> and click **Get started**. Sign up with your company email.
2. When it asks you to create a project, name it "Craféx Creative", keep the name **production**
   for the data set, and choose the **Free** plan.
3. Switch on two-step sign-in in your account settings.
4. **Add us:** go to <https://www.sanity.io/manage>, open your project, click **Members**, then
   **Invite**. Type `[OUR EMAIL]` and choose the role **Administrator**. (On the free plan the
   only roles are Administrator and Viewer.)

---

## What to send back to us

Tell us, in a message, when each of these is done. **No passwords.**

- [ ] Zoho: domain verified, MX records added, first address working
- [ ] Render: account created, and whether the invite worked
- [ ] Sanity: project created, invite sent
- [ ] Which email address should receive your website enquiries
- [ ] Your Facebook page link, and your opening hours
- [ ] The original files of your logo (AI, SVG or PDF)

If you get stuck at any step, take a screenshot of the screen and send it. Hide any password first.
