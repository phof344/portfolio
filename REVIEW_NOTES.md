# REVIEW_NOTES.md

## Phase 3 — Responsive & Visual Polish Audit

**Date:** 2026-12-09  
**Scope:** `DESIGN_SPEC.md` direction, all components, `src/index.css`; checks at 375px, 768px, 1280px; lightbox behavior; sticky nav anchors; Lighthouse accessibility/best-practices/SEO.

### Findings

#### [P0] Project card fallback overlay covered every real image
- The placeholder layer in `ProjectCardThumb` was rendered on top of every project image at all times (it was an always-visible absolute layer), hiding the real ReAlign screenshots and SchoolFix/iTapon mockups.
- **Fixed:** added an image state (`loading | loaded | error`) and only show the fallback until load, or after an error. Verified the overlay is `display: none` after the image loads.

#### [P1] Document title/meta used the wrong name
- `index.html` still referenced `Paul Adriel Santos` while the page content uses `Paul April Hofileña`.
- **Fixed:** updated `<title>` and meta description to the correct name.

#### [P1] Mobile navigation touch targets below 44px
- Hamburger button was 36×36px; mobile nav links were 36px tall.
- **Fixed:** hamburger is now 44×44px; mobile nav links are 44px tall.

#### [P2] JS smooth scrolling ignored reduced-motion preference
- Navbar `scrollIntoView({ behavior: 'smooth' })` ignored `prefers-reduced-motion` even though CSS smooth scroll respected it.
- **Fixed:** `navTo` now uses `auto` when reduced motion is requested.

#### [P2] Accessible-name mismatch on project cards
- Lighthouse `label-content-name-mismatch`: visible thumbnail text ("View", caption) was not included in the button's accessible name because of an overriding `aria-label` and decorative image alt.
- **Fixed:** removed the overriding `aria-label`, made the thumbnail image decorative (`alt=""`), and let the visible caption + "View" label provide the accessible name. Lighthouse now reports **0** failing audits.

#### [P2] Missing `robots.txt`
- SEO audit reported an invalid/missing `robots.txt`.
- **Fixed:** added `public/robots.txt` (`User-agent: * / Allow: /`).

#### [P2] Fallback text said “Image placeholder” while loading
- Loading and error states shared misleading copy.
- **Fixed:** fallback now shows “Loading image…” / “Image unavailable”.

### Verification

- **No horizontal overflow** at 375px (clientWidth 360 / scrollWidth 360), 768px, and 1280px.
- **Cards stay 2-up and 4:3** at all breakpoints: 154×115.5 (375px), 344.5×258.4 (768px), 254×190.5 (1280px). Captions remain single-line; no squashed text.
- **Desktop layout** uses the locked 12-column project grid at 1280px.
- **Sticky nav anchor offset:** `#projects` lands at `80px` from the viewport top (`h-16` header + `scroll-mt-20`).
- **Lightbox:** opening moves focus to the close button; body scroll locks; `Escape` closes and restores focus to the triggering card; click-outside closes.
- **Lighthouse (local dev):** Accessibility **1.00**, Best Practices **1.00**, SEO **1.00**, 0 failing audits after fixes.
- **Build:** `npm run build` passes (`tsc -b` + `vite build`).

### Remaining (not blocking Phase 3)
- **P2 — Real screenshots:** SchoolFix/iTapon currently use generated mockups. Real screenshots would be stronger for recruiter credibility.
- **P2 — Asset/name cleanup:** `public/icons.svg` is a leftover Vite template asset; can be removed in the Phase 4 cleanup.
- **Phase 4/5 audits** (code quality/deploy, recruiter copy) were not run at this point.

---

## Phase 4 — Code Quality & Deployment Audit

**Date:** 2026-12-09  
**Scope:** full `src/`, `vite.config.ts`, `tsconfig*.json`, `.github/workflows/deploy.yml`, and the production build served under a simulated GitHub Pages subpath.

### Findings

#### [P1] TypeScript `strict` mode was not enabled
- `tsconfig.app.json` / `tsconfig.node.json` had `noUnusedLocals` etc. but omitted `strict`, which the roadmap requires ("strict TypeScript types, no `any`").
- **Fixed:** added `"strict": true`, `"forceConsistentCasingInFileNames": true`, `"noImplicitOverride": true` to both configs. `tsc -b` and the full build still pass. Grep confirms **no `any`** anywhere in `src/`.

#### [P1] GitHub Pages asset paths — verified (not just assumed)
- `asset()` resolves paths via `import.meta.env.BASE_URL`; with `base: './'` the production bundle emits `./images/*.webp` and `./resume.pdf` (confirmed by inspecting the minified bundle: `var xe=e=>\`./${e}\``).
- **Verified end-to-end** by serving `dist/` under a simulated project subpath (`http://127.0.0.1:8099/repo/`): all 7 images load (`naturalWidth > 0`) and `resume.pdf` returns **200 `application/pdf`**. `dist/index.html` references `./assets/...` and `./favicon.svg`.

#### [P2] Lint warning — impure `new Date()` during render
- `oxlint` flagged `ContactFooter` calling `new Date()` inside the render path.
- **Fixed:** the copyright year is computed once at module scope (`const currentYear = new Date().getFullYear()`).

#### [P2] Leftover Vite template asset
- `public/icons.svg` (template bluesky/other icons) was unused and unreferenced.
- **Fixed:** removed.

### Deployment verification

- **Workflow** (`.github/workflows/deploy.yml`): triggers on push to `main` + `workflow_dispatch`; Node 20, `npm ci`, `npm run build`, `configure-pages` → `upload-pages-artifact` (`./dist`) → `deploy-pages`; correct `pages: write` / `id-token: write` permissions and `github-pages` environment.
- **CI install:** `npm ci --dry-run` succeeds → `package-lock.json` is in sync; the CI install step will work.
- **Build:** `npm run build` passes (`tsc -b` + `vite build`). Output: ~0.72 kB HTML, 31.4 kB CSS (6.2 kB gzip), 255.7 kB JS (78.2 kB gzip).
- **Images:** `loading="lazy"` on all below-the-fold images (2nd/3rd project cards + portrait); first project cards eager as intended.
- **Production Lighthouse** (built output at `/repo/`): Accessibility **1.00**, Best Practices **1.00**, SEO **1.00**, **0** failing audits; browser console clean (0 messages). Note: the in-app auditor does not compute a Performance category.

### Remaining for Phase 5/6
- Real GitHub push + enabling Pages requires creating the remote repository (not yet done; `gh` is currently authenticated as `alchemistUser`, but the site/deploy target is `phof344`).
- Real SchoolFix/iTapon screenshots and the iTapon live-demo URL.
- Recruiter copy audit (Phase 5).

---

## Phase 5 — Recruiter Simulation & Copy Audit

**Date:** 2026-12-09  
**Scope:** `src/data/projects.ts`, `src/components/Hero.tsx`, `src/components/SkillsEducation.tsx`, `src/components/ContactFooter.tsx` (rendered copy + link placement).

### 30-second scan test

**Passes:**
- Target role is immediately clear: “Computer Science Student / Aspiring Software Engineer” + “Open to internship opportunities” badge in the hero.
- Primary actions are visible above the fold: **View Projects**, **Resume (PDF)**, GitHub, LinkedIn, Email.
- Bottom contact repeats the essentials (Download Resume, Email Me, GitHub, LinkedIn, email address) — easy to find at the end.
- Project names/subtitles communicate domain quickly (desktop AI posture companion, campus maintenance platform, AI waste classification).

**Findings:**
- **[P1] Deploy identity mismatch (operational).** Site links point to `github.com/phof344`, but the local `gh` session is authenticated as `alchemistUser`. Deploying from this session would publish under the wrong account unless re-authenticated as `phof344`.
- **[P2] iTapon has no live demo link.** ReAlign correctly shows “Desktop app (no live web demo)”; SchoolFix has a live demo; iTapon shows source only. This is honest, but a demo link (or a short “local demo / demo video” note) would improve the 30-second scan.

### 2-minute technical read

**Passes:**
- Project summaries are mostly concrete (problem + solution, 2 sentences each).
- Stacks are plausible and specific (Tauri/Rust/React/TS/MediaPipe/Supabase; Next.js/Supabase/Postgres; Next.js/ONNX/YOLO).
- Highlights include real implementation signals: role-based workflows, ticket lifecycle, Supabase Auth/Postgres/Storage + migrations/RLS-style rules, on-device posture monitoring, monorepo/CI/testing tooling.

**Findings:**
- **[P1] Project copy conflicts with user instruction.** The user asked for no project copy (directories were provided for visual-element context). The current `src/data/projects.ts` copy was drafted from local READMEs/manifests and should be treated as **review-required draft**, not final voice. Recommend: user rewrites/approves each summary + bullet.
- **[P2] Some bullets are resume-generic.** “Worked in a monorepo structure…” / “Structured the project as a monorepo…” / “Added testing and quality tooling…” are true-ish but low-signal. Stronger bullets would name the specific behavior or constraint (e.g., what CI checked, what the camera/ONNX flow does on-device, what “database-side rules” protect).
- **[P2] Skill claim needs confirmation: `OpenCV/MediaPipe`.** ReAlign’s inspected materials clearly use MediaPipe; OpenCV is not confirmed by the portfolio data source. Consider listing only confirmed tools or splitting into “MediaPipe (ReAlign)”.
- **[P2] “REST APIs” / “Node.js” are generic tags.** Keep only if the user is comfortable being interviewed on them; otherwise prefer the stack actually evidenced by the three showcased projects.
- **[P2] Education detail is broad.** “Relevant coursework…” is acceptable but generic; adding 2-3 concrete course names (only if accurate) would read stronger.
- **[P3] Minor copy polish opportunities.** “Built…” starts 6 bullets; varying verbs (“Implemented/Designed/Integrated”) is already partially done but can go further. The About section is clear but safe; a specific “what I’m looking for” (frontend/full-stack/mobile/AI-adjacent) could sharpen recruiter fit.

### Recommended before launch
1. User reviews/rewrites project summaries and highlights in `src/data/projects.ts` (highest-value edit).
2. Confirm or trim skill tags to only interview-safe, project-evidenced items.
3. Add iTapon demo/video link if available; otherwise keep source-only.
4. Deploy from the `phof344` GitHub account (not `alchemistUser`) and enable Pages → GitHub Actions.
