// ============= USER TYPES =============

export type Role = 'USER' | 'SELLER' | 'ADMIN';
export type AddressType = 'HOME' | 'OFFICE' | 'OTHER';

export interface User {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  phone: string | null;
  role: Role;
  createdAt: Date;
}

export interface Address {
  id: string;
  userId: string;
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
  type: AddressType;
}

// ============= PRODUCT TYPES =============

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  parentId: string | null;
  isActive: boolean;
  children?: Category[];
  _count?: {
    products: number;
  };
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string | null;
  sku: string;
  price: number;
  compareAtPrice: number | null;
  costPrice: number | null;
  stock: number;
  lowStockThreshold: number;
  weight: number | null;
  isActive: boolean;
  isFeatured: boolean;
  isDigital: boolean;
  categoryId: string;
  sellerId: string;
  createdAt: Date;
  updatedAt: Date;
  category?: Category;
  seller?: Seller;
  images?: ProductImage[];
  variants?: ProductVariant[];
  reviews?: Review[];
  _count?: {
    reviews: number;
  };
  averageRating?: number;
}

export interface ProductImage {
  id: string;
  productId: string;
  url: string;
  alt: string | null;
  order: number;
  isMain: boolean;
}

export interface ProductVariant {
  id: string;
  productId: string;
  name: string;
  value: string;
  sku: string;
  price: number;
  stock: number;
  image: string | null;
}

export interface ProductFilter {
  categoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  inStock?: boolean;
  sellerId?: string;
  search?: string;
  sort?: 'price_asc' | 'price_desc' | 'newest' | 'rating' | 'popularity';
  page?: number;
  limit?: number;
}

// ============= REVIEW TYPES =============

export interface Review {
  id: string;
  productId: string;
  userId: string;
  rating: number;
  title: string | null;
  content: string;
  isVerified: boolean;
  helpful: number;
  createdAt: Date;
  user?: {
    name: string | null;
    image: string | null;
  };
  images?: ReviewImage[];
}

export interface ReviewImage {
  id: string;
  reviewId: string;
  url: string;
}

// ============= CART TYPES =============

export interface Cart {
  id: string;
  userId: string;
  items: CartItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  id: string;
  cartId: string;
  productId: string;
  variantId: string | null;
  quantity: number;
  savedForLater: boolean;
  product?: Product;
  variant?: ProductVariant;
}

export interface CartSummary {
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  itemCount: number;
}

// ============= ORDER TYPES =============

export type OrderStatus = 
  | 'PENDING' 
  | 'CONFIRMED' 
  | 'PROCESSING' 
  | 'SHIPPED' 
  | 'OUT_FOR_DELIVERY' 
  | 'DELIVERED' 
  | 'CANCELLED' 
  | 'RETURNED';

export type PaymentStatus = 
  | 'PENDING' 
  | 'PROCESSING' 
  | 'COMPLETED' 
  | 'FAILED' 
  | 'REFUNDED';

export type PaymentMethod = 
  | 'CARD' 
  | 'UPI' 
  | 'WALLET' 
  | 'NETBANKING' 
  | 'COD';

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  addressId: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  couponId: string | null;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
  address?: Address;
  items?: OrderItem[];
  tracking?: OrderTracking[];
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  variantId: string | null;
  sellerId: string;
  name: string;
  sku: string;
  price: number;
  quantity: number;
  total: number;
  product?: Product;
}

export interface OrderTracking {
  id: string;
  orderId: string;
  status: string;
  location: string | null;
  message: string | null;
  createdAt: Date;
}

// ============= SELLER TYPES =============

export interface Seller {
  id: string;
  userId: string;
  businessName: string;
  slug: string;
  description: string | null;
  logo: string | null;
  banner: string | null;
  isVerified: boolean;
  isActive: boolean;
  rating: number;
  createdAt: Date;
  _count?: {
    products: number;
    orderItems: number;
  };
}

export interface SellerStats {
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  lowStockProducts: number;
  averageRating: number;
}

// ============= COUPON TYPES =============

export type CouponType = 'PERCENTAGE' | 'FIXED' | 'FREE_SHIPPING';

export interface Coupon {
  id: string;
  code: string;
  description: string | null;
  type: CouponType;
  value: number;
  minOrderValue: number | null;
  maxDiscount: number | null;
  usageLimit: number | null;
  usageCount: number;
  userLimit: number;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
}

// ============= WALLET TYPES =============

export type TransactionType = 'CREDIT' | 'DEBIT' | 'REFUND' | 'CASHBACK' | 'REWARD';

export interface Wallet {
  id: string;
  userId: string;
  balance: number;
  transactions?: WalletTransaction[];
}

export interface WalletTransaction {
  id: string;
  walletId: string;
  type: TransactionType;
  amount: number;
  description: string | null;
  reference: string | null;
  createdAt: Date;
}

// ============= NOTIFICATION TYPES =============

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  data?: Record<string, unknown>;
  createdAt: Date;
}

// ============= ADMIN TYPES =============

export interface AdminStats {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  newUsersToday: number;
  ordersToday: number;
  revenueToday: number;
}

export interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
}

// ============= BANNER TYPES =============

export interface Banner {
  id: string;
  title: string;
  subtitle: string | null;
  image: string;
  link: string | null;
  order: number;
  isActive: boolean;
}

// ============= API RESPONSE TYPES =============

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasMore: boolean;
}

// ============= FLASH SALE TYPES =============

export interface FlashSale {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  discount: number;
  isActive: boolean;
  items?: FlashSaleItem[];
}

export interface FlashSaleItem {
  id: string;
  flashSaleId: string;
  productId: string;
  discount: number;
  product?: Product;
}
