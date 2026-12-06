import { getBooks } from '@/shared/lib/bookdb';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Define a Zod schema for query parameters validation
const querySchema = z.object({
  category: z.string().optional(),
  minPrice: z.coerce.number().nonnegative().optional(),
  maxPrice: z.coerce.number().nonnegative().optional(),
  search: z.string().trim().optional(),
  sort: z
    .enum(['newest', 'cheapest', 'expensive', 'popular', 'rating'])
    .optional()
    .default('newest'),
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(50).optional().default(8),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;

    const parsed = querySchema.safeParse({
      category: searchParams.get('category') ?? undefined,
      minPrice: searchParams.get('minPrice') ?? undefined,
      maxPrice: searchParams.get('maxPrice') ?? undefined,
      search: searchParams.get('search') ?? undefined,
      sort: searchParams.get('sort') ?? undefined,
      page: searchParams.get('page') ?? undefined,
      limit: searchParams.get('limit') ?? undefined,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid parameters', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const result = getBooks(parsed.data);

    return NextResponse.json(result, {
      headers: {
        // Cache for 60s; revalidate in background
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
      },
    });
  } catch (error) {
    console.error('[GET /api/books]', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
