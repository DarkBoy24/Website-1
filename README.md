# ShopVerse - Amazon-Class E-commerce Platform

A production-grade, scalable e-commerce platform built with Next.js 14, featuring a multi-seller marketplace, AI recommendations, real-time features, and comprehensive admin/seller dashboards.

## ✨ Features

### User Features

- 🛒 Full shopping cart with save-for-later
- 🔍 Smart search with filters
- ⭐ Product reviews with photos
- 💳 Multiple payment options (Stripe, Razorpay, COD)
- 📦 Order tracking
- 💰 Wallet & rewards system
- ❤️ Wishlist

### Seller Features

- 📊 Revenue dashboard
- 📦 Product management
- 📈 Order tracking
- 💸 Payout management
- 🔔 Low stock alerts

### Admin Features

- 📊 Analytics dashboard
- 👥 User management
- 🏷️ Coupon system
- 📦 Inventory management
- 📝 Order management
- ⭐ Review moderation

## 🚀 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **Database**: PostgreSQL with Prisma ORM
- **Auth**: NextAuth.js (Google OAuth + Credentials)
- **Payments**: Stripe, Razorpay
- **State**: Zustand
- **Deployment**: Docker, Vercel

## 📦 Installation

### Prerequisites

- Node.js 18+
- PostgreSQL database
- npm or yarn

### Setup

1. **Clone and install dependencies**

```bash
cd "Best Website"
npm install
```

2. **Configure environment variables**

```bash
cp .env.example .env
# Edit .env with your credentials
```

3. **Set up the database**

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed sample data
npm run db:seed
```

4. **Start development server**

```bash
npm run dev
```

Visit `http://localhost:3000`

## 🔑 Environment Variables

Create a `.env` file with:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/ecommerce"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Razorpay
RAZORPAY_KEY_ID="rzp_test_..."
RAZORPAY_KEY_SECRET="your-secret"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## 🐳 Docker Deployment

```bash
# Start all services
docker-compose up -d

# With development tools (Adminer)
docker-compose --profile dev up -d
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth pages
│   ├── admin/             # Admin dashboard
│   ├── seller/            # Seller dashboard
│   ├── api/               # API routes
│   └── page.tsx           # Home page
├── components/
│   ├── ui/                # Base UI components
│   ├── layout/            # Layout components
│   ├── home/              # Home page components
│   └── product/           # Product components
├── lib/                   # Utilities & configs
├── store/                 # Zustand stores
├── types/                 # TypeScript types
└── hooks/                 # Custom hooks
```

## 🧪 Test Accounts

After running seed:

- **Admin**: admin@shopverse.com / Admin@123
- **Seller**: seller@shopverse.com / Seller@123

## 📚 API Endpoints

| Endpoint                  | Method                 | Description          |
| ------------------------- | ---------------------- | -------------------- |
| `/api/products`           | GET, POST              | List/create products |
| `/api/products/[id]`      | GET, PUT, DELETE       | Product CRUD         |
| `/api/cart`               | GET, POST, PUT, DELETE | Cart operations      |
| `/api/payments/stripe`    | POST                   | Stripe checkout      |
| `/api/payments/razorpay`  | POST                   | Razorpay order       |
| `/api/auth/[...nextauth]` | \*                     | Auth endpoints       |

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import in Vercel
3. Add environment variables
4. Deploy

### Docker

```bash
docker build -t shopverse .
docker run -p 3000:3000 shopverse
```

## 📄 License

MIT

---

Built with ❤️ using Next.js 14
