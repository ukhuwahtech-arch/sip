# Root & Build Configuration Specification

## Scope (`project-root/`)
Covers `.env.example`, `.env.local`, `.gitignore`, `.npmrc`, `eslint.config.mjs`, `next.config.ts`, `package.json`, and `tsconfig.json`[cite: 1].

## How the Files Connect
1. **Environment & Secret Hygiene (`.env.example` -> `.env.local` -> `.gitignore`):**
   - `.env.example` lists required env var names and safe placeholders; `.env.local` stores local secrets on disk; `.gitignore` keeps `.env.local`, `.env`, `node_modules`, `.next`, build outputs, and OS/editor files out of Git[cite: 1].
2. **Reproducible Installs & Scripts (`.npmrc` -> `package.json`):**
   - `.npmrc` enforces `frozen-lockfile=true` and `ignore-scripts=true`; `package.json` defines `dev`, `build`, `start`, `lint`, and `typecheck` scripts along with core dependencies[cite: 1].
3. **Static Analysis & Framework Hardening (`tsconfig.json`, `eslint.config.mjs`, `next.config.ts`):**
   - `tsconfig.json` enforces `strict: true`, `exactOptionalPropertyTypes: true`, `noUncheckedIndexedAccess: true`, and `@/*` aliases; `eslint.config.mjs` enforces AST rules; `next.config.ts` sets `poweredByHeader: false`, image/domain allowlists, and baseline HTTP security headers without exposing server secrets[cite: 1].

## Error & Human-Mistake Handling
- **Human Mistakes:** `.gitignore` blocks accidental commits of local env/build artifacts; `.env.example` documents expected env keys; `tsconfig.json` and `eslint.config.mjs` catch shortcuts (`any`, `@ts-ignore`, `eslint-disable`, empty `catch`, browser storage, direct DB calls outside `src/repositories/`) so developers/agents solve root causes instead of bypassing[cite: 1, 2].
- **System Errors:** `next.config.ts` enforces baseline security headers and avoids client secret leaks, while strict linting/typing and no empty `catch` blocks prevent silent error swallowing[cite: 1, 2].

## Zero-Bypass Rule
Never use `as any`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, `eslint-disable`, empty `catch` blocks, `localStorage`/`sessionStorage`/`indexedDB`, or direct DB calls outside `src/repositories/`[cite: 1, 2].


project-root/
├── .env.example
├── .env.local
├── .gitignore
├── .npmrc
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json