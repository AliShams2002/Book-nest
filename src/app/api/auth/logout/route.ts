import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { authCookie } from '@/shared/lib/jwt';

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete(authCookie.name);
  return NextResponse.json({ success: true });
}
