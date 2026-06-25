# Phir Hero Section

![App Preview](https://imgix.cosmicjs.com/7ad4a920-7083-11f1-a87f-d72293b1048a-autopilot-text_and_ye_bada_light_202605221918-jpeg-1782384542887.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A luxury, poster-style hero experience built with Next.js and powered by [Cosmic](https://www.cosmicjs.com). The artwork image **is** the hero — typography is already baked into the visual, so the only interactive focal element is the floating lanyard badge. Think Apple launch visual meets Awwwards landing page.

## Features

- 🎬 **Full-bleed hero artwork** rendered as a layered `background-image` (not an `<img>`)
- 🌟 **Large light glow** layer that expands on scroll
- 🪪 **Interactive lanyard badge** with drop-bounce entrance and independent physics
- 🖱️ **Subtle mouse parallax** on the artwork (max 20px translate)
- 📜 **Scroll-driven scaling** — artwork scales from 1 → 1.15, badge moves slower (parallax depth)
- 🧭 **Minimal navbar** with a single "Let's Talk" CTA button
- 📱 Fully responsive with a `min-height: 100vh` luxury composition
- ⚡ Zero hero text — clean, uncluttered, embedded-typography design

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a3d0770e5c22dc3cbf8a2d3&clone_repository=6a3d0817e5c22dc3cbf8a385)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: To phir Hero section ka concept completely change ho jayega. Agar ye image already typography + composition ke saath ready hai, to Hero ke left side wale saare text remove kar do. Hero me koi text render nahi hoga. Hero becomes: Navbar, Hero Artwork Image, Large Light Source, Lanyard Card. Use the image as the hero centerpiece via background-image. Hero Composition: Layer 1 Dark Background, Layer 2 Hero Artwork Image, Layer 3 Large Light Glow, Layer 4 Lanyard Badge foreground. Badge Position Desktop: Bottom Right or Center Right, should overlap artwork slightly. Hero Height min-height: 100vh. Entrance Animation Artwork: Scale 1.08 → Scale 1, Blur 20px → 0, Opacity 0 → 1, Duration 1.8s. Badge: Drop From Top → Bounce → Settle. Mouse Interaction Artwork: Very subtle parallax Max translate 20px. Scroll Effect: Artwork Scale 1 → 1.15, Glow Expand, Badge Moves slower than content. Only keep Navbar and Let's Talk Button at top. Final Feel: Luxury Poster + Interactive Badge + Apple Launch Visual + Awwwards Landing Page."

### Code Generation Prompt

> Build a Next.js application for a website called "Phir Hero section". The artwork image becomes the hero content, and the lanyard card becomes the only interactive focal element on top of it. Remove all hero text, keep only navbar and Let's Talk button, layered composition with dark background, artwork, glow, and badge with entrance animations, mouse parallax, and scroll effects.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with a bucket containing `hero-section` and `navbar` object types

### Installation

```bash
bun install
```

Add your environment variables, then run:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch the hero section with nested media
const { object: hero } = await cosmic.objects
  .findOne({ type: 'hero-section' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)

// Fetch the navbar
const { object: navbar } = await cosmic.objects
  .findOne({ type: 'navbar' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app reads from two Cosmic object types:

- **hero-section** — artwork image, dark background color, light glow color, glow intensity, badge image, badge position, overlap toggle, min height, and animation config
- **navbar** — logo, CTA button label, and CTA button link

All content is fetched server-side for security, with the Cosmic SDK credentials kept in environment variables. Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

- **Vercel**: Push to a Git repo, import into Vercel, add environment variables, deploy.
- **Netlify**: Connect repo, set build command `bun run build`, add environment variables.

Set these environment variables in your host:

- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`
<!-- README_END -->