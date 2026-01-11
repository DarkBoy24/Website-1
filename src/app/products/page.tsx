'use client';

import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SlidersHorizontal,
  Grid3X3,
  LayoutList,
  ChevronDown,
  X,
  Star,
} from 'lucide-react';
import { ProductCard } from '@/components/product';
import { Button, Card, Badge } from '@/components/ui';
import { formatPrice } from '@/lib/utils';

interface FilterState {
  category: string;
  minPrice: string;
  maxPrice: string;
  rating: string;
  inStock: boolean;
  sort: string;
}

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'popularity', label: 'Most Popular' },
];

const categories = [
  { slug: 'electronics', name: 'Electronics' },
  { slug: 'fashion', name: 'Fashion' },
  { slug: 'home-kitchen', name: 'Home & Kitchen' },
  { slug: 'beauty', name: 'Beauty' },
  { slug: 'books', name: 'Books' },
  { slug: 'sports', name: 'Sports' },
];

const priceRanges = [
  { min: 0, max: 500, label: 'Under ₹500' },
  { min: 500, max: 1000, label: '₹500 - ₹1,000' },
  { min: 1000, max: 5000, label: '₹1,000 - ₹5,000' },
  { min: 5000, max: 10000, label: '₹5,000 - ₹10,000' },
  { min: 10000, max: 50000, label: '₹10,000 - ₹50,000' },
  { min: 50000, max: 0, label: 'Above ₹50,000' },
];

// Mock products
const mockProducts = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max 256GB',
    slug: 'iphone-15-pro-max',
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
    slug: 'sony-wh-1000xm5',
    price: 29990,
    compareAtPrice: 34990,
    images: [{ url: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop' }],
    rating: 4.9,
    reviewCount: 2341,
    seller: { businessName: 'Sony India' },
    stock: 100,
  },
  {
    id: '4',
    name: 'MacBook Pro 14" M3 Pro',
    slug: 'macbook-pro-14-m3-pro',
    price: 199900,
    images: [{ url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop' }],
    rating: 4.9,
    reviewCount: 567,
    seller: { businessName: 'Apple Store' },
    stock: 20,
  },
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
    slug: 'the-alchemist',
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
    slug: 'instant-pot-duo',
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
    slug: 'levis-501-jeans',
    price: 3999,
    compareAtPrice: 5999,
    images: [{ url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop' }],
    rating: 4.5,
    reviewCount: 2345,
    seller: { businessName: 'Levi\'s Official' },
    stock: 300,
  },
];

export default function ProductsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [products] = useState(mockProducts);
  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState<FilterState>({
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    rating: searchParams.get('rating') || '',
    inStock: searchParams.get('inStock') === 'true',
    sort: searchParams.get('sort') || 'newest',
  });

  const updateFilter = (key: keyof FilterState, value: string | boolean) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      minPrice: '',
      maxPrice: '',
      rating: '',
      inStock: false,
      sort: 'newest',
    });
  };

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.category) count++;
    if (filters.minPrice || filters.maxPrice) count++;
    if (filters.rating) count++;
    if (filters.inStock) count++;
    return count;
  }, [filters]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            {filters.category
              ? categories.find((c) => c.slug === filters.category)?.name || 'Products'
              : 'All Products'}
          </h1>
          <p className="text-slate-500">{products.length} products found</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile filter toggle */}
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden"
          >
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Filters
            {activeFiltersCount > 0 && (
              <Badge variant="primary" className="ml-2">
                {activeFiltersCount}
              </Badge>
            )}
          </Button>

          {/* Sort dropdown */}
          <div className="relative">
            <select
              value={filters.sort}
              onChange={(e) => updateFilter('sort', e.target.value)}
              className="appearance-none px-4 py-2 pr-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
          </div>

          {/* View mode */}
          <div className="hidden sm:flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-slate-700 shadow'
                  : 'hover:bg-white/50 dark:hover:bg-slate-700/50'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-slate-700 shadow'
                  : 'hover:bg-white/50 dark:hover:bg-slate-700/50'
              }`}
            >
              <LayoutList className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar filters */}
        <aside
          className={`fixed lg:static inset-0 z-40 lg:z-0 w-72 bg-white dark:bg-slate-900 lg:bg-transparent p-6 lg:p-0 overflow-auto transform transition-transform lg:transform-none ${
            showFilters ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <div className="flex items-center justify-between lg:hidden mb-6">
            <h2 className="font-bold text-lg">Filters</h2>
            <button onClick={() => setShowFilters(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          <Card className="p-4 space-y-6 lg:sticky lg:top-24">
            {/* Categories */}
            <div>
              <h3 className="font-semibold mb-3">Categories</h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <label
                    key={cat.slug}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="category"
                      checked={filters.category === cat.slug}
                      onChange={() => updateFilter('category', cat.slug)}
                      className="text-primary-600"
                    />
                    <span className="text-sm">{cat.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price range */}
            <div>
              <h3 className="font-semibold mb-3">Price Range</h3>
              <div className="space-y-2">
                {priceRanges.map((range, idx) => (
                  <label
                    key={idx}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="price"
                      checked={
                        filters.minPrice === String(range.min) &&
                        filters.maxPrice === String(range.max)
                      }
                      onChange={() => {
                        updateFilter('minPrice', String(range.min));
                        updateFilter('maxPrice', String(range.max));
                      }}
                      className="text-primary-600"
                    />
                    <span className="text-sm">{range.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Rating */}
            <div>
              <h3 className="font-semibold mb-3">Rating</h3>
              <div className="space-y-2">
                {[4, 3, 2, 1].map((rating) => (
                  <label
                    key={rating}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="rating"
                      checked={filters.rating === String(rating)}
                      onChange={() => updateFilter('rating', String(rating))}
                      className="text-primary-600"
                    />
                    <div className="flex items-center gap-1">
                      {Array.from({ length: rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                      <span className="text-sm ml-1">& up</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* In stock */}
            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.inStock}
                  onChange={(e) => updateFilter('inStock', e.target.checked)}
                  className="text-primary-600 rounded"
                />
                <span className="font-medium">In Stock Only</span>
              </label>
            </div>

            {/* Clear filters */}
            {activeFiltersCount > 0 && (
              <Button variant="outline" className="w-full" onClick={clearFilters}>
                Clear All Filters
              </Button>
            )}
          </Card>
        </aside>

        {/* Mobile overlay */}
        {showFilters && (
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setShowFilters(false)}
          />
        )}

        {/* Products grid */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-slate-100 dark:bg-slate-800 rounded-2xl h-80 animate-pulse"
                />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-slate-500 text-lg">No products found</p>
              <Button variant="outline" className="mt-4" onClick={clearFilters}>
                Clear Filters
              </Button>
            </div>
          ) : (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4'
                  : 'space-y-4'
              }
            >
              <AnimatePresence>
                {products.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <ProductCard
                      product={product}
                      variant={viewMode === 'list' ? 'horizontal' : 'default'}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 mt-8">
            <Button variant="outline" disabled>
              Previous
            </Button>
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((page) => (
                <button
                  key={page}
                  className={`w-10 h-10 rounded-lg ${
                    page === 1
                      ? 'bg-primary-600 text-white'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            <Button variant="outline">Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
