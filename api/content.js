// GET: the site's saved content (texts + projects). POST (admin): save new content.
import { put, head } from '@vercel/blob';
import { isAdmin, readJson, wait } from './_auth.js';

const PATHNAME = 'site/content.json';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const fresh = 'fresh' in (req.query || {});
    // Visitors get a copy cached at Vercel's edge for a minute; the admin page asks for a fresh one.
    res.setHeader('Cache-Control', fresh ? 'no-store' : 'public, s-maxage=60, stale-while-revalidate=600');
    try {
      const meta = await head(PATHNAME);
      const r = await fetch(meta.url + '?v=' + new Date(meta.uploadedAt).getTime(), { cache: 'no-store' });
      if (!r.ok) return res.status(204).end();
      return res.status(200).json(await r.json());
    } catch (e) {
      return res.status(204).end(); // nothing saved yet: the site uses its built-in content
    }
  }

  if (req.method === 'POST') {
    res.setHeader('Cache-Control', 'no-store');
    if (!isAdmin(req)) { await wait(700); return res.status(401).json({ error: 'That password is not right.' }); }
    let data;
    try { data = await readJson(req); } catch (e) { return res.status(400).json({ error: 'The content could not be read.' }); }
    if (!data || typeof data !== 'object' || !Array.isArray(data.projects)) {
      return res.status(400).json({ error: 'The content is missing its projects list.' });
    }
    data.updatedAt = new Date().toISOString();
    try {
      await put(PATHNAME, JSON.stringify(data), {
        access: 'public',
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: 'application/json',
        cacheControlMaxAge: 60,
      });
    } catch (e) {
      return res.status(500).json({ error: 'Saving failed: ' + e.message });
    }
    return res.status(200).json({ ok: true, updatedAt: data.updatedAt });
  }

  return res.status(405).json({ error: 'Use GET or POST.' });
}
