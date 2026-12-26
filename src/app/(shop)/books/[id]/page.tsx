// app/(shop)/books/[id]/page.tsx
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

import { BookDetail } from '@/features/books/components/BookDetail';
import { BookDetailSkeleton } from '@/features/books/components/BookDetailSkeleton';
import { getBookById } from '@/shared/lib/bookdb';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const book = getBookById(id);
  if (!book) return { title: 'Book not found' };
  return {
    title: `${book.title} — BookNest`,
    description: book.description.slice(0, 160),
  };
}

async function BookDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    console.log('params', id);
    const book = getBookById(id);
    console.log('book', book);
  if (!book) notFound();
  return <BookDetail book={book} />;
}

export default function BookDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<BookDetailSkeleton />}>
      <BookDetailContent params={params} />
    </Suspense>
  );
}
