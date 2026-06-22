# Ankita Das — Data Analyst Portfolio

A premium, animated portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, GSAP-ready setup, Lenis smooth scroll, React Three Fiber, and Lucide icons.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — entrance, scroll-reveal, and hover animations
- **Lenis** — buttery smooth scrolling
- **React Three Fiber** — animated particle field in the Hero section
- **Custom cursor** — magnetic hover state on links/buttons (desktop only)
- **Lucide Icons**

## Project structure

```
src/
  app/
    layout.tsx        # SEO metadata, fonts, smooth scroll + cursor providers
    page.tsx           # Composes all sections
    globals.css        # Theme tokens, glass/gradient/glow utilities
    sitemap.ts
    robots.ts
  components/
    layout/            # Navbar, Footer
    sections/          # Hero, About, Skills, Projects, DashboardShowcase,
                        # ExperienceEducation, Certifications, Achievements, Contact
    three/              # R3F particle field
    cursor/             # Custom cursor
    providers/          # Lenis smooth-scroll provider
    ui/                 # Button, SectionHeading, AnimatedCounter
  data/
    resume.ts           # All resume content (single source of truth)
```

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before deploying

1. **Add your resume PDF** to `public/Ankita_Das_Data_Analyst_Resume.pdf` — the Download Resume buttons link to this exact path.
2. **Update `src/data/resume.ts`** if any project links, GitHub/LinkedIn URLs, or dashboard screenshots need to be filled in (GitHub/demo links are currently `#` placeholders).
3. Swap the placeholder photo circle in the Hero section (`src/components/sections/hero.tsx`) for a real headshot if desired.
4. Replace dashboard "preview" placeholders in `Projects` / `DashboardShowcase` with real exported screenshots (PNG) for stronger visual impact.

## Deploying on GitHub Pages (current setup)

`.github/workflows/deploy.yml` builds a static export (`output: "export"`) and publishes it to GitHub Pages on every push to `main`. It sets two env vars at build time:

- `NEXT_PUBLIC_BASE_PATH=/Ankita-Portfolio` — repo name, since GitHub Pages serves project sites from a subpath
- `NEXT_PUBLIC_SITE_URL=https://ankitakdas50.github.io/Ankita-Portfolio` — used for metadata, sitemap, and robots.txt

One-time setup: in the repo's **Settings → Pages**, set Source to "GitHub Actions". No secrets are required.

Both values live in `src/lib/site.ts` — change them there (and in the workflow env block) if the repo is renamed or moved to a custom domain.

## Deploying on Vercel (alternative)

```bash
npm i -g vercel
vercel
```

Or connect the repo at https://vercel.com/new. Leave `NEXT_PUBLIC_BASE_PATH` unset (Vercel serves from the root), and set `NEXT_PUBLIC_SITE_URL` to your Vercel domain.

## Performance & SEO

- Metadata, Open Graph, Twitter card tags, and Person JSON-LD structured data are set in `src/app/layout.tsx`.
- `sitemap.ts` and `robots.ts` are statically generated (`force-static`, required for static export) and read from the same `src/lib/site.ts` source of truth.
- System font stack (no external font fetch) keeps the static build fast and reliable in CI.
- 3D particle field and custom cursor are client-only and code-split via `dynamic()` import to keep initial JS small.
