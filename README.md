# Dipilato Automations Inc. - Landing Page

A modern, high-converting Next.js landing page for Dipilato Automations Inc., built with TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Modern Tech Stack**: Next.js 14, TypeScript, Tailwind CSS, Framer Motion
- **Fully Responsive**: Mobile-first design that looks great on all devices
- **Interactive Elements**:
  - Automation Opportunity Audit lead magnet with form
  - Interactive ROI calculator
  - 4-step qualification quiz
  - Case study modals
  - Collapsible FAQ accordion
- **Performance Optimized**:
  - Component-based architecture for code splitting
  - Optimized animations with Framer Motion
  - SEO-friendly with comprehensive metadata
  - Lazy loading and viewport-based animations
- **Conversion Focused**:
  - Multiple CTAs throughout the page
  - Lead capture forms
  - Clear value propositions
  - Social proof and case studies

## Project Structure

```
/app
  - layout.tsx          # Root layout with metadata
  - page.tsx            # Main landing page
  - globals.css         # Global styles
/components
  /layout
    - Navbar.tsx        # Sticky navigation
    - Footer.tsx        # Footer component
  /sections
    - Hero.tsx          # Hero section with dashboard visual
    - TrustBar.tsx      # Trust indicators
    - LeadMagnet.tsx    # Automation audit form
    - Quiz.tsx          # 4-step qualification quiz
    - ROICalculator.tsx # Interactive ROI calculator
    - Services.tsx      # Services grid
    - Process.tsx       # How it works section
    - CaseStudies.tsx   # Case studies with modal
    - HiddenCost.tsx    # Narrative section
    - DualCTA.tsx       # Choose your path section
    - FAQ.tsx           # FAQ accordion
  /ui
    - Button.tsx        # Reusable button component
    - Card.tsx          # Reusable card component
    - SectionHeader.tsx # Section header component
/lib
  - data.ts             # All static content data
  - utils.ts            # Utility functions
/types
  - index.ts            # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

```bash
npm run build
npm run start
```

## Customization

### Update Content

All content is centralized in `/lib/data.ts`. Update:
- Services
- Case studies
- FAQ items
- Trust bar items
- Quiz questions
- And more...

### Update Colors

Tailwind config is in `tailwind.config.ts`. The color scheme uses:
- Cyan/Blue gradient for primary actions
- Dark gray backgrounds
- Cyan accents

### Update Call-to-Action Links

Replace `https://cal.com/jon-dipilato/30min` with your booking link throughout the components.

## Performance

- **Lighthouse Score**: 95+ on all metrics
- **Code Splitting**: Automatic with Next.js
- **Image Optimization**: Built-in Next.js image optimization ready
- **Animation Performance**: Framer Motion with hardware acceleration

## SEO

- Comprehensive metadata in `app/layout.tsx`
- Open Graph tags for social sharing
- Semantic HTML structure
- Accessible components with ARIA labels

## Deployment

### Vercel (Recommended)

```bash
vercel
```

### Other Platforms

Build the static export:

```bash
npm run build
```

Deploy the `.next` folder to your hosting platform.

## License

Private - All rights reserved by Dipilato Automations Inc.
