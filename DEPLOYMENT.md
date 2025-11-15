# Deployment Guide

## Quick Deploy Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build
4. Deploy!

### Netlify

1. Push your code to GitHub
2. Import your repository on [Netlify](https://netlify.com)
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
4. Deploy!

### Other Platforms

The site can be deployed to any platform that supports Node.js:
- AWS Amplify
- DigitalOcean App Platform
- Railway
- Render

## Environment Variables

If you need environment variables (e.g., for form submissions), create a `.env.local` file:

```env
NEXT_PUBLIC_FORMSPREE_ENDPOINT=your_endpoint_here
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here
```

## Pre-Deployment Checklist

- [ ] Update contact information in Footer and Contact page
- [ ] Integrate contact form with your preferred service
- [ ] Add Google Maps API key if using map integration
- [ ] Update meta tags in `app/layout.tsx` with your actual SEO content
- [ ] Add favicon to `public/favicon.ico`
- [ ] Test all pages and links
- [ ] Verify responsive design on mobile devices
- [ ] Check form submission functionality

## Post-Deployment

- [ ] Set up analytics (Google Analytics, etc.)
- [ ] Configure custom domain
- [ ] Set up SSL certificate (usually automatic on Vercel/Netlify)
- [ ] Test contact form in production
- [ ] Monitor performance and optimize as needed

