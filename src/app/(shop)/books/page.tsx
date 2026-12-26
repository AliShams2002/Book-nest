'use client';

import { Suspense } from 'react';
import { useBooks } from '@/features/books/hooks/useBooks';
import { useBooksFilters } from '@/features/books/hooks/useBooksFilters';
import { BooksSidebar } from '@/features/books/components/BooksSidebar';
import { BooksToolbar } from '@/features/books/components/BooksToolbar';
import { BooksSkeleton } from '@/features/books/components/BooksSkeleton';
import { EmptyState } from '@/features/books/components/EmptyState';
import { Pagination } from '@/features/books/components/Pagination';
import { useState } from 'react';
import BookCard from '@/features/books/components/BookCard';
import Link from 'next/link';

function BooksContent() {
  const { filters, setFilters, clearFilters, activeCount } = useBooksFilters();
  const [mobileOpen, setMobileOpen] = useState(false);

  const { data, isLoading, isError, error } = useBooks({
    category: filters.category || undefined,
    search: filters.search || undefined,
    sort: filters.sort,
    minPrice: filters.minPrice > 0 ? filters.minPrice : undefined,
    maxPrice: filters.maxPrice < 300_000 ? filters.maxPrice : undefined,
    inStock: filters.inStock || undefined,
    onSale: filters.onSale || undefined,
    page: filters.page,
    limit: 8,
  });

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-slate-900 dark:to-slate-800 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
            <Link
              className="hover:text-emerald-600 dark:hover:text-emerald-400"
              href="/"
            >
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-900 dark:text-white font-medium">
              Books
            </span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            All Books
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {data ? `${data.total} books available` : 'Loading...'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <BooksToolbar filters={filters} setFilters={setFilters} />

        <div className="flex gap-8 pb-16">
          <BooksSidebar
            filters={filters}
            setFilters={setFilters}
            onClear={clearFilters}
            mobileOpen={mobileOpen}
            setMobileOpen={setMobileOpen}
            activeCount={activeCount}
          />

          <div className="flex-1 min-w-0">
            {isLoading && <BooksSkeleton />}

            {isError && (
              <div className="text-center py-20">
                <p className="text-rose-500 mb-2">Failed to load books</p>
                <p className="text-sm text-slate-500">
                  {(error as Error).message}
                </p>
              </div>
            )}

            {data && data.items.length === 0 && (
              <EmptyState onReset={clearFilters} />
            )}

            {data && data.items.length > 0 && (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                  {data.items.map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>

                {data.totalPages > 1 && (
                  <Pagination
                    current={data.page}
                    total={data.totalPages}
                    onChange={(page) => setFilters({ page })}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BooksPage() {
  return (
    <Suspense fallback={<BooksSkeleton />}>
      <BooksContent />
    </Suspense>
  );
}
