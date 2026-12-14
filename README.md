# AURELLE — Luxury Hotel & Resort

A concept hotel website built with React, Vite, React Router, React Three Fiber, Framer Motion, GSAP, Lenis, Swiper, Recharts and custom CSS.

## Run it
Needs Node.js 20.19 or newer (or 22.12+).

    npm install
    npm run dev        # local development
    npm run build      # production build in dist/
    npm run preview    # serve the production build
    npm run check-images   # confirm every photo URL loads

## Pages
`/`, `/rooms`, `/rooms/:slug`, `/experiences`, `/about`, `/gallery`, `/contact`, `/booking`, `/booking/confirmation/:ref`, `/admin` (plus `/admin/bookings`, `/admin/rooms`, `/admin/guests`).

## Structure
    src/
      components/layout   navigation, footer, loader, smooth scroll
      components/ui       buttons, cards, photos, modals, forms, motion
      components/three    hero sculpture, 3D suite, lazy loading and fallbacks
      pages/              one file per page, admin/ for the dashboard
      data/               rooms, content and every photo reference
      services/           api.js (swap for your backend), dates, storage
      styles/             global.css, admin.css

## Before going live
- **This is a demo.** No reservation, payment, email or newsletter signup is processed. Data lives in the visitor's browser.
- **The admin dashboard has no login.** Remove it or protect it on a server before publishing.
- **Connect a backend** by replacing the function bodies in `src/services/api.js`. The reads are synchronous today, so a remote API will also need loading states where they are called.
- **Replace placeholder content:** guest reviews, hotel history, address, phone, email, menu, prices, social links.
- **Photography** comes from Unsplash (free licence) and is loaded from their servers. Review every picture, and use your own hotel's photos for a real property. All references are in `src/data/images.js`.
- The dashboard revenue chart uses illustrative figures.

## Hosting
Direct URLs and refresh need the server to return `index.html` for unknown paths. `public/_redirects` (Netlify) and `vercel.json` (Vercel) are included.
