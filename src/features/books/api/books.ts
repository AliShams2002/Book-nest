import { Book } from '@/shared/lib/types';

export type BooksQuery = {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sort?: 'newest' | 'cheapest' | 'expensive' | 'popular' | 'rating';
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

async function handle<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'خطای ناشناخته');
  return data as T;
}

export async function getBooks(query: BooksQuery = {}): Promise<BooksResponse> {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.set(key, String(value));
    }
  });

  const res = await fetch(`/api/books?${params.toString()}`);
  return handle<BooksResponse>(res);
}

export async function getBook(id: string): Promise<Book> {
  const res = await fetch(`/api/books/${id}`);
  return handle<Book>(res);
}
