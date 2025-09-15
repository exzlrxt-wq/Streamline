# GreenLedger - Carbon Footprint Tracking SaaS

A comprehensive SaaS platform for automated carbon footprint tracking and ESG compliance, built with Next.js, TypeScript, and TailwindCSS.

## Features

- **User Authentication**: Secure login/signup with Supabase
- **Subscription Management**: Stripe integration for Pro/Enterprise tiers
- **Carbon Tracking**: Automated data collection and analytics
- **Dashboard**: Real-time metrics and charts with Recharts
- **Marketplace**: Carbon offset project marketplace (Pro+)
- **Team Management**: Multi-user collaboration (Enterprise)
- **Admin Panel**: User management and system monitoring
- **Responsive Design**: Mobile-first design with TailwindCSS
- **Animations**: Smooth transitions with Framer Motion

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: TailwindCSS with custom theme
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Supabase Auth
- **Payments**: Stripe
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Deployment**: Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL database
- Supabase account
- Stripe account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd GreenLedger
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/greenledger"

   # Authentication
   NEXTAUTH_SECRET="your-nextauth-secret"
   NEXTAUTH_URL="http://localhost:3000"

   # Supabase
   NEXT_PUBLIC_SUPABASE_URL="your-supabase-url"
   NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
   SUPABASE_SERVICE_ROLE_KEY="your-supabase-service-role-key"

   # Stripe
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="your-stripe-publishable-key"
   STRIPE_SECRET_KEY="your-stripe-secret-key"
   STRIPE_WEBHOOK_SECRET="your-stripe-webhook-secret"
   STRIPE_PRO_PRICE_ID="price_pro_monthly"
   STRIPE_ENTERPRISE_PRICE_ID="price_enterprise_monthly"

   # Pricing Plans (in cents)
   PRICE_PRO_MONTHLY=1000
   PRICE_ENTERPRISE_MONTHLY=50000
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npx prisma generate

   # Run database migrations
   npx prisma migrate dev

   # (Optional) Seed the database
   npx prisma db seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard pages
│   ├── login/            # Auth pages
│   └── signup/
├── components/            # React components
│   └── layout/           # Layout components
├── contexts/             # React contexts
├── lib/                  # Utility libraries
│   ├── services/         # Business logic services
│   └── prisma.ts         # Database client
└── middleware.ts         # Route protection
```

## Design System

### Colors
- **Forest Green**: #3F5744 (primary background)
- **Cream**: #F1E7D3 (cards/content)
- **Orange Red**: #D95C3B (accents/buttons)
- **Mustard Yellow**: #C29B3C (secondary highlight)
- **Deep Brown**: #4B3C31 (text/headers)
- **Dark Gray**: #2E2A27 (footer/sidebar)

### Typography
- **Headers**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

## Subscription Tiers

### Free Tier
- Basic dashboard with stats
- Manual data entry
- Monthly reports
- Up to 5 team members

### Pro Tier ($10/month)
- Everything in Free
- Automated data collection
- Advanced analytics
- Carbon offset marketplace
- Up to 20 team members
- Priority support

### Enterprise ($500/month)
- Everything in Pro
- Unlimited team members
- Custom integrations
- ESG compliance reporting
- API access
- Dedicated account manager
- Custom branding

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `POST /api/auth/logout` - User logout

### Subscriptions
- `POST /api/stripe/create-checkout-session` - Create Stripe checkout
- `POST /api/stripe/webhook` - Stripe webhook handler

### Carbon Tracking
- `GET /api/carbon-footprint` - Get user's carbon data
- `POST /api/carbon-footprint` - Add carbon footprint entry
- `PUT /api/carbon-footprint/:id` - Update carbon footprint entry
- `DELETE /api/carbon-footprint/:id` - Delete carbon footprint entry

## Deployment

### Vercel (Recommended)

1. **Connect your repository to Vercel**
2. **Set environment variables in Vercel dashboard**
3. **Deploy**

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Database Schema

The app uses Prisma with the following main models:
- `User` - User accounts and profiles
- `Subscription` - User subscription plans
- `CarbonFootprint` - Carbon tracking data
- `Badge` - Achievement system
- `Team` - Team management
- `CarbonOffset` - Offset purchases
- `OffsetProject` - Available offset projects

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@greenledger.com or join our Discord community.

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced AI recommendations
- [ ] Blockchain verification for offsets
- [ ] Multi-language support
- [ ] Advanced reporting features
- [ ] Third-party integrations (Salesforce, HubSpot, etc.)