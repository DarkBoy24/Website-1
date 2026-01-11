'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  MapPin,
  Phone,
  ChevronRight,
  MessageSquare,
  RotateCcw,
  Star,
  Copy,
} from 'lucide-react';
import { Button, Card, Badge } from '@/components/ui';
import { formatPrice, cn } from '@/lib/utils';
import { toast } from '@/components/ui/Toast';

// Mock order data
const order = {
  id: 'ORD-2024001',
  orderNumber: 'ORD-2024001',
  date: '2024-01-10T10:30:00',
  status: 'SHIPPED',
  paymentStatus: 'COMPLETED',
  paymentMethod: 'UPI',
  subtotal: 149900,
  shipping: 0,
  tax: 26982,
  discount: 1000,
  total: 175882,
  items: [
    {
      id: 'item1',
      name: 'iPhone 15 Pro Max 256GB - Natural Titanium',
      price: 149900,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=200',
      seller: 'Apple Store',
    },
  ],
  address: {
    name: 'Home',
    fullName: 'John Doe',
    phone: '+91 98765 43210',
    address: '123 Main Street, Apartment 4B',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
  },
  tracking: [
    { status: 'Order Placed', message: 'Your order has been placed successfully.', date: '2024-01-10T10:30:00', completed: true },
    { status: 'Order Confirmed', message: 'Payment received. Your order has been confirmed.', date: '2024-01-10T10:35:00', completed: true },
    { status: 'Shipped', message: 'Your order has been shipped via BlueDart. Tracking: BD123456789', date: '2024-01-11T14:20:00', completed: true },
    { status: 'Out for Delivery', message: 'Your order is out for delivery.', date: null, completed: false },
    { status: 'Delivered', message: 'Your order has been delivered.', date: null, completed: false },
  ],
  courier: {
    name: 'BlueDart',
    trackingId: 'BD123456789',
    expectedDelivery: '2024-01-13',
  },
};

const statusColors: Record<string, string> = {
  PENDING: 'warning',
  CONFIRMED: 'primary',
  PROCESSING: 'primary',
  SHIPPED: 'primary',
  DELIVERED: 'success',
  CANCELLED: 'error',
};

export default function OrderTrackingPage({ params }: { params: { id: string } }) {
  const copyTrackingId = () => {
    navigator.clipboard.writeText(order.courier.trackingId);
    toast.success('Copied!', 'Tracking ID copied to clipboard');
  };

  const currentStep = order.tracking.filter((t) => t.completed).length - 1;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
            <Link href="/account" className="hover:text-primary-600">Account</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/orders" className="hover:text-primary-600">Orders</Link>
            <ChevronRight className="w-4 h-4" />
            <span>{order.orderNumber}</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Order {order.orderNumber}
          </h1>
          <p className="text-slate-500">
            Placed on {new Date(order.date).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <MessageSquare className="w-4 h-4 mr-2" />
            Need Help?
          </Button>
          <Button variant="outline" size="sm">
            <RotateCcw className="w-4 h-4 mr-2" />
            Return
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Tracking timeline */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold">Order Status</h2>
                <Badge variant={statusColors[order.status] as any}>
                  {order.status}
                </Badge>
              </div>
              {order.courier && (
                <div className="text-right">
                  <p className="text-sm text-slate-500">Expected Delivery</p>
                  <p className="font-bold text-primary-600">
                    {new Date(order.courier.expectedDelivery).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                    })}
                  </p>
                </div>
              )}
            </div>

            {/* Tracking courier */}
            {order.courier && (
              <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Truck className="w-6 h-6 text-primary-600" />
                    <div>
                      <p className="font-medium">{order.courier.name}</p>
                      <p className="text-sm text-slate-500">
                        Tracking ID: {order.courier.trackingId}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={copyTrackingId}>
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Timeline */}
            <div className="relative">
              {order.tracking.map((step, index) => (
                <div key={step.status} className="flex gap-4 pb-8 last:pb-0">
                  {/* Line and dot */}
                  <div className="relative flex flex-col items-center">
                    <div
                      className={cn(
                        'w-10 h-10 rounded-full flex items-center justify-center z-10',
                        step.completed
                          ? 'bg-green-500 text-white'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
                      )}
                    >
                      {step.completed ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <Clock className="w-5 h-5" />
                      )}
                    </div>
                    {index < order.tracking.length - 1 && (
                      <div
                        className={cn(
                          'w-0.5 flex-1 mt-2',
                          step.completed && order.tracking[index + 1]?.completed
                            ? 'bg-green-500'
                            : 'bg-slate-200 dark:bg-slate-700'
                        )}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-4">
                    <p className={cn(
                      'font-medium',
                      step.completed ? 'text-slate-900 dark:text-white' : 'text-slate-400'
                    )}>
                      {step.status}
                    </p>
                    <p className={cn(
                      'text-sm mt-1',
                      step.completed ? 'text-slate-500' : 'text-slate-400'
                    )}>
                      {step.message}
                    </p>
                    {step.date && (
                      <p className="text-xs text-slate-400 mt-1">
                        {new Date(step.date).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Items */}
          <Card className="p-6 mt-6">
            <h2 className="text-lg font-bold mb-4">Order Items</h2>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <Link
                      href={`/products/${item.id}`}
                      className="font-medium hover:text-primary-600"
                    >
                      {item.name}
                    </Link>
                    <p className="text-sm text-slate-500">Sold by: {item.seller}</p>
                    <p className="text-sm text-slate-500">Qty: {item.quantity}</p>
                    <p className="font-bold mt-1">{formatPrice(item.price)}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button variant="outline" size="sm">
                      <Star className="w-4 h-4 mr-1" />
                      Review
                    </Button>
                    <Button variant="ghost" size="sm">
                      Buy Again
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Delivery address */}
          <Card className="p-6">
            <h3 className="font-bold flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-primary-600" />
              Delivery Address
            </h3>
            <p className="font-medium">{order.address.fullName}</p>
            <p className="text-slate-500 text-sm mt-1">
              {order.address.address}<br />
              {order.address.city}, {order.address.state} - {order.address.pincode}
            </p>
            <p className="text-slate-500 text-sm mt-2 flex items-center gap-2">
              <Phone className="w-4 h-4" />
              {order.address.phone}
            </p>
          </Card>

          {/* Order summary */}
          <Card className="p-6">
            <h3 className="font-bold mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Subtotal</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Shipping</span>
                <span className={order.shipping === 0 ? 'text-green-600' : ''}>
                  {order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Tax (18% GST)</span>
                <span>{formatPrice(order.tax)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-{formatPrice(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-lg pt-3 border-t border-slate-200 dark:border-slate-700">
                <span>Total</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>

            <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <p className="text-sm text-slate-500">Paid via</p>
              <p className="font-medium">{order.paymentMethod}</p>
            </div>
          </Card>

          {/* Actions */}
          <Card className="p-6">
            <Button variant="outline" className="w-full mb-2">
              Download Invoice
            </Button>
            <Button variant="ghost" className="w-full text-red-500">
              Cancel Order
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
