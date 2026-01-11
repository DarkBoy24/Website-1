'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { motion } from 'framer-motion';
import {
  User,
  MapPin,
  ShoppingBag,
  Heart,
  CreditCard,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  Package,
  Wallet,
} from 'lucide-react';
import { Button, Card, Badge, Input } from '@/components/ui';
import { formatPrice } from '@/lib/utils';

const menuItems = [
  { id: 'profile', icon: User, label: 'Profile' },
  { id: 'orders', icon: ShoppingBag, label: 'Orders' },
  { id: 'addresses', icon: MapPin, label: 'Addresses' },
  { id: 'wishlist', icon: Heart, label: 'Wishlist' },
  { id: 'wallet', icon: Wallet, label: 'Wallet' },
  { id: 'payments', icon: CreditCard, label: 'Payment Methods' },
  { id: 'notifications', icon: Bell, label: 'Notifications' },
  { id: 'settings', icon: Settings, label: 'Settings' },
];

const recentOrders = [
  {
    id: 'ORD-2024001',
    date: '2024-01-10',
    total: 149900,
    status: 'Delivered',
    items: [{ name: 'iPhone 15 Pro Max', image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=100' }],
  },
  {
    id: 'ORD-2024002',
    date: '2024-01-08',
    total: 29990,
    status: 'Shipped',
    items: [{ name: 'Sony WH-1000XM5', image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=100' }],
  },
  {
    id: 'ORD-2024003',
    date: '2024-01-05',
    total: 12999,
    status: 'Processing',
    items: [{ name: 'Nike Air Max 270', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100' }],
  },
];

export default function AccountPage() {
  const { data: session } = useSession();
  const [activeTab, setActiveTab] = useState('profile');
  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: session?.user?.name || '',
    email: session?.user?.email || '',
    phone: '+91 98765 43210',
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">My Account</h1>

      <div className="grid lg:grid-cols-[280px_1fr] gap-8">
        {/* Sidebar */}
        <div>
          <Card className="p-4">
            {/* User info */}
            <div className="flex items-center gap-4 p-4 border-b border-slate-200 dark:border-slate-700">
              <div className="w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                {session?.user?.image ? (
                  <img
                    src={session.user.image}
                    alt=""
                    className="w-16 h-16 rounded-full object-cover"
                  />
                ) : (
                  <span className="text-2xl font-bold text-primary-600">
                    {session?.user?.name?.[0] || 'U'}
                  </span>
                )}
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white">
                  {session?.user?.name}
                </p>
                <p className="text-sm text-slate-500">{session?.user?.email}</p>
              </div>
            </div>

            {/* Menu */}
            <nav className="py-4 space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                    activeTab === item.id
                      ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="p-4 border-t border-slate-200 dark:border-slate-700">
              <Button variant="ghost" className="w-full text-red-500 hover:bg-red-50">
                <LogOut className="w-5 h-5 mr-2" />
                Sign Out
              </Button>
            </div>
          </Card>
        </div>

        {/* Main content */}
        <div>
          {/* Profile tab */}
          {activeTab === 'profile' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold">Personal Information</h2>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditing(!editing)}
                  >
                    {editing ? 'Cancel' : 'Edit'}
                  </Button>
                </div>

                <div className="space-y-4 max-w-md">
                  <Input
                    label="Full Name"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    disabled={!editing}
                  />
                  <Input
                    label="Email"
                    type="email"
                    value={profile.email}
                    disabled
                    helperText="Email cannot be changed"
                  />
                  <Input
                    label="Phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    disabled={!editing}
                  />

                  {editing && (
                    <Button onClick={() => setEditing(false)}>
                      Save Changes
                    </Button>
                  )}
                </div>
              </Card>
            </motion.div>
          )}

          {/* Orders tab */}
          {activeTab === 'orders' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="p-6">
                <h2 className="text-lg font-bold mb-6">Recent Orders</h2>

                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-xl"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-white dark:bg-slate-700 rounded-lg overflow-hidden">
                          <img
                            src={order.items[0].image}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-medium">{order.id}</p>
                          <p className="text-sm text-slate-500">
                            {new Date(order.date).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </p>
                          <p className="font-bold mt-1">{formatPrice(order.total)}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge
                          variant={
                            order.status === 'Delivered'
                              ? 'success'
                              : order.status === 'Shipped'
                              ? 'primary'
                              : 'warning'
                          }
                        >
                          {order.status}
                        </Badge>
                        <Link href={`/orders/${order.id}`}>
                          <Button variant="ghost" size="sm" className="mt-2">
                            View Details
                            <ChevronRight className="w-4 h-4 ml-1" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>

                <Link href="/orders">
                  <Button variant="outline" className="w-full mt-4">
                    View All Orders
                  </Button>
                </Link>
              </Card>
            </motion.div>
          )}

          {/* Wallet tab */}
          {activeTab === 'wallet' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="p-6">
                <h2 className="text-lg font-bold mb-6">My Wallet</h2>

                <div className="p-6 bg-gradient-to-r from-primary-500 to-purple-600 rounded-2xl text-white mb-6">
                  <p className="text-sm opacity-80">Available Balance</p>
                  <p className="text-3xl font-bold mt-2">{formatPrice(2500)}</p>
                  <div className="flex gap-3 mt-4">
                    <Button variant="secondary" size="sm">
                      Add Money
                    </Button>
                  </div>
                </div>

                <h3 className="font-medium mb-4">Recent Transactions</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <p className="font-medium">Cashback Credited</p>
                      <p className="text-sm text-slate-500">Order #ORD-2024001</p>
                    </div>
                    <span className="text-green-600 font-bold">+₹500</span>
                  </div>
                  <div className="flex items-center justify-between p-3 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <p className="font-medium">Wallet Used</p>
                      <p className="text-sm text-slate-500">Order #ORD-2024002</p>
                    </div>
                    <span className="text-red-600 font-bold">-₹200</span>
                  </div>
                  <div className="flex items-center justify-between p-3 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <p className="font-medium">Referral Bonus</p>
                      <p className="text-sm text-slate-500">Referred John</p>
                    </div>
                    <span className="text-green-600 font-bold">+₹100</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Addresses tab */}
          {activeTab === 'addresses' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold">Saved Addresses</h2>
                  <Button size="sm">Add New</Button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 border-2 border-primary-500 rounded-xl relative">
                    <Badge variant="primary" className="absolute top-4 right-4">
                      Default
                    </Badge>
                    <p className="font-bold">Home</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                      John Doe<br />
                      123 Main Street, Apartment 4B<br />
                      Mumbai, Maharashtra - 400001<br />
                      +91 98765 43210
                    </p>
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="ghost" size="sm" className="text-red-500">Delete</Button>
                    </div>
                  </div>

                  <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl">
                    <p className="font-bold">Office</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                      John Doe<br />
                      456 Business Park, Tower A<br />
                      Mumbai, Maharashtra - 400076<br />
                      +91 98765 43210
                    </p>
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="ghost" size="sm" className="text-red-500">Delete</Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Default message for other tabs */}
          {!['profile', 'orders', 'wallet', 'addresses'].includes(activeTab) && (
            <Card className="p-6 text-center">
              <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h2 className="text-lg font-bold mb-2">Coming Soon</h2>
              <p className="text-slate-500">This section is under development.</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
