import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET /api/search - Smart search with autocomplete
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q') || '';
    const type = searchParams.get('type') || 'all'; // all, products, categories, suggestions
    const limit = parseInt(searchParams.get('limit') || '10');

    if (!q || q.length < 2) {
      return NextResponse.json({
        success: true,
        data: { products: [], categories: [], suggestions: [] },
      });
    }

    const searchTerm = q.toLowerCase();

    // Products search
    const products = type === 'all' || type === 'products'
      ? await prisma.product.findMany({
          where: {
            isActive: true,
            OR: [
              { name: { contains: searchTerm, mode: 'insensitive' } },
              { description: { contains: searchTerm, mode: 'insensitive' } },
              { shortDescription: { contains: searchTerm, mode: 'insensitive' } },
            ],
          },
          include: {
            images: { where: { isMain: true }, take: 1 },
            category: { select: { name: true, slug: true } },
          },
          take: limit,
          orderBy: { createdAt: 'desc' },
        })
      : [];

    // Categories search
    const categories = type === 'all' || type === 'categories'
      ? await prisma.category.findMany({
          where: {
            isActive: true,
            OR: [
              { name: { contains: searchTerm, mode: 'insensitive' } },
              { description: { contains: searchTerm, mode: 'insensitive' } },
            ],
          },
          include: {
            _count: { select: { products: true } },
          },
          take: 5,
        })
      : [];

    // Generate suggestions based on popular searches and product names
    const suggestions: string[] = [];
    if (type === 'all' || type === 'suggestions') {
      const productNames = await prisma.product.findMany({
        where: {
          isActive: true,
          name: { contains: searchTerm, mode: 'insensitive' },
        },
        select: { name: true },
        take: 5,
      });
      
      suggestions.push(...productNames.map((p) => p.name));
      
      const categoryNames = await prisma.category.findMany({
        where: {
          isActive: true,
          name: { contains: searchTerm, mode: 'insensitive' },
        },
        select: { name: true },
        take: 3,
      });
      
      suggestions.push(...categoryNames.map((c) => c.name));
    }

    return NextResponse.json({
      success: true,
      data: {
        products: products.map((p) => ({
          id: p.id,
          name: p.name,
          slug: p.slug,
          price: p.price,
          image: p.images[0]?.url,
          category: p.category?.name,
        })),
        categories: categories.map((c) => ({
          id: c.id,
          name: c.name,
          slug: c.slug,
          productCount: c._count.products,
        })),
        suggestions: [...new Set(suggestions)].slice(0, 8),
      },
    });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { success: false, error: 'Search failed' },
      { status: 500 }
    );
  }
}
