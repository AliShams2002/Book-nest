'use client';

import { useState } from 'react';
import { StarRating } from './StarRating';

export function ReviewForm() {
  const [rating, setRating] = useState(5);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
      <h4 className="font-bold text-slate-900 dark:text-white mb-4">
        Write a Review
      </h4>
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Your Rating
          </label>
          <StarRating
            rating={rating}
            size="lg"
            interactive
            onRate={setRating}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Review Title
          </label>
          <input
            type="text"
            placeholder="Summarize your thoughts"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Your Review
          </label>
          <textarea
            rows={4}
            placeholder="Share your experience with this book..."
            className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
          />
        </div>
        <button
          type="submit"
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-colors shadow-lg shadow-emerald-500/25"
        >
          Submit Review
        </button>
      </form>
    </div>
  );
}
