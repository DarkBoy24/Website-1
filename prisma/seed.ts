import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create admin user
  const adminPassword = await hash('Admin@123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@shopverse.com' },
    update: {},
    create: {
      email: 'admin@shopverse.com',
      name: 'Admin User',
      password: adminPassword,
      role: 'ADMIN',
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create seller user
  const sellerPassword = await hash('Seller@123', 12);
  const sellerUser = await prisma.user.upsert({
    where: { email: 'seller@shopverse.com' },
    update: {},
    create: {
      email: 'seller@shopverse.com',
      name: 'Seller User',
      password: sellerPassword,
      role: 'SELLER',
    },
  });

  // Create seller profile
  const seller = await prisma.seller.upsert({
    where: { userId: sellerUser.id },
    update: {},
    create: {
      userId: sellerUser.id,
      businessName: 'TechHub Electronics',
      slug: 'techhub-electronics',
      description: 'Your one-stop shop for premium electronics and accessories.',
      isVerified: true,
      isActive: true,
      rating: 4.5,
    },
  });
  console.log('✅ Seller created:', seller.businessName);

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'electronics' },
      update: {},
      create: {
        name: 'Electronics',
        slug: 'electronics',
        description: 'Latest gadgets and electronic devices',
        image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'fashion' },
      update: {},
      create: {
        name: 'Fashion',
        slug: 'fashion',
        description: 'Trendy clothing and accessories',
        image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'home-kitchen' },
      update: {},
      create: {
        name: 'Home & Kitchen',
        slug: 'home-kitchen',
        description: 'Everything for your home',
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400',
      },
    }),
    prisma.category.upsert({
      where: { slug: 'beauty' },
      update: {},
      create: {
        name: 'Beauty',
        slug: 'beauty',
        description: 'Beauty and personal care products',
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400',
      },
    }),
  ]);
  console.log('✅ Categories created:', categories.length);

  // Create products
  const products = [
    {
      name: 'iPhone 15 Pro Max 256GB',
      slug: 'iphone-15-pro-max-256gb',
      description: 'The most powerful iPhone ever. Features the A17 Pro chip, titanium design, and advanced camera system.',
      shortDescription: 'Latest iPhone with A17 Pro chip',
      sku: 'IPHONE-15PM-256',
      price: 149900,
      compareAtPrice: 159900,
      stock: 50,
      categoryId: categories[0].id,
      sellerId: seller.id,
      isFeatured: true,
      images: [
        { url: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800', isMain: true },
      ],
    },
    {
      name: 'Samsung Galaxy S24 Ultra',
      slug: 'samsung-galaxy-s24-ultra',
      description: 'Samsung\'s flagship smartphone with S Pen, 200MP camera, and Galaxy AI features.',
      shortDescription: 'Flagship Samsung with Galaxy AI',
      sku: 'SAMSUNG-S24U-256',
      price: 129999,
      compareAtPrice: 149999,
      stock: 35,
      categoryId: categories[0].id,
      sellerId: seller.id,
      isFeatured: true,
      images: [
        { url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800', isMain: true },
      ],
    },
    {
      name: 'Sony WH-1000XM5 Headphones',
      slug: 'sony-wh-1000xm5-headphones',
      description: 'Industry-leading noise canceling headphones with exceptional sound quality.',
      shortDescription: 'Premium noise-canceling headphones',
      sku: 'SONY-WH1000XM5',
      price: 29990,
      compareAtPrice: 34990,
      stock: 100,
      categoryId: categories[0].id,
      sellerId: seller.id,
      isFeatured: true,
      images: [
        { url: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800', isMain: true },
      ],
    },
    {
      name: 'MacBook Pro 14" M3 Pro',
      slug: 'macbook-pro-14-m3-pro',
      description: 'Supercharged by M3 Pro. Up to 18 hours battery life. Stunning Liquid Retina XDR display.',
      shortDescription: 'Pro laptop with M3 Pro chip',
      sku: 'MACBOOK-PRO-14-M3P',
      price: 199900,
      stock: 20,
      categoryId: categories[0].id,
      sellerId: seller.id,
      images: [
        { url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', isMain: true },
      ],
    },
    {
      name: 'Nike Air Max 270',
      slug: 'nike-air-max-270',
      description: 'Maximum cushioning for all-day comfort. Lightweight mesh upper for breathability.',
      shortDescription: 'Comfortable everyday sneakers',
      sku: 'NIKE-AM270-BLK',
      price: 12999,
      compareAtPrice: 15999,
      stock: 200,
      categoryId: categories[1].id,
      sellerId: seller.id,
      images: [
        { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', isMain: true },
      ],
    },
  ];

  for (const productData of products) {
    const { images, ...data } = productData;
    const product = await prisma.product.upsert({
      where: { slug: data.slug },
      update: {},
      create: {
        ...data,
        images: {
          create: images.map((img, index) => ({
            url: img.url,
            isMain: img.isMain || false,
            order: index,
          })),
        },
      },
    });
    console.log('✅ Product created:', product.name);
  }

  // Create coupons
  const coupons = [
    {
      code: 'WELCOME10',
      description: '10% off on your first order',
      type: 'PERCENTAGE' as const,
      value: 10,
      maxDiscount: 500,
      usageLimit: 1000,
      startDate: new Date(),
      endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days
    },
    {
      code: 'FLAT200',
      description: 'Flat ₹200 off on orders above ₹999',
      type: 'FIXED' as const,
      value: 200,
      minOrderValue: 999,
      usageLimit: 500,
      startDate: new Date(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    },
  ];

  for (const couponData of coupons) {
    const coupon = await prisma.coupon.upsert({
      where: { code: couponData.code },
      update: {},
      create: couponData,
    });
    console.log('✅ Coupon created:', coupon.code);
  }

  // Create banners
  const banners = [
    {
      title: 'New Year Sale',
      subtitle: 'Up to 70% off on Electronics',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1920&h=600&fit=crop',
      link: '/products?category=electronics',
      order: 1,
    },
    {
      title: 'Fashion Week Special',
      subtitle: 'Trendy styles at amazing prices',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&h=600&fit=crop',
      link: '/products?category=fashion',
      order: 2,
    },
  ];

  for (const bannerData of banners) {
    await prisma.banner.upsert({
      where: { id: `banner-${bannerData.order}` },
      update: bannerData,
      create: {
        id: `banner-${bannerData.order}`,
        ...bannerData,
      },
    });
  }
  console.log('✅ Banners created:', banners.length);

  console.log('');
  console.log('🎉 Database seeded successfully!');
  console.log('');
  console.log('📋 Test Accounts:');
  console.log('   Admin: admin@shopverse.com / Admin@123');
  console.log('   Seller: seller@shopverse.com / Seller@123');
  console.log('');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
