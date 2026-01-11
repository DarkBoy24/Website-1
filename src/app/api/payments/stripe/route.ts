import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { stripe, createCheckoutSession } from '@/lib/stripe';
import { generateOrderNumber } from '@/lib/utils';

// POST /api/payments/stripe - Create Stripe checkout session
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { addressId, couponCode } = body;

    // Get user's cart
    const cart = await prisma.cart.findUnique({
      where: { userId: session.user.id },
      include: {
        items: {
          where: { savedForLater: false },
          include: {
            product: {
              include: {
                images: { where: { isMain: true }, take: 1 },
                seller: true,
              },
            },
            variant: true,
          },
        },
      },
    });

    if (!cart || cart.items.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Cart is empty' },
        { status: 400 }
      );
    }

    // Calculate totals
    let subtotal = 0;
    const lineItems = cart.items.map((item) => {
      const price = item.variant?.price ?? item.product.price;
      const itemTotal = Number(price) * item.quantity;
      subtotal += itemTotal;

      return {
        price_data: {
          currency: 'inr',
          product_data: {
            name: item.product.name,
            images: item.product.images[0]?.url ? [item.product.images[0].url] : [],
          },
          unit_amount: Math.round(Number(price) * 100),
        },
        quantity: item.quantity,
      };
    });

    // Apply coupon if provided
    let discount = 0;
    let couponId = null;
    if (couponCode) {
      const coupon = await prisma.coupon.findFirst({
        where: {
          code: couponCode.toUpperCase(),
          isActive: true,
          startDate: { lte: new Date() },
          endDate: { gte: new Date() },
        },
      });

      if (coupon) {
        if (coupon.minOrderValue && subtotal < Number(coupon.minOrderValue)) {
          return NextResponse.json(
            { success: false, error: `Minimum order value is ₹${coupon.minOrderValue}` },
            { status: 400 }
          );
        }

        if (coupon.type === 'PERCENTAGE') {
          discount = (subtotal * Number(coupon.value)) / 100;
          if (coupon.maxDiscount) {
            discount = Math.min(discount, Number(coupon.maxDiscount));
          }
        } else if (coupon.type === 'FIXED') {
          discount = Number(coupon.value);
        }

        couponId = coupon.id;
      }
    }

    const tax = Math.round(subtotal * 0.18); // 18% GST
    const shipping = subtotal > 999 ? 0 : 99; // Free shipping above ₹999
    const total = subtotal + tax + shipping - discount;

    // Create order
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
        discount,
        total,
        couponId,
        items: {
          create: cart.items.map((item) => ({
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
    });

    // Create Stripe checkout session
    const stripeSession = await createCheckoutSession(lineItems, {
      orderId: order.id,
      orderNumber: order.orderNumber,
      userId: session.user.id,
    });

    // Create payment record
    await prisma.payment.create({
      data: {
        orderId: order.id,
        provider: 'STRIPE',
        providerId: stripeSession.id,
        amount: total,
        currency: 'INR',
        status: 'PENDING',
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        sessionId: stripeSession.id,
        sessionUrl: stripeSession.url,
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
