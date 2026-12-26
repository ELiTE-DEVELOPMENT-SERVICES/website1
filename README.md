# Darlington Script — Portfolio Website

Premium portfolio for **Darlington**, owner of **Darlington Script** — professional
FiveM (primary) and RedM development: custom scripts, MLO & maps, UI/NUI,
optimization and complete RP server builds.

- Discord: **darlingtonscript** — https://discord.com/users/930243127812431873
- GitHub: https://github.com/darlingtonscript
- Target repo for this website: **ELiTE-DEVELOPMENT-SERVICES/website1**

## Stack

React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + React Router + Lucide icons.

Pages: Home (`/`), Past Projects (`/projects`), Reviews (`/reviews`),
Services (`/services`), Dev Blog (`/blog`), Terms of Service (`/terms`),
Contact Dev (`/contact`).

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Project structure

```text
darlington-script-portfolio/   ← this folder root = the GitHub repo root
├── index.html                 # title, meta, Open Graph, favicon
├── netlify.toml               # Netlify build + SPA redirect (pre-configured)
├── vercel.json                # Vercel build + SPA rewrite (pre-configured)
├── public/
│   ├── images/
│   │   ├── brand/             # logo.png, banner.png
│   │   ├── projects/          # project screenshots
│   │   ├── gallery/           # gallery images
│   │   ├── fivem/             # FiveM screenshots / UI previews
│   │   └── redm/              # RedM screenshots / UI previews
│   ├── files/                 # downloadable files (PDFs etc.)
│   └── videos/                # optional self-hosted background video
└── src/
    ├── data/site.ts           # ★ edit content here: projects, reviews, blog, links
    ├── components/            # nav, footer, live previews, charts, cards…
    └── pages/                 # Home, Projects, Reviews, Services, Blog, Terms, Contact
```

## Editing content

Almost everything editable lives in **`src/data/site.ts`**:

- **Projects** — add an entry to `projects` (name, description, features, GitHub link).
- **Reviews** — add an entry to `reviews` (author, role, date, quote, Cfx.re link, avatar).
- **Dev Blog** — add an entry to `articles` (title, category, summary, body paragraphs, links).
- **Discord / GitHub / Cfx.re links, hero video** — the `site` object at the top.

### Adding images

1. Drop the image into the right folder, e.g. `public/images/projects/inventory-ui.png`.
2. Reference it as `/images/projects/inventory-ui.png` (no `public/` in the URL).

See `public/images/README.md` for folder details. Keep file names lowercase
with hyphens and compress large screenshots so pages stay fast.

## Deploying: GitHub → Netlify

> **Important — the folder root is the repo root.** Push the *contents* of this
> folder to the repository root, so `package.json`, `index.html` and
> `netlify.toml` sit at the top level of the repo (not inside a subfolder).

### Route A — push everything yourself with git (includes the PNG images)

```bash
cd darlington-script-portfolio
git init
git add .
git commit -m "Darlington Script portfolio website"
git branch -M main
git remote add origin https://github.com/ELiTE-DEVELOPMENT-SERVICES/website1.git
git push -u origin main
```

(If you downloaded the zip, unzip it first and run the commands inside the
unzipped `darlington-script-portfolio` folder. If the repo already has commits,
pull/rebase first or push to a fresh empty repo.)

### Route B — code pushed for you, images uploaded separately (two steps)

Muse's GitHub push route only supports UTF-8 **text** files, so the binary
brand images cannot be pushed that way. If the code was pushed for you:

1. The code (all text files) is already in **ELiTE-DEVELOPMENT-SERVICES/website1**.
2. Upload the two brand images yourself via GitHub's web UI:
   - Open the repo on github.com → **Add file → Upload files**
   - Upload `logo.png` and `banner.png` into the folder **`public/images/brand/`**
     (create the folders in the upload path if they don't exist yet —
     the final paths must be exactly `public/images/brand/logo.png` and
     `public/images/brand/banner.png`)
   - Commit to `main`.

The site is built to degrade gracefully: until those PNGs are uploaded, the
logo falls back to a gradient text wordmark and the hero background falls
back to an animated gradient — no broken-image icons. Once uploaded, the
real logo/banner appear automatically on the next Netlify deploy.

### Connect Netlify

1. Sign in to [Netlify](https://www.netlify.com/) with GitHub.
2. **Add new site → Import an existing project → GitHub** and pick
   **ELiTE-DEVELOPMENT-SERVICES/website1**.
3. Build settings are read from `netlify.toml` automatically:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. **Deploy site.** Netlify gives you a live URL; add a custom domain under
   **Domain settings** whenever you're ready.

From then on, every push to `main` redeploys the site automatically. The SPA
redirect in `netlify.toml` makes direct links like `/reviews` and `/blog`
work on refresh. (`vercel.json` is included too if you ever deploy on Vercel
instead — same build command, output directory `dist`.)

## Notes

- The hero background video streams from a Pexels URL (`site.heroVideo` in
  `src/data/site.ts`) with the banner as poster/fallback; it is hidden
  automatically if it fails to load or the visitor prefers reduced motion.
  See `public/videos/README.md` to self-host instead.
- YouTube showcases are click-to-load (no iframe until clicked) for speed/privacy.
- Review quotes link to their original Cfx.re posts; avatars load from public
  Cfx.re avatar endpoints with an initials fallback.
