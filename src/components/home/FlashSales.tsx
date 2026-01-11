'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, Zap } from 'lucide-react';
import { Card, Badge, Button } from '@/components/ui';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import ProductCard from '@/components/product/ProductCard';

interface FlashSaleProduct {
  id: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice: number;
  image: string;
  stock: number;
  sold: number;
}

interface FlashSalesProps {
  endTime?: Date;
  products?: FlashSaleProduct[];
}

const defaultProducts: FlashSaleProduct[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Earbuds Pro',
    slug: 'wireless-bluetooth-earbuds-pro',
    price: 1999,
    compareAtPrice: 4999,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop',
    stock: 50,
    sold: 42,
  },
  {
    id: '2',
    name: 'Smart Watch Series X',
    slug: 'smart-watch-series-x',
    price: 2499,
    compareAtPrice: 7999,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    stock: 30,
    sold: 25,
  },
  {
    id: '3',
    name: 'Premium Leather Bag',
    slug: 'premium-leather-bag',
    price: 1299,
    compareAtPrice: 3499,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop',
    stock: 100,
    sold: 78,
  },
  {
    id: '4',
    name: 'Portable Speaker Max',
    slug: 'portable-speaker-max',
    price: 899,
    compareAtPrice: 2499,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    stock: 200,
    sold: 156,
  },
];

const FlashSales: React.FC<FlashSalesProps> = ({
  endTime = new Date(Date.now() + 8 * 60 * 60 * 1000), // 8 hours from now
  products = defaultProducts,
}) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const diff = endTime.getTime() - Date.now();
      if (diff <= 0) {
        return { hours: 0, minutes: 0, seconds: 0 };
      }
      return {
        hours: Math.floor(diff / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime]);

  const TimeBlock: React.FC<{ value: number; label: string }> = ({ value, label }) => (
    <div className="flex flex-col items-center">
      <div className="w-14 h-14 rounded-xl bg-accent-500 text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-accent-500/30">
        {String(value).padStart(2, '0')}
      </div>
      <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">{label}</span>
    </div>
  );

  return (
    <section className="py-8">
      <Card className="overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-accent-500 to-orange-500 px-6 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Flash Sales</h2>
                <p className="text-white/80 text-sm">Limited time offers!</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-white" />
              <span className="text-white font-medium">Ends in:</span>
              <div className="flex items-center gap-2">
                <TimeBlock value={timeLeft.hours} label="Hours" />
                <span className="text-2xl font-bold text-white">:</span>
                <TimeBlock value={timeLeft.minutes} label="Mins" />
                <span className="text-2xl font-bold text-white">:</span>
                <TimeBlock value={timeLeft.seconds} label="Secs" />
              </div>
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/products/${product.slug}`}>
                  <Card hover padding="none" className="group overflow-hidden">
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <Badge
                        variant="danger"
                        className="absolute top-3 left-3"
                      >
                        {calculateDiscount(product.price, product.compareAtPrice)}% OFF
                      </Badge>
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-slate-900 dark:text-white line-clamp-2 mb-2 group-hover:text-primary-600 transition-colors">
                        {product.name}
                      </h3>
                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-lg font-bold text-primary-600">
                          {formatPrice(product.price)}
                        </span>
                        <span className="text-sm text-slate-500 line-through">
                          {formatPrice(product.compareAtPrice)}
                        </span>
                      </div>
                      {/* Progress bar */}
                      <div className="space-y-1">
                        <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-accent-500 rounded-full transition-all"
                            style={{ width: `${(product.sold / product.stock) * 100}%` }}
                          />
                        </div>
                        <p className="text-xs text-slate-500">
                          {product.sold} sold
                        </p>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-6">
            <Link href="/flash-sales">
              <Button variant="outline">View All Deals</Button>
            </Link>
          </div>
        </div>
      </Card>
    </section>
  );
};

export default FlashSales;
