import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';

// GET /api/reviews - Get reviews for a product
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const rating = searchParams.get('rating');
    const sort = searchParams.get('sort') || 'newest';

    if (!productId) {
      return NextResponse.json(
        { success: false, error: 'Product ID is required' },
        { status: 400 }
      );
    }

    const where: Record<string, unknown> = { productId };
    if (rating) {
      where.rating = parseInt(rating);
    }

    let orderBy: Record<string, string> = { createdAt: 'desc' };
    if (sort === 'helpful') {
      orderBy = { helpful: 'desc' };
    } else if (sort === 'rating_high') {
      orderBy = { rating: 'desc' };
    } else if (sort === 'rating_low') {
      orderBy = { rating: 'asc' };
    }

    const [reviews, total] = await Promise.all([
      prisma.review.findMany({
        where,
        include: {
          user: { select: { name: true, image: true } },
          images: true,
        },
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.review.count({ where }),
    ]);

    // Get rating stats
    const stats = await prisma.review.aggregate({
      where: { productId },
      _avg: { rating: true },
      _count: true,
    });

    const distribution = await prisma.review.groupBy({
      by: ['rating'],
      where: { productId },
      _count: true,
    });

    return NextResponse.json({
      success: true,
      data: {
        reviews,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        stats: {
          average: stats._avg.rating || 0,
          total: stats._count,
          distribution: distribution.reduce(
            (acc, item) => ({ ...acc, [item.rating]: item._count }),
            { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
          ),
        },
      },
    });
  } catch (error) {
    console.error('Reviews GET error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}

// POST /api/reviews - Create a review
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { productId, rating, title, content, images } = body;

    // Check if user already reviewed this product
    const existingReview = await prisma.review.findUnique({
      where: {
        productId_userId: {
          productId,
          userId: session.user.id,
        },
      },
    });

    if (existingReview) {
      return NextResponse.json(
        { success: false, error: 'You have already reviewed this product' },
        { status: 400 }
      );
    }

    // Check if user has purchased this product
    const hasPurchased = await prisma.orderItem.findFirst({
      where: {
        productId,
        order: {
          userId: session.user.id,
          status: 'DELIVERED',
        },
      },
    });

    const review = await prisma.review.create({
      data: {
        productId,
        userId: session.user.id,
        rating,
        title,
        content,
        isVerified: !!hasPurchased,
        images: images?.length
          ? { create: images.map((url: string) => ({ url })) }
          : undefined,
      },
      include: {
        user: { select: { name: true, image: true } },
        images: true,
      },
    });

    return NextResponse.json({ success: true, data: review }, { status: 201 });
  } catch (error) {
    console.error('Review creation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create review' },
      { status: 500 }
    );
  }
}
