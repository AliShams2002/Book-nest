export function BookDetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-pulse">
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-14">
        <div>
          <div className="aspect-[3/4] max-w-md mx-auto rounded-3xl bg-slate-200 dark:bg-slate-700" />
          <div className="grid grid-cols-4 gap-3 mt-4 max-w-md mx-auto">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square rounded-xl bg-slate-200 dark:bg-slate-700"
              />
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="h-6 w-24 bg-slate-200 dark:bg-slate-700 rounded-full" />
          <div className="h-10 w-3/4 bg-slate-200 dark:bg-slate-700 rounded" />
          <div className="h-5 w-1/3 bg-slate-200 dark:bg-slate-700 rounded" />
          <div className="h-16 w-full bg-slate-200 dark:bg-slate-700 rounded" />
          <div className="h-12 w-full bg-slate-200 dark:bg-slate-700 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
