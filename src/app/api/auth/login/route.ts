import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { loginSchema } from '@/features/auth/schemas/auth.schema';
import { users } from '@/shared/lib/db';
import { authCookie, signToken } from '@/shared/lib/jwt';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Validate input
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'The input information is invalid.', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    // 2. Find user
    const user = users.find((u) => u.email === parsed.data.email);
    if (!user) {
      // ⚠️ Identical message to prevent User Enumeration
      return NextResponse.json(
        { error: 'Incorrect email or password' },
        { status: 401 }
      );
    }

    // 3. Verify password
    const isValid = await bcrypt.compare(
      parsed.data.password,
      user.passwordHash
    );
    if (!isValid) {
      return NextResponse.json(
        { error: 'Incorrect email or password' },
        { status: 401 }
      );
    }

    // 4. Sign JWT
    const token = await signToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    // 5. Set HttpOnly cookie
    const cookieStore = await cookies();
    cookieStore.set(authCookie.name, token, authCookie.options);

    // 6. Return user (without hash)
    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch {
    return NextResponse.json({ error: 'Server Error' }, { status: 500 });
  }
}
