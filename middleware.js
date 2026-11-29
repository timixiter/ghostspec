import { NextResponse } from 'next/server';

const COOKIE_NAME = 'tawbg_session';
const SESSION_SECONDS = 60 * 60 * 12;

async function validSession(token) {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32 || !token) return false;
  const parts = token.split('.');
  if (parts.length !== 2 || !/^\d+$/.test(parts[0]) || !/^[a-f0-9]{64}$/.test(parts[1])) return false;
  const issued = Number(parts[0]);
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(issued) || issued > now + 60 || now - issued > SESSION_SECONDS) return false;
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const signature = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(parts[0])));
  const expected = Array.from(signature, (byte) => byte.toString(16).padStart(2, '0')).join('');
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ parts[1].charCodeAt(i);
  return diff === 0;
}

export async function middleware(request) {
  const path = request.nextUrl.pathname;
  if (path === '/login' || path.startsWith('/api/auth/')) return NextResponse.next();
  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!(await validSession(token))) {
    const url = new URL('/login', request.url);
    url.searchParams.set('from', path);
    return NextResponse.redirect(url);
  }
  if (path === '/login') return NextResponse.redirect(new URL('/', request.url));
  return NextResponse.next();
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)'] };
