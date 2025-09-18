export interface Product {
  id: number;
  name: string;
  price: number;
  discountPrice?: number;
  discountPercent?: number;
  ratingValue: number;
  ratingCount: number;
  isHot: boolean;
  colors: string[];
  category: string;
  imageUrl: string;
}

export interface FilterState {
  categories: string[];
  colors: string[];
  priceRange: [number, number];
  sortBy: 'name' | 'price' | 'popularity';
  sortOrder: 'asc' | 'desc';
}

export interface PaginationState {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
}