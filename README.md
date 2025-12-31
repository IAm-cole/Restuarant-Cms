# La Bella Cucina - Restaurant Website

A modern, elegant restaurant website built with Next.js 13 (App Router), TypeScript, and Tailwind CSS. Features a calm, warm design with full responsiveness and optimized performance.

## Features

- **Hero Section**: Full-width hero with dark gradient overlay, restaurant branding, and prominent CTA buttons
- **Menu Section**: Organized menu with categories (Starters, Main Dishes, Drinks) displayed in responsive grid
- **Order CTA**: Eye-catching call-to-action section with WhatsApp and phone call buttons
- **Testimonials**: Customer reviews with star ratings displayed in card layout
- **Gallery**: Masonry-style image gallery with hover effects
- **Location & Hours**: Address, opening hours, and embedded Google Maps
- **Footer**: Contact information, social media links, and copyright

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Inter (body), Playfair Display (headings)
- **Icons**: Lucide React
- **Images**: Next.js Image optimization with Pexels stock photos

## Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Home page assembling all components
│   └── globals.css         # Global styles and Tailwind imports
├── components/
│   ├── Hero.tsx            # Hero section with CTA buttons
│   ├── Menu.tsx            # Menu section with categories
│   ├── MenuCard.tsx        # Individual menu item card
│   ├── OrderCTA.tsx        # Call-to-action section
│   ├── Testimonials.tsx    # Customer reviews section
│   ├── Gallery.tsx         # Image gallery
│   ├── Location.tsx        # Location and hours section
│   └── Footer.tsx          # Footer component
├── data/
│   ├── restaurant.ts       # Restaurant info and contact details
│   ├── menu.ts            # Menu items and categories
│   ├── reviews.ts         # Customer testimonials
│   └── gallery.ts         # Gallery images
└── public/                # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Design Features

### Color Palette
- **Primary**: Amber/Gold tones (warmth and elegance)
- **Accent**: Warm reds and soft greens
- **Neutral**: Stone/beige backgrounds
- **Text**: Dark brown for readability

### Typography
- **Headings**: Playfair Display (elegant serif)
- **Body**: Inter (clean, readable sans-serif)

### Responsive Design
- Mobile-first approach
- Breakpoints: mobile (default), tablet (md: 768px), desktop (lg: 1024px)
- Touch-friendly buttons on mobile
- Optimized layouts for all screen sizes

## Customization

### Update Restaurant Information
Edit `data/restaurant.ts` to change:
- Restaurant name and tagline
- Phone number and WhatsApp
- Address and opening hours
- Social media links

### Modify Menu Items
Edit `data/menu.ts` to:
- Add/remove menu items
- Change categories
- Update prices and descriptions

### Update Images
Replace image URLs in:
- `components/Hero.tsx` - Hero background
- `data/menu.ts` - Menu item images
- `data/gallery.ts` - Gallery images

All images use Pexels stock photos with proper optimization via Next.js Image component.

## Performance Optimizations

- Next.js automatic code splitting
- Image optimization with next/image
- Static generation for fast page loads
- Lazy loading for images
- Optimized fonts with next/font

## Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Sufficient color contrast ratios
- Keyboard navigation support
- Screen reader friendly

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is provided as-is for demonstration purposes.

## Credits

- Design & Development: Custom built
- Images: [Pexels](https://www.pexels.com)
- Icons: [Lucide React](https://lucide.dev)
- Fonts: [Google Fonts](https://fonts.google.com)
