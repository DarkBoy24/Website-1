import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { createRazorpayOrder } from '@/lib/razorpay';
import { generateOrderNumber } from '@/lib/utils';

// POST /api/payments/razorpay - Create Razorpay order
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
    const { addressId, paymentMethod, couponCode } = body;

    // Get user's cart
    const cart = await prisma.cart.findUnique({
      where: { userId: session.user.id },
      include: {
        items: {
          where: { savedForLater: false },
          include: {
            product: {
              include: {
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
    cart.items.forEach((item) => {
      const price = item.variant?.price ?? item.product.price;
      subtotal += Number(price) * item.quantity;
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
    const shipping = subtotal > 999 ? 0 : 99;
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
        paymentMethod: paymentMethod || 'UPI',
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

    // Create Razorpay order
    const razorpayOrder = await createRazorpayOrder({
      amount: Math.round(total * 100), // Convert to paise
      currency: 'INR',
      receipt: order.orderNumber,
      notes: {
        orderId: order.id,
        userId: session.user.id,
      },
    });

    // Create payment record
    await prisma.payment.create({
      data: {
        orderId: order.id,
        provider: 'RAZORPAY',
        providerId: razorpayOrder.id,
        amount: total,
        currency: 'INR',
        status: 'PENDING',
        method: paymentMethod,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        razorpayOrderId: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        orderId: order.id,
        orderNumber: order.orderNumber,
        keyId: process.env.RAZORPAY_KEY_ID,
      },
    });
  } catch (error) {
    console.error('Razorpay order error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create order' },
      { status: 500 }
    );
  }
}
