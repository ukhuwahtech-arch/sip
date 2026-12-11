# Authentication Architecture, Recovery Flows & Agent Rules

## Overview
Defines the end-to-end authentication, registration, Gmail verification, password recovery, sessionguard integration, file-header contracts, and zero-bypass coding-agent rules for eRPH KPM.

## How the Files Connect
1. Login, OAuth, Biometrics & Logout
   - UI entry points (`SiteHeader.tsx`, `LoginModal.tsx`, `srcapp(auth)loginpage.tsx`, `LoginForm.tsx`, `LogoutButton.tsx`, `OAuthButtons.tsx`, `BiometricLoginButton.tsx`, `BiometricEnrollCard.tsx`) pass validated actions to `authenticationSessionActions.ts`, `authenticationOAuthActions.ts`, or `authenticationBiometricActions.ts` (`authenticationBiometric.ts`).
   - `srcappauthcallbackroute.ts` and `authenticationRedirect.ts` handle OAuthPKCE callback exchange and safe internal redirects (`` relative paths only).
   - `srclibsupabaseserver.ts`, `srclibsupabaseclient.ts`, and `srcrepositoriessupabaseUserRepository.ts` manage `@supabasessr` session cookies and database persistence.
   - `srcmiddleware.ts`, `srclibauthzroles.ts`, `srclibauthzpermissions.ts`, and `srclibsecuritycreateProtectedAction.ts` enforce edge session refresh, routerolepermission checks, and server-side action protection.
2. Sign-Up & Gmail Verification (Resend)
   - `srcapp(auth)signuppage.tsx` - `SignupForm.tsx` - `authenticationSessionActions.ts` checks account state via `supabaseUserRepository.ts`.
   - `authenticationTokens.ts`, `srclibsecuritycryptoOtp.ts`, and `srclibsecurityargonHash.ts` createhash single-use TTL tokens, which `srclibmailresend.ts` sends using `emailsVerifySignupEmail.tsx`.
   - `srcapp(auth)verify-emailpage.tsx` - `VerifyEmailBox.tsx` + `ResendVerifyButton.tsx` - `authenticationVerificationActions.ts` (using `authenticationMaskEmail.ts` and `srclibsecurityrateLimit.ts`) handles verification and stateless resend recovery.
3. Forgot & Reset Password (Resend)
   - `srcapp(auth)forgot-passwordpage.tsx` - `ForgotPasswordForm.tsx` - `authenticationPasswordActions.ts` issues a TTL reset token (superseding prior unused tokens), sends `emailsResetPasswordEmail.tsx` via `srclibmailresend.ts`, and returns an anti-enumeration response.
   - `srcapp(auth)reset-passwordpage.tsx` - `ResetPasswordForm.tsx` - `authenticationPasswordActions.ts` validates the token, renders inline recovery UI when expiredinvalidused, updates the password atomically, and signs out active sessions globally (`scope 'global'`).

## Edge-Case Recovery Rules
- Abandoned  Already-Present Unverified Gmail Sign-Ups When an email already exists with `email_confirmed_at == null`, rotate the verification token, send a fresh verification email via Resend (`VerifySignupEmail.tsx`), and route to `verify-email` instead of failing or dead-ending.
- Interrupted Forgot  Reset Password Keep tokens single-use with a strict TTL, supersede earlier unused tokens on reissue, avoid consuming the token before valid password submission, render inline recovery UI linking back to `forgot-password` on invalidexpiredused links, and invalidate active sessions globally after reset.

## File-Header Contract & Agent Rules
- Add `@fileoverview` and `@security` JSDoc headers to `authenticationSessionActions.ts`, `authenticationVerificationActions.ts`, `authenticationPasswordActions.ts`, and related auth files.
- Enforce zero bypassskip rules (`as any`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, `eslint-disable`, empty `catch` blocks), strict TypeScript, no `localStorage``sessionStorage``indexedDB`, no direct DB calls outside `srcrepositories`, server-side Zod validation, rate limiting, and anti-enumeration responses.
```[cite 1, 2]

FollowUp label=Move on to the next spec description query=Refine the description and file connections for ROOT_CONFIG_SPEC.md next.


src/
├── middleware.ts
├── app/
│   ├── auth/
│   │   └── callback/
│   │       └── route.ts
│   └── (auth)/
│       ├── login/
│       │   └── page.tsx
│       ├── signup/
│       │   └── page.tsx
│       ├── verify-email/
│       │   └── page.tsx
│       ├── forgot-password/
│       │   └── page.tsx
│       └── reset-password/
│           └── page.tsx
├── features/
│   └── authentication/
│       ├── authenticationTypes.ts
│       ├── index.ts
│       ├── components/
│       │   ├── LoginForm.tsx
│       │   ├── LoginModal.tsx
│       │   ├── LogoutButton.tsx
│       │   ├── OAuthButtons.tsx
│       │   ├── BiometricLoginButton.tsx
│       │   ├── BiometricEnrollCard.tsx
│       │   ├── SignupForm.tsx
│       │   ├── VerifyEmailBox.tsx
│       │   ├── ResendVerifyButton.tsx
│       │   ├── ForgotPasswordForm.tsx
│       │   └── ResetPasswordForm.tsx
│       ├── actions/
│       │   ├── authenticationSessionActions.ts
│       │   ├── authenticationOAuthActions.ts
│       │   ├── authenticationBiometricActions.ts
│       │   ├── authenticationVerificationActions.ts
│       │   └── authenticationPasswordActions.ts
│       ├── helpers/
│       │   ├── authenticationRedirect.ts
│       │   ├── authenticationBiometric.ts
│       │   ├── authenticationMaskEmail.ts
│       │   └── authenticationTokens.ts
│       └── emails/
│           ├── VerifySignupEmail.tsx
│           └── ResetPasswordEmail.tsx
├── repositories/
│   ├── interfaces.ts
│   └── supabaseUserRepository.ts
└── lib/
    ├── supabase/
    │   ├── server.ts
    │   └── client.ts
    ├── authz/
    │   ├── roles.ts
    │   └── permissions.ts
    ├── mail/
    │   └── resend.ts
    ├── security/
    │   ├── argonHash.ts
    │   ├── createProtectedAction.ts
    │   ├── cryptoOtp.ts
    │   ├── rateLimit.ts
    │   └── secureQuery.ts
    └── env.ts