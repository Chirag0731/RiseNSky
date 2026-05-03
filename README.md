# Rise N Sky Immigration — Production Website

A fully production-ready Next.js 14 website for **Rise N Sky Immigration**, a regulated Canadian immigration consultancy based in Etobicoke, Ontario.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📦 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repository to [vercel.com](https://vercel.com) for automatic deployments.

## 🗂️ Project Structure

```
rise-n-sky/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (nav, footer, fonts, SEO)
│   ├── page.tsx            # Homepage
│   ├── about/              # About Us
│   ├── vision-mission/     # Vision & Mission
│   ├── services/           # Services Overview
│   ├── study-visa/         # Study Permit
│   ├── work-permit/        # Work Permits
│   ├── lmia/               # LMIA Employer Services
│   ├── permanent-residency/# PR (Express Entry, PNP)
│   ├── visitor-visa/       # Visitor Visa (TRV)
│   ├── spousal-sponsorship/# Spousal & Partner Sponsorship
│   ├── citizenship/        # Citizenship
│   ├── super-visa/         # Super Visa
│   ├── pgwp/               # Post-Graduate Work Permit
│   ├── notary-services/    # Notary Services
│   ├── refugee-services/   # Refugee & Asylum
│   ├── removal-order/      # Removal Order & ARC
│   ├── immigration-process/# Step-by-step process guide
│   ├── free-assessment/    # High-conversion assessment landing page
│   ├── blog/               # Blog listing + [slug] dynamic routes
│   ├── contact/            # Contact page
│   ├── privacy-policy/     # Privacy Policy
│   ├── testimonials/       # Client testimonials
│   ├── faq/                # FAQ accordion
│   └── login/              # Client portal login
├── components/
│   ├── layout/             # Navbar, Footer
│   └── ui/                 # Reusable UI components
├── lib/
│   └── constants.ts        # Site data, services, testimonials, blog
├── styles/
│   └── globals.css         # Global CSS + Tailwind + design tokens
├── public/                 # Static assets (add favicon, OG image here)
├── tailwind.config.js      # Tailwind theme (navy, crimson, gold)
├── next.config.js          # Next.js config
└── .env.example            # Environment variable template
```

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary | Navy `#0b2545` → `#134074` |
| Accent | Crimson `#c0392b` |
| Gold | `#c49a2e` |
| Font Heading | Playfair Display |
| Font Body | DM Sans |

## 📄 Pages (25 total)

1. Home
2. About Us
3. Vision & Mission
4. Services Overview
5. Study Visa
6. Work Permit
7. LMIA
8. Permanent Residency
9. Visitor Visa
10. Spousal Sponsorship
11. Citizenship
12. Super Visa
13. PGWP
14. Notary Services
15. Refugee Services
16. Removal Order & ARC
17. Immigration Process
18. Free Assessment
19. Blog Listing
20. Blog Post (dynamic)
21. Contact
22. Privacy Policy
23. Testimonials
24. FAQ
25. Client Login

## ✅ Features

- Sticky navbar with dropdown services menu
- WhatsApp floating button
- Mobile bottom CTA bar
- Lead capture forms (assessment + contact)
- FAQ accordion
- Testimonials grid
- Blog system with dynamic routes
- Trust bar with credentials
- Process step guide
- SEO metadata per page
- Fully responsive (mobile-first)

## 🌐 Business Info

**Head Office:** 7001 Steeles Ave W #18, Etobicoke, ON M9W 0A2  
**Phone:** 647-559-8840 · 647-559-8875  
**WhatsApp:** +1 647-500-2641  
**Email:** Info@risenskyimmigration.com  
**India:** B-304 Stellar, Sindhu Bhavan Road, Ahmedabad, Gujarat 380054

## 📋 Next Steps

1. Add your actual `favicon.ico` and `og-image.jpg` to `/public`
2. Connect a form backend (Formspree, EmailJS, or custom API route)
3. Set up Google Analytics by adding your GA ID to `.env.local`
4. Add real testimonial photos and expand blog content
5. Connect a CMS (e.g., Contentlayer, Sanity, or Notion) for blog management
6. Configure custom domain on Vercel
