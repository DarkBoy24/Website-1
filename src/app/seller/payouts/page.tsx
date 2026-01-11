'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  DollarSign,
  Wallet,
  ArrowUpRight,
  Clock,
  CheckCircle,
  XCircle,
  Download,
  PlusCircle,
} from 'lucide-react';
import { Button, Card, Badge, Modal, Input } from '@/components/ui';
import { formatPrice } from '@/lib/utils';
import { toast } from '@/components/ui/Toast';

const payouts = [
  {
    id: 'PAY-001',
    amount: 45670,
    status: 'Completed',
    method: 'Bank Transfer',
    account: 'HDFC ****1234',
    date: '2024-01-10',
    reference: 'TXN123456789',
  },
  {
    id: 'PAY-002',
    amount: 32450,
    status: 'Processing',
    method: 'Bank Transfer',
    account: 'HDFC ****1234',
    date: '2024-01-08',
    reference: null,
  },
  {
    id: 'PAY-003',
    amount: 28900,
    status: 'Completed',
    method: 'UPI',
    account: 'seller@upi',
    date: '2024-01-05',
    reference: 'UPI987654321',
  },
  {
    id: 'PAY-004',
    amount: 15000,
    status: 'Failed',
    method: 'Bank Transfer',
    account: 'HDFC ****1234',
    date: '2024-01-03',
    reference: null,
  },
];

const earnings = {
  available: 67890,
  pending: 32450,
  totalEarned: 245670,
  thisMonth: 89120,
};

export default function SellerPayoutsPage() {
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Withdrawal requested!', 'Your payout will be processed within 2-3 business days.');
    setShowWithdraw(false);
    setWithdrawAmount('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Payouts</h1>
          <p className="text-slate-500">Manage your earnings and withdrawals</p>
        </div>
        <Button onClick={() => setShowWithdraw(true)}>
          <PlusCircle className="w-4 h-4 mr-2" />
          Request Payout
        </Button>
      </div>

      {/* Earnings cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-6 bg-gradient-to-br from-green-500 to-emerald-600 text-white">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-green-100">Available Balance</p>
              <p className="text-3xl font-bold mt-2">{formatPrice(earnings.available)}</p>
              <p className="text-green-100 text-sm mt-1">Ready to withdraw</p>
            </div>
            <Wallet className="w-8 h-8 text-green-200" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-500">Pending</p>
              <p className="text-2xl font-bold mt-2">{formatPrice(earnings.pending)}</p>
              <p className="text-slate-400 text-sm mt-1">In processing</p>
            </div>
            <Clock className="w-6 h-6 text-amber-500" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-500">This Month</p>
              <p className="text-2xl font-bold mt-2">{formatPrice(earnings.thisMonth)}</p>
              <div className="flex items-center gap-1 mt-1 text-green-600 text-sm">
                <ArrowUpRight className="w-4 h-4" />
                +12.5%
              </div>
            </div>
            <DollarSign className="w-6 h-6 text-primary-500" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-500">Total Earned</p>
              <p className="text-2xl font-bold mt-2">{formatPrice(earnings.totalEarned)}</p>
              <p className="text-slate-400 text-sm mt-1">Lifetime</p>
            </div>
            <DollarSign className="w-6 h-6 text-slate-400" />
          </div>
        </Card>
      </div>

      {/* Bank account */}
      <Card className="p-6">
        <h2 className="text-lg font-bold mb-4">Payout Method</h2>
        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="font-medium">HDFC Bank</p>
              <p className="text-slate-500">Account: ****1234</p>
            </div>
          </div>
          <Button variant="outline" size="sm">Change</Button>
        </div>
      </Card>

      {/* Payout history */}
      <Card>
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <h2 className="text-lg font-bold">Payout History</h2>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-4 px-4 font-medium text-slate-500">Payout ID</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Amount</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Method</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Date</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Status</th>
                <th className="text-left py-4 px-4 font-medium text-slate-500">Reference</th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((payout) => (
                <tr key={payout.id} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-4 px-4 font-mono">{payout.id}</td>
                  <td className="py-4 px-4 font-bold">{formatPrice(payout.amount)}</td>
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-medium">{payout.method}</p>
                      <p className="text-sm text-slate-500">{payout.account}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-slate-500">
                    {new Date(payout.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                  <td className="py-4 px-4">
                    <Badge
                      variant={
                        payout.status === 'Completed'
                          ? 'success'
                          : payout.status === 'Processing'
                          ? 'warning'
                          : 'error'
                      }
                    >
                      {payout.status === 'Completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                      {payout.status === 'Processing' && <Clock className="w-3 h-3 mr-1" />}
                      {payout.status === 'Failed' && <XCircle className="w-3 h-3 mr-1" />}
                      {payout.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-4 font-mono text-sm">
                    {payout.reference || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Withdraw Modal */}
      <Modal isOpen={showWithdraw} onClose={() => setShowWithdraw(false)} title="Request Payout">
        <form onSubmit={handleWithdraw} className="space-y-4">
          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl mb-4">
            <p className="text-sm text-slate-500">Available Balance</p>
            <p className="text-2xl font-bold">{formatPrice(earnings.available)}</p>
          </div>

          <Input
            label="Withdrawal Amount"
            type="number"
            value={withdrawAmount}
            onChange={(e) => setWithdrawAmount(e.target.value)}
            placeholder="Enter amount"
            helperText={`Minimum withdrawal: ₹500. Maximum: ${formatPrice(earnings.available)}`}
            required
          />

          <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl">
            <p className="font-medium mb-2">Payout to:</p>
            <p className="text-slate-600">HDFC Bank - ****1234</p>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <Button type="button" variant="outline" onClick={() => setShowWithdraw(false)}>
              Cancel
            </Button>
            <Button type="submit">Request Payout</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
