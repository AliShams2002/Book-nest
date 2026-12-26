import { Book } from '@/shared/lib/types';
import type { BooksQuery, BooksResponse } from '../types';

async function handle<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong');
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

export async function getRelatedBooks(id: string, limit = 4): Promise<Book[]> {
  const res = await fetch(`/api/books/${id}/related?limit=${limit}`);
  return handle<Book[]>(res);
}
