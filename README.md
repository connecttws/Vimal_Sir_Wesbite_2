# Vimal Rai Verma — Independent Financial Advisor, Keynote Speaker & Author ..

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

Modern editorial website for **Vimal Rai Verma** — Independent Financial Advisor with nearly 25 years of experience, Keynote Speaker, Author of *365+1 Gems of Great Financial Life*, and Creator of *Heartfelt Concepts*. Built with Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4, and TypeScript.

---

## 🔗 Repository

- **GitHub Repository**: [https://github.com/connecttws/Vimal_Sir_Wesbite_2](https://github.com/connecttws/Vimal_Sir_Wesbite_2)

---

## 🧭 App Router Pages & Structure

- `/` (`src/app/page.tsx`) — Editorial home page featuring:
  - `HeroSection`: Split editorial intro, booking modal CTA, social links (`@heartfelt_concepts`, `@HeartfeltConcepts`), and portrait
  - `MilestonesGallerySection`: 4 milestone metrics (`25+ Years`, `366 Gems`, `10,000+ Lives Guided`, `2 Books`) and 4-photo visual strip
  - `PhilosophyQuoteSection`: Centered serif pull-quote
  - `CorePillarsSection`: 3 pillars linking to Business, Books, and Blogs
  - `VideoSocialSection`: *Heartfelt Concepts* YouTube & Instagram video highlights
  - `TestimonialsSection`: Audience and reader reflections
- `/about` (`src/app/about/page.tsx`) — Biography, behind-the-stage gallery, Guiding Principles, and Career Milestones
- `/business` (`src/app/business/page.tsx`) — Interactive category filter (`All Engagements`, `Keynote Speaking`, `Corporate Workshops`, `Financial Education`), engagement formats table, and Speaking & Workshop Inquiry form
- `/books` (`src/app/books/page.tsx`) — Published book spotlight (*365+1 Gems of Great Financial Life* with 6 highlights & order actions), upcoming second book with interactive Early Reader Launch List signup, and reader reflections
- `/blogs` (`src/app/blogs/page.tsx`) — Filterable essays grid (`Financial Habits`, `Mindset & Life`, `Leadership`), distraction-free serif `ArticleReaderModal`, and live `PublishArticleModal`

---

## 🎨 Design System & Tailwind CSS v4 Tokens

Configured via `@theme inline` in [`src/app/globals.css`](src/app/globals.css) and documented in [`visual-data/design.json`](visual-data/design.json):

- **Colors**:
  - Background Canvas: `#FFFFFF` / Ivory Surface: `#F7F5F0` (`bg-ivory`)
  - Slate Royal: `#162A3E` (`bg-slateRoyal`, `text-slateRoyal`) / Dark: `#0F1E2D` (`slateRoyalDark`)
  - Antique Gold: `#A67C37` (`text-goldAntique`, `border-goldAntique`) / Dark: `#876329` (`goldAntiqueDark`)
  - Ink Primary: `#1C1B18` (`text-ink`) / Muted: `#57544E` (`text-slateMuted`) / Hairline: `#E5E2DC` (`border-hairline`)
- **Typography**:
  - **Editorial Serif**: `Lora` (`next/font/google`, `.font-serif-editorial`)
  - **UI Sans**: `Inter` (`next/font/google`)

---

## 📂 Project Structure

```
Vimal_Sir_Wesbite_2/
├── public/
│   ├── Gemini/                 # Generated visual assets
│   └── images/                 # Portrait and event photography
├── src/
│   ├── app/
│   │   ├── about/page.tsx      # About Us route
│   │   ├── blogs/page.tsx      # Essays & Blogs route
│   │   ├── books/page.tsx      # Published & Upcoming Books route
│   │   ├── business/page.tsx   # Keynote & Corporate Workshops route
│   │   ├── globals.css         # Tailwind CSS v4 @theme tokens & editorial utilities
│   │   ├── layout.tsx          # Root layout with Inter/Lora fonts & SiteProvider
│   │   └── page.tsx            # Home page
│   ├── components/
│   │   ├── about/              # About page sections
│   │   ├── blogs/              # Blogs view, ArticleReaderModal & PublishArticleModal
│   │   ├── books/              # Books sections & Early Reader Launch List
│   │   ├── business/           # Business filters, formats table & inquiry form
│   │   ├── home/               # Home page modular sections
│   │   ├── BookingModal.tsx    # Global speaking/consultation/order modal
│   │   ├── FallbackImage.tsx   # Image wrapper with automatic fallback
│   │   ├── Footer.tsx          # Slate Royal footer
│   │   ├── Header.tsx          # Sticky header + mobile navigation drawer
│   │   └── SiteContext.tsx     # Global modal & blog state provider
│   ├── lib/content.ts          # Typed content loader from visual-data/content.json
│   └── types/site.ts           # TypeScript interfaces
├── visual-data/
│   ├── content.json            # Structured page & section content
│   └── design.json             # Design tokens & typography scale
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## 💻 Getting Started

### Prerequisites
- Node.js 18.x or later
- npm or pnpm

### Installation

```bash
# Navigate to the project directory
cd "C:\Users\ashis\Desktop\Our TWS\Vimal_Sir_Wesbite_2"

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Production Build & Lint

```bash
# Run ESLint
npm run lint

# Build for production
npm run build

# Start production server
npm run start
```
