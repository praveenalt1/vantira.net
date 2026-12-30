# Vantira (vantira.net) — Product Landing Page

A production-quality single-page-application landing page for **Vantira**, an Equipment Reliability & Maintenance Intelligence Platform built for maintenance managers, reliability engineers, plant operators, and industrial operations teams.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite**
- **Tailwind CSS** (custom dark navy/slate industrial palette with electric blue, teal, and amber accents)
- **Framer Motion** & **GSAP (ScrollTrigger)** for scroll-reveal and timeline animations
- **Lucide React** for iconography
- **React Router DOM**

## Folder Structure

```text
Frontend/
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── components/   # Reusable UI primitives (Button, Card, Container, SectionHeading, Navbar, Logo, etc.)
    ├── data/         # Typed content constants (navigation, platform features, pricing, FAQ, team, testimonials)
    ├── hooks/        # Custom hooks (useActiveSection, useAnimatedCounter, useScrollProgress)
    ├── sections/     # All 19 landing page sections
    ├── types/        # TypeScript interfaces
    ├── App.tsx
    ├── index.css
    └── main.tsx
```

## Setup & Development

1. Navigate to the `Frontend` directory:
   ```bash
   cd Frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production (runs TypeScript check + Vite bundle):
   ```bash
   npm run build
   ```
5. Preview the production build locally:
   ```bash
   npm run preview
   ```
