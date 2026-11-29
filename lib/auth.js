import { createHmac, timingSafeEqual } from 'node:crypto';

export const COOKIE_NAME = 'tawbg_session';
export const SESSION_SECONDS = 60 * 60 * 12;

export function safePasswordMatch(input) {
  const expected = process.env.SITE_PASSWORD;
  if (!expected || typeof input !== 'string') return false;
  const a = Buffer.from(input, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  return a.length === b.length && timingSafeEqual(a, b);
}

export function createSessionToken() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error('SESSION_SECRET must contain at least 32 characters.');
  const issued = Math.floor(Date.now() / 1000).toString();
  const signature = createHmac('sha256', secret).update(issued).digest('hex');
  return `${issued}.${signature}`;
}

export function verifySessionToken(token) {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32 || typeof token !== 'string') return false;
  const [issuedText, signature, extra] = token.split('.');
  if (!issuedText || !signature || extra !== undefined || !/^\d+$/.test(issuedText)) return false;
  const issued = Number(issuedText);
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(issued) || issued > now + 60 || now - issued > SESSION_SECONDS) return false;
  const expected = createHmac('sha256', secret).update(issuedText).digest('hex');
  const a = Buffer.from(signature, 'hex');
  const b = Buffer.from(expected, 'hex');
  return a.length === b.length && timingSafeEqual(a, b);
}
