export const SITE_NAME = 'CyberMart';
export const SITE_DESCRIPTION = 'Premium tech products with cyber aesthetic';
export const SITE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const NAV_ITEMS = [
  { label: 'Products', href: '/products' },
  { label: 'Categories', href: '/categories' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_LINKS = [
  {
    category: 'Support',
    links: [
      { label: 'Help Center', href: '/help' },
      { label: 'Shipping Info', href: '/shipping' },
      { label: 'Returns', href: '/returns' },
      { label: 'Track Order', href: '/track' },
    ],
  },
  {
    category: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Blog', href: '/blog' },
      { label: 'Press', href: '/press' },
    ],
  },
  {
    category: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
      { label: 'Refund Policy', href: '/refund' },
    ],
  },
];

export const PAYMENT_METHODS = ['Credit Card', 'Debit Card', 'PayPal', 'Apple Pay'];

export const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export const PRODUCT_CATEGORIES = [
  'Electronics',
  'Accessories',
  'Software',
  'Gaming',
  'Audio',
  'Peripherals',
  'Displays',
  'Wearables',
];
