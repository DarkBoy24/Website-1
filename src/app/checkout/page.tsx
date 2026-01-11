'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { motion } from 'framer-motion';
import {
  MapPin,
  CreditCard,
  Smartphone,
  Truck,
  ChevronRight,
  Plus,
  Check,
  Shield,
} from 'lucide-react';
import { Button, Card, Input, Badge } from '@/components/ui';
import { formatPrice, cn } from '@/lib/utils';
import { useCartStore } from '@/store';
import { toast } from '@/components/ui/Toast';

const savedAddresses = [
  {
    id: 'addr1',
    name: 'Home',
    fullName: 'John Doe',
    phone: '+91 98765 43210',
    address: '123 Main Street, Apartment 4B',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    isDefault: true,
  },
  {
    id: 'addr2',
    name: 'Office',
    fullName: 'John Doe',
    phone: '+91 98765 43210',
    address: '456 Business Park, Tower A',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400076',
    isDefault: false,
  },
];

const paymentMethods = [
  { id: 'card', name: 'Credit/Debit Card', icon: CreditCard, description: 'Pay with Visa, Mastercard, Rupay' },
  { id: 'upi', name: 'UPI', icon: Smartphone, description: 'Pay with Google Pay, PhonePe, Paytm' },
  { id: 'cod', name: 'Cash on Delivery', icon: Truck, description: 'Pay when you receive' },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const { items, getSubtotal, clearCart } = useCartStore();

  const [step, setStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState(savedAddresses[0]?.id);
  const [selectedPayment, setSelectedPayment] = useState('upi');
  const [loading, setLoading] = useState(false);

  const subtotal = getSubtotal();
  const shipping = subtotal > 999 ? 0 : 99;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + tax;

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      toast.error('Error', 'Please select a delivery address');
      return;
    }

    setLoading(true);

    try {
      if (selectedPayment === 'cod') {
        // COD order
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ addressId: selectedAddress }),
        });

        const data = await res.json();
        if (data.success) {
          clearCart();
          router.push(`/orders/${data.data.orderNumber}/success`);
        } else {
          toast.error('Error', data.error);
        }
      } else if (selectedPayment === 'upi') {
        // Razorpay
        const res = await fetch('/api/payments/razorpay', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ addressId: selectedAddress, paymentMethod: 'UPI' }),
        });

        const data = await res.json();
        if (data.success) {
          // Initialize Razorpay
          const options = {
            key: data.data.keyId,
            amount: data.data.amount,
            currency: data.data.currency,
            order_id: data.data.razorpayOrderId,
            name: 'ShopVerse',
            description: `Order ${data.data.orderNumber}`,
            handler: function () {
              clearCart();
              router.push(`/orders/${data.data.orderNumber}/success`);
            },
            prefill: {
              name: session?.user?.name,
              email: session?.user?.email,
            },
            theme: { color: '#6366f1' },
          };

          // @ts-ignore
          const rzp = new window.Razorpay(options);
          rzp.open();
        } else {
          toast.error('Error', data.error);
        }
      } else {
        // Stripe Checkout
        const res = await fetch('/api/payments/stripe/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ addressId: selectedAddress }),
        });

        const data = await res.json();
        if (data.success && data.data.sessionUrl) {
          // Redirect to Stripe Checkout
          window.location.href = data.data.sessionUrl;
        } else {
          toast.error('Error', data.error || 'Failed to initiate payment');
        }
      }
    } catch (error) {
      toast.error('Error', 'Something went wrong');
    }

    setLoading(false);
  };

  if (items.length === 0) {
    router.push('/cart');
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Checkout</h1>

      {/* Progress steps */}
      <div className="flex items-center justify-center mb-8">
        {['Address', 'Payment', 'Review'].map((label, index) => (
          <div key={label} className="flex items-center">
            <div
              className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center font-medium',
                step > index + 1
                  ? 'bg-green-500 text-white'
                  : step === index + 1
                  ? 'bg-primary-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
              )}
            >
              {step > index + 1 ? <Check className="w-5 h-5" /> : index + 1}
            </div>
            <span
              className={cn(
                'ml-2 font-medium hidden sm:block',
                step === index + 1 ? 'text-primary-600' : 'text-slate-500'
              )}
            >
              {label}
            </span>
            {index < 2 && (
              <ChevronRight className="w-5 h-5 mx-4 text-slate-300" />
            )}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] gap-8">
        {/* Main content */}
        <div>
          {/* Step 1: Address */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="p-6">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary-600" />
                  Select Delivery Address
                </h2>

                <div className="space-y-4">
                  {savedAddresses.map((addr) => (
                    <label
                      key={addr.id}
                      className={cn(
                        'block p-4 border-2 rounded-xl cursor-pointer transition-colors',
                        selectedAddress === addr.id
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-slate-200 dark:border-slate-700 hover:border-primary-300'
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="address"
                          checked={selectedAddress === addr.id}
                          onChange={() => setSelectedAddress(addr.id)}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{addr.name}</span>
                            {addr.isDefault && (
                              <Badge variant="primary" size="sm">Default</Badge>
                            )}
                          </div>
                          <p className="text-slate-600 dark:text-slate-400 mt-1">
                            {addr.fullName}
                          </p>
                          <p className="text-slate-500 text-sm">
                            {addr.address}, {addr.city}, {addr.state} - {addr.pincode}
                          </p>
                          <p className="text-slate-500 text-sm">{addr.phone}</p>
                        </div>
                      </div>
                    </label>
                  ))}

                  <button className="w-full p-4 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl hover:border-primary-300 transition-colors">
                    <div className="flex items-center justify-center gap-2 text-primary-600">
                      <Plus className="w-5 h-5" />
                      Add New Address
                    </div>
                  </button>
                </div>

                <Button className="mt-6" onClick={() => setStep(2)}>
                  Continue to Payment
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </Card>
            </motion.div>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="p-6">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-primary-600" />
                  Payment Method
                </h2>

                <div className="space-y-4">
                  {paymentMethods.map((method) => (
                    <label
                      key={method.id}
                      className={cn(
                        'block p-4 border-2 rounded-xl cursor-pointer transition-colors',
                        selectedPayment === method.id
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-slate-200 dark:border-slate-700 hover:border-primary-300'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          checked={selectedPayment === method.id}
                          onChange={() => setSelectedPayment(method.id)}
                        />
                        <method.icon className="w-6 h-6 text-slate-600" />
                        <div>
                          <span className="font-medium">{method.name}</span>
                          <p className="text-sm text-slate-500">{method.description}</p>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>

                <div className="flex gap-3 mt-6">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button className="flex-1" onClick={() => setStep(3)}>
                    Review Order
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="p-6">
                <h2 className="text-lg font-bold mb-4">Review Your Order</h2>

                {/* Address summary */}
                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl mb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">Delivery Address</p>
                      <p className="text-sm text-slate-500 mt-1">
                        {savedAddresses.find((a) => a.id === selectedAddress)?.address}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setStep(1)}>
                      Change
                    </Button>
                  </div>
                </div>

                {/* Payment summary */}
                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl mb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">Payment Method</p>
                      <p className="text-sm text-slate-500 mt-1">
                        {paymentMethods.find((m) => m.id === selectedPayment)?.name}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setStep(2)}>
                      Change
                    </Button>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3 py-3 border-b border-slate-100 dark:border-slate-800">
                      <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium line-clamp-1">{item.name}</p>
                        <p className="text-sm text-slate-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3 mt-6">
                  <Button variant="outline" onClick={() => setStep(2)}>
                    Back
                  </Button>
                  <Button className="flex-1" onClick={handlePlaceOrder} isLoading={loading}>
                    Place Order • {formatPrice(total)}
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </div>

        {/* Order summary sidebar */}
        <div>
          <Card className="p-6 sticky top-24">
            <h2 className="text-lg font-bold mb-4">Order Summary</h2>

            <div className="space-y-3 pb-4 border-b border-slate-200 dark:border-slate-700">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>{items.length} items</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-green-600' : ''}>
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Tax (18% GST)</span>
                <span>{formatPrice(tax)}</span>
              </div>
            </div>

            <div className="flex justify-between text-xl font-bold py-4">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Shield className="w-4 h-4 text-green-500" />
              <span>Your payment is secured with 256-bit encryption</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
