'use client';

import { useState } from 'react';
import Link from 'next/link';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import { BookOpenText } from 'lucide-react';

export default function Auth({
  defaultMode = 'login',
}: {
  defaultMode?: 'login' | 'register';
}) {
  const [mode, setMode] = useState<'login' | 'register'>(defaultMode);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors">
      <div className="min-h-screen grid lg:grid-cols-2">
        {/* Left: Form Panel */}
        <div className="flex flex-col">
          <div className="px-6 py-6 flex items-center justify-start">
            <Link
              href="/"
              className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              ← Back to store
            </Link>
          </div>

          <div className="flex-1 flex items-center justify-center px-6 pb-10">
            <div className="w-full max-w-md">
              <div className="mb-8 text-center">
                <Link
                  href="/"
                  className="flex items-center gap-2 justify-center"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                    <BookOpenText className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">
                    Book<span className="text-emerald-500">Nest</span>
                  </span>
                </Link>
              </div>
              {mode === 'login' ? (
                <LoginForm onSwitch={() => setMode('register')} />
              ) : (
                <RegisterForm onSwitch={() => setMode('login')} />
              )}
            </div>
          </div>

          <div className="px-6 py-4 text-center text-[11px] text-slate-400 dark:text-slate-500">
            © 2025 BookNest. All rights reserved.
          </div>
        </div>

        {/* Right: Illustration Panel */}
        <div className="relative hidden lg:flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700 p-10">
          <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-teal-300/20 blur-3xl" />
          <div className="absolute top-1/3 left-1/4 w-40 h-40 rounded-full bg-amber-300/20 blur-2xl" />

          <div className="relative z-10 max-w-md text-center">
            <div className="relative mb-12">
              <div className="grid grid-cols-3 gap-3">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div
                    key={i}
                    className="aspect-[9/10] rounded-xl bg-white/20 backdrop-blur border border-white/30 flex items-center justify-center text-3xl shadow-xl"
                    style={{
                      transform: `translateY(${(i % 3) * 8}px) rotate(${i % 2 === 0 ? -2 : 2}deg)`,
                    }}
                  >
                    📚
                  </div>
                ))}
              </div>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
              Your next great story <br /> starts here
            </h2>
            <p className="text-emerald-50/90 text-base leading-relaxed mb-8">
              Join thousands of readers discovering new worlds, one page at a
              time. Curated collections, fast delivery, and a community that
              loves books as much as you do.
            </p>

            <div className="grid grid-cols-3 gap-3">
              {[
                { v: '12K+', l: 'Books' },
                { v: '8K+', l: 'Readers' },
                { v: '4.9★', l: 'Rating' },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-2xl bg-white/10 backdrop-blur border border-white/20 py-3"
                >
                  <p className="text-xl font-bold text-white">{s.v}</p>
                  <p className="text-[10px] text-emerald-50/80">{s.l}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-white/20">
              <p className="text-sm italic text-emerald-50/90 leading-relaxed">
                "A reader lives a thousand lives before he dies. The man who
                never reads lives only one."
              </p>
              <p className="text-xs text-emerald-100/70 mt-2">
                — George R.R. Martin
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
