import { Heart, Plus } from 'lucide-react';

type BookCardProps = {
  book: {
    id: string;
    title: string;
    author: string;
    category: string;
    rating: number;
    reviews: number;
    price: number;
    originalPrice?: number;
  };
};

const BookCard = ({ book }: BookCardProps) => {
  const discount = book.originalPrice
    ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)
    : 0;

  return (
    <div className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-500 transition-all hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1">
      <div className="relative aspect-[3/4] bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center overflow-hidden">
        <div className="text-6xl opacity-30">📕</div>
        {discount > 0 && (
          <span className="absolute top-3 left-3 bg-rose-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            -{discount}%
          </span>
        )}
        <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-rose-500 hover:text-white text-slate-600 dark:text-slate-300">
          <Heart className="w-4 h-4" />
        </button>
      </div>
      <div className="p-4">
        <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mb-1">
          {book.category}
        </p>
        <h3 className="font-semibold text-slate-900 dark:text-white text-sm line-clamp-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
          {book.title}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          {book.author}
        </p>
        <div className="flex items-center gap-1 mt-2">
          <span className="text-amber-500 text-xs">★</span>
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
            {book.rating}
          </span>
          <span className="text-xs text-slate-400 dark:text-slate-500">
            ({book.reviews})
          </span>
        </div>
        <div className="flex items-end justify-between mt-3">
          <div>
            {book.originalPrice && (
              <p className="text-xs text-slate-400 line-through">
                {book.originalPrice.toLocaleString()}
              </p>
            )}
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {book.price.toLocaleString()}{' '}
              <span className="text-xs font-normal text-slate-500">Toman</span>
            </p>
          </div>
          <button className="w-9 h-9 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center transition-colors shadow-lg shadow-emerald-500/25">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
