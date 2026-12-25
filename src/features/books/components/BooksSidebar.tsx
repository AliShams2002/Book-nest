'use client';

import { categories } from '@/shared/lib/bookdb';
import type { BookFilters } from '../types';
import { PriceRangeFilter } from './PriceRangeFilter';
import { ToggleFilter } from './ToggleFilter';
import { Funnel } from 'lucide-react';

type Props = {
  filters: BookFilters;
  setFilters: (updates: Partial<BookFilters>) => void;
  onClear: () => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  activeCount: number;
};

export function BooksSidebar({
  filters,
  setFilters,
  onClear,
  mobileOpen,
  setMobileOpen,
  activeCount,
}: Props) {
  const content = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-slate-900 dark:text-white text-base">
          Filters
        </h3>
        <button
          onClick={onClear}
          className="text-xs font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
        >
          Clear all
        </button>
      </div>

      {/* Category */}
      <div>
        <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
          Category
        </h4>
        <div className="space-y-1.5">
          <label className="flex items-center gap-2.5 cursor-pointer group">
            <input
              type="radio"
              name="category"
              checked={filters.category === ''}
              onChange={() => setFilters({ category: '' })}
              className="w-4 h-4 text-emerald-500 focus:ring-emerald-500 border-slate-300 dark:border-slate-600 dark:bg-slate-700"
            />
            <span
              className={`text-sm transition-colors ${
                filters.category === ''
                  ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                  : 'text-slate-600 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400'
              }`}
            >
              All
            </span>
          </label>
          {categories.map((cat) => (
            <label
              key={cat.name}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <input
                type="radio"
                name="category"
                checked={filters.category === cat.name}
                onChange={() => setFilters({ category: cat.name })}
                className="w-4 h-4 text-emerald-500 focus:ring-emerald-500 border-slate-300 dark:border-slate-600 dark:bg-slate-700"
              />
              <span
                className={`text-sm transition-colors ${
                  filters.category === cat.name
                    ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                    : 'text-slate-600 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400'
                }`}
              >
                {cat.name}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price range */}
      <PriceRangeFilter
        minPrice={filters.minPrice}
        maxPrice={filters.maxPrice}
        onChange={(range) => setFilters(range)}
      />

      {/* Availability */}
      <div>
        <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
          Availability
        </h4>
        <div className="space-y-2.5">
          <ToggleFilter
            label="In stock only"
            description="Hide out-of-stock books"
            checked={filters.inStock}
            onChange={(checked) => setFilters({ inStock: checked })}
          />
          <ToggleFilter
            label="On sale"
            description="Show discounted books only"
            checked={filters.onSale}
            onChange={(checked) => setFilters({ onSale: checked })}
          />
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 z-40 flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-xl shadow-emerald-500/30"
      >
        <Funnel className="w-4 h-4" strokeWidth={2.5} />
        Filters
        {activeCount > 0 && (
          <span className="w-5 h-5 rounded-full bg-white text-emerald-600 text-[10px] font-bold flex items-center justify-center">
            {activeCount}
          </span>
        )}
      </button>

      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-24 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5">
          {content}
        </div>
      </aside>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative ml-auto w-80 max-w-full h-full bg-white dark:bg-slate-800 p-5 overflow-y-auto">
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close filters"
              className="absolute top-4 left-4 w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300"
            >
              ✕
            </button>
            <div className="mt-12">{content}</div>
          </div>
        </div>
      )}
    </>
  );
}
