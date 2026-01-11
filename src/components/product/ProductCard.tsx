'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, Star, ShoppingCart, Eye } from 'lucide-react';
import { Card, Badge, Button } from '@/components/ui';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    compareAtPrice?: number | null;
    images: { url: string; alt?: string }[];
    rating?: number;
    reviewCount?: number;
    seller?: { businessName: string };
    stock: number;
    isFeatured?: boolean;
  };
  variant?: 'default' | 'compact';
}

const ProductCard: React.FC<ProductCardProps> = ({ product, variant = 'default' }) => {
  const mainImage = product.images[0]?.url || 'https://via.placeholder.com/400';
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;
  const discount = hasDiscount ? calculateDiscount(product.price, product.compareAtPrice!) : 0;
  const isOutOfStock = product.stock <= 0;

  if (variant === 'compact') {
    return (
      <Link href={`/products/${product.slug}`}>
        <Card hover padding="none" className="group overflow-hidden h-full">
          <div className="flex gap-4 p-3">
            <div className="relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden">
              <img
                src={mainImage}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-sm text-slate-900 dark:text-white line-clamp-2 group-hover:text-primary-600 transition-colors">
                {product.name}
              </h3>
              <div className="flex items-center gap-1 mt-1">
                {product.rating && (
                  <>
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span className="text-xs text-slate-600 dark:text-slate-400">
                      {product.rating.toFixed(1)}
                    </span>
                  </>
                )}
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-sm font-bold text-primary-600">
                  {formatPrice(product.price)}
                </span>
                {hasDiscount && (
                  <span className="text-xs text-slate-500 line-through">
                    {formatPrice(product.compareAtPrice!)}
                  </span>
                )}
              </div>
            </div>
          </div>
        </Card>
      </Link>
    );
  }

  return (
    <Link href={`/products/${product.slug}`}>
      <Card hover padding="none" className="group overflow-hidden h-full">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden">
          <img
            src={mainImage}
            alt={product.name}
            className={cn(
              'w-full h-full object-cover group-hover:scale-110 transition-transform duration-500',
              isOutOfStock && 'opacity-50'
            )}
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {hasDiscount && (
              <Badge variant="danger">-{discount}%</Badge>
            )}
            {product.isFeatured && (
              <Badge variant="primary">Featured</Badge>
            )}
            {isOutOfStock && (
              <Badge variant="default">Out of Stock</Badge>
            )}
          </div>

          {/* Quick actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-full bg-white dark:bg-slate-800 shadow-lg flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                // Add to wishlist
              }}
            >
              <Heart className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-full bg-white dark:bg-slate-800 shadow-lg flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                // Quick view
              }}
            >
              <Eye className="w-4 h-4" />
            </motion.button>
          </div>

          {/* Add to cart button */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="sm"
              className="w-full"
              disabled={isOutOfStock}
              onClick={(e) => {
                e.preventDefault();
                // Add to cart
              }}
            >
              <ShoppingCart className="w-4 h-4" />
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Seller */}
          {product.seller && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
              {product.seller.businessName}
            </p>
          )}

          {/* Name */}
          <h3 className="font-medium text-slate-900 dark:text-white line-clamp-2 mb-2 group-hover:text-primary-600 transition-colors min-h-[2.5rem]">
            {product.name}
          </h3>

          {/* Rating */}
          {product.rating !== undefined && (
            <div className="flex items-center gap-1 mb-2">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={cn(
                      'w-3.5 h-3.5',
                      star <= Math.floor(product.rating!)
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-slate-300 dark:text-slate-600'
                    )}
                  />
                ))}
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                ({product.reviewCount || 0})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-primary-600">
              {formatPrice(product.price)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-slate-500 line-through">
                {formatPrice(product.compareAtPrice!)}
              </span>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default ProductCard;
