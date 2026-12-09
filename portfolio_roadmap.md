# `ROADMAP.md` — CS Internship Portfolio

## 1. Project Overview & Constraints
* **Goal:** Build a fast, recruiter-ready, single-page developer portfolio showcasing software engineering, full-stack web, and applied AI/desktop projects for Computer Science internship applications.
* **Tech Stack:** Vite + React + TypeScript + Tailwind CSS (deployed as static assets to **GitHub Pages**).
* **Layout Architecture:** Single scrollable page (`index.html` with smooth anchor links) divided into **3 core sections**:
  1. **Hero + Featured Projects (`#projects`):** Top compact intro followed by 3 project showcases (**ReAlign**, **SchoolFix**, **iTapon**), each featuring **2 boxy visual cards on the left** and **technical details on the right**.
  2. **Technical Skills & Background (`#skills-education`):** Categorized tech stack + concise education, thesis/coursework, and org/immersion context.
  3. **Closing Profile & Contact (`#about-contact`):** Formal portrait photo paired with closing bio, downloadable PDF resume, and direct contact/social links.
* **Source Material Paths (for Builder & Reviewers):**
  * `C:\Users\Pololoers\Desktop\New folder\realign` — **ReAlign** (Desktop / Non-Web App)
  * `C:\Users\Pololoers\Desktop\New folder\projman` — **SchoolFix** (Web App)
  * `C:\Users\Pololoers\Desktop\New folder\itapon` — **iTapon** (Web + Applied AI App)

---

## 2. Repository & Folder Structure
```text
<username>.github.io/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions build & deploy to GitHub Pages
├── public/
│   ├── images/
│   │   ├── realign-1.webp      # ReAlign Card 1 (UI / output capture)
│   │   ├── realign-2.webp      # ReAlign Card 2 (Secondary view or architecture diagram)
│   │   ├── schoolfix-1.webp    # SchoolFix Card 1 (Main web UI)
│   │   ├── schoolfix-2.webp    # SchoolFix Card 2 (Workflow / dashboard view)
│   │   ├── itapon-1.webp       # iTapon Card 1 (Main web UI)
│   │   ├── itapon-2.webp       # iTapon Card 2 (Detection / inference output)
│   │   └── profile-formal.webp # Formal portrait for bottom contact section
│   └── resume.pdf              # Direct downloadable resume
├── src/
│   ├── components/
│   │   ├── Navbar.tsx          # Minimal sticky top header with anchor links
│   │   ├── Hero.tsx            # Compact above-the-fold name, role, pitch & CTA links
│   │   ├── ProjectShowcase.tsx # Split-column row: 2 boxy cards (left) + details (right)
│   │   ├── ImageLightbox.tsx   # Click-to-zoom modal for inspecting project cards
│   │   ├── SkillsEducation.tsx # Categorized skills grid + degree/org summary
│   │   └── ContactFooter.tsx   # Bottom formal photo + bio + Resume/GitHub/LinkedIn/Email
│   ├── data/
│   │   └── projects.ts         # Strongly-typed data array for ReAlign, SchoolFix, iTapon
│   ├── types/
│   │   └── portfolio.ts        # TypeScript interfaces for projects, cards, and skills
│   ├── App.tsx                 # Main single-page composition
│   ├── main.tsx                # Entry point
│   └── index.css               # Tailwind directives + smooth scroll rules
├── ROADMAP.md                  # Static architectural blueprint (this file)
├── DESIGN_SPEC.md              # Visual contract (UI/UX Role 1 output)
├── PROGRESS.md                 # Live build tracker (Builder output)
├── REVIEW_NOTES.md             # Prioritized audit log (Review roles output)
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 3. Data Schema Contract (`src/types/portfolio.ts`)
Locking this interface before writing UI components ensures consistent card geometry and copy length across all 3 projects:

```typescript
export interface ProjectCard {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: 'realign' | 'schoolfix' | 'itapon';
  title: string;
  subtitle: string;
  role: string;
  year: string;
  summary: string;              // Max 2 crisp sentences (problem + solution)
  highlights: string[];         // 3–4 concrete engineering bullet points
  techStack: string[];          // 4–7 scannable stack tags
  cards: [ProjectCard, ProjectCard]; // Strictly 2 boxy cards per project
  liveUrl?: string;             // Optional (omitted for desktop-only ReAlign)
  repoUrl: string;
}
```

---

## 4. Sequential AI Role Execution Plan

Execute **one role per session**, passing only the required Markdown files and source folders so each role stays focused:

### Phase 0: Design Contract
* **Role:** `UI/UX Role 1 (Visual Direction & Layout System)`
* **Inputs:** `ROADMAP.md`
* **Deliverable:** `DESIGN_SPEC.md`
* **Tasks:**
  * Define typography scale, neutral dark/light color palette, border treatments, and spacing rhythm.
  * Lock grid proportions for the split-column project layout (`grid-cols-1 lg:grid-cols-12` — 2 boxy `aspect-square` or `aspect-[4/3]` cards on the left, technical specs on the right).
  * Specify boxy frame rules for the bottom formal portrait and hover/focus states for the click-to-zoom lightbox.

### Phase 1: Vertical Slice Skeleton
* **Role:** `Builder Role`
* **Inputs:** `ROADMAP.md`, `DESIGN_SPEC.md`
* **Deliverable:** Working Vite + React + TS + Tailwind app + initial `PROGRESS.md`
* **Tasks:**
  * Initialize project dependencies (`lucide-react` for crisp icons).
  * Build `Navbar.tsx`, `Hero.tsx`, `ProjectShowcase.tsx`, `ImageLightbox.tsx`, `SkillsEducation.tsx`, and `ContactFooter.tsx` using clean placeholder frames (`public/images/*.webp`) so layout alignment is testable immediately.
  * Verify `npm run build` passes with zero TypeScript or bundler errors.

### Phase 2: Real Project Data & Visual Assets
* **Role:** `Builder Role`
* **Inputs:** `ROADMAP.md`, `DESIGN_SPEC.md`, `PROGRESS.md`, plus local project folders (`realign`, `projman`, `itapon`)
* **Deliverable:** Populated `src/data/projects.ts` + updated `PROGRESS.md`
* **Tasks:**
  * Inspect the 3 local project directories (`realign`, `projman`, `itapon`) to extract accurate tech stacks, architecture details, and concrete technical highlights without inventing features.
  * Wire user-provided screenshots (`schoolfix-1/2`, `itapon-1/2`, `realign-1`, `profile-formal`) and generate a clean architecture/workflow visual for `realign-2` if needed.
  * Populate real resume PDF link, GitHub/LinkedIn URLs, skills categories, and education/experience details.

### Phase 3: Responsive & Visual Polish Audit
* **Role:** `UI/UX Role 2 (Responsive & Polish Audit)`
* **Inputs:** `DESIGN_SPEC.md`, `src/components/*`, `src/index.css`
* **Deliverable:** `[P0]` / `[P1]` / `[P2]` findings appended to `REVIEW_NOTES.md`
* **Tasks:**
  * Audit mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) breakpoints—checking that the 2 boxy cards never squash text or overflow horizontally.
  * Verify lightbox keyboard navigation (`Escape` to close, click-outside backdrop), sticky navbar anchor offset (`scroll-mt-20`), and color contrast ratios.

### Phase 4: Code Quality & Deployment Audit
* **Role:** `Code Reviewer Role`
* **Inputs:** Full `src/`, `vite.config.ts`, `.github/workflows/deploy.yml`
* **Deliverable:** Technical findings appended to `REVIEW_NOTES.md`
* **Tasks:**
  * Enforce strict TypeScript types (no `any`), clean component decomposition, and `loading="lazy"` on below-the-fold images.
  * Verify relative asset paths (`import.meta.env.BASE_URL` or `./images/...`) so images and `resume.pdf` load reliably on GitHub Pages.
  * Verify GitHub Actions workflow builds cleanly on push to `main`.

### Phase 5: Recruiter Simulation & Copy Audit
* **Role:** `User-Reviewer Role (Technical Recruiter / Hiring Manager)`
* **Inputs:** Rendered copy in `src/data/projects.ts`, `Hero.tsx`, `SkillsEducation.tsx`, `ContactFooter.tsx`
* **Deliverable:** Content & clarity findings appended to `REVIEW_NOTES.md`
* **Tasks:**
  * Perform a **30-second scan test**: Is the target internship role clear? Are Resume, GitHub, and Live Demo links effortless to find?
  * Perform a **2-minute technical read**: Are the 3–4 bullets per project concrete, authentic to the codebases, and free of buzzword filler?

### Phase 6: Final Fix Pass & Launch
* **Role:** `Builder Role`
* **Inputs:** `REVIEW_NOTES.md`, `PROGRESS.md`
* **Deliverable:** Resolved checklist in `REVIEW_NOTES.md` + final `PROGRESS.md` + production build pushed to GitHub Pages.

---

## 5. Definition of Done
* [ ] Single scrollable page containing all 3 sections (`#projects`, `#skills-education`, `#about-contact`) with working anchor navigation.
* [ ] All 3 projects (**ReAlign**, **SchoolFix**, **iTapon**) display 2 crisp boxy cards on the left and accurate technical details on the right, with working click-to-zoom inspection.
* [ ] Formal portrait renders cleanly at the bottom section alongside working Resume PDF, GitHub, LinkedIn, and Email links.
* [ ] Zero console errors, zero broken image/PDF links, Lighthouse Performance & Accessibility scores $\ge 90$, and live deployment verified on GitHub Pages.