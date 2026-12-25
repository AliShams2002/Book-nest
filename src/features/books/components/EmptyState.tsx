export function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-5xl mb-6">
        🔍
      </div>
      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
        No books found
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6">
        We couldn&apos;t find any books matching your filters. Try adjusting
        your search or clearing filters.
      </p>
      <button
        onClick={onReset}
        className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-colors shadow-lg shadow-emerald-500/25"
      >
        Clear Filters
      </button>
    </div>
  );
}
