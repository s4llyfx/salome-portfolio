// Shared helpers for the admin API. Files starting with "_" are not routes on Vercel.
import { createHash, timingSafeEqual } from 'node:crypto';

function digest(text) {
  return createHash('sha256').update(String(text)).digest();
}

// The admin password is set as ADMIN_PASSWORD in the Vercel project settings.
// The browser sends it URI-encoded in the x-admin-password header (or as an upload's clientPayload).
export function checkPassword(given) {
  const expected = process.env.ADMIN_PASSWORD || '';
  if (!expected || !given) return false;
  let value = String(given);
  try { value = decodeURIComponent(value); } catch (e) { /* use as sent */ }
  return timingSafeEqual(digest(value), digest(expected));
}

export function isAdmin(req) {
  return checkPassword(req.headers['x-admin-password']);
}

export async function readJson(req) {
  const b = req.body;
  if (b && typeof b === 'object' && !Buffer.isBuffer(b)) return b;
  if (typeof b === 'string') return b ? JSON.parse(b) : {};
  if (Buffer.isBuffer(b)) return b.length ? JSON.parse(b.toString('utf8')) : {};
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const text = Buffer.concat(chunks).toString('utf8');
  return text ? JSON.parse(text) : {};
}

export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
