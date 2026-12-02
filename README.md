# My Bodywise Journey

A personalised, measurable routine and progress tracking web application designed for **Be Bodywise** skincare, haircare, body care, sun protection, and wellness customers.

## Overview

Customers using skincare, haircare, and supplement routines often struggle to measure whether a product is delivering results over multi-week timelines, leading to uncertainty and inconsistent habits. **My Bodywise Journey** helps users enroll any Be Bodywise product or kit, capture a Week 0 baseline, log structured weekly check-ins, track daily routine consistency, and visualize self-reported trends over time.

All user routine records, check-ins, and preferences are stored locally in the browser (`localStorage`)—no account creation, personal contact details, or external database setup is required.

## Key Features

- **Universal Be Bodywise Product Catalogue (65 Products)**: Search and filter across 7 categories (`Face Care`, `Hair Care`, `Body Care`, `Sun Protection`, `Health and Fitness`, `Gummies and Supplements`, and `Product Kits and Combos`) with concern-based filters, authentic product packshots, and direct links to official `bebodywise.com` pages.
- **Universal Product Tracking Engine**: Automatically configures tailored tracking questions and score anchors based on product category and actives, with support for custom user-defined questions.
- **Baseline & Weekly Check-In Logger**: Guided onboarding to set a starting baseline, usage cadence, and target review window, paired with weekly check-ins and Recharts trend visualizations.
- **Kit & Combo Support**: Enrolls multi-product kits as individual trackable steps while maintaining a unified kit summary view.
- **Daily Routine Checklist & Adherence Tracking**: Interactive schedule manager with completion streaks and consistency insights.
- **Product Guide & Simulated Care Support**: Product-specific usage overviews, realistic expectation timelines, and a local simulated support assistant.
- **Fictional Demo Mode & Custom Product Importer**: Explore sample 10-week journeys in isolated Demo Mode, or add new products via single-form or bulk JSON import.
- **Privacy-First Local Storage**: Data stays in the user's browser with one-click controls to switch modes, delete optional local check-in photos, or clear personal data.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 8
- **Styling & Animation**: Tailwind CSS v4 (`@tailwindcss/vite`), Motion (`motion/react`), Lucide Icons (`lucide-react`)
- **Charts**: Recharts
- **Persistence**: Browser `localStorage`

## Local Setup

### Prerequisites

- Node.js 20+ (recommended: Node 22)
- `npm` or `bun`

### Installation & Development

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd <repository-folder>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. *(Optional)* Copy `.env.example` to `.env.local` if configuring environment variables locally:
   ```bash
   cp .env.example .env.local
   ```
   *(The core client-side tracking application runs out of the box without any API keys.)*

4. Start the development server on port `3000`:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `npm run dev` — Start the Vite development server on port 3000
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run TypeScript type checking (`tsc --noEmit`)
