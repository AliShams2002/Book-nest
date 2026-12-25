import { Book } from '@/shared/lib/types';

export type BooksQuery = {
  category?: string;
  search?: string;
  sort?: 'newest' | 'cheapest' | 'expensive' | 'popular' | 'rating';
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  onSale?: boolean;
  page?: number;
  limit?: number;
};

export type BooksResponse = {
  items: Book[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type BookFilters = {
  category: string;
  search: string;
  sort: 'newest' | 'cheapest' | 'expensive' | 'popular' | 'rating';
  minPrice: number;
  maxPrice: number;
  inStock: boolean;
  onSale: boolean;
  page: number;
};

export const PRICE_LIMITS = {
  MIN: 0,
  MAX: 15_00,
  STEP: 1,
} as const;
