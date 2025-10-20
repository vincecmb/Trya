# Trya Web Application

Next.js web application for Trya SaaS platform.

## Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your actual values

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Environment Variables

Create a `.env.local` file with:

```bash
JWT_SECRET=your-secret-key-here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
DATABASE_URL=your-database-url
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Home page
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── dashboard/         # Dashboard
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   └── api/              # API routes
│       ├── auth/         # Authentication
│       ├── subscription/ # Subscription management
│       └── stripe/       # Stripe integration
├── components/            # React components
├── lib/                  # Utilities
│   ├── jwt.ts           # JWT helpers
│   ├── db.ts            # Database layer
│   └── stripe.ts        # Stripe helpers
└── types/               # TypeScript types
```

## Key Features

- 🎨 Modern UI with TailwindCSS
- 🔐 JWT authentication
- 💳 Stripe integration
- 📱 Responsive design
- 🚀 Next.js 14+ with App Router
- 📝 TypeScript
- ✨ Beautiful landing page

## API Routes

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/verify` - Verify JWT token

### Subscription
- `GET /api/subscription/validate` - Validate subscription

### Stripe
- `POST /api/stripe/create-checkout` - Create checkout session
- `POST /api/stripe/webhook` - Stripe webhook handler

## Database

The current implementation uses an in-memory database for demo purposes. For production, replace `src/lib/db.ts` with your preferred database:

### PostgreSQL with Prisma
```bash
npm install @prisma/client prisma
npx prisma init
```

### MongoDB with Mongoose
```bash
npm install mongodb mongoose
```

## Stripe Setup

1. Create account at [stripe.com](https://stripe.com)
2. Get API keys from Dashboard
3. Create a subscription product
4. Set up webhook endpoint
5. Add keys to `.env.local`

## Deployment

### Vercel (Recommended)
```bash
vercel
```

### Other Platforms
1. Build: `npm run build`
2. Start: `npm start`
3. Set environment variables on your platform

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Stripe Documentation](https://stripe.com/docs)

## Support

See the main README.md and SETUP.md in the root directory.

