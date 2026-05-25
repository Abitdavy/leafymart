// ─── Navigation ─────────────────────────────────────────────────────────────
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Categories", href: "/categories" },
  { label: "Deals", href: "/deals" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// ─── Features ────────────────────────────────────────────────────────────────
export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    id: "delivery",
    icon: "Truck",
    title: "Fast Delivery",
    description: "Get your orders quickly with our express delivery",
  },
  {
    id: "payment",
    icon: "ShieldCheck",
    title: "Secure Payment",
    description: "100% secure payment guaranteed",
  },
  {
    id: "quality",
    icon: "BadgeCheck",
    title: "Quality Products",
    description: "Carefully selected high-quality items",
  },
  {
    id: "support",
    icon: "Headphones",
    title: "24/7 Support",
    description: "We're here to help you anytime",
  },
];

// ─── Categories ───────────────────────────────────────────────────────────────
export interface Category {
  id: string;
  name: string;
  itemCount: string;
  image: string;
  href: string;
  bgColor: string;
}

export const categories: Category[] = [
  {
    id: "fruits-veg",
    name: "Fruits & Vegetables",
    itemCount: "120+ items",
    image:
      "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=200&h=200&fit=crop&q=80",
    href: "/categories/fruits-vegetables",
    bgColor: "#E8F5E9",
  },
  {
    id: "dairy",
    name: "Dairy & Eggs",
    itemCount: "80+ items",
    image:
      "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=200&h=200&fit=crop&q=80",
    href: "/categories/dairy-eggs",
    bgColor: "#F3E5F5",
  },
  {
    id: "snacks",
    name: "Snacks & Beverages",
    itemCount: "150+ items",
    image:
      "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=200&h=200&fit=crop&q=80",
    href: "/categories/snacks-beverages",
    bgColor: "#FFF8E1",
  },
  {
    id: "meat",
    name: "Meat & Seafood",
    itemCount: "60+ items",
    image:
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=200&h=200&fit=crop&q=80",
    href: "/categories/meat-seafood",
    bgColor: "#FCE4EC",
  },
  {
    id: "home-kitchen",
    name: "Home & Kitchen",
    itemCount: "200+ items",
    image:
      "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=200&h=200&fit=crop&q=80",
    href: "/categories/home-kitchen",
    bgColor: "#E3F2FD",
  },
  {
    id: "personal-care",
    name: "Personal Care",
    itemCount: "100+ items",
    image:
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=200&h=200&fit=crop&q=80",
    href: "/categories/personal-care",
    bgColor: "#F3E5F5",
  },
];

// ─── Products ─────────────────────────────────────────────────────────────────
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
  badgeColor?: string;
  unit: string;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "Organic Avocado",
    category: "Fruits & Vegetables",
    price: 3.99,
    originalPrice: 5.49,
    rating: 4.8,
    reviewCount: 124,
    image:
      "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=400&fit=crop&q=80",
    badge: "Sale",
    badgeColor: "bg-red-500",
    unit: "per piece",
  },
  {
    id: "p2",
    name: "Fresh Strawberries",
    category: "Fruits & Vegetables",
    price: 4.49,
    rating: 4.9,
    reviewCount: 89,
    image:
      "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop&q=80",
    badge: "Fresh",
    badgeColor: "bg-brand-green",
    unit: "per 250g",
  },
  {
    id: "p3",
    name: "Whole Grain Bread",
    category: "Bakery",
    price: 2.99,
    rating: 4.6,
    reviewCount: 201,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop&q=80",
    badge: "Popular",
    badgeColor: "bg-amber-500",
    unit: "per loaf",
  },
  {
    id: "p4",
    name: "Greek Yogurt",
    category: "Dairy & Eggs",
    price: 3.29,
    originalPrice: 4.0,
    rating: 4.7,
    reviewCount: 156,
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop&q=80",
    badge: "Sale",
    badgeColor: "bg-red-500",
    unit: "per 500g",
  },
  {
    id: "p5",
    name: "Organic Spinach",
    category: "Fruits & Vegetables",
    price: 2.49,
    rating: 4.5,
    reviewCount: 78,
    image:
      "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop&q=80",
    badge: "Organic",
    badgeColor: "bg-brand-green",
    unit: "per 200g",
  },
  {
    id: "p6",
    name: "Free-Range Eggs",
    category: "Dairy & Eggs",
    price: 5.99,
    rating: 4.9,
    reviewCount: 312,
    image:
      "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400&h=400&fit=crop&q=80",
    badge: "Best Seller",
    badgeColor: "bg-amber-500",
    unit: "pack of 12",
  },
  {
    id: "p7",
    name: "Atlantic Salmon",
    category: "Meat & Seafood",
    price: 12.99,
    originalPrice: 15.99,
    rating: 4.8,
    reviewCount: 95,
    image:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=400&fit=crop&q=80",
    badge: "Sale",
    badgeColor: "bg-red-500",
    unit: "per 500g",
  },
  {
    id: "p8",
    name: "Mixed Berry Juice",
    category: "Snacks & Beverages",
    price: 3.79,
    rating: 4.4,
    reviewCount: 67,
    image:
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=400&fit=crop&q=80",
    badge: "New",
    badgeColor: "bg-blue-500",
    unit: "per 1L",
  },
];

// ─── Testimonial avatars (hero trust indicators) ──────────────────────────────
export const trustAvatars = [
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80",
  "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=80&h=80&fit=crop&q=80",
];

// ─── Footer links ─────────────────────────────────────────────────────────────
export const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
    { label: "Press", href: "/press" },
  ],
  support: [
    { label: "Help Center", href: "/help" },
    { label: "Track Order", href: "/track" },
    { label: "Returns", href: "/returns" },
    { label: "Contact Us", href: "/contact" },
  ],
  categories: [
    { label: "Fruits & Vegetables", href: "/categories/fruits-vegetables" },
    { label: "Dairy & Eggs", href: "/categories/dairy-eggs" },
    { label: "Meat & Seafood", href: "/categories/meat-seafood" },
    { label: "Snacks & Beverages", href: "/categories/snacks-beverages" },
  ],
};
