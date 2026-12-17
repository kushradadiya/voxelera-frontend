# VOXELERA — Frontend Foundation

**LIVE COMMERCE REIMAGINED**

This repository contains the React + TypeScript + Vite frontend foundation for **VOXELERA**, built according to the **VOXELERA UI/UX Design System (Premium Violet Commerce)** and aligned with the **VOXELERA Software Requirements Specification (SRS V1.0)**.

## Tech Stack
* **Framework:** React 18 + TypeScript + Vite
* **Routing:** React Router (`react-router-dom`)
* **Icons:** Lucide (`lucide-react`)
* **Testing:** Vitest + React Testing Library
* **Linting:** ESLint + TypeScript ESLint

## Design System
All theme tokens live in `src/styles/tokens.css`:
* **Background:** `#100D19` (Midnight Black)
* **Surface:** `#1C1729` (Deep Purple)
* **Primary:** `#8B5CF6` (Electric Violet)
* **Secondary:** `#A78BFA` (Soft Lavender)
* **Primary Text:** `#F8FAFC` (Pure White)
* **Secondary Text:** `#A1A1AA` (Neutral Grey)
* **Success / Error:** `#22C55E` / `#EF4444`
* **Typography:** `Inter`

## Environment Setup
1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Update `VITE_API_BASE_URL` to point to your local or staging backend API (never commit secrets).

## Commands

| Purpose | Command |
| :--- | :--- |
| Install dependencies | `npm install` |
| Start dev server | `npm run dev` |
| Typecheck & production build | `npm run build` |
| Run linter | `npm run lint` |
| Run smoke tests | `npm test` |
| Preview production build | `npm run preview` |

## Project Structure
```text
src/
├── app/           # Application bootstrap (App.tsx, main.tsx, providers/, router/)
├── assets/        # Static assets imported in code
├── components/
│   ├── ui/        # Shared Button, Input, Card, Badge primitives
│   ├── common/    # Shared layout scaffolds (WorkspaceScaffold)
│   └── feedback/  # LoadingState, ErrorState, EmptyState
├── config/        # Environment configuration (VITE_API_BASE_URL)
├── constants/     # App route constants
├── features/      # Feature-based modules (auth, home, profile, brand, influencer, customer, admin)
├── hooks/         # Reusable custom React hooks (useAppState)
├── layouts/       # Page layouts (MainLayout, AuthLayout)
├── services/api/  # Reusable API client wrapper & health check
├── store/         # Global client state (AppStateContext)
├── styles/        # Design tokens (tokens.css) and global styles (global.css)
├── tests/         # Shared test setup & smoke tests
├── types/         # Shared domain & API TypeScript interfaces
└── utils/         # Form validation helpers
```
