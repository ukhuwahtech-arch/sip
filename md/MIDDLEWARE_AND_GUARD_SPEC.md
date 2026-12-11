# Middleware, Session, Route Guards & Environment Specification

## Scope
Covers `src/middleware.ts` and connected session, route-guard, role/permission authorization (`src/lib/authz/roles.ts`, `src/lib/authz/permissions.ts`), `src/lib/security/createProtectedAction.ts`, security headers, and environment validation (`src/lib/env.ts`)[cite: 1].

## How the Files Connect
1. **Env & Headers (`src/lib/env.ts` & header helpers):** Validate environment configuration fail-safely and apply security headers without exposing server secrets[cite: 1].
2. **Edge Middleware (`src/middleware.ts`):** Intercepts matched requests, refreshes/reads session cookies via `@supabase/ssr`, applies headers, and enforces route guards[cite: 1].
3. **Roles & Permissions (`src/lib/authz/roles.ts`, `src/lib/authz/permissions.ts`):** Resolve trusted role/permission access (`guest`, `member`, `teacher`, `moderator`, `admin`) on the server[cite: 1].
4. **Protected Actions (`src/lib/security/createProtectedAction.ts`):** Enforces session, role/permission, Zod validation, and repository-backed boundaries on server actions[cite: 1].

## Error & Human-Mistake Handling
- **Human Mistakes:** Unauthenticated or under-privileged navigation redirects safely; client-supplied `userId`, `role`, or `subscription` values are never trusted; agents must solve type/guard errors properly rather than using bypasses[cite: 1].
- **System Errors:** Expired/missing sessions and env issues fail safely without leaking secrets or stack traces, and empty `catch` blocks are forbidden[cite: 1].

## Zero-Bypass Rule & Header Contract
Never use `any`, `as any`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, `eslint-disable`, empty `catch` blocks, `localStorage`/`sessionStorage`/`indexedDB`, or direct DB calls outside `src/repositories/`. Include `@fileoverview` and `@security` JSDoc headers on modified or created files[cite: 1].

File-by-File Roles & How Each File ConnectsEnvironment Validation & Headers (src/lib/env.ts & header rules)src/lib/env.ts: Validates required environment configuration fail-safely at runtime without exposing server-only secrets to client bundlesSecurity headers work alongside next.config.ts and src/middleware.ts so baseline HTTP security headers are consistently present without leaking internal server detailsEdge Middleware (src/middleware.ts)Intercepts matched requests at the edge, refreshes/reads session cookies via @supabase/ssr, applies headers, and enforces route guards before requests reach protected pages or actionsRoles & Permissions (src/lib/authz/roles.ts, src/lib/authz/permissions.ts)src/lib/authz/roles.ts and src/lib/authz/permissions.ts resolve and check trusted server-side roles (guest, member, teacher, moderator, admin) and permissions rather than trusting client-supplied role or subscription valuesProtected Actions (src/lib/security/createProtectedAction.ts)Wraps server actions to enforce session verification, role/permission checks, Zod input validation, and repository-backed boundaries (src/repositories/)   3. Error & Human-Mistake HandlingHuman MistakesUnauthenticated or under-privileged navigation redirects safely instead of exposing restricted routes or crashingClient-supplied userId, role, or subscription values are never trusted over server session and role resolutionCoding agents must solve TypeScript, session, and authorization guard errors properly instead of using bypasses or shortcutsSystem & Runtime ErrorsExpired or missing sessions and missing/invalid environment variables fail safely without exposing secrets or raw stack tracesEmpty catch blocks are strictly forbidden so failures are handled explicitly   4. Coding-Agent Rules (DO / DON'T)DOValidate environment config in src/lib/env.ts and enforce session/role/permission checks on the server and in createProtectedAction.tsKeep database access routed through src/repositories/ and validate action payloads with ZodInclude @fileoverview and @security JSDoc headers on created or modified .ts/.tsx files, and run lint and typecheck after editsDON'TNEVER use any, as any, @ts-ignore, @ts-expect-error, @ts-nocheck, eslint-disable, or empty catch blocksNEVER use localStorage, sessionStorage, or indexedDB, or perform direct DB calls outside src/repositories/NEVER leak server secrets or internal stack traces in responses, redirects, or client code   


# eRPH KPM — Middleware, Session, Route Guards & Environment Specification

**Target Scope:** `src/middleware.ts` and connected session, route-guard, role/permission authorization (`src/lib/authz/roles.ts`, `src/lib/authz/permissions.ts`), `src/lib/security/createProtectedAction.ts`, security headers, and environment validation (`src/lib/env.ts`).

---

## 1. Directory Structure

```text
src/
├── middleware.ts
└── lib/
    ├── authz/
    │   ├── roles.ts
    │   └── permissions.ts
    ├── security/
    │   └── createProtectedAction.ts
    └── env.ts

