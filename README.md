# Mandjou Dama — Personal Portfolio

A modern and responsive developer portfolio built with **Next.js**, **Keystatic** and **SCSS**.
It showcases my work, projects, and skills across mobile and web development.

## 🚀 Features
- ⚡ Fast, responsive UI with SCSS
- 🧠 Projects and pages edited with Keystatic (files in `content/`, admin at `/keystatic`)
- 🎧 "Now playing" card fed by Supabase
- 🌙 Smooth animations and minimalist design
- 🔎 SEO-ready and accessible
- 📱 Mobile-first layout

## 🛠️ Tech Stack
- **Frontend:** Next.js, TypeScript, SCSS Modules, GSAP
- **Content:** Keystatic (Markdoc files in the repo)
- **Data:** Supabase (now playing, CV)
- **Deployment:** Docker on an Oracle VPS, with Dokploy
- **Design:** Figma

[**Link to it**](https://www.mandjoudama.com)

## Screenshots

![01](https://github.com/user-attachments/assets/cc6012f5-a987-444e-9729-c95c8eadf09f)

## Development

```bash
git clone https://github.com/mandjou-dama/mandjoudama-v2.git
cd mandjoudama-v2
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Copy `.env.example` to `.env.local` and fill it in first.

## Deploy

The site runs as a Docker container on the Oracle VPS, managed by Dokploy, which rebuilds it on every push to `main` (Keystatic's commits included).

- **Dokploy app:** GitHub provider, branch `main`, build path `/`, build type Dockerfile.
- **Build arguments** (written into the JavaScript at build time): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.
- **Environment** (read at runtime): `SUPABASE_SERVICE_ROLE_KEY`, `NOW_PLAYING_TOKEN`, `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`.
- **Domains:** `www.mandjoudama.com` and `mandjoudama.com`, port 3000, HTTPS with Let's Encrypt. The app sends the bare domain to `www`.

To try the image locally:

```bash
docker build -t mandjoudama --build-arg NEXT_PUBLIC_SUPABASE_URL=… --build-arg NEXT_PUBLIC_SUPABASE_ANON_KEY=… .
docker run --rm -p 3000:3000 --env-file .env.docker mandjoudama
```

`.env.docker` (git-ignored, like every `.env.*`) holds the runtime variables above, one `KEY=value` per line and without quotes: Docker keeps quotes as part of the value.
