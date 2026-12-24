# Kays Media Creatives — Official Website

A professional creative agency website built with Next.js 15, React, TypeScript, and Tailwind CSS.

## Tech Stack

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Resend** (email — optional)
- **Lucide React** (icons)

## Project Structure

```
src/
  app/              # Next.js App Router pages
  components/
    layout/         # Header, Footer
    ui/             # Reusable UI components
    sections/       # Page section components
    forms/          # Form components
  content/          # All editable content (no database)
    services/
    projects/
    pricing/
    testimonials/
    faq/
    insights/
    site-config.ts
    navigation.ts
  lib/              # Utilities & server actions
  types/            # TypeScript interfaces
public/
  brand/            # Logo, favicon, OG image
  projects/         # Portfolio images
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables
cp .env.example .env.local

# 3. Fill in your environment variables in .env.local

# 4. Run development server
npm run dev

# 5. Build for production
npm run build
```

## Deployment to Vercel

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Add environment variables from `.env.local`
4. Deploy

## Content Management

### Add a Project
1. Add project images to `public/projects/your-project-name/`
2. Add project data to `src/content/projects/index.ts`
3. Rebuild and redeploy

### Remove a Project
1. Remove the project object from `src/content/projects/index.ts`
2. Optionally delete images from `public/projects/`
3. Rebuild and redeploy

### Change Project Images
Replace images in `public/projects/[project-slug]/` and update the `images` array in the project data.

### Add/Remove a Service
Edit `src/content/services/index.ts` and modify the services array.

### Change Prices
Edit `src/content/pricing/index.ts` and update the `pricingPackages` array.

### Change WhatsApp Number
Update `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` and `src/content/site-config.ts`.

### Change Email
Update `NEXT_PUBLIC_BUSINESS_EMAIL` in `.env.local` and `src/content/site-config.ts`.

### Change Social Media
Edit `social` object in `src/content/site-config.ts`. Leave empty strings to hide icons.

### Add an Article
Add a new post object to `src/content/insights/index.ts`.

### Change SEO
Edit `seo` object in `src/content/site-config.ts`.

## Email Setup (Contact Form)

The contact form uses Next.js Server Actions. To enable real email sending:

1. Sign up at [resend.com](https://resend.com)
2. Add `RESEND_API_KEY` to `.env.local`
3. Update `RESEND_FROM_EMAIL` and `RESEND_TO_EMAIL`
4. Uncomment the Resend code in `src/lib/email.ts`

## License

© Kays Media Creatives. All rights reserved.
