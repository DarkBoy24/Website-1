import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { Header, Footer } from '@/components/layout';
import { ToastProvider } from '@/components/ui';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'ShopVerse - Your One-Stop Shopping Destination',
    template: '%s | ShopVerse',
  },
  description: 'Discover millions of products at unbeatable prices. Shop electronics, fashion, home goods, and more with fast delivery and secure payments.',
  keywords: ['ecommerce', 'online shopping', 'electronics', 'fashion', 'deals', 'best prices'],
  authors: [{ name: 'ShopVerse' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: 'ShopVerse',
    title: 'ShopVerse - Your One-Stop Shopping Destination',
    description: 'Discover millions of products at unbeatable prices.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ShopVerse - Your One-Stop Shopping Destination',
    description: 'Discover millions of products at unbeatable prices.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pt-[120px] lg:pt-[160px]">
              {children}
            </main>
            <Footer />
          </div>
          <ToastProvider />
        </Providers>
      </body>
    </html>
  );
}
