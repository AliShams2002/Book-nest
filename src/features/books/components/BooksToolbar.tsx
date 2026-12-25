'use client';

import { useEffect, useState } from 'react';
import type { BookFilters } from '../types';
import { Search } from 'lucide-react';

type Props = {
  filters: BookFilters;
  setFilters: (updates: Partial<BookFilters>) => void;
};

export function BooksToolbar({ filters, setFilters }: Props) {
  const [searchInput, setSearchInput] = useState(filters.search);

  // Sync input when URL changes externally (e.g. clear filters)
  useEffect(() => {
    setSearchInput(filters.search);
  }, [filters.search]);

  // Debounce search input → URL update
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== filters.search) {
        setFilters({ search: searchInput });
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput, filters.search, setFilters]);

  return (
    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between mb-6">
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search by title or author..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
        />
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">
          Sort by:
        </span>
        <select
          value={filters.sort}
          onChange={(e) =>
            setFilters({ sort: e.target.value as BookFilters['sort'] })
          }
          className="px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="newest">Newest</option>
          <option value="cheapest">Price: Low to High</option>
          <option value="expensive">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="popular">Bestselling</option>
        </select>
      </div>
    </div>
  );
}
