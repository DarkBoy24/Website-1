'use client';

import { motion } from 'framer-motion';
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui';

// Mock data for dashboard
const stats = [
  {
    title: 'Total Revenue',
    value: '₹12,45,890',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'bg-green-500',
  },
  {
    title: 'Total Orders',
    value: '1,234',
    change: '+8.2%',
    trend: 'up',
    icon: ShoppingCart,
    color: 'bg-primary-500',
  },
  {
    title: 'Total Users',
    value: '5,678',
    change: '+15.3%',
    trend: 'up',
    icon: Users,
    color: 'bg-purple-500',
  },
  {
    title: 'Total Products',
    value: '892',
    change: '-2.1%',
    trend: 'down',
    icon: Package,
    color: 'bg-amber-500',
  },
];

const recentOrders = [
  { id: 'ORD-2024001', customer: 'Rahul Kumar', amount: 2499, status: 'Delivered', date: '2024-01-10' },
  { id: 'ORD-2024002', customer: 'Priya Sharma', amount: 5999, status: 'Processing', date: '2024-01-10' },
  { id: 'ORD-2024003', customer: 'Amit Singh', amount: 1299, status: 'Shipped', date: '2024-01-09' },
  { id: 'ORD-2024004', customer: 'Sneha Patel', amount: 3499, status: 'Pending', date: '2024-01-09' },
  { id: 'ORD-2024005', customer: 'Vikram Joshi', amount: 7999, status: 'Delivered', date: '2024-01-08' },
];

const topProducts = [
  { name: 'iPhone 15 Pro Max', sales: 245, revenue: '₹3,67,25,500' },
  { name: 'Samsung Galaxy S24', sales: 189, revenue: '₹2,45,61,000' },
  { name: 'Sony WH-1000XM5', sales: 312, revenue: '₹93,56,800' },
  { name: 'MacBook Pro 14"', sales: 98, revenue: '₹1,95,90,200' },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400">
          Welcome back! Here's what's happening with your store.
        </p>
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
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="w-4 h-4 text-green-500" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-red-500" />
                    )}
                    <span
                      className={
                        stat.trend === 'up' ? 'text-green-500 text-sm' : 'text-red-500 text-sm'
                      }
                    >
                      {stat.change}
                    </span>
                    <span className="text-slate-400 text-sm">vs last month</span>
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

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue chart placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-slate-50 dark:bg-slate-800 rounded-xl">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-primary-500 mx-auto mb-2" />
                <p className="text-slate-500 dark:text-slate-400">
                  Revenue chart will be displayed here
                </p>
                <p className="text-sm text-slate-400">(Recharts integration)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Orders chart placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Order Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-slate-50 dark:bg-slate-800 rounded-xl">
              <div className="text-center">
                <ShoppingCart className="w-12 h-12 text-primary-500 mx-auto mb-2" />
                <p className="text-slate-500 dark:text-slate-400">
                  Order statistics will be displayed here
                </p>
                <p className="text-sm text-slate-400">(Recharts integration)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tables row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent orders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Orders</CardTitle>
            <a href="/admin/orders" className="text-sm text-primary-600 hover:underline">
              View all
            </a>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <th className="text-left py-3 text-sm font-medium text-slate-500">Order ID</th>
                    <th className="text-left py-3 text-sm font-medium text-slate-500">Customer</th>
                    <th className="text-left py-3 text-sm font-medium text-slate-500">Amount</th>
                    <th className="text-left py-3 text-sm font-medium text-slate-500">Status</th>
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
                        {order.customer}
                      </td>
                      <td className="py-3 text-sm text-slate-900 dark:text-white">
                        ₹{order.amount.toLocaleString()}
                      </td>
                      <td className="py-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            order.status === 'Delivered'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                              : order.status === 'Processing'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                              : order.status === 'Shipped'
                              ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
                              : 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Top products */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Top Products</CardTitle>
            <a href="/admin/products" className="text-sm text-primary-600 hover:underline">
              View all
            </a>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div
                  key={product.name}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-sm font-medium text-primary-600 dark:text-primary-400">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">
                        {product.name}
                      </p>
                      <p className="text-sm text-slate-500">{product.sales} sales</p>
                    </div>
                  </div>
                  <p className="font-medium text-slate-900 dark:text-white">
                    {product.revenue}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
