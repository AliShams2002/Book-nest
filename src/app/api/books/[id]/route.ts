import { getBookById } from '@/shared/lib/bookdb';
import { NextRequest, NextResponse } from 'next/server';

import { z } from 'zod';

const paramsSchema = z.object({
  id: z.string().min(1),
});

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const parsed = paramsSchema.safeParse({ id });
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const book = getBookById(parsed.data.id);
    if (!book) {
      return NextResponse.json({ error: 'Book not found' }, { status: 404 });
    }

    return NextResponse.json(book, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    });
  } catch (error) {
    console.error('[GET /api/books/[id]]', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}