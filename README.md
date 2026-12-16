# Salome Gogosashvili: portfolio

- **The site:** `index.html`. Hosted on Vercel; also mirrored on GitHub Pages at
  https://s4llyfx.github.io/salome-portfolio/ (GitHub Pages has no admin and always shows the built-in content).
- **Admin page:** `/admin` on the Vercel address. Sign in with the password set as
  `ADMIN_PASSWORD` in Vercel → Project → Settings → Environment Variables.

## What the admin page edits

Everything visible on the site except your name: the top lines (location, profession, intro),
About, Experience, Skills, Programs, Contact, and all projects (add, edit, reorder, delete, upload
covers and videos, or paste a YouTube/Vimeo link). Click **Save changes**; visitors see it within
a minute.

## Where things are stored

- Texts and the project list: one file, `site/content.json`, in your Vercel Blob storage.
  `content.json` in this folder is only the starting point the admin uses before the first save.
- Uploaded covers and videos: Vercel Blob storage, uploaded straight from your browser.
  There is no file-size cap in the code (Vercel allows files up to 5 TB), and files are stored
  exactly as uploaded, with no recompression.
- **Free plan allowance (Vercel Hobby):** 1 GB of storage and 10 GB of streaming per month.
  Vercel does not charge you if you go over; Blob storage pauses until the month resets.
  For more, upgrade the Vercel plan, or use YouTube/Vimeo links for long films.

## Code

- `api/` — small server functions on Vercel: `login`, `content` (read/save), `upload`
  (one-time upload tokens), `media-delete` (removes replaced files).
- `package.json` — the one library they need, `@vercel/blob`.
- Changes made with Claude are committed and pushed to `main` automatically; Vercel and
  GitHub Pages publish each push within about a minute.
