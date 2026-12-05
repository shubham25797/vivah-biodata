# VivahBiodata — Free Online Marriage Biodata Maker

Create a dignified, print-ready **one-page marriage biodata** online in minutes. Built for Indian families with **100% client-side privacy** (no login, no server uploads, zero watermarks).

## Key Features

- **12 Original Vector A4 Templates** — Traditional Zari, Mandala, Temple Gopuram, Noor-e-Mehfil Emerald (Nikah), Anand Karaj Saffron, Jain Swasti Minimal, Ivory Cross Botanical, Royal Midnight Navy, Modern Editorial, Sidebar, Compact Two-Column, and Dedicated No-Photo layouts (`210 × 297 mm` / `794 × 1123 px`).
- **10 Indian Languages + RTL Urdu** — Live UI and biodata translation across English, Hindi (`हिन्दी`), Marathi (`मराठी`), Tamil (`தமிழ்`), Telugu (`తెలుగు`), Kannada (`ಕನ್ನಡ`), Bengali (`বাংলা`), Gujarati (`ગુજરાતી`), Punjabi (`ਪੰਜਾਬੀ`), and right-to-left Nastaliq Urdu (`اردو`).
- **6 Community Presets** — Thoughtful one-tap presets for Hindu, Muslim (Nikah), Christian, Jain, Sikh, and Buddhist families.
- **Complete Field Control** — Toggle visibility on any optional field (photo, caste, gotra, rashi, income, contact), rename labels inline, and add reorderable custom fields in every section.
- **Smart Fit-to-One-Page Engine** — Automatic density calibration and real-time overflow detection so your biodata stays neatly on one A4 sheet.
- **300-DPI Export & WhatsApp Sharing** — Instant client-side A4 PDF, PNG, and JPG downloads plus Web Share API WhatsApp sharing.
- **100% Local Privacy** — Drafts autosave strictly inside browser `localStorage` with Undo/Redo history and one-click Clear All Data.

## Tech Stack

- **Framework:** Next.js 15 (App Router, Static Site Generation) + TypeScript
- **Styling & UI:** Tailwind CSS, Radix UI primitives, Lucide Icons, `next-themes` (Night Mode default + Warm Ivory Light Mode)
- **State & Validation:** Zustand + Zod (`lib/store.ts`, `lib/schema.ts`)
- **Internationalization:** `next-intl` (`messages/*.json`) + `next/font/google` Indic & Nastaliq font families
- **Export:** Dynamic client-side `html-to-image` + `jspdf` (`lib/export.ts`)
- **Testing:** Vitest (`npm test`) + Playwright

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Scripts

```bash
npm test          # Run Vitest unit test suites
npm run typecheck # Run TypeScript compiler check
npm run lint      # Run ESLint
npm run build     # Build optimized static & SSG routes
npm run start     # Serve production build on port 3000
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository on [Vercel](https://vercel.com/new) with the **Next.js** framework preset (`npm run build`).
3. Optional environment variable: set `NEXT_PUBLIC_SITE_URL` to your production domain (defaults to `https://vivahbiodata.com`).
