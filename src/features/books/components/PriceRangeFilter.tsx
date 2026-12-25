'use client';

import { useEffect, useState } from 'react';
import { PRICE_LIMITS } from '../types';

type Props = {
  minPrice: number;
  maxPrice: number;
  onChange: (range: { minPrice: number; maxPrice: number }) => void;
};

export function PriceRangeFilter({ minPrice, maxPrice, onChange }: Props) {
  // Local state for smooth dragging; synced to URL after debounce
  const [localMin, setLocalMin] = useState(minPrice);
  const [localMax, setLocalMax] = useState(maxPrice);

  // Sync from URL when external changes happen (e.g. Clear filters)
  useEffect(() => {
    setLocalMin(minPrice);
    setLocalMax(maxPrice);
  }, [minPrice, maxPrice]);

  // Debounce URL update while dragging
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localMin !== minPrice || localMax !== maxPrice) {
        onChange({ minPrice: localMin, maxPrice: localMax });
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [localMin, localMax, minPrice, maxPrice, onChange]);

  const handleMinChange = (value: number) => {
    setLocalMin(Math.min(value, localMax - PRICE_LIMITS.STEP));
  };

  const handleMaxChange = (value: number) => {
    setLocalMax(Math.max(value, localMin + PRICE_LIMITS.STEP));
  };

  const minPercent = (localMin / PRICE_LIMITS.MAX) * 100;
  const maxPercent = (localMax / PRICE_LIMITS.MAX) * 100;

  return (
    <div>
      <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
        Price Range
      </h4>

      {/* Dual range slider */}
      <div className="relative h-2 rounded-lg bg-slate-200 dark:bg-slate-700">
        {/* Active track */}
        <div
          className="absolute h-2 rounded-lg bg-emerald-500"
          style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
        />

        {/* Min thumb */}
        <input
          type="range"
          min={PRICE_LIMITS.MIN}
          max={PRICE_LIMITS.MAX}
          step={PRICE_LIMITS.STEP}
          value={localMin}
          onChange={(e) => handleMinChange(Number(e.target.value))}
          aria-label="Minimum price"
          className="absolute inset-0 w-full h-2 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-emerald-500 [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-emerald-500 [&::-moz-range-thumb]:cursor-grab"
        />

        {/* Max thumb */}
        <input
          type="range"
          min={PRICE_LIMITS.MIN}
          max={PRICE_LIMITS.MAX}
          step={PRICE_LIMITS.STEP}
          value={localMax}
          onChange={(e) => handleMaxChange(Number(e.target.value))}
          aria-label="Maximum price"
          className="absolute inset-0 w-full h-2 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-emerald-500 [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:shadow-md [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-emerald-500 [&::-moz-range-thumb]:cursor-grab"
        />
      </div>

      {/* Values */}
      <div className="flex items-center justify-between mt-3 text-xs">
        <div className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium">
          {localMin.toLocaleString()}
        </div>
        <span className="text-slate-400">—</span>
        <div className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-medium">
          {localMax.toLocaleString()}
        </div>
      </div>
    </div>
  );
}
