# wtchoutmusic.com

The site is plain files in `public/` (`index.html`, `site.js`, `style.css`), served by Next.js, which also runs the booking and newsletter endpoints in `src/app/api`.

- Songs: the list at the top of `public/site.js`, covers in `public/covers/<slug>.jpg`.
- A new song also needs a small share page `public/<slug>.html` (copy an existing one) and its slug in `next.config.ts` and `public/sitemap.xml`.
- `main` goes straight to wtchoutmusic.com through Vercel.
