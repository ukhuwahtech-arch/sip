# Feature Workflows Specification (Submissions, Feedback, Subscription, Ads, AI & Sharing)

## Scope (39 Files Across 6 Feature Modules)
- **Submissions (`src/features/submissions/`):** `submissionTypes.ts`, `index.ts`, `components/SubmitToUpperForm.tsx`, `components/SubmissionInboxList.tsx`, `components/SubmissionReviewCard.tsx`, `components/SubmissionStatusBadge.tsx`, `queries/submissionQueries.ts`, `actions/submissionActions.ts`, `helpers/submissionWorkflow.ts`[cite: 1].
- **Feedback (`src/features/feedback/`):** `feedbackTypes.ts`, `index.ts`, `components/AduanMaklumBalasModal.tsx`, `components/FeedbackComposerBox.tsx`, `components/FeedbackFeedList.tsx`, `components/FeedbackThreadCard.tsx`, `components/FeedbackLikeButton.tsx`, `components/FeedbackCommentList.tsx`, `components/FeedbackCommentForm.tsx`, `queries/feedbackQueries.ts`, `actions/feedbackActions.ts`[cite: 1].
- **Subscription (`src/features/subscription/`):** `subscriptionTypes.ts`, `index.ts`, `components/PlanCard.tsx`, `components/SubscriptionBadge.tsx`, `components/ManageSubscriptionPanel.tsx`, `queries/subscriptionQueries.ts`, `actions/subscriptionActions.ts`, `helpers/subscriptionGateway.ts`[cite: 1].
- **Ads (`src/features/ads/`):** `adsTypes.ts`, `index.ts`, `components/AdSlot.tsx`, `components/BannerAd.tsx`, `components/InlineAdCard.tsx`, `components/LargeDisplayAd.tsx`, `components/FullscreenAdModal.tsx`, `helpers/adsPlacementRules.ts`, `helpers/adsPlatformBridge.ts`[cite: 1].
- **AI (`src/features/ai/`):** `aiTypes.ts`, `index.ts`, `components/RephraseButton.tsx`, `components/VoiceInputButton.tsx`, `components/VoiceOutputButton.tsx`, `actions/aiRephraseActions.ts`, `actions/aiVoiceActions.ts`, `helpers/aiPromptPresets.ts`, `helpers/aiAudioUtils.ts`[cite: 1].
- **Sharing (`src/features/sharing/`):** `sharingTypes.ts`, `index.ts`, `components/ShareButtonsBar.tsx`, `helpers/shareLinks.ts`[cite: 1].

## How the Files Connect
- `*Types.ts` and `index.ts` define strict module types and public exports[cite: 1].
- `components/*.tsx` render UI and delegate reads/mutations to `queries/*.ts`, `actions/*.ts`, and `helpers/*.ts`[cite: 1].
- `queries/*.ts` and `actions/*.ts` enforce auth/role/ownership guards, Zod validation, and repository calls (`src/repositories/`) while `helpers/*.ts` encapsulate workflow rules (`submissionWorkflow.ts`, `subscriptionGateway.ts`, `adsPlacementRules.ts`, `adsPlatformBridge.ts`, `aiPromptPresets.ts`, `aiAudioUtils.ts`, `shareLinks.ts`)[cite: 1, 2].

## Error & Human-Mistake Handling
- **Human Mistakes:** Invalid/empty form inputs are rejected via UX + Zod validation; in-flight buttons prevent accidental double-submits; unauthorized cross-user access or client-spoofed `userId`/`role`/`subscription` values are denied server-side[cite: 1, 2].
- **System Errors:** AI, audio, payment, and share failures surface safe messages and explicit handling without empty `catch` blocks, leaked stack traces, or bypasses[cite: 1, 2].

## DO / DON'T Agent Rules
- **DO:** Validate inputs with Zod, enforce auth/role/ownership/RLS checks, route DB calls through `src/repositories/`, sanitize/render safe content, and run `lint` and `typecheck`[cite: 1, 2].
- **DON'T:** Never use `any`, `@ts-ignore`, `@ts-nocheck`, `@ts-expect-error`, `eslint-disable`, empty `catch` blocks, `localStorage`/`sessionStorage`/`indexedDB`, or direct DB calls outside `src/repositories/`[cite: 1, 2].

src/features/
├── submissions/
│   ├── submissionTypes.ts
│   ├── index.ts
│   ├── components/
│   │   ├── SubmitToUpperForm.tsx
│   │   ├── SubmissionInboxList.tsx
│   │   ├── SubmissionReviewCard.tsx
│   │   └── SubmissionStatusBadge.tsx
│   ├── queries/
│   │   └── submissionQueries.ts
│   ├── actions/
│   │   └── submissionActions.ts
│   └── helpers/
│       └── submissionWorkflow.ts
├── feedback/
│   ├── feedbackTypes.ts
│   ├── index.ts
│   ├── components/
│   │   ├── AduanMaklumBalasModal.tsx
│   │   ├── FeedbackComposerBox.tsx
│   │   ├── FeedbackFeedList.tsx
│   │   ├── FeedbackThreadCard.tsx
│   │   ├── FeedbackLikeButton.tsx
│   │   ├── FeedbackCommentList.tsx
│   │   └── FeedbackCommentForm.tsx
│   ├── queries/
│   │   └── feedbackQueries.ts
│   └── actions/
│       └── feedbackActions.ts
├── subscription/
│   ├── subscriptionTypes.ts
│   ├── index.ts
│   ├── components/
│   │   ├── PlanCard.tsx
│   │   ├── SubscriptionBadge.tsx
│   │   └── ManageSubscriptionPanel.tsx
│   ├── queries/
│   │   └── subscriptionQueries.ts
│   ├── actions/
│   │   └── subscriptionActions.ts
│   └── helpers/
│       └── subscriptionGateway.ts
├── ads/
│   ├── adsTypes.ts
│   ├── index.ts
│   ├── components/
│   │   ├── AdSlot.tsx
│   │   ├── BannerAd.tsx
│   │   ├── InlineAdCard.tsx
│   │   ├── LargeDisplayAd.tsx
│   │   └── FullscreenAdModal.tsx
│   └── helpers/
│       ├── adsPlacementRules.ts
│       └── adsPlatformBridge.ts
├── ai/
│   ├── aiTypes.ts
│   ├── index.ts
│   ├── components/
│   │   ├── RephraseButton.tsx
│   │   ├── VoiceInputButton.tsx
│   │   └── VoiceOutputButton.tsx
│   ├── actions/
│   │   ├── aiRephraseActions.ts
│   │   └── aiVoiceActions.ts
│   └── helpers/
│       ├── aiPromptPresets.ts
│       └── aiAudioUtils.ts
└── sharing/
    ├── sharingTypes.ts
    ├── index.ts
    ├── components/
    │   └── ShareButtonsBar.tsx
    └── helpers/
        └── shareLinks.ts