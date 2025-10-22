# Next.js UI Clone - Tabs & Gallery Widgets

A pixel-perfect clone of a modern UI featuring tabs and gallery widgets, built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

## Features

- **Tabs Widget**: Interactive tabs with "About Me", "Experiences", and "Recommended" content
- **Gallery Widget**: Horizontal image carousel with add image functionality
- **Dark Theme**: Modern dark theme with subtle gradients and shadows
- **Responsive Design**: Optimized for laptop screens (≥768px)
- **Smooth Animations**: Framer Motion powered transitions and hover effects
- **Accessibility**: Keyboard navigation and proper ARIA attributes

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd lunacal-assignment
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
```

3. Start the development server:
```bash
npm run dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and dark theme
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page with two-column layout
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── TabsWidget.tsx       # Tabs component with content
│   └── GalleryWidget.tsx    # Gallery with image carousel
├── lib/
│   ├── data.ts              # Sample content and images
│   └── utils.ts             # Utility functions
└── public/
    └── images/              # Placeholder images
```

## Components

### TabsWidget

- Three tabs: "About Me", "Experiences", "Recommended"
- Smooth tab switching with Framer Motion animations
- Scrollable content area with custom scrollbar
- Accessible keyboard navigation

### GalleryWidget

- Horizontal image carousel
- "Add Image" button with file input
- Left/right arrow navigation
- Keyboard arrow key support
- Hover effects and smooth scrolling

## Styling

The app uses a custom dark theme with:
- Background: Gradient from #1E1E1E to #222222
- Cards: #2A2A2A with 24px border radius
- Text: #EAEAEA (primary), #B5B5B5 (secondary)
- Shadows: Soft, dark-theme friendly shadows

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Browser Support

- Chrome/Edge 88+
- Firefox 78+
- Safari 14+

## License

MIT