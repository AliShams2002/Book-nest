'use client';

import { Star } from 'lucide-react';

type Props = {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onRate?: (rating: number) => void;
};

const sizeMap = {
  sm: 'w-3.5 h-3.5',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
} as const;

export function StarRating({
  rating,
  size = 'sm',
  interactive = false,
  onRate,
}: Props) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type={interactive ? 'button' : undefined}
          onClick={interactive ? () => onRate?.(star) : undefined}
          className={interactive ? 'cursor-pointer' : 'cursor-default'}
          disabled={!interactive}
          aria-label={interactive ? `Rate ${star} stars` : undefined}
        >
          <Star
            className={`${sizeMap[size]} ${
              star <= Math.round(rating)
                ? 'text-amber-500 fill-amber-500'
                : 'text-slate-300 dark:text-slate-600'
            }`}
            strokeWidth={1.5}
          />
        </button>
      ))}
    </div>
  );
}
