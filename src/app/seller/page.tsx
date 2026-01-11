'use client';

import { motion } from 'framer-motion';
import {
  DollarSign,
  ShoppingCart,
  Package,
  TrendingUp,
  ArrowUpRight,
  AlertTriangle,
  Clock,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '@/components/ui';
import Link from 'next/link';

// Mock data
const stats = [
  {
    title: 'Total Revenue',
    value: '₹2,45,890',
    change: '+18.5%',
    icon: DollarSign,
    color: 'bg-green-500',
  },
  {
    title: 'Total Orders',
    value: '156',
    change: '+12.2%',
    icon: ShoppingCart,
    color: 'bg-primary-500',
  },
  {
    title: 'Active Products',
    value: '42',
    change: '+3',
    icon: Package,
    color: 'bg-purple-500',
  },
  {
    title: 'Pending Payouts',
    value: '₹45,670',
    change: '2 pending',
    icon: Clock,
    color: 'bg-amber-500',
  },
];

const recentOrders = [
  { id: 'ORD-2024101', product: 'iPhone 15 Pro Case', quantity: 2, amount: 999, status: 'Processing' },
  { id: 'ORD-2024102', product: 'Wireless Charger', quantity: 1, amount: 1499, status: 'Shipped' },
  { id: 'ORD-2024103', product: 'AirPods Pro Case', quantity: 3, amount: 597, status: 'Delivered' },
  { id: 'ORD-2024104', product: 'MacBook Sleeve', quantity: 1, amount: 1999, status: 'Pending' },
];

const lowStockProducts = [
  { name: 'iPhone 15 Pro Case - Black', stock: 5, threshold: 10 },
  { name: 'USB-C Cable 2m', stock: 3, threshold: 15 },
  { name: 'Screen Protector iPhone 15', stock: 8, threshold: 20 },
];

export default function SellerDashboard() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Seller Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400">
            Manage your products and track your sales
          </p>
        </div>
        <Link href="/seller/products/new">
          <Button>Add New Product</Button>
        </Link>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{stat.title}</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    {stat.value}
                  </p>
                  <div className="flex items-center gap-1 mt-2">
                    <ArrowUpRight className="w-4 h-4 text-green-500" />
                    <span className="text-green-500 text-sm">{stat.change}</span>
                  </div>
                </div>
                <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts and tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue chart placeholder */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-slate-50 dark:bg-slate-800 rounded-xl">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-accent-500 mx-auto mb-2" />
                <p className="text-slate-500 dark:text-slate-400">
                  Your sales chart will appear here
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Low stock alert */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Low Stock Alert
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {lowStockProducts.map((product) => (
                <div
                  key={product.name}
                  className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl"
                >
                  <div>
                    <p className="font-medium text-sm text-slate-900 dark:text-white">
                      {product.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      Threshold: {product.threshold}
                    </p>
                  </div>
                  <Badge variant="warning">{product.stock} left</Badge>
                </div>
              ))}
            </div>
            <Link href="/seller/inventory" className="block mt-4">
              <Button variant="outline" className="w-full">
                Manage Inventory
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent orders */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Orders</CardTitle>
          <Link href="/seller/orders" className="text-sm text-accent-600 hover:underline">
            View all orders
          </Link>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="text-left py-3 text-sm font-medium text-slate-500">Order ID</th>
                  <th className="text-left py-3 text-sm font-medium text-slate-500">Product</th>
                  <th className="text-left py-3 text-sm font-medium text-slate-500">Qty</th>
                  <th className="text-left py-3 text-sm font-medium text-slate-500">Amount</th>
                  <th className="text-left py-3 text-sm font-medium text-slate-500">Status</th>
                  <th className="text-left py-3 text-sm font-medium text-slate-500">Action</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-slate-100 dark:border-slate-800 last:border-0"
                  >
                    <td className="py-3 text-sm font-medium text-slate-900 dark:text-white">
                      {order.id}
                    </td>
                    <td className="py-3 text-sm text-slate-600 dark:text-slate-400">
                      {order.product}
                    </td>
                    <td className="py-3 text-sm text-slate-600 dark:text-slate-400">
                      {order.quantity}
                    </td>
                    <td className="py-3 text-sm text-slate-900 dark:text-white">
                      ₹{order.amount.toLocaleString()}
                    </td>
                    <td className="py-3">
                      <Badge
                        variant={
                          order.status === 'Delivered'
                            ? 'success'
                            : order.status === 'Shipped'
                            ? 'primary'
                            : order.status === 'Processing'
                            ? 'warning'
                            : 'default'
                        }
                      >
                        {order.status}
                      </Badge>
                    </td>
                    <td className="py-3">
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
