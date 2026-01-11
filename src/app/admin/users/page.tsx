'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Filter,
  MoreVertical,
  Mail,
  Ban,
  Shield,
  User,
  Users,
  ShoppingBag,
} from 'lucide-react';
import { Button, Card, Badge } from '@/components/ui';
import { formatDate } from '@/lib/utils';

const users = [
  {
    id: '1',
    name: 'Rahul Kumar',
    email: 'rahul@example.com',
    phone: '+91 98765 43210',
    role: 'USER',
    status: 'Active',
    orders: 12,
    spent: 245890,
    joinedAt: '2023-06-15',
    image: null,
  },
  {
    id: '2',
    name: 'Priya Sharma',
    email: 'priya@example.com',
    phone: '+91 87654 32109',
    role: 'SELLER',
    status: 'Active',
    orders: 45,
    spent: 567890,
    joinedAt: '2023-03-20',
    image: null,
  },
  {
    id: '3',
    name: 'Amit Singh',
    email: 'amit@example.com',
    phone: '+91 76543 21098',
    role: 'USER',
    status: 'Suspended',
    orders: 3,
    spent: 12999,
    joinedAt: '2024-01-05',
    image: null,
  },
  {
    id: '4',
    name: 'Admin User',
    email: 'admin@shopverse.com',
    phone: '+91 99999 00000',
    role: 'ADMIN',
    status: 'Active',
    orders: 0,
    spent: 0,
    joinedAt: '2023-01-01',
    image: null,
  },
];

const roleColors: Record<string, string> = {
  USER: 'default',
  SELLER: 'primary',
  ADMIN: 'error',
};

export default function AdminUsersPage() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [showActions, setShowActions] = useState<string | null>(null);

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase());
    const matchesRole = !roleFilter || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const stats = {
    total: users.length,
    users: users.filter((u) => u.role === 'USER').length,
    sellers: users.filter((u) => u.role === 'SELLER').length,
    admins: users.filter((u) => u.role === 'ADMIN').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Users</h1>
          <p className="text-slate-500">Manage user accounts and permissions</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <Users className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.total}</p>
              <p className="text-sm text-slate-500">Total Users</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.users}</p>
              <p className="text-sm text-slate-500">Customers</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.sellers}</p>
              <p className="text-sm text-slate-500">Sellers</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <Shield className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.admins}</p>
              <p className="text-sm text-slate-500">Admins</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search users..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
            >
              <option value="">All Roles</option>
              <option value="USER">Users</option>
              <option value="SELLER">Sellers</option>
              <option value="ADMIN">Admins</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Users table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-4 px-4 font-medium text-slate-500">User</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Role</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Status</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Orders</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Total Spent</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Joined</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                        <span className="font-bold text-primary-600">{user.name[0]}</span>
                      </div>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-slate-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <Badge variant={roleColors[user.role] as any}>{user.role}</Badge>
                  </td>
                  <td className="py-4 px-4">
                    <Badge variant={user.status === 'Active' ? 'success' : 'error'}>
                      {user.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-4">{user.orders}</td>
                  <td className="py-4 px-4 font-medium">₹{user.spent.toLocaleString('en-IN')}</td>
                  <td className="py-4 px-4 text-slate-500">
                    {new Date(user.joinedAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                  <td className="py-4 px-4">
                    <div className="relative">
                      <button
                        onClick={() => setShowActions(showActions === user.id ? null : user.id)}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                      {showActions === user.id && (
                        <div className="absolute right-0 top-full mt-1 w-48 bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 py-2 z-10">
                          <button className="w-full px-4 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                            <Mail className="w-4 h-4" /> Send Email
                          </button>
                          <button className="w-full px-4 py-2 text-left hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2">
                            <Shield className="w-4 h-4" /> Change Role
                          </button>
                          <button className="w-full px-4 py-2 text-left text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2">
                            <Ban className="w-4 h-4" /> Suspend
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
      </Card>
    </div>
  );
}
