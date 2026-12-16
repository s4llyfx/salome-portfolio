// Removes an uploaded file the admin no longer uses, to free up storage.
import { del } from '@vercel/blob';
import { isAdmin, readJson, wait } from './_auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  if (!isAdmin(req)) { await wait(700); return res.status(401).json({ error: 'That password is not right.' }); }
  let body;
  try { body = await readJson(req); } catch (e) { return res.status(400).json({ error: 'Bad request.' }); }
  const url = body && body.url;
  if (typeof url !== 'string' || !/^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//i.test(url)) {
    return res.status(400).json({ error: 'Only files uploaded through the admin can be removed.' });
  }
  try { await del(url); } catch (e) { return res.status(500).json({ error: 'Could not remove: ' + e.message }); }
  return res.status(200).json({ ok: true });
}
