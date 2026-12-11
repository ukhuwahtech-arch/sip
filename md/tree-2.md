project-root/
├── .env.example
├── .env.local
├── .gitignore
├── .npmrc
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── tsconfig.json
└── src/
├── middleware.ts
├── types/
│ └── css.d.ts
├── app/
│ ├── globals.css
│ ├── layout.tsx
│ ├── page.tsx
│ ├── auth/
│ │ └── callback/
│ │ └── route.ts
│ ├── api/
│ │ ├── v1/
│ │ │ ├── health/route.ts
│ │ │ └── tables/route.ts
│ │ └── webhooks/
│ │ └── payments/
│ │ └── route.ts
│ ├── (auth)/
│ │ ├── login/page.tsx
│ │ ├── signup/page.tsx
│ │ ├── verify-email/page.tsx
│ │ ├── forgot-password/page.tsx
│ │ └── reset-password/page.tsx
│ ├── (dashboard)/
│ │ └── dashboard/
│ │ └── page.tsx
│ └── (dev)/
│ └── styleguide/
│ ├── page.tsx
│ └── components/
│ ├── ThemeTokensShowcase.tsx
│ ├── LayoutHierarchyShowcase.tsx
│ ├── InteractiveControlsShowcase.tsx
│ ├── InputsAndPickersShowcase.tsx
│ └── DomainCardsAndBadgesShowcase.tsx
├── actions/
│ └── getUserAction.ts
├── components/
│ ├── layout/
│ │ ├── AppShell.tsx
│ │ ├── SiteHeader.tsx
│ │ ├── SiteFooter.tsx
│ │ └── SettingsMenu.tsx
│ ├── safe/
│ │ ├── SafeHtml.tsx
│ │ └── SafeLink.tsx
│ ├── Button.tsx
│ └── Input.tsx
├── data/
│ └── curriculum/
│ ├── seedLoader.ts
│ ├── types.ts
│ ├── dskp/
│ │ └── sekolah-rendah/
│ │ └── bm/
│ │ ├── sr-bm-year-1-dskp.json
│ │ ├── sr-bm-year-2-dskp.json
│ │ ├── sr-bm-year-3-dskp.json
│ │ ├── sr-bm-year-4-dskp.json
│ │ ├── sr-bm-year-5-dskp.json
│ │ └── sr-bm-year-6-dskp.json
│ ├── presets/
│ │ ├── index.ts
│ │ ├── induksiPresets.ts
│ │ ├── pdpc-template.json
│ │ ├── perkembanganLangkah1Preset.ts
│ │ ├── perkembanganLangkah2Preset.ts
│ │ ├── perkembanganLangkah3Preset.ts
│ │ ├── perkembanganLangkah4Preset.ts
│ │ ├── penutupPresets.ts
│ │ └── refleksiPresets.ts
│ └── rpt/
│ ├── sekolah-rendah/
│ │ └── bm/
│ │ ├── sr-bm-year-1.json
│ │ ├── sr-bm-year-2.json
│ │ ├── sr-bm-year-3.json
│ │ ├── sr-bm-year-4.json
│ │ ├── sr-bm-year-5.json
│ │ └── sr-bm-year-6.json
│ └── sekolah-menengah/
│ └── bm/
│ └── sm-bm-year-2.json
├── features/
│ ├── authentication/
│ │ ├── components/
│ │ │ ├── LoginForm.tsx
│ │ │ ├── LoginModal.tsx
│ │ │ ├── OAuthButtons.tsx
│ │ │ ├── BiometricLoginButton.tsx
│ │ │ ├── BiometricEnrollCard.tsx
│ │ │ ├── SignupForm.tsx
│ │ │ ├── LogoutButton.tsx
│ │ │ ├── VerifyEmailBox.tsx
│ │ │ ├── ResendVerifyButton.tsx
│ │ │ ├── ForgotPasswordForm.tsx
│ │ │ └── ResetPasswordForm.tsx
│ │ ├── actions/
│ │ │ ├── authenticationSessionActions.ts
│ │ │ ├── authenticationOAuthActions.ts
│ │ │ ├── authenticationBiometricActions.ts
│ │ │ ├── authenticationVerificationActions.ts
│ │ │ └── authenticationPasswordActions.ts
│ │ ├── helpers/
│ │ │ ├── authenticationRedirect.ts
│ │ │ ├── authenticationBiometric.ts
│ │ │ ├── authenticationMaskEmail.ts
│ │ │ └── authenticationTokens.ts
│ │ ├── emails/
│ │ │ ├── VerifySignupEmail.tsx
│ │ │ └── ResetPasswordEmail.tsx
│ │ ├── authenticationTypes.ts
│ │ └── index.ts
│ ├── dashboard/
│ │ ├── dashboardTypes.ts
│ │ ├── index.ts
│ │ ├── components/
│ │ │ ├── shared/
│ │ │ │ ├── CreateTableForm.tsx
│ │ │ │ ├── UserDataTable.tsx
│ │ │ │ └── rp/
│ │ │ │ ├── RpMainContainer.tsx
│ │ │ │ ├── RpmTabView.tsx
│ │ │ │ ├── RphTabView.tsx
│ │ │ │ ├── DskpTabView.tsx
│ │ │ │ ├── ElementTabView.tsx
│ │ │ │ ├── RptTabView.tsx
│ │ │ │ ├── element/
│ │ │ │ │ ├── ElementMainContainer.tsx
│ │ │ │ │ └── Pak21KbatEmkCard.tsx
│ │ │ │ ├── rpm/
│ │ │ │ │ └── RpmMainContainer.tsx
│ │ │ │ ├── rpt/
│ │ │ │ │ └── RptMainContainer.tsx
│ │ │ │ ├── dskp/
│ │ │ │ │ └── DskpMainContainer.tsx
│ │ │ │ └── rph/
│ │ │ │ ├── RphMainContainer.tsx
│ │ │ │ ├── RphForm.tsx
│ │ │ │ ├── RphCurriculumFields.tsx
│ │ │ │ ├── rphCurriculumFieldUtils.ts
│ │ │ │ ├── RphCurriculumRows.tsx
│ │ │ │ ├── RphDateAndTimeCells.tsx
│ │ │ │ ├── RphExportButtons.tsx
│ │ │ │ ├── RphLessonBodyRows.tsx
│ │ │ │ ├── RphPerkembanganAktivitiSection.tsx
│ │ │ │ ├── RphPresetPopover.tsx
│ │ │ │ ├── RphTimeCalendarPickers.tsx
│ │ │ │ ├── rphVisualTheme.ts
│ │ │ │ └── useRphCurriculumController.ts
│ │ │ ├── ui/
│ │ │ │ ├── NeuDropdownIcon.tsx
│ │ │ │ └── neuPickerTheme.ts
│ │ │ ├── guest/
│ │ │ │ ├── GuestDashboard.tsx
│ │ │ │ └── GuestMainContainer.tsx
│ │ │ ├── member/
│ │ │ │ ├── MemberDashboard.tsx
│ │ │ │ └── MemberMainContainer.tsx
│ │ │ ├── teacher/
│ │ │ │ ├── TeacherDashboard.tsx
│ │ │ │ ├── TeacherMainContainer.tsx
│ │ │ │ ├── TeacherHeaderBar.tsx
│ │ │ │ ├── TeacherProfileModal.tsx
│ │ │ │ ├── ClassSummaryCard.tsx
│ │ │ │ ├── TeacherFriendsPanel.tsx
│ │ │ │ ├── CreateClassForm.tsx
│ │ │ │ ├── TeachingCalendarView.tsx
│ │ │ │ ├── TeachingSlotModal.tsx
│ │ │ │ └── RptEditorView.tsx
│ │ │ ├── moderator/
│ │ │ │ ├── ModeratorDashboard.tsx
│ │ │ │ └── ModeratorMainContainer.tsx
│ │ │ └── admin/
│ │ │ ├── AdminDashboard.tsx
│ │ │ └── SystemStatsCard.tsx
│ │ ├── queries/
│ │ │ ├── guestDashboardQueries.ts
│ │ │ ├── memberDashboardQueries.ts
│ │ │ ├── teacherDashboardQueries.ts
│ │ │ ├── teacherFriendQueries.ts
│ │ │ ├── teacherCalendarQueries.ts
│ │ │ ├── rptQueries.ts
│ │ │ ├── moderatorDashboardQueries.ts
│ │ │ └── adminDashboardQueries.ts
│ │ ├── actions/
│ │ │ ├── dashboardTableActions.ts
│ │ │ ├── teacherDashboardActions.ts
│ │ │ ├── teacherProfileActions.ts
│ │ │ ├── teacherFriendActions.ts
│ │ │ ├── teacherCalendarActions.ts
│ │ │ └── rptActions.ts
│ │ └── helpers/
│ │ ├── erphFormHelpers.ts
│ │ ├── erphScheduleHelpers.ts
│ │ ├── rphCurriculumParser.ts
│ │ ├── rphExport.ts
│ │ ├── dashboardTableFormatters.ts
│ │ ├── teachingCalendarHelpers.ts
│ │ └── rptMergeHelpers.ts
│ ├── submissions/
│ │ ├── submissionTypes.ts
│ │ ├── index.ts
│ │ ├── components/
│ │ │ ├── SubmitToUpperForm.tsx
│ │ │ ├── SubmissionInboxList.tsx
│ │ │ ├── SubmissionReviewCard.tsx
│ │ │ └── SubmissionStatusBadge.tsx
│ │ ├── queries/
│ │ │ └── submissionQueries.ts
│ │ ├── actions/
│ │ │ └── submissionActions.ts
│ │ └── helpers/
│ │ └── submissionWorkflow.ts
│ ├── feedback/
│ │ ├── feedbackTypes.ts
│ │ ├── index.ts
│ │ ├── components/
│ │ │ ├── AduanMaklumBalasModal.tsx
│ │ │ ├── FeedbackComposerBox.tsx
│ │ │ ├── FeedbackFeedList.tsx
│ │ │ ├── FeedbackThreadCard.tsx
│ │ │ ├── FeedbackLikeButton.tsx
│ │ │ ├── FeedbackCommentList.tsx
│ │ │ └── FeedbackCommentForm.tsx
│ │ ├── queries/
│ │ │ └── feedbackQueries.ts
│ │ └── actions/
│ │ └── feedbackActions.ts
│ ├── subscription/
│ │ ├── subscriptionTypes.ts
│ │ ├── index.ts
│ │ ├── components/
│ │ │ ├── PlanCard.tsx
│ │ │ ├── SubscriptionBadge.tsx
│ │ │ └── ManageSubscriptionPanel.tsx
│ │ ├── queries/
│ │ │ └── subscriptionQueries.ts
│ │ ├── actions/
│ │ │ └── subscriptionActions.ts
│ │ └── helpers/
│ │ └── subscriptionGateway.ts
│ ├── ads/
│ │ ├── adsTypes.ts
│ │ ├── index.ts
│ │ ├── components/
│ │ │ ├── AdSlot.tsx
│ │ │ ├── BannerAd.tsx
│ │ │ ├── InlineAdCard.tsx
│ │ │ ├── LargeDisplayAd.tsx
│ │ │ └── FullscreenAdModal.tsx
│ │ └── helpers/
│ │ ├── adsPlacementRules.ts
│ │ └── adsPlatformBridge.ts
│ ├── ai/
│ │ ├── aiTypes.ts
│ │ ├── index.ts
│ │ ├── components/
│ │ │ ├── RephraseButton.tsx
│ │ │ ├── VoiceInputButton.tsx
│ │ │ └── VoiceOutputButton.tsx
│ │ ├── actions/
│ │ │ ├── aiRephraseActions.ts
│ │ │ └── aiVoiceActions.ts
│ │ └── helpers/
│ │ ├── aiPromptPresets.ts
│ │ └── aiAudioUtils.ts
│ └── sharing/
│ ├── sharingTypes.ts
│ ├── index.ts
│ ├── components/
│ │ └── ShareButtonsBar.tsx
│ └── helpers/
│ └── shareLinks.ts
├── repositories/
│ ├── interfaces.ts
│ ├── supabaseUserRepository.ts
│ ├── supabaseDashboardRepository.ts
│ ├── supabaseTeacherSharingRepository.ts
│ ├── supabaseTeachingCalendarRepository.ts
│ ├── supabaseRptRepository.ts
│ ├── supabaseSubmissionRepository.ts
│ ├── supabaseFeedbackRepository.ts
│ └── supabaseApiKeyRepository.ts
└── lib/
├── supabase/
│ ├── server.ts
│ └── client.ts
├── authz/
│ ├── roles.ts
│ └── permissions.ts
├── mail/
│ └── resend.ts
├── security/
│ ├── argonHash.ts
│ ├── createProtectedAction.ts
│ ├── cryptoOtp.ts
│ ├── rateLimit.ts
│ └── secureQuery.ts
└── env.ts
