# Salome Gogosashvili: portfolio

One file, `index.html`. No build step. Double-click it to open it in a browser.

The page has four parts: your name, **Work** (filterable by Instagram, AI creation, UGC,
Freestyle), **About** (your experience, skills and programs) and **Contact**. There is no
booking or form; it is for viewing only.

The previous saber version is kept in `versions/index-v1-sabers.html`.

## Adding your projects

1. Make a folder called `works` next to `index.html` and put your files in it.
   Covers work best at 4:5 (1080x1350). Videos should be short, muted-friendly MP4s.
2. Open `index.html`, search for `YOUR PROJECTS`, and edit the list under it. Each project:

```js
{cat:"ugc", title:"Hair care routine ad", year:"2025", format:"9:16 video",
 role:"On camera, shoot, edit", tools:"CapCut",
 img:"works/haircare.jpg", video:"works/haircare.mp4",
 text:"What you did, how you made it and what came out of it."},
```

- `cat` must be one of `instagram`, `ai`, `ugc`, `freestyle`
- `img` is the cover. `video` is optional: it plays when someone's mouse is on the project
  and plays with sound controls when they open it.
- Delete `example:true` (and the example projects) once your real work is in.

Every project shows in black and white and turns colour, grows slightly and glows as the
mouse comes near. On phones it turns colour as it passes the middle of the screen.

## Details to confirm

These markers are hidden right now. To see them, change `<html lang="en">` at the top of
`index.html` to `<html lang="en" class="todo">`. Anything that then shows an
**amber dotted underline** is a guess or a placeholder: your city, the second
About paragraph (write your experience there), the Skills and Programs lists, your email,
Instagram, WhatsApp and Telegram. When one is right, delete its `data-confirm` attribute and the
underline goes away. Search the file for `data-confirm` to find them all.

## Putting it on a domain

1. Buy the domain (Porkbun, Namecheap or Cloudflare, roughly $10-15 a year for a `.com`).
2. Make a free account on **Netlify** or **Cloudflare Pages** and drag this folder onto the
   dashboard (include the `works` folder; leave out `versions` if you like).
3. Before uploading, find the comment near the top of `index.html` that starts with
   "When the domain is live", put your domain in the two lines inside it and take them out of
   the comment. Add a `share.jpg` (1200x630) next to `index.html`: that is the picture people
   see when you send the link in Instagram DMs or WhatsApp.
4. In the host's dashboard add your domain, then paste the DNS records it gives you into your
   registrar. HTTPS is automatic.

Hosting a site like this is free on both; the domain is the only yearly cost.

Large video files make the site slow. Keep each clip under about 10 MB, or host long videos on
YouTube or Vimeo and use a short preview clip here.
