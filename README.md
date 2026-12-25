# Jambuwala Pharmaceuticals — Orbital Studio (React + Vite)

Standalone React implementation of the **Orbital** homepage design for Jambuwala Pharmaceuticals, using the strict 3-color brand palette:

- `#FEFEFE` — White
- `#D1262A` — Red
- `#063C85` — Blue

## Features

- Sticky frosted header with live scroll-progress hairline and responsive mobile menu
- Asymmetric hero with interactive 3-ring rotating orbital dial (hover pauses, click switches metric) and KPI count-up
- Floating widescreen video showcase with subtle spring-interpolated 3D cursor-tracking parallax tilt (`±3° / ±4°`), glare sheen, speed toggle (`1× / 1.5× / 0.75×`), and pause/play control
- Seamless tilted certification marquee ribbon (pauses on hover)
- 3D-tilt cursor-spotlight bento capabilities grid
- Interactive 5-stage circular CDMO lifecycle wheel with prev/next stepping and auto-rotate
- Dosage delivery explorer with animated performance bars and live format image swap
- Vision, Mission & Values strip plus rotating audit seal CTA
- Searchable 12-category Product Catalog modal, CDMO Inquiry modal, and Video Theater modal (pauses/resumes background video, closes on `Escape` or backdrop click)
- Locally bundled `@fontsource/space-grotesk` and `@fontsource/ibm-plex-sans` fonts plus optimized H.264 `+faststart` MP4 videos (works completely offline)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
