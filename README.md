# Ankush Patel — Official Personal Portfolio

Official portfolio website for **Ankush Patel** (Law Student | Legal Intern | Youth Representative), built with Next.js (App Router), TypeScript, Tailwind CSS, and Lucide Icons.

## Easy Content & Photo Editing

All personal details, profile photo settings, social media URLs, gallery items, and SEO metadata are centralized in a single file:

- `src/config/portfolio.ts`

### How to Replace Your Profile & Gallery Photos

1. Copy your real photographs into `public/images/` (e.g., `public/images/profile.jpg`, `public/images/yuva-sansad-1.jpg`).
2. Open `src/config/portfolio.ts`.
3. Update `personal.profilePhoto.src` to `"/images/profile.jpg"` and set `isPlaceholder: false`.
4. Update any entry in `yuvaSansad.galleryPlaceholders` or `gallery.items` with your image filename, title, description, and date, and set `isPlaceholder: false`.

### How to Set Your Live Canonical Domain for SEO

Update `seo.siteUrl` in `src/config/portfolio.ts` (or set the `NEXT_PUBLIC_SITE_URL` environment variable in production, e.g. `https://ankushpatel.in`). Both `/sitemap.xml` and `/robots.txt` automatically use this domain.

## Running Locally

```bash
npm install
npm run dev
```

For production build and start:

```bash
npm run build
npm start
```

## Deployment Instructions (Vercel — Recommended)

1. Push this project folder to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your repository (Vercel automatically detects Next.js).
4. Add environment variable `NEXT_PUBLIC_SITE_URL` set to your custom domain (e.g. `https://ankushpatel.in`).
5. Click **Deploy**, connect your custom domain in **Project Settings → Domains**, and submit `https://yourdomain.com/sitemap.xml` in Google Search Console.
