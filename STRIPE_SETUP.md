# Stripe Integration Setup Guide

## Overview

This application uses **Stripe Checkout** for secure payment processing. It's configured to work in both **TEST** and **LIVE** modes via environment variables.

---

## 🧪 Test Mode Setup (Development)

### 1. Get Your Test Keys

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys)
2. Copy your **Publishable Key** (starts with `pk_test_`)
3. Copy your **Secret Key** (starts with `sk_test_`)

### 2. Configure Environment Variables

```bash
# .env.local or .env
STRIPE_MODE=test
STRIPE_SECRET_KEY=sk_test_51xxxxxx
STRIPE_PUBLISHABLE_KEY=pk_test_51xxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxx  # Get this after setting up webhooks
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Test Cards

Use these test card numbers in Stripe Checkout:

| Card Number           | Description                       |
| --------------------- | --------------------------------- |
| `4242 4242 4242 4242` | Success (any CVC, future expiry)  |
| `4000 0000 0000 0002` | Card declined                     |
| `4000 0025 0000 3155` | Requires 3D Secure authentication |
| `4000 0000 0000 9995` | Insufficient funds                |

**Other details:**

- **Expiry**: Any future date (e.g., 12/34)
- **CVC**: Any 3 digits
- **ZIP**: Any 5 digits

---

## 🌐 Webhook Setup

### Local Development (using Stripe CLI)

1. **Install Stripe CLI**:

   ```bash
   # Windows (using Scoop)
   scoop install stripe

   # Mac
   brew install stripe/stripe-cli/stripe

   # Linux
   # Download from https://github.com/stripe/stripe-cli/releases
   ```

2. **Login to Stripe**:

   ```bash
   stripe login
   ```

3. **Forward webhook events to local server**:

   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```

4. **Copy the webhook signing secret** (starts with `whsec_`) and add to `.env`:
   ```bash
   STRIPE_WEBHOOK_SECRET=whsec_xxxxxx
   ```

### Production Webhooks

1. Go to [Stripe Webhooks](https://dashboard.stripe.com/webhooks)
2. Click **Add endpoint**
3. Enter your production URL: `https://yourdomain.com/api/webhooks/stripe`
4. Select events to listen for:
   - `checkout.session.completed`
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
5. Copy the **Signing secret** and add to production environment variables

---

## 🚀 Live Mode Setup (Production)

### 1. Activate Your Stripe Account

- Complete business verification in Stripe Dashboard
- Provide required business documents
- Add bank account for payouts

### 2. Get Live Keys

1. Go to [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
2. Switch to **Live mode** (toggle in top-right)
3. Copy **Live Publishable Key** (`pk_live_`)
4. Copy **Live Secret Key** (`sk_live_`)

### 3. Update Environment Variables

```bash
# Production .env
STRIPE_MODE=live
STRIPE_SECRET_KEY=sk_live_51xxxxxx
STRIPE_PUBLISHABLE_KEY=pk_live_51xxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxx  # Live webhook secret
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

⚠️ **IMPORTANT**: Never commit live API keys to version control!

---

## 🔄 Switching Between Modes

The application automatically detects which mode to use based on `STRIPE_MODE`:

```bash
# Test Mode
STRIPE_MODE=test

# Live Mode
STRIPE_MODE=live
```

The app will **warn you** if the mode doesn't match your key prefix (e.g., using test mode with live keys).

---

## 💡 Testing the Integration

### 1. Start the Development Server

```bash
npm run dev
```

### 2. Start Stripe Webhook Listener (in another terminal)

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

### 3. Make a Test Purchase

1. Add items to cart
2. Go to checkout
3. Select payment method: **Credit/Debit Card**
4. Click "Place Order"
5. You'll be redirected to Stripe Checkout
6. Use test card: `4242 4242 4242 4242`
7. Complete payment
8. You'll be redirected to success page

### 4. Verify Events

Check the Stripe CLI terminal for webhook events:

```
✅ --> checkout.session.completed [evt_xxx]
✅ --> payment_intent.succeeded [evt_xxx]
```

Check your app logs for:

```
💳 Processing payment for order ORD-2024001
✅ Order ORD-2024001 confirmed and cart cleared
```

---

## 🔍 Debugging

### Check Stripe Mode

The app logs the mode on startup:

```
🔐 Stripe initialized in TEST mode
⚠️  Using Stripe TEST mode - no real charges will be made
```

### Common Issues

1. **Webhook not receiving events**

   - Ensure Stripe CLI is running
   - Verify webhook secret matches
   - Check firewall/proxy settings

2. **Orders stuck in PENDING**

   - Webhook not configured
   - Webhook secret mismatch
   - Check server logs for errors

3. **Payment fails immediately**
   - Verify API keys are correct
   - Check if keys match the mode
   - Ensure keys are not revoked

---

## 📊 Monitoring (Production)

### Stripe Dashboard

- View all payments: https://dashboard.stripe.com/payments
- Monitor webhooks: https://dashboard.stripe.com/webhooks
- Check logs: https://dashboard.stripe.com/logs

### Application

- Monitor order status in Admin Dashboard
- Check webhook delivery in Stripe Dashboard
- Review server logs for errors

---

## 🔒 Security Best Practices

1. ✅ Never expose secret keys in frontend code
2. ✅ Always verify webhook signatures
3. ✅ Use HTTPS in production
4. ✅ Validate amounts on the server
5. ✅ Keep Stripe libraries updated
6. ✅ Store keys in environment variables
7. ✅ Use different keys for test/live modes
8. ✅ Regularly rotate API keys

---

## 📚 Additional Resources

- [Stripe Checkout Docs](https://stripe.com/docs/payments/checkout)
- [Stripe Testing Guide](https://stripe.com/docs/testing)
- [Webhook Events](https://stripe.com/docs/webhooks)
- [Stripe CLI](https://stripe.com/docs/stripe-cli)

---

## 🆘 Support

For Stripe-related issues:

- Check [Stripe Status](https://status.stripe.com)
- Search [Stripe Support](https://support.stripe.com)
- Contact Stripe Support from Dashboard

For app-specific issues:

- Check server logs
- Review webhook delivery logs
- Verify environment variables
