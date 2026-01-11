'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Copy,
  ChevronDown,
  Package,
  AlertTriangle,
} from 'lucide-react';
import { Button, Card, Badge, Input } from '@/components/ui';
import { formatPrice, cn } from '@/lib/utils';

// Mock products
const products = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max 256GB',
    sku: 'IPHONE-15PM-256',
    price: 149900,
    stock: 50,
    status: 'Active',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=100',
    sales: 245,
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    sku: 'SAMSUNG-S24U-256',
    price: 129999,
    stock: 8,
    status: 'Low Stock',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=100',
    sales: 189,
  },
  {
    id: '3',
    name: 'Sony WH-1000XM5',
    sku: 'SONY-WH1000XM5',
    price: 29990,
    stock: 0,
    status: 'Out of Stock',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=100',
    sales: 312,
  },
  {
    id: '4',
    name: 'MacBook Pro 14" M3',
    sku: 'MACBOOK-PRO-14-M3P',
    price: 199900,
    stock: 20,
    status: 'Active',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100',
    sales: 98,
  },
  {
    id: '5',
    name: 'Nike Air Max 270',
    sku: 'NIKE-AM270-BLK',
    price: 12999,
    stock: 200,
    status: 'Active',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100',
    sales: 567,
  },
];

const statusColors: Record<string, string> = {
  Active: 'success',
  'Low Stock': 'warning',
  'Out of Stock': 'error',
  Draft: 'default',
};

export default function AdminProductsPage() {
  const [search, setSearch] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [showActions, setShowActions] = useState<string | null>(null);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const toggleSelect = (id: string) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map((p) => p.id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Products</h1>
          <p className="text-slate-500">Manage your product inventory</p>
        </div>
        <Link href="/admin/products/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <select className="px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl">
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Home & Kitchen</option>
            </select>
            <select className="px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl">
              <option>All Status</option>
              <option>Active</option>
              <option>Low Stock</option>
              <option>Out of Stock</option>
              <option>Draft</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Bulk actions */}
      {selectedProducts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl"
        >
          <span className="font-medium">{selectedProducts.length} selected</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Bulk Edit</Button>
            <Button variant="outline" size="sm" className="text-red-500 hover:bg-red-50">
              Delete Selected
            </Button>
          </div>
        </motion.div>
      )}

      {/* Products table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-4 px-4">
                  <input
                    type="checkbox"
                    checked={selectedProducts.length === filteredProducts.length}
                    onChange={toggleSelectAll}
                    className="rounded"
                  />
                </th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Product</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">SKU</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Price</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Stock</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Sales</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Status</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <td className="py-4 px-4">
                    <input
                      type="checkbox"
                      checked={selectedProducts.includes(product.id)}
                      onChange={() => toggleSelect(product.id)}
                      className="rounded"
                    />
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                        <img src={product.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{product.name}</p>
                        <p className="text-sm text-slate-500">{product.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-mono text-sm">{product.sku}</td>
                  <td className="py-4 px-4 font-medium">{formatPrice(product.price)}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      {product.stock === 0 ? (
                        <AlertTriangle className="w-4 h-4 text-red-500" />
                      ) : product.stock < 10 ? (
                        <AlertTriangle className="w-4 h-4 text-amber-500" />
                      ) : null}
                      <span>{product.stock}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">{product.sales}</td>
                  <td className="py-4 px-4">
                    <Badge variant={statusColors[product.status] as any}>
                      {product.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-4">
                    <div className="relative">
                      <button
                        onClick={() => setShowActions(showActions === product.id ? null : product.id)}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                      {showActions === product.id && (
                        <div className="absolute right-0 top-full mt-1 w-48 bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 py-2 z-10">
                          <button className="w-full px-4 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                            <Eye className="w-4 h-4" /> View
                          </button>
                          <button className="w-full px-4 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                            <Edit className="w-4 h-4" /> Edit
                          </button>
                          <button className="w-full px-4 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                            <Copy className="w-4 h-4" /> Duplicate
                          </button>
                          <button className="w-full px-4 py-2 text-left text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2">
                            <Trash2 className="w-4 h-4" /> Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-slate-200 dark:border-slate-700">
          <p className="text-sm text-slate-500">
            Showing 1-{filteredProducts.length} of {products.length} products
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>Previous</Button>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
