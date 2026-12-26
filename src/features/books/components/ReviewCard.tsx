import { BadgeCheck } from 'lucide-react';
import { StarRating } from './StarRating';
import type { Review } from '../types';

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5">
      <div className="flex items-start gap-3">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
          {review.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h4 className="font-semibold text-slate-900 dark:text-white text-sm">
              {review.name}
            </h4>
            {review.verified && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full">
                <BadgeCheck className="w-3 h-3" />
                Verified
              </span>
            )}
            <span className="text-xs text-slate-400 dark:text-slate-500">
              • {review.date}
            </span>
          </div>
          <StarRating rating={review.rating} />
          <h5 className="font-semibold text-slate-900 dark:text-white text-sm mt-2">
            {review.title}
          </h5>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-1">
            {review.text}
          </p>
        </div>
      </div>
    </div>
  );
}
