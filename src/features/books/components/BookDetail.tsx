'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingCart, ChevronRight } from 'lucide-react';
import { StarRating } from './StarRating';
import { QuantitySelector } from './QuantitySelector';
import { ReviewCard } from './ReviewCard';
import { ReviewForm } from './ReviewForm';
import { mockReviews, ratingDistribution } from '../data/reviews';
import { useRelatedBooks } from '../hooks/useBooks';
import { Book } from '@/shared/lib/types';
import BookCard from './BookCard';

type Props = {
  book: Book;
};

export function BookDetail({ book }: Props) {
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews'>(
    'description'
  );

  const { data: relatedBooks = [] } = useRelatedBooks(book.id, 4);

  const discount = book.originalPrice
    ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)
    : 0;

  const savings = book.originalPrice ? book.originalPrice - book.price : 0;

  const totalDist = ratingDistribution.reduce((s, d) => s + d.count, 0);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors">
      {/* Breadcrumb */}
      <div className="border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Link
              href="/"
              className="hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              Home
            </Link>
            <ChevronRight className="w-3 h-3" />
            <Link
              href="/books"
              className="hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              Books
            </Link>
            <ChevronRight className="w-3 h-3" />
            <Link
              href={`/books?category=${encodeURIComponent(book.category)}`}
              className="hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              {book.category}
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-900 dark:text-white font-medium truncate">
              {book.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14">
          {/* Left: Cover */}
          <div>
            <div className="relative aspect-[3/4] max-w-md mx-auto rounded-3xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden shadow-2xl">
              <Image
                src='/images/book.png'
                alt={book.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {discount > 0 && (
                <span className="absolute top-5 left-5 bg-rose-500 text-white text-sm font-bold px-3 py-1.5 rounded-full shadow-lg">
                  -{discount}% OFF
                </span>
              )}
            </div>
          </div>

          {/* Right: Info */}
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-semibold mb-4">
              {book.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-2">
              {book.title}
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
              by{' '}
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                {book.author}
              </span>
            </p>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <StarRating rating={book.rating} size="md" />
              <span className="text-sm font-semibold text-slate-900 dark:text-white">
                {book.rating}
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                ({book.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3 mb-6 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div>
                {book.originalPrice && (
                  <p className="text-sm text-slate-400 line-through mb-1">
                    {book.originalPrice.toLocaleString()} Toman
                  </p>
                )}
                <p className="text-3xl font-bold text-slate-900 dark:text-white">
                  {book.price.toLocaleString()}{' '}
                  <span className="text-base font-normal text-slate-500">
                    Toman
                  </span>
                </p>
              </div>
              {savings > 0 && (
                <span className="mb-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1 rounded-full">
                  Save {savings.toLocaleString()} T
                </span>
              )}
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              <span
                className={`w-2 h-2 rounded-full ${
                  book.stock > 10
                    ? 'bg-emerald-500'
                    : book.stock > 0
                      ? 'bg-amber-500'
                      : 'bg-rose-500'
                }`}
              />
              <span className="text-sm text-slate-600 dark:text-slate-400">
                {book.stock > 10
                  ? 'In stock'
                  : book.stock > 0
                    ? `Only ${book.stock} left in stock`
                    : 'Out of stock'}
              </span>
            </div>

            {/* Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <QuantitySelector
                quantity={quantity}
                max={book.stock}
                onChange={setQuantity}
              />
              <button
                type="button"
                disabled={book.stock === 0}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/40 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => setWishlisted(!wishlisted)}
                aria-label="Add to wishlist"
                className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all ${
                  wishlisted
                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-500/10 text-rose-500'
                    : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:border-rose-500 hover:text-rose-500'
                }`}
              >
                <Heart
                  className="w-5 h-5"
                  fill={wishlisted ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            {/* Specs */}
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 p-5">
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-3">
                Book Details
              </h3>
              <dl className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
                {[
                  ['Publisher', book.publisher],
                  ['Pages', book.pages],
                  ['Language', book.language],
                  ['ISBN', book.isbn],
                  ['Category', book.category],
                  ['Format', 'Paperback'],
                ].map(([label, value]) => (
                  <div key={label as string}>
                    <dt className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                      {label}
                    </dt>
                    <dd className="font-medium text-slate-900 dark:text-white">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-14">
          <div className="flex gap-1 border-b border-slate-200 dark:border-slate-800">
            {[
              { id: 'description' as const, label: 'Description' },
              { id: 'reviews' as const, label: `Reviews (${book.reviews})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'description' && (
            <div className="pt-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                About this book
              </h2>
              <div className="text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-line max-w-3xl">
                {book.description}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="pt-6 space-y-6">
              {/* Rating Summary */}
              <div className="grid sm:grid-cols-3 gap-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <div className="text-center sm:border-r border-slate-200 dark:border-slate-700 sm:pr-6">
                  <p className="text-5xl font-extrabold text-slate-900 dark:text-white">
                    {book.rating}
                  </p>
                  <div className="flex justify-center mt-2">
                    <StarRating rating={book.rating} size="md" />
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                    Based on {book.reviews} reviews
                  </p>
                </div>
                <div className="sm:col-span-2 space-y-2">
                  {ratingDistribution.map((d) => (
                    <div key={d.stars} className="flex items-center gap-3">
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-400 w-3">
                        {d.stars}
                      </span>
                      <span className="text-amber-500 text-xs">★</span>
                      <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all"
                          style={{ width: `${(d.count / totalDist) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500 dark:text-slate-400 w-8 text-right">
                        {d.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews List */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    Customer Reviews
                  </h3>
                  <select className="px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500">
                    <option>Most Recent</option>
                    <option>Highest Rated</option>
                    <option>Lowest Rated</option>
                  </select>
                </div>
                <div className="space-y-4">
                  {mockReviews.map((r) => (
                    <ReviewCard key={r.id} review={r} />
                  ))}
                </div>
              </div>

              <ReviewForm />
            </div>
          )}
        </div>

        {/* Similar Books */}
        {relatedBooks.length > 0 && (
          <div className="mt-16 pt-10 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-end justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  You Might Also Like
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Similar books in {book.category}
                </p>
              </div>
              <Link
                href={`/books?category=${encodeURIComponent(book.category)}`}
                className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:gap-2 transition-all"
              >
                View all
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
              {relatedBooks.map((b) => (
                <BookCard key={b.id} book={b} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
