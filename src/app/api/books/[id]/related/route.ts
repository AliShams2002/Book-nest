import { getBookById, getRelatedBooks } from '@/shared/lib/bookdb';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const paramsSchema = z.object({ id: z.string().min(1) });
const querySchema = z.object({
  limit: z.coerce.number().int().positive().max(10).optional().default(4),
});

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const parsedParams = paramsSchema.safeParse({ id });
    if (!parsedParams.success) {
      return NextResponse.json({ error: 'Invalid id' }, { status: 400 });
    }

    const { searchParams } = req.nextUrl;
    const parsedQuery = querySchema.safeParse({
      limit: searchParams.get('limit') ?? undefined,
    });
    if (!parsedQuery.success) {
      return NextResponse.json({ error: 'Invalid query' }, { status: 400 });
    }

    const book = getBookById(id);
    if (!book) {
      return NextResponse.json({ error: 'Book not found' }, { status: 404 });
    }

    const related = getRelatedBooks(id, parsedQuery.data.limit);

    return NextResponse.json(related, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    });
  } catch (error) {
    console.error('[GET /api/books/[id]/related]', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
