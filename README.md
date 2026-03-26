# Dapur Rasa Nusantara - UMKM Food & Beverage Template

This is a modern, SEO-optimized food & beverage website template built with Next.js (App Router) and Tailwind CSS.

## Features
- **Modern UI**: Warm minimal design with smooth animations.
- **Mobile First**: Optimized for smartphones and tablets.
- **SEO Optimized**: Title tags, meta descriptions, and JSON-LD structured data included.
- **WhatsApp Integration**: High-conversion "Order via WhatsApp" buttons.
- **Static Site (SSG)**: Fast loading times and easy to host (Vercel, GitHub Pages, Netlify).

## How to Edit Menu
To update your menu items, edit the file `data/menu.json`. The website will automatically update when you build and redeploy.

```json
{
  "id": 1,
  "name": "Nasi Goreng Spesial",
  "price": 25000,
  "image": "/images/nasi-goreng.png",
  "isBestSeller": true,
  "category": "Makanan"
}
```

## How to Edit Business Information
- **Business Name & Title**: Update `app/layout.tsx`.
- **Contact & Location**: Update `components/Info.tsx` and `components/Extra.tsx`.
- **WhatsApp Number**: Search and replace `6281234567890` in all files.

## Local Development
1. `npm install`
2. `npm run dev`

## Deployment
Run `npm run build`. The output will be in the `out` directory.
