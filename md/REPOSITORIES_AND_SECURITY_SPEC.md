# Repositories & Core Security Helpers Specification

## Scope
- **Repositories (`src/repositories/`):** `interfaces.ts`, `supabaseUserRepository.ts`, `supabaseDashboardRepository.ts`, `supabaseTeacherSharingRepository.ts`, `supabaseTeachingCalendarRepository.ts`, `supabaseRptRepository.ts`, `supabaseSubmissionRepository.ts`, `supabaseFeedbackRepository.ts`, `supabaseApiKeyRepository.ts`[cite: 1].
- **Security Helpers (`src/lib/security/`):** `argonHash.ts`, `cryptoOtp.ts`, `rateLimit.ts`, `secureQuery.ts` (cross-referenced with `createProtectedAction.ts`)[cite: 1].

## How the Files Connect
1. `interfaces.ts` defines the typed repository contracts used by queries, actions, and API routes.
2. Each `supabase*Repository.ts` implements those contracts for its domain (`user`, `dashboard`, `teacherSharing`, `teachingCalendar`, `rpt`, `submission`, `feedback`, `apiKey`) using server/SSR Supabase clients and scoped predicates[cite: 1].
3. `argonHash.ts`, `cryptoOtp.ts`, `rateLimit.ts`, and `secureQuery.ts` provide password/secret hashing (Argon2id), cryptographic token generation, abuse rate-limiting, and query constraints across auth, actions, and routes[cite: 1].

## Error & Human-Mistake Handling
- **Human Mistakes:** Direct DB calls outside `src/repositories/` are disallowed; client-supplied `userId`, `role`, or `subscription` fields are never trusted; repeated retries hit `rateLimit.ts` safely; agents must fix root causes instead of using bypasses[cite: 1].
- **System Errors:** Repository and cryptographic/query errors return safe messages without empty `catch` blocks, leaked secrets, or raw internal stack traces[cite: 1].

## Zero-Bypass Rule
Never use `any`, `as any`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, `eslint-disable`, empty `catch` blocks, `localStorage`/`sessionStorage`/`indexedDB`, or direct DB calls outside `src/repositories/`[cite: 1].


src/
├── repositories/
│   ├── interfaces.ts
│   ├── supabaseUserRepository.ts
│   ├── supabaseDashboardRepository.ts
│   ├── supabaseTeacherSharingRepository.ts
│   ├── supabaseTeachingCalendarRepository.ts
│   ├── supabaseRptRepository.ts
│   ├── supabaseSubmissionRepository.ts
│   ├── supabaseFeedbackRepository.ts
│   └── supabaseApiKeyRepository.ts
└── lib/
    └── security/
        ├── argonHash.ts
        ├── createProtectedAction.ts
        ├── cryptoOtp.ts
        ├── rateLimit.ts
        └── secureQuery.ts