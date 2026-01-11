import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import prisma from '@/lib/prisma';
import { stripe, constructWebhookEvent } from '@/lib/stripe';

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

    let event;
    try {
      event = constructWebhookEvent(Buffer.from(body), signature);
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 400 }
      );
    }

    // Handle different event types
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object;
        const orderId = session.metadata?.orderId;

        if (orderId) {
          // Update order status
          await prisma.order.update({
            where: { id: orderId },
            data: {
              status: 'CONFIRMED',
              paymentStatus: 'COMPLETED',
            },
          });

          // Update payment record
          await prisma.payment.updateMany({
            where: { providerId: session.id },
            data: {
              status: 'COMPLETED',
              metadata: session as object,
            },
          });

          // Clear user's cart
          const order = await prisma.order.findUnique({
            where: { id: orderId },
            select: { userId: true },
          });

          if (order) {
            const cart = await prisma.cart.findUnique({
              where: { userId: order.userId },
            });

            if (cart) {
              await prisma.cartItem.deleteMany({
                where: { cartId: cart.id, savedForLater: false },
              });
            }
          }

          // Create order tracking entry
          await prisma.orderTracking.create({
            data: {
              orderId,
              status: 'Order Confirmed',
              message: 'Payment received. Your order has been confirmed.',
            },
          });

          // Update product stock
          const orderItems = await prisma.orderItem.findMany({
            where: { orderId },
          });

          for (const item of orderItems) {
            if (item.variantId) {
              await prisma.productVariant.update({
                where: { id: item.variantId },
                data: { stock: { decrement: item.quantity } },
              });
            } else {
              await prisma.product.update({
                where: { id: item.productId },
                data: { stock: { decrement: item.quantity } },
              });
            }
          }

          // Create notification for user
          await prisma.notification.create({
            data: {
              userId: order.userId,
              title: 'Order Confirmed',
              message: `Your order ${session.metadata?.orderNumber} has been confirmed.`,
              type: 'ORDER_UPDATE',
              data: { orderId },
            },
          });
        }
        break;
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object;
        
        // Find associated payment
        const payment = await prisma.payment.findFirst({
          where: { providerId: paymentIntent.id },
        });

        if (payment) {
          await prisma.order.update({
            where: { id: payment.orderId },
            data: { paymentStatus: 'FAILED' },
          });

          await prisma.payment.update({
            where: { id: payment.id },
            data: { status: 'FAILED' },
          });
        }
        break;
      }

      case 'charge.refunded': {
        const charge = event.data.object;
        
        // Handle refund
        console.log('Refund processed:', charge.id);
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
