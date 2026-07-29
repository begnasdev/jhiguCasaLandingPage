# Jhigu Casa

> _Jhigu_ (our) · _Casa_ (home) — **"Our home is your home."**

The landing site for Jhigu Casa, a Newari homestay in Kirtipur, Kathmandu.
A single-page experience: a short opening, a welcome, the seven suites, our
services and kitchen, a gallery, the places nearby, and how to find us.

## Run it

```bash
npm install
npm run dev      # http://localhost:5273
npm run build    # production build → dist/
npm run preview  # serve the production build
```

## Deploy

Firebase Hosting:

```bash
npm run build
npx firebase-tools deploy --only hosting
```

## Stack

- **React 18 + Vite**
- **Framer Motion** — reveals, the opening, the enquiry sheet
- **Lenis** — weighted smooth scrolling (off for reduced-motion)
- A hand-built CSS token system — no UI framework

## Where things live

```
src/
  content/
    site.js        ← all the words and numbers: brand, suites, room plans,
                     services, nearby places, contact. Edit here.
    scenes.js      ← every image and video path, one named constant each.
  styles/
    tokens.css     ← palette, type, spacing
    base.css       ← reset + global rules
  lib/motion.js    ← shared animation config
  hooks/           ← useSmoothScroll, useReducedMotion
  components/
    booking/       ← the "Book Your Room" enquiry sheet
    layout/        ← Nav, Footer
    preview/       ← the opening
    primitives/    ← MagneticButton, Motif
    sections/      ← one component + colocated .css per section
  App.jsx
public/
  images/rooms/    ← suite photography, filed by suite
  images/dslr/     ← the house: exterior, reception, laundry, the valley
  images/scenes/   ← the places nearby and services
  video/           ← the opening and valley clips
  brand/           ← logo, the Newari word art, the share card
```

## The enquiry form

"Book Your Room" opens a form (guests, dates, details) that posts to the
address in `brand.enquiryEndpoint` (`site.js`). The first submission needs a
one-time confirmation from that inbox; every enquiry after that arrives
automatically. WhatsApp and email are offered alongside as a fallback. This is
a stopgap until the booking app takes over.

## Changing content

- **Words / numbers** → `content/site.js`
- **An image** → drop the file in `public/images/…`, point its constant in
  `content/scenes.js` at it. Keep a new filename when replacing a photo, so the
  year-long image cache serves the new one.
