# AGENTS.md

Guidelines for AI coding agents working in the **kryvex-client** repository.

## Project Overview

- **Framework**: React 19 + Vite 7 (`@vitejs/plugin-react-swc`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **State & Data**: Redux Toolkit + `redux-persist`, `@tanstack/react-query`, `axios`, `socket.io-client`
- **Routing**: `react-router-dom` v7
- **Forms & Validation**: `formik` + `yup`
- **Web3**: `wagmi`, `viem`, `@web3modal/wagmi`
- **UI & Animation**: `@headlessui/react`, `framer-motion` / `motion`, `gsap`, `lenis`, `three`, `ogl`, `recharts`, `lucide-react`, `@heroicons/react`, `react-icons`

## Commands

- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle
- `npm run lint` — Run ESLint across the project
- `npm run preview` — Preview production build locally

## Directory Structure (`src/`)

- `app/` — Application entry, router, and top-level setup
- `assets/` — Static assets (images, media, etc.)
- `components/` — Reusable UI components
- `constant/` — Application constants
- `features/` — Feature-specific modules
- `hooks/` — Custom React hooks
- `public/` — Public-facing views/pages
- `redux/` — Redux store, slices, and persistence configuration
- `services/` — API clients and external service integrations
- `styles/` — Global styles and Tailwind configuration
- `utils/` — Helper and utility functions
- `baseurl.js` — Base API URL configuration

## Conventions & Rules

- **Folders**: Use lowercase kebab-case (for example, `home-sections/` and `error-pages/`).
- **Component files**: Use PascalCase and match the default-exported component name (for example, `UserProfile.jsx`).
- **Non-component files**: Use camelCase (for example, `useUserProfile.js`, `userSlice.js`, and `formatDate.js`). Prefix custom React hooks with `use`.
- **Functions**: Use camelCase with descriptive verb-led names (for example, `fetchUserData` or `handleSubmit`). React component functions use PascalCase; custom hook functions use the `use` prefix and camelCase (for example, `useUserData`).
- **Extensions**: Use `.jsx` for files containing JSX and `.js` for JavaScript files without JSX.
- **Scope of changes**: Only make visual, folder structure, and layout changes as requested by the user.
- **Preserve business logic**: Do not change existing business or application logic.
- **Keep changes scoped**: Follow existing patterns for Redux slices, React Query hooks, Formik/Yup forms, and Tailwind utility classes.
- **Verify changes**: Run `npm run lint` and `npm run build` after making code changes to ensure there are no lint or build errors.
