'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  Heart,
  ShoppingCart,
  Minus,
  Plus,
  Share2,
  Truck,
  Shield,
  RotateCcw,
  ChevronRight,
  Check,
  ZoomIn,
} from 'lucide-react';
import { Button, Badge, Card } from '@/components/ui';
import { ProductCard } from '@/components/product';
import { formatPrice, cn } from '@/lib/utils';
import { useCartStore, useWishlistStore } from '@/store';
import { toast } from '@/components/ui/Toast';

// Mock product data
const product = {
  id: '1',
  name: 'iPhone 15 Pro Max 256GB - Natural Titanium',
  slug: 'iphone-15-pro-max-256gb',
  description: `The iPhone 15 Pro Max features a stunning Natural Titanium design with a new contoured edge that's comfortable to hold. It's the lightest Pro model ever, thanks to the aerospace-grade titanium frame.

The A17 Pro chip delivers incredible performance for games, AR apps, and photos. With a 5x Telephoto camera, you can capture incredible close-ups from far away.

Features:
• 6.7-inch Super Retina XDR display with ProMotion
• A17 Pro chip with 6-core GPU
• Pro camera system with 48MP Main, 12MP Ultra Wide, 12MP 5x Telephoto
• Action button for quick access to features
• USB-C with USB 3 for faster transfers
• Up to 29 hours video playback`,
  shortDescription: 'The most powerful iPhone ever with A17 Pro chip and titanium design.',
  price: 149900,
  compareAtPrice: 159900,
  images: [
    { id: '1', url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&h=800&fit=crop', alt: 'iPhone 15 Pro Max front' },
    { id: '2', url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&h=800&fit=crop', alt: 'iPhone 15 Pro Max back' },
    { id: '3', url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&h=800&fit=crop', alt: 'iPhone 15 Pro Max side' },
    { id: '4', url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&h=800&fit=crop', alt: 'iPhone 15 Pro Max camera' },
  ],
  rating: 4.8,
  reviewCount: 1245,
  stock: 50,
  variants: [
    { id: 'v1', name: 'Storage', value: '256GB', price: 149900, stock: 50 },
    { id: 'v2', name: 'Storage', value: '512GB', price: 169900, stock: 30 },
    { id: 'v3', name: 'Storage', value: '1TB', price: 199900, stock: 15 },
  ],
  colors: [
    { id: 'c1', name: 'Natural Titanium', hex: '#9A9692' },
    { id: 'c2', name: 'Blue Titanium', hex: '#3C4043' },
    { id: 'c3', name: 'White Titanium', hex: '#F5F5F0' },
    { id: 'c4', name: 'Black Titanium', hex: '#262626' },
  ],
  seller: {
    id: 's1',
    businessName: 'Apple Store',
    rating: 4.9,
    isVerified: true,
  },
  category: { name: 'Electronics', slug: 'electronics' },
};

const relatedProducts = [
  {
    id: '2',
    name: 'iPhone 15 Pro Case - Clear',
    slug: 'iphone-15-pro-case-clear',
    price: 4900,
    images: [{ url: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop' }],
    rating: 4.5,
    reviewCount: 345,
    seller: { businessName: 'Apple Accessories' },
    stock: 200,
  },
  {
    id: '3',
    name: 'AirPods Pro (2nd Gen)',
    slug: 'airpods-pro-2nd-gen',
    price: 24900,
    compareAtPrice: 27900,
    images: [{ url: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&h=400&fit=crop' }],
    rating: 4.8,
    reviewCount: 2341,
    seller: { businessName: 'Apple Store' },
    stock: 100,
  },
  {
    id: '4',
    name: 'MagSafe Charger',
    slug: 'magsafe-charger',
    price: 4500,
    images: [{ url: 'https://images.unsplash.com/photo-1622782914767-404fb9ab3f57?w=400&h=400&fit=crop' }],
    rating: 4.6,
    reviewCount: 567,
    seller: { businessName: 'Apple Store' },
    stock: 150,
  },
  {
    id: '5',
    name: 'Apple Watch Series 9',
    slug: 'apple-watch-series-9',
    price: 44900,
    compareAtPrice: 49900,
    images: [{ url: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop' }],
    rating: 4.7,
    reviewCount: 890,
    seller: { businessName: 'Apple Store' },
    stock: 75,
  },
];

export default function ProductDetailPage() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [showZoom, setShowZoom] = useState(false);

  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addItem({
      id: `${product.id}-${selectedVariant.id}-${selectedColor.id}`,
      productId: product.id,
      variantId: selectedVariant.id,
      name: `${product.name} - ${selectedVariant.value}`,
      price: selectedVariant.price,
      image: product.images[0].url,
      stock: selectedVariant.stock,
      variant: { name: 'Storage', value: selectedVariant.value },
      quantity,
    });
    toast.success('Added to cart!', `${product.name} added to your cart`);
  };

  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-primary-600">
          Home
        </Link>
        <ChevronRight className="w-4 h-4" />
        <Link href="/products" className="hover:text-primary-600">
          Products
        </Link>
        <ChevronRight className="w-4 h-4" />
        <Link
          href={`/products?category=${product.category.slug}`}
          className="hover:text-primary-600"
        >
          {product.category.name}
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-slate-900 dark:text-white">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image gallery */}
        <div className="space-y-4">
          {/* Main image */}
          <div className="relative aspect-square bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden">
            <Image
              src={product.images[selectedImage].url}
              alt={product.images[selectedImage].alt}
              fill
              className="object-cover cursor-zoom-in"
              onClick={() => setShowZoom(true)}
            />
            <button
              onClick={() => setShowZoom(true)}
              className="absolute bottom-4 right-4 p-2 bg-white/90 dark:bg-slate-900/90 rounded-lg shadow-lg"
            >
              <ZoomIn className="w-5 h-5" />
            </button>
            {discount > 0 && (
              <Badge variant="error" className="absolute top-4 left-4">
                {discount}% OFF
              </Badge>
            )}
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {product.images.map((image, index) => (
              <button
                key={image.id}
                onClick={() => setSelectedImage(index)}
                className={cn(
                  'relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-colors',
                  selectedImage === index
                    ? 'border-primary-500'
                    : 'border-transparent opacity-70 hover:opacity-100'
                )}
              >
                <Image src={image.url} alt={image.alt} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product info */}
        <div className="space-y-6">
          {/* Title and rating */}
          <div>
            <Link
              href={`/seller/${product.seller.id}`}
              className="text-sm text-primary-600 hover:underline"
            >
              {product.seller.businessName}
              {product.seller.isVerified && (
                <Badge variant="success" className="ml-2">
                  Verified
                </Badge>
              )}
            </Link>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mt-2">
              {product.name}
            </h1>
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'w-5 h-5',
                      i < Math.floor(product.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'fill-slate-200 text-slate-200'
                    )}
                  />
                ))}
                <span className="ml-2 font-medium">{product.rating}</span>
              </div>
              <span className="text-slate-500">({product.reviewCount} reviews)</span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">
              {formatPrice(selectedVariant.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-xl text-slate-400 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          {/* Short description */}
          <p className="text-slate-600 dark:text-slate-400">{product.shortDescription}</p>

          {/* Color selection */}
          <div>
            <h3 className="font-medium mb-3">
              Color: <span className="text-slate-500">{selectedColor.name}</span>
            </h3>
            <div className="flex gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    'w-10 h-10 rounded-full border-2 transition-all',
                    selectedColor.id === color.id
                      ? 'border-primary-500 ring-2 ring-primary-500/20'
                      : 'border-slate-200 hover:border-slate-300'
                  )}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          {/* Storage selection */}
          <div>
            <h3 className="font-medium mb-3">Storage</h3>
            <div className="flex flex-wrap gap-3">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => setSelectedVariant(variant)}
                  className={cn(
                    'px-4 py-2 rounded-xl border-2 font-medium transition-all',
                    selectedVariant.id === variant.id
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-600'
                      : 'border-slate-200 hover:border-slate-300'
                  )}
                >
                  {variant.value}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <h3 className="font-medium mb-3">Quantity</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() =>
                    setQuantity(Math.min(selectedVariant.stock, quantity + 1))
                  }
                  className="p-3 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <span className="text-sm text-slate-500">
                {selectedVariant.stock} available
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button size="lg" className="flex-1" onClick={handleAddToCart}>
              <ShoppingCart className="w-5 h-5 mr-2" />
              Add to Cart
            </Button>
            <Button
              variant={inWishlist ? 'primary' : 'outline'}
              size="lg"
              onClick={() => toggleItem(product.id)}
            >
              <Heart
                className={cn('w-5 h-5', inWishlist && 'fill-current')}
              />
            </Button>
            <Button variant="outline" size="lg">
              <Share2 className="w-5 h-5" />
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
            <div className="text-center">
              <Truck className="w-6 h-6 mx-auto text-primary-600" />
              <p className="text-sm mt-2 font-medium">Free Delivery</p>
              <p className="text-xs text-slate-500">Orders above ₹999</p>
            </div>
            <div className="text-center">
              <Shield className="w-6 h-6 mx-auto text-primary-600" />
              <p className="text-sm mt-2 font-medium">Secure Payment</p>
              <p className="text-xs text-slate-500">100% protected</p>
            </div>
            <div className="text-center">
              <RotateCcw className="w-6 h-6 mx-auto text-primary-600" />
              <p className="text-sm mt-2 font-medium">Easy Returns</p>
              <p className="text-xs text-slate-500">7 days return</p>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-12 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Product Description</h2>
            <div className="prose dark:prose-invert max-w-none">
              {product.description.split('\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </Card>
        </div>

        {/* Seller info */}
        <div>
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">Sold by</h2>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-600">
                  {product.seller.businessName[0]}
                </span>
              </div>
              <div>
                <p className="font-medium">{product.seller.businessName}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{product.seller.rating}</span>
                  {product.seller.isVerified && (
                    <Badge variant="success" size="sm">
                      <Check className="w-3 h-3 mr-1" /> Verified
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-4">
              Visit Store
            </Button>
          </Card>
        </div>
      </div>

      {/* Related products */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Related Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {relatedProducts.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </div>

      {/* Zoom modal */}
      <AnimatePresence>
        {showZoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
            onClick={() => setShowZoom(false)}
          >
            <button
              className="absolute top-4 right-4 text-white"
              onClick={() => setShowZoom(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <Image
              src={product.images[selectedImage].url}
              alt={product.images[selectedImage].alt}
              width={1000}
              height={1000}
              className="max-w-full max-h-full object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
