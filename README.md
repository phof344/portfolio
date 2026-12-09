# Paul April Hofileña — CS Internship Portfolio

Single-page developer portfolio (Vite + React + TypeScript + Tailwind CSS) with three project showcases, skills/education, and a contact section. Built to deploy as static assets on **GitHub Pages**.

## Sections

- `#projects` — ReAlign, SchoolFix, iTapon (2 visual cards + technical details each)
- `#skills-education` — categorized skills + education/context
- `#about-contact` — bio, portrait, resume, GitHub/LinkedIn/email

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build & preview

```bash
npm run build    # tsc -b && vite build -> dist/
npm run preview  # serve the production build locally
npm run lint     # oxlint
```

## Deploy to GitHub Pages

1. Create a repository and push this project to the `main` branch.
2. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` (install → build → upload → deploy).

Vite uses `base: './'`, so asset URLs are relative (`./images/...`, `./resume.pdf`). This works on both user pages (`username.github.io`) and project pages (`username.github.io/<repo>/`) without config changes.

## Project structure

```
.github/workflows/deploy.yml   # GitHub Pages CI/CD
public/images/*.webp           # project visuals + portrait
public/resume.pdf              # downloadable resume
public/robots.txt              # crawler rules
src/components/                # Navbar, Hero, ProjectShowcase, ImageLightbox, ...
src/data/projects.ts           # profile, projects, skills, education content
src/types/portfolio.ts         # typed data contracts
```

## Notes

- SchoolFix/iTapon visuals are generated feature-based mockups; ReAlign uses real screenshots.
- Placeholder follow-ups: real SchoolFix/iTapon screenshots and an iTapon live-demo URL.
- See `DESIGN_SPEC.md`, `REVIEW_NOTES.md`, and `PROGRESS.md` for the design contract and audit history.
