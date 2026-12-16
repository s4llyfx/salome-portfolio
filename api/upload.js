// Gives the admin page a one-time token so the browser can upload a file straight to Vercel Blob.
// The file itself never passes through this function, so there is no request-size limit here.
import { handleUpload } from '@vercel/blob/client';
import { isAdmin, checkPassword, readJson, wait } from './_auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  let body;
  try { body = await readJson(req); } catch (e) { return res.status(400).json({ error: 'Bad request.' }); }

  if (body && body.type === 'blob.generate-client-token') {
    const fromPayload = body.payload && body.payload.clientPayload;
    if (!isAdmin(req) && !checkPassword(fromPayload)) {
      await wait(700);
      return res.status(401).json({ error: 'That password is not right.' });
    }
  }

  try {
    const json = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async () => ({
        allowedContentTypes: ['image/*', 'video/*'],
        addRandomSuffix: true,
        cacheControlMaxAge: 31536000,
      }),
      onUploadCompleted: async () => {},
    });
    return res.status(200).json(json);
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
}
