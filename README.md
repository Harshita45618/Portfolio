# K Harshita — Portfolio Website

Personal developer portfolio for **K Harshita** (B.Tech CSE student at Lovely Professional University, CGPA 9.32), built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Single Typed Content File**: All portfolio facts, projects, skills, certificates, education, and config flags live in [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Dark-First Theme with Light Mode Toggle**: Inline pre-paint script in [`src/app/layout.tsx`](src/app/layout.tsx) prevents theme flash and respects `prefers-color-scheme` while persisting user preference.
- **Project Case Studies**: Dedicated SSG pages at `/projects/[slug]` with Problem, What I Built, Tech Stack, Key Features, screenshot slots, and a custom SVG/responsive system architecture diagram for **NOVA AI**.
- **Accessible & Responsive**: Semantic HTML landmarks, keyboard-navigable mobile menu, `MotionConfig reducedMotion="user"`, mobile-safe copy-to-clipboard email, and a pre-filled `mailto:` contact form.
- **SEO Ready**: Dynamic `sitemap.xml`, `robots.txt`, Open Graph / Twitter metadata, SVG favicon, and JSON-LD `Person` schema reading from `NEXT_PUBLIC_SITE_URL`.

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run locally**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

3. **Lint and build for production**
   ```bash
   npm run lint
   npm run build
   npm run start
   ```

## Environment Variables

Set `NEXT_PUBLIC_SITE_URL` in production (e.g., on Vercel) so canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt`, and JSON-LD point to your live domain:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

If unset, it falls back to `https://kharshita-portfolio.vercel.app`.

## Customizing Content

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) without touching any UI components:

- **Optional Phone Number**: `config.showPhone` is `false` by default; set to `true` to display `+91-7991136067` in the Contact section.
- **Project Links (`TODO`)**: Fill in `githubUrl` and `demoUrl` for each project. Buttons remain hidden automatically while a URL is empty.
- **Project Screenshots (`TODO`)**: Place PNG/WebP screenshots inside `public/images/projects/` and set each project's `screenshot` field (for example, `"/images/projects/nova-ai.png"`).
- **Resume PDF**: Replace `public/Harshita_CV.pdf` whenever you update your CV.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add `NEXT_PUBLIC_SITE_URL` under **Project Settings -> Environment Variables** (matching your Vercel production URL).
4. Click **Deploy** — Next.js builds `/` and `/projects/[slug]` as static SSG pages automatically.
