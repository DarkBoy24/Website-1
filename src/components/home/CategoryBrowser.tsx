'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  productCount: number;
}

interface CategoryBrowserProps {
  categories?: Category[];
}

const defaultCategories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    slug: 'electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop',
    productCount: 2456,
  },
  {
    id: '2',
    name: 'Fashion',
    slug: 'fashion',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&h=400&fit=crop',
    productCount: 5234,
  },
  {
    id: '3',
    name: 'Home & Kitchen',
    slug: 'home-kitchen',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
    productCount: 3421,
  },
  {
    id: '4',
    name: 'Beauty',
    slug: 'beauty',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop',
    productCount: 1893,
  },
  {
    id: '5',
    name: 'Sports',
    slug: 'sports',
    image: 'https://images.unsplash.com/photo-1461896836934- voices-to-the-moon?w=400&h=400&fit=crop',
    productCount: 1245,
  },
  {
    id: '6',
    name: 'Books',
    slug: 'books',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop',
    productCount: 4567,
  },
  {
    id: '7',
    name: 'Toys & Games',
    slug: 'toys-games',
    image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=400&fit=crop',
    productCount: 987,
  },
  {
    id: '8',
    name: 'Grocery',
    slug: 'grocery',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop',
    productCount: 2341,
  },
];

const CategoryBrowser: React.FC<CategoryBrowserProps> = ({
  categories = defaultCategories,
}) => {
  return (
    <section className="py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Shop by Category
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Browse our wide selection of products
          </p>
        </div>
        <Link
          href="/categories"
          className="flex items-center gap-1 text-primary-600 dark:text-primary-400 hover:underline font-medium"
        >
          View All
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Link href={`/products?category=${category.slug}`}>
              <div className="group flex flex-col items-center text-center">
                <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-2xl overflow-hidden mb-3 ring-4 ring-transparent group-hover:ring-primary-500/20 transition-all duration-300 shadow-lg">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-medium text-sm text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-slate-500">
                  {category.productCount.toLocaleString()} items
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CategoryBrowser;
