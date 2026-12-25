export function BooksSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700"
        >
          <div className="aspect-[3/4] bg-slate-200 dark:bg-slate-700 animate-pulse" />
          <div className="p-4 space-y-2">
            <div className="h-3 w-16 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
            <div className="h-4 w-3/4 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
            <div className="h-3 w-1/2 bg-slate-200 dark:bg-slate-700 rounded animate-pulse" />
            <div className="h-5 w-2/3 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mt-4" />
          </div>
        </div>
      ))}
    </div>
  );
}
