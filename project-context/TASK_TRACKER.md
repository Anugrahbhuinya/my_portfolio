# Task Tracker

## Phase 1 — Foundation & Henry Reference Setup
- [x] Inspect empty workspace and verify Node/npm environment
- [x] Initialize React + TypeScript + Vite project
- [x] Configure Tailwind CSS (`tailwind.config.ts`), PostCSS, path aliases (`@/*`), ESLint, and shadcn/ui (`components.json`, `src/lib/utils.ts`)
- [x] Install dependencies (`motion`, `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge`, `tailwindcss-animate`)
- [x] Save reference screenshot to `project-context/references/henry-design.png` (excluded from production `dist/`)
- [x] Install complete original `Henry` component source into `src/components/ui/henry.tsx`
- [x] Configure `Courier Prime` font (`src/assets/courier-prime.css` + Google Fonts link in `index.html`)
- [x] Extract `SKETCH_VIDEO` and `AVATARS` into `public/images/` and create personalized `public/images/anugrah-stamp.svg`

## Phase 2 — Resume Integration & Interactive Navigation
- [x] Create `src/types/portfolio.ts` and `src/data/portfolio.ts` from verified resume PDF
- [x] Build `WorkSection`, `AboutSection`, `StackSection`, `ContactSection`, and `FloatingNav` matching `Henry` editorial paper style
- [x] Wire smooth scrolling (`scrollIntoView`), keyboard shortcuts (`M`, `W`, `S`, `C`), active-section tracking, and `Explore My Work` / `More About Me` links in `src/App.tsx`
- [x] Update `project-context/` documentation files
- [x] Verify TypeScript check, ESLint, production build, and local dev server HTTP responses
