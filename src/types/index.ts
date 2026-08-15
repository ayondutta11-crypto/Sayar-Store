export interface Product {
  id: string;
  name: string;
  subtitle?: string;
  category: 'Women' | 'Men' | 'Kids' | 'Ethnic' | 'Western' | 'Festive';
  collection: 'Silk & Chanderi' | 'Modern Linen' | 'Festive Glamour' | 'Everyday Casuals' | 'Kids Festive' | 'New Arrivals';
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  isNew?: boolean;
  isBestseller?: boolean;
  rating: number;
  reviewsCount: number;
  image: string;
  secondaryImage?: string;
  description: string;
  fabric: string;
  fit: string;
  care: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  inStock: boolean;
  tags: string[];
}

export interface CartItem {
  id: string; // unique item id based on product id + size + color
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  location: string;
}

export interface CollectionCategory {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  image: string;
  categoryKey: Product['category'] | 'All';
  itemCount: number;
}

export type SortOption = 'featured' | 'newest' | 'price-low' | 'price-high' | 'rating';

export interface FilterState {
  category: string;
  collection: string;
  minPrice: number;
  maxPrice: number;
  sizes: string[];
  colors: string[];
  sortBy: SortOption;
  searchQuery: string;
  inStockOnly: boolean;
}
