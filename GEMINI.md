# GEMINI.md - Project Context

## Project Overview
**luxe_real_estate** is a modern Real Estate web application built with [Next.js](https://nextjs.org) (v16.1.7) and [React](https://react.dev) (v19). It leverages the **App Router** for its architectural foundation, focusing on performance, scalability, and developer experience.

### Main Technologies
- **Framework:** Next.js 16 (App Router)
- **Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS (v4)
- **Linting:** ESLint (v9)
- **Fonts:** Geist & Geist Mono (optimized via `next/font`)

### Directory Structure Key
- `app/`: Contains the core application logic, routes, and UI components using the Next.js App Router.
- `prd/`: Stores Product Requirement Documents, including feature specifications (`prd/features/`), bug tracking (`prd/bugs/`), and general resources (`prd/resources/`).
- `public/`: Static assets such as images and SVGs.
- `.agents/`: Holds specialized AI agent skills and configurations for enhanced developer assistance.
- `eslint.config.mjs`, `next.config.ts`, `postcss.config.mjs`, `tsconfig.json`: Project-wide configuration files.

---

## Building and Running

The project uses standard `npm` scripts for common development tasks:

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Starts the development server on [http://localhost:3000](http://localhost:3000). |
| `npm run build` | Compiles the application for production use. |
| `npm run start` | Launches the production server after a successful build. |
| `npm run lint` | Performs static analysis on the codebase to identify potential issues. |

---

## Development Conventions

### 1. Modern Next.js Patterns
- **Server Components:** Default to React Server Components (RSC) for data fetching and performance.
- **Client Components:** Use the `"use client"` directive only when client-side interactivity or hooks are required.
- **Layouts:** Shared UI across routes should be defined in `layout.tsx`.

### 2. Styling and UI
- **Tailwind CSS:** Use Tailwind utility classes for all styling.
- **Responsiveness:** Adopt a mobile-first approach.
- **Theming:** Support for both light and dark modes (as seen in `app/page.tsx`).

### 3. Product-Driven Development
- Before implementing major features, ensure there is a corresponding specification in the `prd/features/` directory.
- Document any identified bugs in `prd/bugs/`.

### 4. Code Quality
- **Type Safety:** Ensure all new components and functions are properly typed using TypeScript.
- **Linting:** Adhere to the rules defined in `eslint.config.mjs`.

### 5. AI Collaboration
- Utilize the skills located in `.agents/skills/` to automate repetitive tasks or ensure best practices are followed (e.g., `next-best-practices`, `vercel-react-best-practices`).
