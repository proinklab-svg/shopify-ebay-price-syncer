# Deployment Guide

## Prerequisites
- Node.js 18+ installed
- GitHub account
- Vercel account

## Local Development

1. Clone the repository:
```bash
git clone <repo-url>
cd shopify-ebay-price-syncer
```

2. Install dependencies:
```bash
npm install
```

3. Create .env.local:
```bash
cp .env.example .env.local
```

4. Run development server:
```bash
npm run dev
```

Visit http://localhost:3000

## Vercel Deployment

1. Push code to GitHub
2. Connect GitHub repo to Vercel
3. Set environment variables in Vercel dashboard:
   - DATABASE_URL
   - JWT_SECRET
   - NEXT_PUBLIC_POLAR_API_KEY
   - NEXT_PUBLIC_POLAR_PRODUCT_ID
4. Deploy

## Database Setup

Using SQLite with Prisma:
```bash
npm install @prisma/client prisma
prisma init
prisma migrate dev --name init
```

## Subscription Setup (Polar.sh)

1. Create Polar.sh account
2. Create product for subscription
3. Set NEXT_PUBLIC_POLAR_PRODUCT_ID in environment variables
4. Implement subscription check in `/api/sync`

## Production Checklist

- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] Polar.sh integration tested
- [ ] Email notifications set up
- [ ] Error logging configured
- [ ] HTTPS enabled
- [ ] DNS configured
- [ ] Monitor set up for uptime
