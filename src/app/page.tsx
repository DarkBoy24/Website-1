import { HeroBanner, FlashSales, CategoryBrowser } from '@/components/home';
import { ProductCard } from '@/components/product';
import { Button, Card } from '@/components/ui';
import Link from 'next/link';
import { ChevronRight, TrendingUp, Sparkles, Award } from 'lucide-react';

// Sample products data - In production, this would come from the database
const trendingProducts = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max 256GB',
    slug: 'iphone-15-pro-max-256gb',
    price: 149900,
    compareAtPrice: 159900,
    images: [{ url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop' }],
    rating: 4.8,
    reviewCount: 1245,
    seller: { businessName: 'Apple Store' },
    stock: 50,
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    slug: 'samsung-galaxy-s24-ultra',
    price: 129999,
    compareAtPrice: 149999,
    images: [{ url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop' }],
    rating: 4.7,
    reviewCount: 892,
    seller: { businessName: 'Samsung Official' },
    stock: 35,
  },
  {
    id: '3',
    name: 'Sony WH-1000XM5 Headphones',
    slug: 'sony-wh-1000xm5-headphones',
    price: 29990,
    compareAtPrice: 34990,
    images: [{ url: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop' }],
    rating: 4.9,
    reviewCount: 2341,
    seller: { businessName: 'Sony India' },
    stock: 100,
    isFeatured: true,
  },
  {
    id: '4',
    name: 'MacBook Pro 14" M3 Pro',
    slug: 'macbook-pro-14-m3-pro',
    price: 199900,
    compareAtPrice: null,
    images: [{ url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop' }],
    rating: 4.9,
    reviewCount: 567,
    seller: { businessName: 'Apple Store' },
    stock: 20,
  },
];

const bestSellers = [
  {
    id: '5',
    name: 'Nike Air Max 270',
    slug: 'nike-air-max-270',
    price: 12999,
    compareAtPrice: 15999,
    images: [{ url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop' }],
    rating: 4.6,
    reviewCount: 3421,
    seller: { businessName: 'Nike Official' },
    stock: 200,
  },
  {
    id: '6',
    name: 'The Alchemist by Paulo Coelho',
    slug: 'the-alchemist-paulo-coelho',
    price: 299,
    compareAtPrice: 499,
    images: [{ url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop' }],
    rating: 4.8,
    reviewCount: 12456,
    seller: { businessName: 'BookWorld' },
    stock: 500,
  },
  {
    id: '7',
    name: 'Instant Pot Duo 7-in-1',
    slug: 'instant-pot-duo-7-in-1',
    price: 7999,
    compareAtPrice: 12999,
    images: [{ url: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop' }],
    rating: 4.7,
    reviewCount: 5678,
    seller: { businessName: 'Kitchen Essentials' },
    stock: 150,
  },
  {
    id: '8',
    name: 'Levi\'s 501 Original Jeans',
    slug: 'levis-501-original-jeans',
    price: 3999,
    compareAtPrice: 5999,
    images: [{ url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop' }],
    rating: 4.5,
    reviewCount: 2345,
    seller: { businessName: 'Levi\'s Official' },
    stock: 300,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-6">
        <HeroBanner />
      </section>

      {/* Flash Sales */}
      <section className="container mx-auto px-4">
        <FlashSales />
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4">
        <CategoryBrowser />
      </section>

      {/* Trending Products */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Trending Now
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Most popular products this week
              </p>
            </div>
          </div>
          <Link
            href="/products?sort=popularity"
            className="flex items-center gap-1 text-primary-600 dark:text-primary-400 hover:underline font-medium"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center">
              <Award className="w-5 h-5 text-accent-600 dark:text-accent-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Best Sellers
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Top-rated products loved by customers
              </p>
            </div>
          </div>
          <Link
            href="/products?sort=rating"
            className="flex items-center gap-1 text-primary-600 dark:text-primary-400 hover:underline font-medium"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Features Banner */}
      <section className="container mx-auto px-4 py-8">
        <Card className="overflow-hidden bg-gradient-to-r from-primary-600 to-purple-600 border-0">
          <div className="p-8 md:p-12 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Join ShopVerse Premium
            </h2>
            <p className="text-white/80 max-w-xl mx-auto mb-6">
              Get exclusive deals, free shipping, early access to sales, and cashback rewards. 
              Upgrade your shopping experience today!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button variant="secondary" size="lg" className="bg-white text-primary-600 hover:bg-white/90">
                Start Free Trial
              </Button>
              <Button variant="ghost" size="lg" className="text-white border-white/30 hover:bg-white/10">
                Learn More
              </Button>
            </div>
          </div>
        </Card>
      </section>

      {/* Newsletter Section */}
      <section className="container mx-auto px-4 py-8 mb-8">
        <Card className="p-8 md:p-12">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3">
              Stay Updated
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Subscribe to our newsletter for exclusive deals, new arrivals, and insider-only discounts.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
              />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </Card>
      </section>
    </div>
  );
}
