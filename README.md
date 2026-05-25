<div align="center">
  <h1>🌿 LeafyMart</h1>
  <p><strong>Shop Fresh. Live Better.</strong></p>
  <p>A modern ecommerce landing page built with Next.js 15, TypeScript, and Tailwind CSS.</p>

  ![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
  ![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3-06B6D4?logo=tailwindcss)
  ![License](https://img.shields.io/badge/license-MIT-green)
</div>

---

## ✨ Features

- **Next.js 15** App Router with Server & Client Components
- **TypeScript** strict mode throughout
- **Tailwind CSS** with a custom brand design system
- **Fully responsive** — mobile-first layout
- **SEO optimized** — OpenGraph, Twitter Card, robots metadata
- **Accessible** — ARIA roles, semantic HTML, keyboard navigation
- **Optimized images** — `next/image` with AVIF/WebP support
- **Optimized fonts** — `next/font/google` (no render-blocking CSS)
- **Production security headers** — XSS, clickjacking, MIME sniffing protection

---

## 🗂️ Project Structure

```
LeafyMart/
├── app/
│   ├── globals.css          # Tailwind directives + custom utilities
│   ├── layout.tsx           # Root layout, metadata, font setup
│   └── page.tsx             # Homepage — composes all sections
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky nav, mobile menu, active links
│   │   └── Footer.tsx       # Newsletter, links, social icons
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── CategoriesSection.tsx
│   │   ├── PromoSection.tsx
│   │   └── ProductsSection.tsx
│   └── ui/
│       ├── CategoryCard.tsx
│       ├── FeatureCard.tsx
│       ├── ProductCard.tsx
│       └── NewsletterForm.tsx
├── lib/
│   └── data.ts              # All static data + TypeScript interfaces
├── public/
│   ├── og-image.png         # OpenGraph image (add your own)
│   └── images/
├── .gitignore
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🎨 Color Palette

| Role | Token | Hex |
|------|-------|-----|
| Primary | `brand-green` | `#2E7D32` |
| Light BG | `brand-lightGreen` | `#DDF6D2` |
| Soft BG | `brand-softGreen` | `#f8fdf8` |
| White | `brand-white` | `#FFFFFF` |
| Text | `brand-text` | `#1a1a1a` |
| Muted | `brand-muted` | `#6b7280` |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/leafymart.git
cd leafymart

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript type checker |

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Vercel auto-detects Next.js — click **Deploy**

### Environment Variables

Create a `.env.local` file for local development:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

For production on Vercel, set:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

---

## 🛠️ Customization

| What to change | Where |
|---|---|
| Nav links | `lib/data.ts` → `navLinks` |
| Products | `lib/data.ts` → `products` |
| Categories | `lib/data.ts` → `categories` |
| Colors | `tailwind.config.ts` → `brand` |
| Hero image | `components/sections/HeroSection.tsx` |
| Global styles | `app/globals.css` |
| SEO metadata | `app/layout.tsx` |

---

## 📄 License

MIT License — feel free to use this for personal or commercial projects.

---

<div align="center">
  Made with 🌿 by LeafyMart
</div>
