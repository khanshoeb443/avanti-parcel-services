# Avanti Parcel Services – Website

Modern logistics website built with **Next.js 15 (App Router)** + **Tailwind CSS**.

## Quick Start

```bash
npm install
npm run dev        # Development: http://localhost:3000
npm run build      # Static build → /out folder
```

## Pages
- **/** — Home (Hero, Services, Why Us, Testimonials)
- **/track** — Track Shipment (demo IDs below)
- **/contact** — Contact form, offices, map

## Demo Tracking IDs
- `AVP2024001234` — Out for Delivery
- `AVP2024005678` — In Transit
- `AVP2024009999` — Delivered

## Deploy on Vercel
Push to GitHub → Import on vercel.com → Deploy ✅

For Netlify/Cloudflare: deploy the `/out` folder after `npm run build`.

## Customise
- **Colors** → `tailwind.config.ts`
- **WhatsApp number** → `components/WhatsAppButton.tsx`
- **Office info** → `app/contact/page.tsx`
- **SEO** → `app/layout.tsx` + per-page metadata exports
