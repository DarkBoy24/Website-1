import Link from 'next/link';
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Truck,
  Shield,
  RefreshCw,
  Store,
} from 'lucide-react';
import { Button } from '@/components/ui';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    shop: [
      { name: 'All Products', href: '/products' },
      { name: 'Flash Sales', href: '/flash-sales' },
      { name: 'New Arrivals', href: '/products?sort=newest' },
      { name: 'Best Sellers', href: '/products?sort=popularity' },
      { name: 'Deals & Offers', href: '/deals' },
    ],
    account: [
      { name: 'My Account', href: '/account' },
      { name: 'My Orders', href: '/account/orders' },
      { name: 'Wishlist', href: '/wishlist' },
      { name: 'Track Order', href: '/track-order' },
      { name: 'Returns', href: '/returns' },
    ],
    seller: [
      { name: 'Sell on ShopVerse', href: '/seller/register' },
      { name: 'Seller Dashboard', href: '/seller' },
      { name: 'Seller Policies', href: '/seller-policies' },
      { name: 'Shipping Guide', href: '/shipping-guide' },
    ],
    help: [
      { name: 'Help Center', href: '/help' },
      { name: 'FAQs', href: '/faqs' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'Shipping Info', href: '/shipping' },
      { name: 'Return Policy', href: '/return-policy' },
    ],
  };

  const features = [
    { icon: Truck, title: 'Free Shipping', desc: 'On orders over ₹999' },
    { icon: RefreshCw, title: 'Easy Returns', desc: '30-day return policy' },
    { icon: Shield, title: 'Secure Payment', desc: '100% secure checkout' },
    { icon: CreditCard, title: 'Multiple Options', desc: 'Cards, UPI, COD' },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Features bar */}
      <div className="border-b border-slate-800">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-600/20 flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-primary-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">{feature.title}</h4>
                  <p className="text-sm text-slate-400">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                <Store className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">ShopVerse</span>
            </Link>
            <p className="text-slate-400 mb-6 max-w-sm">
              Your one-stop destination for all your shopping needs. Quality products,
              great prices, and exceptional service.
            </p>

            {/* Newsletter */}
            <div className="mb-6">
              <h4 className="font-semibold text-white mb-3">Subscribe to our newsletter</h4>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500"
                />
                <Button type="submit" size="sm">Subscribe</Button>
              </form>
            </div>

            {/* Contact */}
            <div className="space-y-2 text-sm">
              <a href="tel:18001234567" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                1800-123-4567
              </a>
              <a href="mailto:support@shopverse.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                support@shopverse.com
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Mumbai, India
              </p>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-white mb-4">Shop</h4>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="font-semibold text-white mb-4">Account</h4>
            <ul className="space-y-2.5">
              {footerLinks.account.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Seller */}
          <div>
            <h4 className="font-semibold text-white mb-4">Seller</h4>
            <ul className="space-y-2.5">
              {footerLinks.seller.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-semibold text-white mb-4">Help</h4>
            <ul className="space-y-2.5">
              {footerLinks.help.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © {currentYear} ShopVerse. All rights reserved.
            </p>

            {/* Payment methods */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-500">We accept:</span>
              <div className="flex items-center gap-2">
                <div className="px-2 py-1 bg-slate-800 rounded text-xs font-medium">VISA</div>
                <div className="px-2 py-1 bg-slate-800 rounded text-xs font-medium">MC</div>
                <div className="px-2 py-1 bg-slate-800 rounded text-xs font-medium">UPI</div>
                <div className="px-2 py-1 bg-slate-800 rounded text-xs font-medium">COD</div>
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3">
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Legal links */}
          <div className="flex items-center justify-center gap-6 mt-4 text-xs text-slate-500">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
