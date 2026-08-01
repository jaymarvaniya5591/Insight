# Insight — Marvin Tholiya

A premium, warm, modern one-page website for **Insight**, the online psychology
practice of **Marvin Tholiya**. Built for confidential teleconsultation and
appointment booking, and designed to convert traffic from Meta ads.

- **Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lenis smooth scroll
- **Booking:** Cal.com (free) with automatic Google Meet links, calendar blocking and email invites
- **Design:** independently crafted mobile and desktop layouts (not a single stretched layout)

---

## 1. Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

Build for production:

```bash
npm run build
npm start
```

---

## 2. The one file you'll edit most: `site.config.ts`

Everything editable lives in [`site.config.ts`](site.config.ts). The most common changes:

| What you want to change            | Field in `site.config.ts`      |
| ---------------------------------- | ------------------------------ |
| Email (Jay's → Marvin's later)     | `contactEmail`                 |
| Phone / WhatsApp number            | `phone`, `phoneHref`, `whatsappHref` |
| Booking calendar link              | `booking.url` (+ `booking.provider`) |
| Availability days / hours          | `availability`                 |
| Doctor name / title / credentials  | `doctor`                       |

> The email is currently `jaypatel.iitkgp@gmail.com`. To switch to Marvin's
> email later, change `contactEmail` **and** the email on the Cal.com account
> (step 3 below).

---

## 3. Booking setup — Cal.com + Google Meet (recommended, free)

This gives you: auto Google Meet link in the invite, the slot blocked on Google
Calendar, and confirmation emails to **both** the client and Marvin.

1. **Create a Cal.com account** at https://cal.com using `jaypatel.iitkgp@gmail.com`
   (you can transfer/change to Marvin's email later).
2. **Connect Google Calendar:** Settings → Apps → install **Google Calendar**
   and authorize it. This is what blocks the calendar and adds events for both
   parties.
3. **Set the location to Google Meet:** Settings → Apps → install **Google Meet**
   and set it as the default location on your event type. Cal.com will then
   generate a unique Meet link per booking and include it in the emails.
4. **Create an event type** called e.g. `Teleconsultation`, length **45 min**.
   Under **Availability**, set:
   - Days: **Tuesday, Thursday, Friday, Sunday**
   - Hours: **09:00 – 20:00**
5. **Copy the event link.** It looks like `https://cal.com/your-name/teleconsultation`.
   Put just the `your-name/teleconsultation` part into `site.config.ts`:

```ts
booking: {
  provider: "calcom",
  url: "your-name/teleconsultation",
  consultationLengthMins: 45,
},
```

Save — the live calendar now appears in the **Book Your Session** section and in
all "Book a time" buttons. Until `url` is filled in, the site shows a friendly
"booking being set up" card with WhatsApp/phone fallbacks.

### Prefer Calendly instead?

Set `provider: "calendly"` and paste the **full** Calendly URL into `url`
(e.g. `https://calendly.com/your-name/45min`). In Calendly, connect Google
Calendar and set the event location to **Google Meet** to get the same behavior.

---

## 4. Swapping content

- **Marvin's photo:** drop a file at `public/marvin.jpg` and set
  `doctor.photo: "/marvin.jpg"` in `site.config.ts` (replaces the placeholder).
- **Testimonials:** the three reviews in [`lib/content.ts`](lib/content.ts) are
  **placeholders**. Replace them with real, consented reviews.
- **Services / expertise / FAQ:** all in [`lib/content.ts`](lib/content.ts).
- **Self-assessment:** the PHQ-4 quiz stores nothing; scoring is computed live in
  the browser. Logic is in `lib/content.ts` (`interpretPhq4`).

---

## 5. Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to https://vercel.com → **New Project** → import the repo.
3. Framework preset **Next.js** is auto-detected. Click **Deploy**.
4. (Optional) Add your custom domain in Vercel → Settings → Domains, and update
   `url` in `site.config.ts` to the final domain (used for SEO/OpenGraph).

No environment variables or secret keys are required — Cal.com handles the
email, Google Meet and calendar server-side.

---

## Project structure

```
app/            layout, page, global styles, favicon
components/      Nav, BottomBar, Reveal, Icons, Backdrop, BookingEmbed
components/sections/  Hero, About, Services, Assessment, Testimonials, Booking, Footer
lib/content.ts  services, testimonials, PHQ-4, FAQ
site.config.ts  single source of truth for contact/booking/availability
```
