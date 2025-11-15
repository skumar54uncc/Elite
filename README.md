# Elite Surgical Coders - Medical Billing & Coding Website

A modern, professional website for Elite Surgical Coders and Medical Billing LLC, built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Modern Dark Theme**: High-contrast design with deep navy/charcoal colors and clinical blue/green accents
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Smooth Animations**: Framer Motion animations for scroll effects and interactions
- **Interactive Statistics Dashboard**: Showcasing 20+ years of experience and compliance metrics
- **Complete Page Structure**: Home, About, Services, Contact, Privacy Policy, and Terms of Service
- **Contact Form**: Ready for integration with Formspree, Google Sheets, or CRM systems
- **SEO Optimized**: Semantic HTML structure with proper meta tags

## Tech Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library for smooth interactions
- **Lucide React**: Modern icon library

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

## Project Structure

```
├── app/
│   ├── about/          # About Us page
│   ├── contact/        # Contact page with form
│   ├── privacy/        # Privacy Policy page
│   ├── services/       # Services page
│   ├── terms/          # Terms of Service page
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Homepage
├── components/
│   ├── Footer.tsx      # Site footer
│   ├── Navigation.tsx  # Main navigation
│   └── StatisticsDashboard.tsx  # Statistics component
└── public/             # Static assets
```

## Customization

### Contact Form Integration

The contact form is ready for integration. Update the `handleSubmit` function in `app/contact/page.tsx`:

**Formspree:**
```typescript
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData),
})
```

**Google Sheets (via Apps Script):**
```typescript
const response = await fetch('YOUR_APPS_SCRIPT_WEB_APP_URL', {
  method: 'POST',
  body: JSON.stringify(formData),
})
```

### Colors & Theme

Customize colors in `tailwind.config.ts`:
- `primary`: Main dark theme colors
- `accent`: Blue, silver, and green accent colors
- `charcoal` & `navy`: Additional dark shades

### Content Updates

All content can be updated directly in the page components:
- Homepage: `app/page.tsx`
- About: `app/about/page.tsx`
- Services: `app/services/page.tsx`
- Contact: `app/contact/page.tsx`

## SEO & Performance

- Semantic HTML structure
- Meta tags configured in `app/layout.tsx`
- Optimized images (add to `public/` directory)
- Fast load times with Next.js optimization

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2024 Elite Surgical Coders and Medical Billing LLC. All rights reserved.

