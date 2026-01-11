import Razorpay from 'razorpay';
import crypto from 'crypto';

if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  console.warn('Razorpay keys are not defined');
}

export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

export interface RazorpayOrderOptions {
  amount: number; // in paise
  currency?: string;
  receipt?: string;
  notes?: Record<string, string>;
}

export async function createRazorpayOrder(options: RazorpayOrderOptions) {
  const order = await razorpay.orders.create({
    amount: options.amount,
    currency: options.currency || 'INR',
    receipt: options.receipt || `receipt_${Date.now()}`,
    notes: options.notes,
  });

  return order;
}

export function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  const text = `${orderId}|${paymentId}`;
  const generated = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '')
    .update(text)
    .digest('hex');

  return generated === signature;
}

export async function fetchPayment(paymentId: string) {
  return razorpay.payments.fetch(paymentId);
}

export async function createRefund(
  paymentId: string,
  amount?: number,
  notes?: Record<string, string>
) {
  return razorpay.payments.refund(paymentId, {
    amount,
    notes,
  });
}

export async function fetchOrder(orderId: string) {
  return razorpay.orders.fetch(orderId);
}

// Webhook signature verification
export function verifyWebhookSignature(
  body: string,
  signature: string
): boolean {
  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET || '')
    .update(body)
    .digest('hex');

  return expected === signature;
}
