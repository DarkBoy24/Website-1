'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  Heart,
  ArrowRight,
  Tag,
  Truck,
  ShieldCheck,
} from 'lucide-react';
import { Button, Card, Input, Badge } from '@/components/ui';
import { formatPrice, cn } from '@/lib/utils';
import { useCartStore } from '@/store';
import { toast } from '@/components/ui/Toast';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getSubtotal, clearCart } = useCartStore();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [loading, setLoading] = useState(false);

  const subtotal = getSubtotal();
  const shipping = subtotal > 999 ? 0 : 99;
  const tax = Math.round(subtotal * 0.18);
  const discount = appliedCoupon?.discount || 0;
  const total = subtotal + shipping + tax - discount;

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/coupons?code=${couponCode}&subtotal=${subtotal}`);
      const data = await res.json();

      if (data.success) {
        setAppliedCoupon({ code: data.data.code, discount: data.data.discount });
        toast.success('Coupon applied!', `You saved ${formatPrice(data.data.discount)}`);
      } else {
        toast.error('Invalid coupon', data.error);
      }
    } catch (err) {
      toast.error('Error', 'Failed to apply coupon');
    }
    setLoading(false);
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 mx-auto bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
            <ShoppingBag className="w-12 h-12 text-slate-400" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Your cart is empty
          </h1>
          <p className="text-slate-500 mb-6">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link href="/products">
            <Button size="lg">
              Continue Shopping
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
        Shopping Cart ({items.length} items)
      </h1>

      <div className="grid lg:grid-cols-[1fr_400px] gap-8">
        {/* Cart items */}
        <div className="space-y-4">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
              >
                <Card className="p-4">
                  <div className="flex gap-4">
                    {/* Image */}
                    <Link href={`/products/${item.productId}`}>
                      <div className="relative w-24 h-24 md:w-32 md:h-32 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <Link href={`/products/${item.productId}`}>
                        <h3 className="font-medium text-slate-900 dark:text-white hover:text-primary-600 line-clamp-2">
                          {item.name}
                        </h3>
                      </Link>
                      {item.variant && (
                        <p className="text-sm text-slate-500 mt-1">
                          {item.variant.name}: {item.variant.value}
                        </p>
                      )}
                      <p className="text-lg font-bold text-slate-900 dark:text-white mt-2">
                        {formatPrice(item.price)}
                      </p>

                      <div className="flex items-center justify-between mt-4">
                        {/* Quantity */}
                        <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, Math.max(1, item.quantity - 1))
                            }
                            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-10 text-center font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                Math.min(item.stock, item.quantity + 1)
                              )
                            }
                            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                          <button className="p-2 text-slate-400 hover:text-red-500">
                            <Heart className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-2 text-slate-400 hover:text-red-500"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Clear cart */}
          <div className="flex justify-end">
            <Button variant="ghost" onClick={clearCart} className="text-red-500">
              <Trash2 className="w-4 h-4 mr-2" />
              Clear Cart
            </Button>
          </div>
        </div>

        {/* Order summary */}
        <div className="space-y-4">
          <Card className="p-6">
            <h2 className="text-lg font-bold mb-4">Order Summary</h2>

            {/* Coupon */}
            <div className="mb-4">
              <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">
                Have a coupon?
              </label>
              {appliedCoupon ? (
                <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-green-600" />
                    <span className="font-medium text-green-600">
                      {appliedCoupon.code}
                    </span>
                    <Badge variant="success">-{formatPrice(appliedCoupon.discount)}</Badge>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-slate-400 hover:text-red-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  />
                  <Button variant="outline" onClick={handleApplyCoupon} isLoading={loading}>
                    Apply
                  </Button>
                </div>
              )}
            </div>

            {/* Totals */}
            <div className="space-y-3 py-4 border-t border-slate-200 dark:border-slate-700">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Tax (18% GST)</span>
                <span>{formatPrice(tax)}</span>
              </div>
            </div>

            <div className="flex justify-between text-xl font-bold py-4 border-t border-slate-200 dark:border-slate-700">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>

            <Link href="/checkout">
              <Button className="w-full" size="lg">
                Proceed to Checkout
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Truck className="w-4 h-4 text-green-500" />
                <span>Free shipping over ₹999</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                <span>Secure checkout</span>
              </div>
            </div>
          </Card>

          {/* Continue shopping */}
          <Link href="/products">
            <Button variant="outline" className="w-full">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
