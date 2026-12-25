'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCallback, useMemo } from 'react';
import { PRICE_LIMITS, type BookFilters } from '../types';

const DEFAULT_FILTERS: BookFilters = {
  category: '',
  search: '',
  sort: 'newest',
  minPrice: PRICE_LIMITS.MIN,
  maxPrice: PRICE_LIMITS.MAX,
  inStock: false,
  onSale: false,
  page: 1,
};

export function useBooksFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = useMemo<BookFilters>(
    () => ({
      category: searchParams.get('category') ?? DEFAULT_FILTERS.category,
      search: searchParams.get('search') ?? DEFAULT_FILTERS.search,
      sort:
        (searchParams.get('sort') as BookFilters['sort']) ??
        DEFAULT_FILTERS.sort,
      minPrice: Number(
        searchParams.get('minPrice') ?? DEFAULT_FILTERS.minPrice
      ),
      maxPrice: Number(
        searchParams.get('maxPrice') ?? DEFAULT_FILTERS.maxPrice
      ),
      inStock: searchParams.get('inStock') === 'true',
      onSale: searchParams.get('onSale') === 'true',
      page: Number(searchParams.get('page') ?? DEFAULT_FILTERS.page),
    }),
    [searchParams]
  );

  const setFilters = useCallback(
    (updates: Partial<BookFilters>) => {
      const params = new URLSearchParams(searchParams.toString());

      const shouldResetPage = !('page' in updates);
      if (shouldResetPage) params.delete('page');

      Object.entries(updates).forEach(([key, value]) => {
        const isDefault =
          value === undefined ||
          value === null ||
          value === '' ||
          (key === 'minPrice' && value === DEFAULT_FILTERS.minPrice) ||
          (key === 'maxPrice' && value === DEFAULT_FILTERS.maxPrice) ||
          (key === 'page' && value === 1) ||
          (key === 'inStock' && value === false) ||
          (key === 'onSale' && value === false) ||
          (key === 'sort' && value === DEFAULT_FILTERS.sort);

        if (isDefault) {
          params.delete(key);
        } else {
          params.set(key, String(value));
        }
      });

      const qs = params.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const clearFilters = useCallback(() => {
    router.push(pathname, { scroll: false });
  }, [pathname, router]);

  // Number of active filters (excluding sort and page) — for badge on mobile button
  const activeCount = useMemo(() => {
    let count = 0;
    if (filters.category) count++;
    if (filters.search) count++;
    if (filters.minPrice > PRICE_LIMITS.MIN) count++;
    if (filters.maxPrice < PRICE_LIMITS.MAX) count++;
    if (filters.inStock) count++;
    if (filters.onSale) count++;
    return count;
  }, [filters]);

  return { filters, setFilters, clearFilters, activeCount };
}
