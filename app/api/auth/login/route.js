import { NextResponse } from 'next/server';
import { createSessionToken, COOKIE_NAME, SESSION_SECONDS, safePasswordMatch } from '@/lib/auth';

export const runtime = 'nodejs';

export async function POST(request) {
  try {
    const origin = request.headers.get('origin');
    const host = request.headers.get('host');
    if (origin && host && new URL(origin).host !== host) {
      return NextResponse.json({ error: 'Permintaan tidak valid.' }, { status: 403 });
    }
    const body = await request.json();
    if (!safePasswordMatch(body?.password)) {
      await new Promise((resolve) => setTimeout(resolve, 450));
      return NextResponse.json({ error: 'Password tidak sesuai. Silakan coba lagi.' }, { status: 401 });
    }
    const response = NextResponse.json({ ok: true });
    response.cookies.set(COOKIE_NAME, createSessionToken(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_SECONDS,
    });
    return response;
  } catch {
    return NextResponse.json({ error: 'Server belum dikonfigurasi dengan benar.' }, { status: 500 });
  }
}
