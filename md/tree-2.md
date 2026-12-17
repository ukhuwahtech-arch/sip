project-root/
├── .clinerules/
│   └── file-creation-lock.md
├── .env.example
├── .env.local
├── .gitattributes
├── .gitignore
├── .npmrc
├── eslint.config.mjs
├── md/
│   ├── APP_ROUTES_API_AND_SHARED_UI_SPEC.md
│   ├── AUTH_ARCHITECTURE_AND_RULES.md
│   ├── CURRICULUM_DATA_SPEC.md
│   ├── FEATURES_WORKFLOWS_SPEC.md
│   ├── MIDDLEWARE_AND_GUARD_SPEC.md
│   ├── NEU_THEME_SPEC.md
│   ├── REPOSITORIES_AND_SECURITY_SPEC.md
│   ├── RESPONSIVE_VIEW_SPEC.md
│   ├── ROOT_CONFIG_SPEC.md
│   └── tree-2.md
├── next-env.d.ts
├── next.config.ts
├── package.json
├── package-lock.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── postcss.config.js
├── public/
│   ├── icons/
│   │   ├── aduan.svg
│   │   ├── arrow-down-up.svg
│   │   ├── circle-plus.svg
│   │   ├── circle-user.svg
│   │   ├── class.svg
│   │   ├── close.svg
│   │   ├── download.svg
│   │   ├── ellipsis-vertical.svg
│   │   ├── eye.svg
│   │   ├── jadual.svg
│   │   ├── languages.svg
│   │   ├── light-dark-theme.svg
│   │   ├── palette.svg
│   │   ├── power.svg
│   │   ├── printer.svg
│   │   ├── rp-icon.svg
│   │   ├── search.svg
│   │   ├── settings.svg
│   │   └── triangle-exclamation-point.svg
│   └── images/
│       ├── jata-kedah.png
│       └── jata-negara.png
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.tsbuildinfo
└── src/
    ├── middleware.ts
    ├── types/
    │   └── css.d.ts
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   ├── page.tsx
    │   ├── auth/
    │   │   └── callback/
    │   │       └── route.ts
    │   ├── api/
    │   │   ├── v1/
    │   │   │   ├── health/route.ts
    │   │   │   └── tables/route.ts
    │   │   └── webhooks/
    │   │       └── payments/
    │   │           └── route.ts
    │   ├── (auth)/
    │   │   ├── login/page.tsx
    │   │   ├── signup/page.tsx
    │   │   ├── verify-email/page.tsx
    │   │   ├── forgot-password/page.tsx
    │   │   └── reset-password/page.tsx
    │   ├── (dashboard)/
    │   │   └── dashboard/
    │   │       └── page.tsx
    │   └── (dev)/
    │       └── styleguide/
    │           ├── components/
    │           │   ├── CalendarPickerShowcase.tsx
    │           │   ├── ColorPaletteShowcase.tsx
    │           │   ├── DropdownShowcase.tsx
    │           │   ├── InputsAndPickersShowcase.tsx
    │           │   ├── InteractiveControlsShowcase.tsx
    │           │   ├── LayoutHierarchyShowcase.tsx
    │           │   └── ThemeTokensShowcase.tsx
    │           └── page.tsx
    ├── actions/
    │   └── getUserAction.ts
    ├── components/
    │   ├── layout/
    │   │   ├── AppMainContainer.tsx
    │   │   ├── AppShell.tsx
    │   │   ├── BotNavBar.tsx
    │   │   ├── SettingsMenu.tsx
    │   │   ├── SideNavBar.tsx
    │   │   ├── SiteFooter.tsx
    │   │   └── SiteHeader.tsx
    │   ├── safe/
    │   │   ├── SafeHtml.tsx
    │   │   └── SafeLink.tsx
    │   ├── Button.tsx
    │   └── Input.tsx
    ├── data/
    │   └── curriculum/
    │       ├── seedLoader.ts
    │       ├── types.ts
    │       ├── dskp/
    │       │   └── sekolah-rendah/
    │       │       └── bm/
    │       │           ├── sr-bm-year-1-dskp.json
    │       │           ├── sr-bm-year-2-dskp.json
    │       │           ├── sr-bm-year-3-dskp.json
    │       │           ├── sr-bm-year-4-dskp.json
    │       │           ├── sr-bm-year-5-dskp.json
    │       │           └── sr-bm-year-6-dskp.json
    │       ├── presets/
    │       │   ├── index.ts
    │       │   ├── induksiPresets.ts
    │       │   ├── pdpc-template.json
    │       │   ├── pdpcActivityPresets.ts
    │       │   ├── penutupPresets.ts
    │       │   └── refleksiPresets.ts
    │       └── rpt/
    │           ├── sekolah-rendah/
    │           │   └── bm/
    │           │       ├── sr-bm-year-1.json
    │           │       ├── sr-bm-year-2.json
    │           │       ├── sr-bm-year-3.json
    │           │       ├── sr-bm-year-4.json
    │           │       ├── sr-bm-year-5.json
    │           │       └── sr-bm-year-6.json
    │           └── sekolah-menengah/
    │               └── bm/
    │                   └── sm-bm-year-2.json
    ├── features/
    │   ├── authentication/
    │   │   ├── components/
    │   │   │   ├── LoginForm.tsx
    │   │   │   ├── LoginModal.tsx
    │   │   │   ├── OAuthButtons.tsx
    │   │   │   ├── BiometricLoginButton.tsx
    │   │   │   ├── BiometricEnrollCard.tsx
    │   │   │   ├── SignupForm.tsx
    │   │   │   ├── LogoutButton.tsx
    │   │   │   ├── VerifyEmailBox.tsx
    │   │   │   ├── ResendVerifyButton.tsx
    │   │   │   ├── ForgotPasswordForm.tsx
    │   │   │   └── ResetPasswordForm.tsx
    │   │   ├── actions/
    │   │   │   ├── authenticationSessionActions.ts
    │   │   │   ├── authenticationOAuthActions.ts
    │   │   │   ├── authenticationBiometricActions.ts
    │   │   │   ├── authenticationVerificationActions.ts
    │   │   │   └── authenticationPasswordActions.ts
    │   │   ├── helpers/
    │   │   │   ├── authenticationRedirect.ts
    │   │   │   ├── authenticationBiometric.ts
    │   │   │   ├── authenticationMaskEmail.ts
    │   │   │   └── authenticationTokens.ts
    │   │   ├── emails/
    │   │   │   ├── VerifySignupEmail.tsx
    │   │   │   └── ResetPasswordEmail.tsx
    │   │   ├── authenticationTypes.ts
    │   │   └── index.ts
    │   ├── dashboard/
    │   │   ├── dashboardTypes.ts
    │   │   ├── index.ts
    │   │   ├── components/
    │   │   │   ├── shared/
    │   │   │   │   ├── UserDataTable.tsx
    │   │   │   │   ├── jadual/
    │   │   │   │   │   ├── JadualCard.tsx
    │   │   │   │   │   ├── JadualKeseluruhan.tsx
    │   │   │   │   │   └── JadualMainContainer.tsx
    │   │   │   │   ├── kelas/
    │   │   │   │   │   ├── CreateClassCard.tsx
    │   │   │   │   │   ├── CreateClassColorPick.tsx
    │   │   │   │   │   ├── CreateClassJadual.tsx
    │   │   │   │   │   ├── helpers/
    │   │   │   │   │   │   ├── kelasCardCurrentWeekUtils.ts
    │   │   │   │   │   │   ├── kelasCardKelasStorage.ts
    │   │   │   │   │   │   ├── kelasCardMuatTurunExportBridge.ts
    │   │   │   │   │   │   ├── kelasCardRptProgressStorage.ts
    │   │   │   │   │   │   └── kelasCardRptResolver.ts
    │   │   │   │   │   ├── JadualSubjek.tsx
    │   │   │   │   │   ├── KelasCard.tsx
    │   │   │   │   │   ├── KelasCardEdit.tsx
    │   │   │   │   │   ├── KelasCardMuridSection.tsx
    │   │   │   │   │   ├── KelasCardRpmSection.tsx
    │   │   │   │   │   ├── KelasMainContainer.tsx
    │   │   │   │   │   └── kelasStorage.ts
    │   │   │   │   ├── murid/
    │   │   │   │   │   ├── MuridCard.tsx
    │   │   │   │   │   ├── MuridMainContainer.tsx
    │   │   │   │   │   └── MuridTable.tsx
    │   │   │   │   └── rp/
    │   │   │   │       ├── RpMainContainer.tsx
    │   │   │   │       ├── RpmTabView.tsx
    │   │   │   │       ├── RphTabView.tsx
    │   │   │   │       ├── DskpTabView.tsx
    │   │   │   │       ├── ElementTabView.tsx
    │   │   │   │       ├── RptTabView.tsx
    │   │   │   │       ├── dskp/
    │   │   │   │       │   └── DskpMainContainer.tsx
    │   │   │   │       ├── element/
    │   │   │   │       │   ├── ElementMainContainer.tsx
    │   │   │   │       │   └── Pak21KbatEmkCard.tsx
    │   │   │   │       ├── rpm/
    │   │   │   │       │   └── RpmMainContainer.tsx
    │   │   │   │       ├── rpt/
    │   │   │   │       │   └── RptMainContainer.tsx
    │   │   │   │       └── rph/
    │   │   │   │           ├── RphMainContainer.tsx
    │   │   │   │           ├── form/
    │   │   │   │           │   ├── bot-helper/
    │   │   │   │           │   │   ├── rphBotFields.ts
    │   │   │   │           │   │   ├── rphBotPull.ts
    │   │   │   │           │   │   ├── rphBotSchema.ts
    │   │   │   │           │   │   └── useRphBotTable.ts
    │   │   │   │           │   ├── mid-helper/
    │   │   │   │           │   │   ├── rphMidFields.ts
    │   │   │   │           │   │   ├── rphMidPull.ts
    │   │   │   │           │   │   ├── rphMidSchema.ts
    │   │   │   │           │   │   └── useRphMidTable.ts
    │   │   │   │           │   ├── top-helper/
    │   │   │   │           │   │   ├── rphTopFields.ts
    │   │   │   │           │   │   ├── rphTopPull.ts
    │   │   │   │           │   │   ├── rphTopSchema.ts
    │   │   │   │           │   │   └── useRphTopTable.ts
    │   │   │   │           │   ├── RphForm.tsx
    │   │   │   │           │   ├── RphFormHeader.tsx
    │   │   │   │           │   ├── RphFormExport.tsx
    │   │   │   │           │   ├── RphFormExportPdf.tsx
    │   │   │   │           │   ├── RphFormExportDocx.tsx
    │   │   │   │           │   ├── RphFormMainContain.tsx
    │   │   │   │           │   ├── RphFormMainContainer.tsx
    │   │   │   │           │   ├── RphFormMainContainerTop.tsx
    │   │   │   │           │   ├── RphFormMainContainerMid.tsx
    │   │   │   │           │   ├── RphFormMainContainerBot.tsx
    │   │   │   │           │   ├── RphFormDelete.tsx
    │   │   │   │           │   └── RphFormFooter.tsx
    │   │   │   │           ├── RphCurriculumFields.tsx
    │   │   │   │           ├── rphCurriculumFieldUtils.ts
    │   │   │   │           ├── RphCurriculumRows.tsx
    │   │   │   │           ├── RphDateAndTimeCells.tsx
    │   │   │   │           ├── RphExportButtons.tsx
    │   │   │   │           ├── RphLessonBodyRows.tsx
    │   │   │   │           ├── RphPerkembanganAktivitiSection.tsx
    │   │   │   │           ├── RphPresetPopover.tsx
    │   │   │   │           ├── RphTimeCalendarPickers.tsx
    │   │   │   │           ├── rphVisualTheme.ts
    │   │   │   │           └── useRphCurriculumController.ts
    │   │   │   ├── ui/
    │   │   │   │   ├── NeuDropdownIcon.tsx
    │   │   │   │   ├── neuPickerTheme.ts
    │   │   │   │   └── PaletteUi.tsx
    │   │   │   ├── guest/
    │   │   │   │   ├── GuestDashboard.tsx
    │   │   │   │   └── GuestMainContainer.tsx
    │   │   │   ├── member/
    │   │   │   │   ├── MemberDashboard.tsx
    │   │   │   │   └── MemberMainContainer.tsx
    │   │   │   ├── teacher/
    │   │   │   │   ├── TeacherDashboard.tsx
    │   │   │   │   ├── TeacherMainContainer.tsx
    │   │   │   │   ├── TeacherHeaderBar.tsx
    │   │   │   │   ├── TeacherProfileModal.tsx
    │   │   │   │   ├── ClassSummaryCard.tsx
    │   │   │   │   ├── TeacherFriendsPanel.tsx
    │   │   │   │   ├── CreateClassForm.tsx
    │   │   │   │   ├── TeachingCalendarView.tsx
    │   │   │   │   ├── TeachingSlotModal.tsx
    │   │   │   │   └── RptEditorView.tsx
    │   │   │   ├── moderator/
    │   │   │   │   ├── ModeratorDashboard.tsx
    │   │   │   │   └── ModeratorMainContainer.tsx
    │   │   │   └── admin/
    │   │   │       ├── AdminDashboard.tsx
    │   │   │       └── SystemStatsCard.tsx
    │   │   ├── queries/
    │   │   │   ├── guestDashboardQueries.ts
    │   │   │   ├── memberDashboardQueries.ts
    │   │   │   ├── teacherDashboardQueries.ts
    │   │   │   ├── teacherFriendQueries.ts
    │   │   │   ├── teacherCalendarQueries.ts
    │   │   │   ├── rptQueries.ts
    │   │   │   ├── moderatorDashboardQueries.ts
    │   │   │   └── adminDashboardQueries.ts
    │   │   ├── actions/
    │   │   │   ├── dashboardTableActions.ts
    │   │   │   ├── teacherDashboardActions.ts
    │   │   │   ├── teacherProfileActions.ts
    │   │   │   ├── teacherFriendActions.ts
    │   │   │   ├── teacherCalendarActions.ts
    │   │   │   └── rptActions.ts
    │   │   └── helpers/
    │   │       ├── erphFormHelpers.ts
    │   │       ├── erphScheduleHelpers.ts
    │   │       ├── rphCurriculumParser.ts
    │   │       ├── rphExport.ts
    │   │       ├── dashboardTableFormatters.ts
    │   │       ├── teachingCalendarHelpers.ts
    │   │       └── rptMergeHelpers.ts
    │   ├── submissions/
    │   │   ├── submissionTypes.ts
    │   │   ├── index.ts
    │   │   ├── components/
    │   │   │   ├── SubmitToUpperForm.tsx
    │   │   │   ├── SubmissionInboxList.tsx
    │   │   │   ├── SubmissionReviewCard.tsx
    │   │   │   └── SubmissionStatusBadge.tsx
    │   │   ├── queries/
    │   │   │   └── submissionQueries.ts
    │   │   ├── actions/
    │   │   │   └── submissionActions.ts
    │   │   └── helpers/
    │   │       └── submissionWorkflow.ts
    │   ├── feedback/
    │   │   ├── feedbackTypes.ts
    │   │   ├── index.ts
    │   │   ├── components/
    │   │   │   ├── AduanMaklumBalasModal.tsx
    │   │   │   ├── FeedbackComposerBox.tsx
    │   │   │   ├── FeedbackFeedList.tsx
    │   │   │   ├── FeedbackThreadCard.tsx
    │   │   │   ├── FeedbackLikeButton.tsx
    │   │   │   ├── FeedbackCommentList.tsx
    │   │   │   └── FeedbackCommentForm.tsx
    │   │   ├── queries/
    │   │   │   └── feedbackQueries.ts
    │   │   ├── actions/
    │   │   │   └── feedbackActions.ts
    │   │   └── helpers/
    │   │       └── feedbackFilters.ts
    │   ├── subscription/
    │   │   ├── subscriptionTypes.ts
    │   │   ├── index.ts
    │   │   ├── components/
    │   │   │   ├── PlanCard.tsx
    │   │   │   ├── SubscriptionBadge.tsx
    │   │   │   └── ManageSubscriptionPanel.tsx
    │   │   ├── queries/
    │   │   │   └── subscriptionQueries.ts
    │   │   ├── actions/
    │   │   │   └── subscriptionActions.ts
    │   │   └── helpers/
    │   │       └── subscriptionGateway.ts
    │   ├── ads/
    │   │   ├── adsTypes.ts
    │   │   ├── index.ts
    │   │   ├── components/
    │   │   │   ├── AdSlot.tsx
    │   │   │   ├── BannerAd.tsx
    │   │   │   ├── InlineAdCard.tsx
    │   │   │   ├── LargeDisplayAd.tsx
    │   │   │   └── FullscreenAdModal.tsx
    │   │   └── helpers/
    │   │       ├── adsPlacementRules.ts
    │   │       └── adsPlatformBridge.ts
    │   ├── ai/
    │   │   ├── aiTypes.ts
    │   │   ├── index.ts
    │   │   ├── components/
    │   │   │   ├── RephraseButton.tsx
    │   │   │   ├── VoiceInputButton.tsx
    │   │   │   └── VoiceOutputButton.tsx
    │   │   ├── actions/
    │   │   │   ├── aiRephraseActions.ts
    │   │   │   └── aiVoiceActions.ts
    │   │   └── helpers/
    │   │       ├── aiPromptPresets.ts
    │   │       └── aiAudioUtils.ts
    │   └── sharing/
    │       ├── sharingTypes.ts
    │       ├── index.ts
    │       ├── components/
    │       │   └── ShareButtonsBar.tsx
    │       └── helpers/
    │           └── shareLinks.ts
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
        ├── supabase/
        │   ├── server.ts
        │   ├── client.ts
        │   ├── types.ts
        │   └── kelasRepository.ts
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