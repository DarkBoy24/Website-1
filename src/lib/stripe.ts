import Stripe from 'stripe';

// Validate Stripe mode
const STRIPE_MODE = process.env.STRIPE_MODE || 'test';
if (STRIPE_MODE !== 'test' && STRIPE_MODE !== 'live') {
  throw new Error('STRIPE_MODE must be either "test" or "live"');
}

// Validate secret key matches the mode
const secretKey = process.env.STRIPE_SECRET_KEY;
if (!secretKey) {
  throw new Error('STRIPE_SECRET_KEY is not defined');
}

const keyPrefix = secretKey.split('_')[1]; // Extract 'test' or 'live' from key
if (keyPrefix !== STRIPE_MODE) {
  console.warn(
    `⚠️  WARNING: STRIPE_MODE is "${STRIPE_MODE}" but secret key appears to be for "${keyPrefix}" mode. ` +
    `Please ensure your Stripe keys match the configured mode.`
  );
}

// Initialize Stripe with mode-aware configuration
export const stripe = new Stripe(secretKey, {
  apiVersion: '2024-11-20.acacia',
  typescript: true,
  maxNetworkRetries: STRIPE_MODE === 'live' ? 3 : 1,
  timeout: STRIPE_MODE === 'live' ? 30000 : 20000,
});

// Export mode for reference
export const STRIPE_TEST_MODE = STRIPE_MODE === 'test';

// Log mode on startup
console.log(`🔐 Stripe initialized in ${STRIPE_MODE.toUpperCase()} mode`);
if (STRIPE_TEST_MODE) {
  console.log('⚠️  Using Stripe TEST mode - no real charges will be made');
}

// Test card numbers for development (only valid in test mode)
export const TEST_CARDS = {
  success: '4242424242424242',
  declined: '4000000000000002',
  requires3DS: '4000002500003155',
  insufficientFunds: '4000000000009995',
} as const;

export async function createPaymentIntent(
  amount: number,
  currency: string = 'inr',
  metadata?: Record<string, string>
) {
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(amount * 100), // Convert to smallest currency unit
    currency,
    metadata,
    automatic_payment_methods: {
      enabled: true,
    },
  });

  return paymentIntent;
}

export async function createCheckoutSession(params: {
  orderId: string;
  orderNumber: string;
  amount: number;
  currency?: string;
  successUrl: string;
  cancelUrl: string;
  customerEmail?: string;
  metadata?: Record<string, string>;
}): Promise<Stripe.Checkout.Session> {
  const {
    orderId,
    orderNumber,
    amount,
    currency = 'inr',
    successUrl,
    cancelUrl,
    customerEmail,
    metadata = {},
  } = params;

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency,
          product_data: {
            name: `Order ${orderNumber}`,
            description: `Payment for order ${orderNumber}`,
          },
          unit_amount: Math.round(amount * 100), // Convert to smallest currency unit
        },
        quantity: 1,
      },
    ],
    customer_email: customerEmail,
    metadata: {
      orderId,
      orderNumber,
      ...metadata,
    },
    success_url: successUrl,
    cancel_url: cancelUrl,
  });

  return session;
}

export async function retrievePaymentIntent(paymentIntentId: string) {
  return stripe.paymentIntents.retrieve(paymentIntentId);
}

export async function retrieveCheckoutSession(sessionId: string) {
  return stripe.checkout.sessions.retrieve(sessionId, {
    expand: ['line_items', 'customer'],
  });
}

export async function createRefund(paymentIntentId: string, amount?: number) {
  return stripe.refunds.create({
    payment_intent: paymentIntentId,
    amount: amount ? Math.round(amount * 100) : undefined,
  });
}

export function constructWebhookEvent(payload: Buffer, signature: string) {
  return stripe.webhooks.constructEvent(
    payload,
    signature,
    process.env.STRIPE_WEBHOOK_SECRET!
  );
}
