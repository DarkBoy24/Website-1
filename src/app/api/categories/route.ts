import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET /api/categories - Get all categories
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const parentId = searchParams.get('parentId');
    const includeChildren = searchParams.get('includeChildren') === 'true';
    const includeCount = searchParams.get('includeCount') === 'true';

    const where: Record<string, unknown> = {
      isActive: true,
    };

    if (parentId === 'null') {
      where.parentId = null;
    } else if (parentId) {
      where.parentId = parentId;
    }

    const categories = await prisma.category.findMany({
      where,
      include: {
        children: includeChildren
          ? {
              where: { isActive: true },
              include: {
                _count: includeCount ? { select: { products: true } } : undefined,
              },
            }
          : undefined,
        _count: includeCount ? { select: { products: true } } : undefined,
      },
      orderBy: { name: 'asc' },
    });

    return NextResponse.json({ success: true, data: categories });
  } catch (error) {
    console.error('Categories GET error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}

// POST /api/categories - Create a category (Admin only)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, description, image, parentId } = body;

    // Generate slug
    const slug = name
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .trim();

    const category = await prisma.category.create({
      data: {
        name,
        slug: `${slug}-${Date.now().toString(36)}`,
        description,
        image,
        parentId,
      },
    });

    return NextResponse.json({ success: true, data: category }, { status: 201 });
  } catch (error) {
    console.error('Category creation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create category' },
      { status: 500 }
    );
  }
}
