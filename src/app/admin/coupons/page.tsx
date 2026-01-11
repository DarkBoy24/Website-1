'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus,
  Search,
  Tag,
  Edit,
  Trash2,
  Copy,
  ToggleLeft,
  ToggleRight,
  Calendar,
  Percent,
} from 'lucide-react';
import { Button, Card, Badge, Input, Modal } from '@/components/ui';
import { formatPrice, formatDate } from '@/lib/utils';
import { toast } from '@/components/ui/Toast';

const coupons = [
  {
    id: '1',
    code: 'WELCOME10',
    description: '10% off on first order',
    type: 'PERCENTAGE',
    value: 10,
    minOrder: 999,
    maxDiscount: 500,
    usageLimit: 1000,
    usageCount: 456,
    startDate: '2024-01-01',
    endDate: '2024-03-31',
    isActive: true,
  },
  {
    id: '2',
    code: 'FLAT200',
    description: 'Flat ₹200 off on orders above ₹999',
    type: 'FIXED',
    value: 200,
    minOrder: 999,
    maxDiscount: null,
    usageLimit: 500,
    usageCount: 123,
    startDate: '2024-01-15',
    endDate: '2024-02-15',
    isActive: true,
  },
  {
    id: '3',
    code: 'FREESHIP',
    description: 'Free shipping on all orders',
    type: 'FREE_SHIPPING',
    value: 0,
    minOrder: 0,
    maxDiscount: null,
    usageLimit: null,
    usageCount: 890,
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    isActive: false,
  },
];

export default function AdminCouponsPage() {
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    code: '',
    description: '',
    type: 'PERCENTAGE',
    value: '',
    minOrder: '',
    maxDiscount: '',
    usageLimit: '',
    startDate: '',
    endDate: '',
  });

  const filteredCoupons = coupons.filter(
    (c) =>
      c.code.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase())
  );

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success('Copied!', `${code} copied to clipboard`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Coupon saved!', 'Coupon has been created successfully.');
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Coupons</h1>
          <p className="text-slate-500">Create and manage discount coupons</p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Coupon
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-2xl font-bold">{coupons.length}</p>
          <p className="text-sm text-slate-500">Total Coupons</p>
        </Card>
        <Card className="p-4">
          <p className="text-2xl font-bold">{coupons.filter((c) => c.isActive).length}</p>
          <p className="text-sm text-slate-500">Active</p>
        </Card>
        <Card className="p-4">
          <p className="text-2xl font-bold">{coupons.reduce((sum, c) => sum + c.usageCount, 0)}</p>
          <p className="text-sm text-slate-500">Total Uses</p>
        </Card>
        <Card className="p-4">
          <p className="text-2xl font-bold text-green-600">₹45,670</p>
          <p className="text-sm text-slate-500">Discounts Given</p>
        </Card>
      </div>

      {/* Search */}
      <Card className="p-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search coupons..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
          />
        </div>
      </Card>

      {/* Coupons grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCoupons.map((coupon) => (
          <Card key={coupon.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                  <Tag className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <p className="font-bold font-mono text-lg">{coupon.code}</p>
                  <Badge variant={coupon.isActive ? 'success' : 'default'}>
                    {coupon.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </div>
              <button onClick={() => copyCode(coupon.code)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
                <Copy className="w-4 h-4" />
              </button>
            </div>

            <p className="text-slate-500 text-sm mb-4">{coupon.description}</p>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Discount</span>
                <span className="font-medium">
                  {coupon.type === 'PERCENTAGE'
                    ? `${coupon.value}%`
                    : coupon.type === 'FIXED'
                    ? `₹${coupon.value}`
                    : 'Free Shipping'}
                </span>
              </div>
              {coupon.minOrder > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Min. Order</span>
                  <span className="font-medium">₹{coupon.minOrder}</span>
                </div>
              )}
              {coupon.maxDiscount && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Max Discount</span>
                  <span className="font-medium">₹{coupon.maxDiscount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-500">Usage</span>
                <span className="font-medium">
                  {coupon.usageCount}/{coupon.usageLimit || '∞'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Valid</span>
                <span className="font-medium text-xs">
                  {new Date(coupon.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} -{' '}
                  {new Date(coupon.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                </span>
              </div>
            </div>

            {/* Progress bar for usage */}
            {coupon.usageLimit && (
              <div className="mt-4">
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-500 rounded-full"
                    style={{ width: `${(coupon.usageCount / coupon.usageLimit) * 100}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex gap-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <Button variant="outline" size="sm" className="flex-1">
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </Button>
              <Button variant="ghost" size="sm" className="text-red-500">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Create/Edit Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create Coupon" size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Coupon Code"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
            placeholder="SUMMER20"
            required
          />
          <Input
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="20% off on summer collection"
          />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Discount Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl"
              >
                <option value="PERCENTAGE">Percentage</option>
                <option value="FIXED">Fixed Amount</option>
                <option value="FREE_SHIPPING">Free Shipping</option>
              </select>
            </div>
            <Input
              label="Value"
              type="number"
              value={formData.value}
              onChange={(e) => setFormData({ ...formData, value: e.target.value })}
              placeholder={formData.type === 'PERCENTAGE' ? '20' : '200'}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Min. Order Value"
              type="number"
              value={formData.minOrder}
              onChange={(e) => setFormData({ ...formData, minOrder: e.target.value })}
              placeholder="999"
            />
            <Input
              label="Max Discount"
              type="number"
              value={formData.maxDiscount}
              onChange={(e) => setFormData({ ...formData, maxDiscount: e.target.value })}
              placeholder="500"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Start Date"
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
            />
            <Input
              label="End Date"
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
            />
          </div>
          <Input
            label="Usage Limit"
            type="number"
            value={formData.usageLimit}
            onChange={(e) => setFormData({ ...formData, usageLimit: e.target.value })}
            placeholder="1000 (leave empty for unlimited)"
          />
          <div className="flex justify-end gap-3 mt-6">
            <Button type="button" variant="outline" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button type="submit">Create Coupon</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
