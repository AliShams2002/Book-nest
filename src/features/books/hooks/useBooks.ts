'use client';

import { useQuery } from '@tanstack/react-query';
import * as booksApi from '../api/books';
import type { BooksQuery } from '../api/books';

export function useBooks(query: BooksQuery = {}) {
  return useQuery({
    queryKey: ['books', query],
    queryFn: () => booksApi.getBooks(query),
    staleTime: 60 * 1000, // 1 min
  });
}

export function useBook(id: string) {
  return useQuery({
    queryKey: ['books', id],
    queryFn: () => booksApi.getBook(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 min
  });
}
