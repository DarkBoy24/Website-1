import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { createCheckoutSession } from '@/lib/stripe';
import { generateOrderNumber } from '@/lib/utils';

// POST /api/payments/stripe/checkout - Create Stripe checkout session
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { addressId } = body;

    if (!addressId) {
      return NextResponse.json(
        { success: false, error: 'Address ID is required' },
        { status: 400 }
      );
    }

    // Get cart items
    const cart = await prisma.cart.findUnique({
      where: { userId: session.user.id },
      include: {
        items: {
          where: { savedForLater: false },
          include: {
            product: { include: { seller: true, images: { where: { isMain: true }, take: 1 } } },
            variant: true,
          },
        },
      },
    });

    if (!cart || cart.items.length === 0) {
      return NextResponse.json({ success: false, error: 'Cart is empty' }, { status: 400 });
    }

    // Validate stock availability
    for (const item of cart.items) {
      const currentStock = item.variant?.stock ?? item.product.stock;
      if (currentStock < item.quantity) {
        return NextResponse.json(
          {
            success: false,
            error: `${item.product.name} has insufficient stock. Only ${currentStock} available.`,
          },
          { status: 400 }
        );
      }
    }

    // Calculate totals
    let subtotal = 0;
    cart.items.forEach((item: {
      variant?: { price: number | null };
      product: { price: number };
      quantity: number;
    }) => {
      const price = item.variant?.price ?? item.product.price;
      subtotal += Number(price) * item.quantity;
    });

    const tax = Math.round(subtotal * 0.18);
    const shipping = subtotal > 999 ? 0 : 99;
    const total = subtotal + tax + shipping;

    // Create order in PENDING state
    const orderNumber = generateOrderNumber();
    
    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: session.user.id,
        addressId,
        status: 'PENDING',
        paymentStatus: 'PENDING',
        paymentMethod: 'CARD',
        subtotal,
        tax,
        shipping,
        discount: 0,
        total,
        items: {
          create: cart.items.map((item: {
            productId: string;
            variantId: string | null;
            product: { sellerId: string | null; name: string; sku: string; price: number };
            variant?: { sku: string; price: number } | null;
            quantity: number;
          }) => ({
            productId: item.productId,
            variantId: item.variantId,
            sellerId: item.product.sellerId,
            name: item.product.name,
            sku: item.variant?.sku ?? item.product.sku,
            price: item.variant?.price ?? item.product.price,
            quantity: item.quantity,
            total: Number(item.variant?.price ?? item.product.price) * item.quantity,
          })),
        },
      },
      include: {
        items: {
          include: {
            product: {
              include: {
                images: { where: { isMain: true }, take: 1 },
              },
            },
          },
        },
      },
    });

    // Create Stripe checkout session
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    
    const checkoutSession = await createCheckoutSession({
      orderId: order.id,
      orderNumber: order.orderNumber,
      amount: Number(total),
      currency: 'inr',
      successUrl: `${baseUrl}/orders/${order.orderNumber}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${baseUrl}/checkout?canceled=true`,
      customerEmail: session.user.email!,
      metadata: {
        orderId: order.id,
        orderNumber: order.orderNumber,
        userId: session.user.id,
      },
    });

    // Save Stripe session ID to order for tracking
    await prisma.order.update({
      where: { id: order.id },
      data: {
        payments: {
          create: {
            provider: 'STRIPE',
            status: 'PENDING',
            amount: total,
            currency: 'INR',
            transactionId: checkoutSession.id,
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        sessionId: checkoutSession.id,
        sessionUrl: checkoutSession.url,
        orderId: order.id,
        orderNumber: order.orderNumber,
      },
    });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
