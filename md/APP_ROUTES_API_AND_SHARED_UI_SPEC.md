# App Routes, API/Webhooks, Top Action & Shared UI Specification

## Scope (17 Files)
- **Types, Global Styling, Pages & Top Action:** `src/types/css.d.ts`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/(dashboard)/dashboard/page.tsx`, `src/actions/getUserAction.ts`[cite: 1].
- **Shared UI & Safe Components:** `src/components/Button.tsx`, `src/components/Input.tsx`, `src/components/layout/AppShell.tsx`, `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx`, `src/components/layout/SettingsMenu.tsx`, `src/components/safe/SafeHtml.tsx`, `src/components/safe/SafeLink.tsx`[cite: 1].
- **API & Webhook Routes:** `src/app/api/v1/health/route.ts`, `src/app/api/v1/tables/route.ts`, `src/app/api/webhooks/payments/route.ts`[cite: 1].

## How the Files Connect
1. `src/types/css.d.ts` and `src/app/globals.css` define CSS types, Tailwind + neumorphic (`neu`) tokens, non-bold Poppins (`400`/`500`), palette variables, and green/red outlines, attached in `src/app/layout.tsx` around `AppShell.tsx`[cite: 1].
2. `AppShell.tsx` coordinates `SiteHeader.tsx`, `SiteFooter.tsx`, `SettingsMenu.tsx`, `Button.tsx`, `Input.tsx`, `SafeHtml.tsx`, and `SafeLink.tsx`[cite: 1].
3. `src/app/page.tsx` serves guest-first RPH building/export and signed-in quick actions, while `src/actions/getUserAction.ts` and `src/app/(dashboard)/dashboard/page.tsx` resolve authenticated user/role/plan views[cite: 1].
4. `api/v1/health/route.ts`, `api/v1/tables/route.ts`, and `api/webhooks/payments/route.ts` handle health status, Zod-validated repository table operations, and raw-body signature-verified, rate-limited, idempotent payment webhook updates[cite: 1].

## Error & Human-Mistake Handling
- **Human Mistakes:** Green/red field outlines guide missing/print-alert inputs; guest RPH generation and PDF/DOCX export stay accessible on `/`; `SafeHtml.tsx` and `SafeLink.tsx` block XSS and `javascript:`/`data:` URLs; client-supplied `userId`, `role`, or `subscription` fields are never trusted[cite: 1].
- **System Errors:** API and webhook routes enforce Zod validation, raw-body signature checks, rate limits, and idempotency without leaking secrets or stack traces or using empty `catch` blocks[cite: 1].

## Zero-Bypass Rule & Header Contract
Never use `any`, `as any`, `@ts-ignore`, `@ts-nocheck`, `@ts-expect-error`, `eslint-disable`, empty `catch` blocks, `localStorage`/`sessionStorage`/`indexedDB`, or direct DB calls outside `src/repositories/`. Include `@fileoverview` and `@security` JSDoc headers on created or modified `.ts`/`.tsx` files[cite: 1].


src/
├── types/
│   └── css.d.ts
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── api/
│   │   ├── v1/
│   │   │   ├── health/
│   │   │   │   └── route.ts
│   │   │   └── tables/
│   │   │       └── route.ts
│   │   └── webhooks/
│   │       └── payments/
│   │           └── route.ts
│   └── (dashboard)/
│       └── dashboard/
│           └── page.tsx
├── actions/
│   └── getUserAction.ts
└── components/
    ├── Button.tsx
    ├── Input.tsx
    ├── layout/
    │   ├── AppShell.tsx
    │   ├── SettingsMenu.tsx
    │   ├── SiteFooter.tsx
    │   └── SiteHeader.tsx
    └── safe/
        ├── SafeHtml.tsx
        └── SafeLink.tsx