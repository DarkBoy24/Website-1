import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import Stripe from 'stripe';
import prisma from '@/lib/prisma';
import { stripe } from '@/lib/stripe';

export async function POST(request: Request) {
  try {
    const body = await request.text();
    const headersList = headers();
    const signature = headersList.get('stripe-signature');

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing signature' },
        { status: 400 }
      );
    }

    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!webhookSecret) {
      console.error('STRIPE_WEBHOOK_SECRET is not configured');
      return NextResponse.json(
        { error: 'Webhook not configured' },
        { status: 500 }
      );
    }

    // Verify webhook signature
    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return NextResponse.json(
        { error: `Webhook Error: ${err instanceof Error ? err.message : 'Unknown error'}` },
        { status: 400 }
      );
    }

    console.log(`🔔 Received webhook event: ${event.type}`);

    // Handle different event types
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        const orderId = session.metadata?.orderId;
        const orderNumber = session.metadata?.orderNumber;
        const userId = session.metadata?.userId;

        if (!orderId || !userId) {
          console.error('Missing orderId or userId in session metadata');
          break;
        }

        console.log(`💳 Processing payment for order ${orderNumber}`);

        // Get order with items
        const order = await prisma.order.findUnique({
          where: { id: orderId },
          include: { 
            items: true,
            user: { select: { id: true, email: true } },
          },
        });

        if (!order) {
          console.error(`Order ${orderId} not found`);
          break;
        }

        // Update order and payment status
        await prisma.order.update({
          where: { id: orderId },
          data: {
            status: 'CONFIRMED',
            paymentStatus: 'COMPLETED',
            payments: {
              updateMany: {
                where: { transactionId: session.id },
                data: { 
                  status: 'COMPLETED',
                  paidAt: new Date(),
                },
              },
            },
            tracking: {
              create: {
                status: 'Payment Confirmed',
                message: 'Payment received successfully. Your order is being processed.',
              },
            },
          },
        });

        // Update product stock
        for (const item of order.items) {
          try {
            if (item.variantId) {
              await prisma.productVariant.update({
                where: { id: item.variantId },
                data: { stock: { decrement: item.quantity } },
              });
            } else {
              await prisma.product.update({
                where: { id: item.productId },
                data: { 
                  stock: { decrement: item.quantity },
                  soldCount: { increment: item.quantity },
                },
              });
            }
          } catch (error) {
            console.error(`Failed to update stock for product ${item.productId}:`, error);
          }
        }

        // Clear user's cart
        const cart = await prisma.cart.findUnique({
          where: { userId },
        });

        if (cart) {
          await prisma.cartItem.deleteMany({
            where: { 
              cartId: cart.id,
              savedForLater: false,
            },
          });
        }

        // Send notification
        await prisma.notification.create({
          data: {
            userId,
            title: 'Payment Successful! 🎉',
            message: `Your payment for order ${orderNumber} has been confirmed. Thank you for shopping with us!`,
            type: 'ORDER_UPDATE',
            data: { orderId, orderNumber },
          },
        });

        console.log(`✅ Order ${orderNumber} confirmed and cart cleared`);
        break;
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        
        console.log(`❌ Payment failed: ${paymentIntent.id}`);

        // Find associated payment by transactionId
        const payment = await prisma.payment.findFirst({
          where: { transactionId: paymentIntent.id },
        });

        if (payment) {
          await prisma.order.update({
            where: { id: payment.orderId },
            data: { 
              paymentStatus: 'FAILED',
              tracking: {
                create: {
                  status: 'Payment Failed',
                  message: 'Payment failed. Please try again or contact support.',
                },
              },
            },
          });

          await prisma.payment.update({
            where: { id: payment.id },
            data: { status: 'FAILED' },
          });

          // Notify user
          const order = await prisma.order.findUnique({
            where: { id: payment.orderId },
            select: { userId: true, orderNumber: true },
          });

          if (order) {
            await prisma.notification.create({
              data: {
                userId: order.userId,
                title: 'Payment Failed',
                message: `Payment failed for order ${order.orderNumber}. Please try again.`,
                type: 'ORDER_UPDATE',
              },
            });
          }
        }
        break;
      }

      case 'charge.refunded': {
        const charge = event.data.object as Stripe.Charge;
        console.log(`💰 Refund processed: ${charge.id}`);
        // Handle refund logic here
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}
