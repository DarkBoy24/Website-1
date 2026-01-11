'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Search,
  Filter,
  Download,
  Eye,
  Truck,
  XCircle,
  ChevronDown,
  Package,
  Clock,
  CheckCircle,
} from 'lucide-react';
import { Button, Card, Badge } from '@/components/ui';
import { formatPrice } from '@/lib/utils';

const orders = [
  {
    id: 'ORD-2024001',
    customer: { name: 'Rahul Kumar', email: 'rahul@example.com' },
    date: '2024-01-10T10:30:00',
    total: 175882,
    items: 1,
    status: 'Delivered',
    payment: 'Completed',
  },
  {
    id: 'ORD-2024002',
    customer: { name: 'Priya Sharma', email: 'priya@example.com' },
    date: '2024-01-10T08:15:00',
    total: 59980,
    items: 2,
    status: 'Shipped',
    payment: 'Completed',
  },
  {
    id: 'ORD-2024003',
    customer: { name: 'Amit Singh', email: 'amit@example.com' },
    date: '2024-01-09T16:45:00',
    total: 12999,
    items: 1,
    status: 'Processing',
    payment: 'Completed',
  },
  {
    id: 'ORD-2024004',
    customer: { name: 'Sneha Patel', email: 'sneha@example.com' },
    date: '2024-01-09T14:20:00',
    total: 34990,
    items: 3,
    status: 'Pending',
    payment: 'Pending',
  },
  {
    id: 'ORD-2024005',
    customer: { name: 'Vikram Joshi', email: 'vikram@example.com' },
    date: '2024-01-08T11:10:00',
    total: 79999,
    items: 1,
    status: 'Cancelled',
    payment: 'Refunded',
  },
];

const statusConfig: Record<string, { color: string; icon: any }> = {
  Pending: { color: 'warning', icon: Clock },
  Processing: { color: 'primary', icon: Package },
  Shipped: { color: 'primary', icon: Truck },
  Delivered: { color: 'success', icon: CheckCircle },
  Cancelled: { color: 'error', icon: XCircle },
};

export default function AdminOrdersPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Orders</h1>
          <p className="text-slate-500">Manage and track all orders</p>
        </div>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export Orders
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((status) => {
          const count = orders.filter((o) => o.status === status).length;
          const config = statusConfig[status];
          const Icon = config.icon;
          return (
            <Card
              key={status}
              className={`p-4 cursor-pointer transition-colors ${
                statusFilter === status ? 'ring-2 ring-primary-500' : ''
              }`}
              onClick={() => setStatusFilter(statusFilter === status ? '' : status)}
            >
              <div className="flex items-center gap-3">
                <Icon className="w-5 h-5 text-slate-400" />
                <div>
                  <p className="text-2xl font-bold">{count}</p>
                  <p className="text-sm text-slate-500">{status}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search orders..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
            >
              <option value="">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            <input
              type="date"
              className="px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
            />
          </div>
        </div>
      </Card>

      {/* Orders table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-4 px-4 font-medium text-slate-500">Order ID</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Customer</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Date</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Items</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Total</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Payment</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Status</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => {
                const config = statusConfig[order.status];
                const Icon = config.icon;
                return (
                  <tr
                    key={order.id}
                    className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  >
                    <td className="py-4 px-4 font-medium text-primary-600">{order.id}</td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium">{order.customer.name}</p>
                        <p className="text-sm text-slate-500">{order.customer.email}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-slate-500">
                      {new Date(order.date).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-4 px-4">{order.items}</td>
                    <td className="py-4 px-4 font-medium">{formatPrice(order.total)}</td>
                    <td className="py-4 px-4">
                      <Badge
                        variant={
                          order.payment === 'Completed'
                            ? 'success'
                            : order.payment === 'Refunded'
                            ? 'error'
                            : 'warning'
                        }
                      >
                        {order.payment}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant={config.color as any}>
                        <Icon className="w-3 h-3 mr-1" />
                        {order.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        <Link href={`/admin/orders/${order.id}`}>
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </Link>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500">
            Showing 1-{filteredOrders.length} of {orders.length} orders
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm">
              Next
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
