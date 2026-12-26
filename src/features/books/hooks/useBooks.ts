'use client';

import { useQuery } from '@tanstack/react-query';
import { getBooks, getBook, getRelatedBooks } from '../api/books';
import type { BooksQuery } from '../types';

export function useBooks(query: BooksQuery) {
  return useQuery({
    queryKey: ['books', query],
    queryFn: () => getBooks(query),
    staleTime: 60 * 1000,
  });
}

export function useBook(id: string) {
  return useQuery({
    queryKey: ['books', id],
    queryFn: () => getBook(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
}

export function useRelatedBooks(id: string, limit = 4) {
  return useQuery({
    queryKey: ['books', id, 'related', limit],
    queryFn: () => getRelatedBooks(id, limit),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
}
