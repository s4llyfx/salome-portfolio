import { isAdmin, wait } from './_auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  if (!process.env.ADMIN_PASSWORD) {
    return res.status(500).json({ error: 'No admin password is set yet. Add ADMIN_PASSWORD in the Vercel project settings.' });
  }
  if (isAdmin(req)) return res.status(200).json({ ok: true });
  await wait(700); // slows down password guessing
  return res.status(401).json({ error: 'That password is not right.' });
}
