# Technical Architecture

## Core Stack (Verified in `package.json`)
- **Framework:** React `^19.1.0`, React DOM `^19.1.0`
- **Animation:** `motion` (`^15.0.1`, providing `motion/react` `LazyMotion`, `MotionConfig`, `LayoutGroup`, `AnimatePresence`)
- **Language:** TypeScript `~5.8.3`
- **Build Tool:** Vite `^6.3.5` (`@vitejs/plugin-react` `^4.4.1`)
- **Styling:** Tailwind CSS `^3.4.19`, PostCSS `^8.5.34`, Autoprefixer `^10.7.1`, `tailwindcss-animate` `^1.0.7`
- **UI & Utilities:** shadcn/ui (`components.json`), `class-variance-authority` `^0.7.1`, `clsx` `^2.1.1`, `tailwind-merge` `^3.7.3`, `lucide-react` `^1.88.0`
- **Typography:** `Courier Prime` (subsetted WOFF2 400/700 in `src/assets/courier-prime.css` + Google Fonts `<link>` in `index.html`, fallback `Courier New` / `ui-monospace` / `monospace`)
- **Linting:** ESLint `^9.25.0`, `typescript-eslint` `^8.30.1`, `eslint-plugin-react-hooks` `^5.2.0`, `eslint-plugin-react-refresh` `^0.4.19`

## Path Aliases
- `@/*` resolves to `./src/*` (configured in `tsconfig.json`, `tsconfig.app.json`, `vite.config.ts`, and `components.json`).

## Folder Structure
```text
portfolio/
├── public/
│   ├── icons/
│   │   └── favicon.svg
│   ├── images/
│   │   ├── anugrah-stamp.svg
│   │   ├── henry-avatar-1.webp
│   │   ├── henry-avatar-2.webp
│   │   ├── henry-avatar-3.webp
│   │   └── henry-sketch.webm
│   ├── robots.txt
│   └── sitemap.xml
├── project-context/
│   └── references/
│       └── henry-design.png
├── references/
└── src/
    ├── assets/
    │   └── courier-prime.css
    ├── components/
    │   ├── layout/
    │   ├── sections/
    │   └── ui/
    │       └── henry.tsx
    ├── data/
    ├── hooks/
    ├── lib/
    │   └── utils.ts
    ├── types/
    ├── App.tsx
    ├── index.css
    └── main.tsx
```

## Component Installation Notes
- `npx shadcn@latest add "https://21st.dev/r/clevision/henry"` returned HTTP `403 Forbidden` (`Authentication required` from `21st.dev` Clerk auth gate).
- The complete original component source (`src/components/ui/henry.tsx`) and `references/demo.tsx` / `references/henry.tsx` were provided and preserved, with `minHeight["160"] = "40rem"` added to `tailwind.config.ts` so `lg:min-h-160` resolves identically in Tailwind CSS v3.4.
- Original media assets extracted from `references/demo.tsx` into `public/images/`:
  - `public/images/henry-sketch.webm` (`1280x720` VP9 cursor-scrubbed pencil sketch video with construction lines)
  - `public/images/anugrah-stamp.svg` (`768x512` personalized Anugrah red rubber-stamp SVG matching original `henry-stamp.webp` style)
  - `public/images/henry-avatar-1.webp`, `henry-avatar-2.webp`, `henry-avatar-3.webp` (circular avatar stack)
