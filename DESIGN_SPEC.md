# DESIGN_SPEC.md — CS Internship Portfolio

## 1. Visual Direction

**Tone:** clean, professional, recruiter-ready. The portfolio should feel like a capable CS student who builds real systems—not a flashy agency site.

**Principles**
- Clarity over decoration: content and project evidence come first.
- Neutral base + one accent color for actions/labels.
- Boxy, structured cards with visible borders and consistent aspect ratios.
- Plenty of whitespace; no heavy gradients, glassmorphism, or decorative animation.
- Light mode is the primary/default presentation. Dark mode tokens are defined for future support but not required for v1.

**Implementation note (current):** Phase 1 skeleton uses Tailwind defaults + a slate/sky palette. This spec formalizes that direction.

---

## 2. Typography

**Font stack (system, fast-loading):**
- Sans: `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
- Mono (optional, for small code/tech labels only): `ui-monospace, SFMono-Regular, Consolas, monospace`

**Type scale (desktop / mobile)**
| Token | Mobile | Desktop | Weight / Tracking | Use |
|---|---:|---:|---|---|
| `eyebrow` | 12px | 12px | 600 / 0.18em uppercase | Section labels ("SELECTED WORK") |
| `body-sm` | 14px | 14px | 400–500 / normal | Metadata, captions, helper text |
| `body` | 16px | 16px | 400 / normal | Main paragraph copy |
| `body-lg` | 16px | 18px | 400 / normal | Hero tagline / section intro |
| `h3` | 24px | 30px | 600 / tight | Project title |
| `h2` | 30px | 36px | 600 / tight | Section headings |
| `h1` | 36px | 60px | 600 / tight | Hero name |

**Rules**
- Line height: headings `1.1–1.2`; body `1.7` (leading-7/8).
- Max reading width: `max-w-2xl` for paragraphs/intros.
- Keep copy scannable: short paragraphs, bullet highlights, tag chips.
- No all-caps for body text; uppercase only for small eyebrow labels.

---

## 3. Color & Surfaces (Neutral + Accent)

### Light palette (primary, v1)
| Token | Value | Use |
|---|---|---|
| `bg` | `#FFFFFF` (`white`) | Page background |
| `bg-muted` | `#F8FAFC` / `slate-50` | Alternate sections / subtle panels |
| `surface` | `#FFFFFF` | Cards, nav, panels |
| `surface-alt` | `#F1F5F9` (`slate-100`) | Image placeholder/backing |
| `border` | `#E2E8F0` (`slate-200`) | Default borders/dividers |
| `border-strong` | `#CBD5E1` (`slate-300`) | Hover/focus-visible border |
| `text` | `#0F172A` (`slate-950/900`) | Primary text/headings |
| `text-muted` | `#475569` (`slate-600`) | Body copy |
| `text-subtle` | `#64748B` (`slate-500`) | Metadata/captions |
| `accent` | `#0369A1` / `sky-700` | Eyebrows, links/accents |
| `accent-soft-bg` | `#F0F9FF` (`sky-50`) | Accent badge background |
| `accent-soft-border` | `#BAE6FD` (`sky-200`) | Accent badge border |
| `primary-btn` | `#0F172A` (`slate-900`) | Primary CTA background |
| `primary-btn-hover` | `#1E293B` (`slate-800`) | Primary CTA hover |
| `focus-ring` | `#0F172A` (`slate-900`) | Focus ring (with offset) |

### Dark palette (defined, optional future)
| Token | Value |
|---|---|
| `bg` | `#0B1220` |
| `bg-muted` | `#111827` |
| `surface` | `#0F172A` |
| `border` | `#334155` |
| `text` | `#F8FAFC` |
| `text-muted` | `#CBD5E1` |
| `accent` | `#38BDF8` |

**Rules**
- Keep accent usage restrained (labels, key links, small highlights).
- Do not rely on color alone for meaning; pair with text/icons.
- Maintain WCAG AA contrast for text (normal text >= 4.5:1, large text >= 3:1).

---

## 4. Spacing & Layout Rhythm

**Container**
- Max width: `max-w-6xl` (72rem).
- Horizontal padding: `px-5 sm:px-6 lg:px-8`.
- Section vertical padding: `py-16 sm:py-20` (hero slightly larger top padding for fixed nav).

**Spacing scale (Tailwind rhythm)**
- Micro: `2 / 3` (8–12px) for icon/text gaps.
- Component: `4 / 5 / 6` (16–24px) for card padding, stacks.
- Section: `10 / 12 / 16` (40–64px) for major blocks.
- Project-to-project separation: `space-y-14/16` + top border + `pt-10/12`.

**Border/radius system ("boxy but friendly")**
- Default radius: `rounded-md` (6px) for buttons/tags; `rounded-lg` (8px) for cards/images; `rounded-xl` (12px) for larger panels; `rounded-2xl` only for portrait frame.
- Borders: `1px` solid `border` on cards, inputs/panels, image frames.
- Shadows: small (`shadow-sm`) at rest; `shadow-md` only on hover/elevated overlays. No heavy shadows.

---

## 5. Project Showcase Layout (Locked)

Each project is one row: **visual cards left, technical details right**.

**Grid**
- Container: `grid gap-8 lg:grid-cols-12 lg:gap-10`.
- Left (visuals): `lg:col-span-6`.
- Right (details): `lg:col-span-6`.
- Mobile (`<lg`): single column, cards stack above details.

**Project cards (left side) — locked**
- Layout: `grid grid-cols-2 gap-3 sm:gap-4` (always 2 cards side-by-side).
- Card aspect ratio: `aspect-[4/3]` (boxy landscape). (Allowed alternative: `aspect-square` if screenshots are square; default to `4/3` for desktop/web UI captures.)
- Card frame:
  - `rounded-lg border border-slate-200 bg-slate-100 shadow-sm overflow-hidden`
  - Image: `object-cover w-full h-full` (fills the boxy frame; click-to-zoom provides full detail)
  - Caption bar: bottom strip with `text-xs`, border-top, white background.
- Minimum behavior: cards must never squash text or overflow horizontally at 375px (2 columns remain, with tight gap).

**Project details (right side)**
- Order: year/role meta -> title (`h3`) -> subtitle (accent) -> summary (max 2 sentences) -> 3–4 bullet highlights -> stack tags -> action links.
- Highlights: small dot marker, `text-sm leading-6`, max 4 bullets.
- Stack tags: compact bordered chips (`rounded-md`, `text-xs`).
- Actions: primary filled button for Live Demo (if present), secondary outlined for Source Code, muted badge for "Desktop app (no live web demo)".

**Content constraints (from roadmap schema)**
- 3 projects: ReAlign, SchoolFix, iTapon.
- Exactly 2 cards per project.
- Summary max 2 crisp sentences; 3–4 highlights; 4–7 stack tags.

---

## 6. Formal Portrait Frame (Locked)

Bottom `#about-contact` section uses a split layout:
- Left: `lg:col-span-5` bio/contact/actions.
- Right: `lg:col-span-7` portrait card, max width constrained (`max-w-md`, right-aligned on desktop).

**Portrait frame rules**
- Outer frame: `overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm` (boxy portrait with softened corners).
- Image area: `aspect-[4/5]` (formal portrait ratio), `object-cover`, `w-full h-full`.
- No decorative overlays/filters; image should read as a real professional photo.
- Below image: simple name/role caption with a top divider (no heavy card chrome).
- Fallback: neutral slate background remains visible if image fails to load.

---

## 7. Lightbox & Interaction States

### Project card hover/focus
- Rest: border `slate-200`, `shadow-sm`, no transform.
- Hover (pointer): slight lift (`-translate-y-0.5` or equivalent), border `slate-300`, `shadow-md`, image subtle scale (`scale-[1.02]`), faint overlay (`bg-slate-950/5`).
- Focus-visible (keyboard): `ring-2 ring-slate-900 ring-offset-2` (must be clearly visible). No reliance on hover-only cues.
- Active: returns to rest (no dramatic press animation).

### Lightbox (click-to-zoom)
- Trigger: clicking a project card opens the selected image in a modal.
- Overlay: `bg-slate-950/80`, centered content, `max-w-6xl`, padded.
- Content: image in `max-h-[78vh] object-contain` on dark surface; caption + close button visible above image.
- Close affordances: close (X) button, click outside image/content, `Escape` key.
- Accessibility: `role="dialog"`, `aria-modal="true"`, label from image alt/caption; focus moves to close button on open; focus returns to triggering card on close; body scroll locked while open.
- Motion: simple opacity/visibility (no flashy zoom animation required).

### Links/buttons
- Primary button: slate-900 bg, white text, hover slate-800, focus ring.
- Secondary button: white bg, slate-300 border, hover slate-50/border-slate-400.
- Text links: slate-600/700 -> slate-900 on hover; underline not required if color/position is clear, but focus ring required.

---

## 8. Responsive Behavior

| Breakpoint | Behavior |
|---|---|
| Mobile (`<640`, incl. 375px) | Single-column layout. Hero stacks. Project cards remain 2-up grid but compact; details below. Nav collapses to menu. No horizontal overflow. |
| Tablet (`768px`) | Wider padding, 2-column card grid preserved, section spacing increases. |
| Desktop (`>=1024px`, incl. 1280px+) | 12-column split layouts active (6/6 projects, 5/7 skills-education/about-contact). Hero quick-links card aligns right. |

**Rules**
- Test at 375px, 768px, 1280px.
- Images use `loading="lazy"` below the fold; first project cards may load eagerly.
- Use `scroll-mt-20` / anchor offset for sticky navbar.
- Respect `prefers-reduced-motion`: disable smooth-scroll/transform-heavy motion.

---

## 9. Accessibility & Implementation Notes

- Semantic landmarks: `header/nav`, `main`, `section`, `article`, `footer`.
- One `h1` (hero name); section `h2`s; project `h3`s.
- Visible keyboard focus on all interactive controls.
- Buttons/links have accessible names; icon-only buttons include `aria-label`.
- Images require meaningful `alt`; decorative icons `aria-hidden="true"`.
- Lightbox supports keyboard close and restores focus.
- External links use `rel="noreferrer noopener"` with `target="_blank"`.
- Keep Lighthouse Accessibility/Performance >= 90 (Phase 5 goal).
