'use client';

import BookGrid from '@/features/books/components/BookGrid';
import SectionHeader from '@/features/books/components/SectionHeader';
import { useBooks } from '@/features/books/hooks/useBooks';
import { categories } from '@/shared/lib/bookdb';
import { Book } from '@/shared/lib/types';

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
      <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-400/20 dark:bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-teal-400/20 dark:bg-teal-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-semibold mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Summer Sale — Up to 40% Off
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight mb-5">
              Discover Your <br />
              Next{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">
                Great Read
              </span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-lg leading-relaxed">
              Explore thousands of books across every genre. From timeless
              classics to modern bestsellers — find your story at BookNest.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/40 hover:-translate-y-0.5"
              >
                Shop Bestsellers
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Browse Categories
              </a>
            </div>
            <div className="flex items-center gap-8 mt-10 pt-8 border-t border-slate-200 dark:border-slate-800">
              {[
                { value: '12K+', label: 'Books' },
                { value: '8K+', label: 'Customers' },
                { value: '4.9★', label: 'Rating' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {s.value}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative grid grid-cols-3 gap-4">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`aspect-[3/4] rounded-2xl bg-gradient-to-br flex items-center justify-center text-5xl shadow-xl ${
                    i % 2 === 0
                      ? 'from-emerald-400/20 to-teal-500/20 dark:from-emerald-500/10 dark:to-teal-500/10 border border-emerald-200 dark:border-emerald-500/20'
                      : 'from-amber-400/20 to-rose-500/20 dark:from-amber-500/10 dark:to-rose-500/10 border border-amber-200 dark:border-amber-500/20'
                  } ${i % 2 === 1 ? 'translate-y-6' : ''} hover:scale-105 transition-transform cursor-pointer`}
                >
                  📚
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BestSellers({ books }: { books: { items: Book[] } | null }) {
  const bestsellers = books?.items.filter((b) => b.bestseller).slice(0, 6);
  console.log('Bestsellers:', bestsellers);
  if (bestsellers?.length === 0)
    return (
      <p className="text-center text-slate-500 dark:text-slate-400">
        No bestsellers available.
      </p>
    );
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeader
        title="Bestsellers"
        subtitle="The books everyone is talking about"
      />
      <BookGrid data={bestsellers ?? []} />
    </section>
  );
}

function NewReleases({ books }: { books: { items: Book[] } | null }) {
  const newBooks = books?.items ? [...books.items].reverse().slice(0, 6) : [];

  if (newBooks.length === 0)
    return (
      <p className="text-center text-slate-500 dark:text-slate-400">
        No new releases available.
      </p>
    );

  return (
    <section className="bg-slate-50 dark:bg-slate-900/50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="New Releases"
          subtitle="Fresh off the press, ready for you"
        />
        <BookGrid data={newBooks} />
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeader
        title="Browse by Category"
        subtitle="Find books that match your interests"
      />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.slice(0, 6).map((cat) => (
          <a
            key={cat.name}
            href="#"
            className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-6 text-center hover:border-emerald-500 dark:hover:border-emerald-500 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-500/10"
          >
            <div
              className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-2xl shadow-lg mb-3 group-hover:scale-110 transition-transform`}
            >
              {cat.icon}
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white text-sm">
              {cat.name}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {cat.count} books
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const { data, status } = useBooks();
  console.log('Books data:', data);
  if (status === 'pending') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-900 transition-colors duration-300">
        <p className="text-slate-500 dark:text-slate-400">Loading books...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300">
      <main>
        <Hero />
        <BestSellers books={data ?? null} />
        <NewReleases books={data ?? null} />
        <Categories />
      </main>
    </div>
  );
}
