import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET /api/products - List products with filters
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Parse query parameters
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const rating = searchParams.get('rating');
    const inStock = searchParams.get('inStock');
    const sellerId = searchParams.get('sellerId');
    const featured = searchParams.get('featured');
    const sort = searchParams.get('sort') || 'newest';

    // Build where clause
    const where: Record<string, unknown> = {
      isActive: true,
    };

    if (category) {
      where.category = {
        slug: category,
      };
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice);
      if (maxPrice) where.price.lte = parseFloat(maxPrice);
    }

    if (inStock === 'true') {
      where.stock = { gt: 0 };
    }

    if (sellerId) {
      where.sellerId = sellerId;
    }

    if (featured === 'true') {
      where.isFeatured = true;
    }

    // Build orderBy
    let orderBy: Record<string, string> = {};
    switch (sort) {
      case 'price_asc':
        orderBy = { price: 'asc' };
        break;
      case 'price_desc':
        orderBy = { price: 'desc' };
        break;
      case 'rating':
        orderBy = { createdAt: 'desc' }; // TODO: Add rating aggregation
        break;
      case 'popularity':
        orderBy = { createdAt: 'desc' }; // TODO: Add popularity tracking
        break;
      case 'newest':
      default:
        orderBy = { createdAt: 'desc' };
    }

    // Get total count
    const total = await prisma.product.count({ where });

    // Get products
    const products = await prisma.product.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
      include: {
        images: {
          orderBy: { order: 'asc' },
        },
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
        seller: {
          select: {
            id: true,
            businessName: true,
            slug: true,
            rating: true,
          },
        },
        _count: {
          select: {
            reviews: true,
          },
        },
      },
    });

    // Calculate pagination info
    const totalPages = Math.ceil(total / limit);
    const hasMore = page < totalPages;

    return NextResponse.json({
      success: true,
      data: {
        items: products,
        total,
        page,
        limit,
        totalPages,
        hasMore,
      },
    });
  } catch (error) {
    console.error('Products GET error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

// POST /api/products - Create a new product (Seller only)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // TODO: Add authentication check for seller role
    
    const {
      name,
      description,
      shortDescription,
      sku,
      price,
      compareAtPrice,
      costPrice,
      stock,
      lowStockThreshold,
      weight,
      categoryId,
      sellerId,
      isActive,
      isFeatured,
      isDigital,
      metaTitle,
      metaDescription,
      images,
      variants,
    } = body;

    // Generate slug
    const slug = name
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/--+/g, '-')
      .trim();

    // Create product
    const product = await prisma.product.create({
      data: {
        name,
        slug: `${slug}-${Date.now().toString(36)}`,
        description,
        shortDescription,
        sku,
        price,
        compareAtPrice,
        costPrice,
        stock: stock || 0,
        lowStockThreshold: lowStockThreshold || 10,
        weight,
        categoryId,
        sellerId,
        isActive: isActive ?? true,
        isFeatured: isFeatured ?? false,
        isDigital: isDigital ?? false,
        metaTitle,
        metaDescription,
        images: images
          ? {
              create: images.map((img: { url: string; alt?: string; isMain?: boolean }, index: number) => ({
                url: img.url,
                alt: img.alt,
                order: index,
                isMain: img.isMain || index === 0,
              })),
            }
          : undefined,
        variants: variants
          ? {
              create: variants.map((v: { name: string; value: string; sku: string; price: number; stock: number; image?: string }) => ({
                name: v.name,
                value: v.value,
                sku: v.sku,
                price: v.price,
                stock: v.stock || 0,
                image: v.image,
              })),
            }
          : undefined,
      },
      include: {
        images: true,
        variants: true,
        category: true,
        seller: {
          select: {
            id: true,
            businessName: true,
          },
        },
      },
    });

    return NextResponse.json(
      { success: true, data: product },
      { status: 201 }
    );
  } catch (error) {
    console.error('Product creation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
