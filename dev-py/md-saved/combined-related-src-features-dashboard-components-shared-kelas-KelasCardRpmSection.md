# Project Tree & Combined Related Files: `src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx`

## 1. Project Tree & All File Paths: `sip-main`

**Root Path:** `C:\Users\dxiau\sip-main`
**Total Files:** 200

### Folder Tree

```text
sip-main/
├── .clinerules/
│   └── file-creation-lock.md
├── dev-py/
│   ├── md-saved/
│   │   ├── combined-related-src-features-dashboard-components-shared-kelas-KelasMainContainer.md
│   │   └── combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md
│   ├── combine_related_files.py
│   ├── find_related_files.py
│   ├── get_project_tree.py
│   ├── Supabase Snippet Untitled query.csv
│   ├── tree_and_related_files.py
│   └── tree_combine_files.py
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
├── src/
│   ├── actions/
│   │   └── getUserAction.ts
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── forgot-password/
│   │   │   │   └── page.tsx
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── reset-password/
│   │   │   │   └── page.tsx
│   │   │   ├── signup/
│   │   │   │   └── page.tsx
│   │   │   └── verify-email/
│   │   │       └── page.tsx
│   │   ├── (dashboard)/
│   │   │   └── dashboard/
│   │   │       ├── layout.tsx
│   │   │       └── page.tsx
│   │   ├── (dev)/
│   │   │   └── styleguide/
│   │   │       ├── components/
│   │   │       │   ├── CalendarPickerShowcase.tsx
│   │   │       │   ├── ColorPaletteShowcase.tsx
│   │   │       │   ├── DropdownShowcase.tsx
│   │   │       │   ├── InputsAndPickersShowcase.tsx
│   │   │       │   ├── InteractiveControlsShowcase.tsx
│   │   │       │   ├── LayoutHierarchyShowcase.tsx
│   │   │       │   └── ThemeTokensShowcase.tsx
│   │   │       └── page.tsx
│   │   ├── auth/
│   │   │   └── callback/
│   │   │       └── route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── layout/
│   │       ├── AppMainContainer.tsx
│   │       ├── AppShell.tsx
│   │       ├── BotNavBar.tsx
│   │       ├── SettingsMenu.tsx
│   │       ├── SideNavBar.tsx
│   │       ├── SiteFooter.tsx
│   │       └── SiteHeader.tsx
│   ├── data/
│   │   └── curriculum/
│   │       ├── presets/
│   │       │   ├── index.ts
│   │       │   ├── induksiPresets.ts
│   │       │   ├── pdpc-template.json
│   │       │   ├── pdpcActivityPresets.ts
│   │       │   ├── penutupPresets.ts
│   │       │   └── refleksiPresets.ts
│   │       ├── rpt/
│   │       │   ├── sekolah-menengah/
│   │       │   │   └── bm/
│   │       │   │       └── sm-bm-year-2.json
│   │       │   └── sekolah-rendah/
│   │       │       └── bm/
│   │       │           ├── sr-bm-year-1.json
│   │       │           ├── sr-bm-year-2.json
│   │       │           ├── sr-bm-year-3.json
│   │       │           ├── sr-bm-year-4.json
│   │       │           ├── sr-bm-year-5.json
│   │       │           └── sr-bm-year-6.json
│   │       ├── seedLoader.ts
│   │       └── types.ts
│   ├── features/
│   │   ├── authentication/
│   │   │   ├── actions/
│   │   │   │   ├── authenticationOAuthActions.ts
│   │   │   │   ├── authenticationPasswordActions.ts
│   │   │   │   ├── authenticationSessionActions.ts
│   │   │   │   ├── authenticationVerificationActions.ts
│   │   │   │   └── resendVerificationEmail.ts
│   │   │   ├── components/
│   │   │   │   ├── AccountNotFoundRefreshRedirect.tsx
│   │   │   │   ├── DashboardAuthGuard.tsx
│   │   │   │   ├── ForgotPasswordForm.tsx
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── LogoutButton.tsx
│   │   │   │   ├── ResendVerificationButton.tsx
│   │   │   │   ├── ResendVerifyButton.tsx
│   │   │   │   ├── ResetPasswordForm.tsx
│   │   │   │   ├── SignupForm.tsx
│   │   │   │   └── VerifyEmailBox.tsx
│   │   │   ├── helpers/
│   │   │   │   ├── authenticationErrors.ts
│   │   │   │   ├── authenticationMaskEmail.ts
│   │   │   │   ├── authenticationRedirect.ts
│   │   │   │   └── authenticationTokens.ts
│   │   │   ├── authenticationTypes.ts
│   │   │   └── index.ts
│   │   └── dashboard/
│   │       ├── actions/
│   │       │   └── teacherDashboardActions.ts
│   │       └── components/
│   │           ├── shared/
│   │           │   ├── jadual/
│   │           │   │   ├── JadualCard.tsx
│   │           │   │   ├── JadualKeseluruhan.tsx
│   │           │   │   └── JadualMainContainer.tsx
│   │           │   ├── kelas/
│   │           │   │   ├── helpers/
│   │           │   │   │   ├── kelasCardCurrentWeekUtils.ts
│   │           │   │   │   ├── kelasCardKelasStorage.ts
│   │           │   │   │   ├── kelasCardMuatTurunExportBridge.ts
│   │           │   │   │   ├── kelasCardRptProgressStorage.ts
│   │           │   │   │   └── kelasCardRptResolver.ts
│   │           │   │   ├── CreateClassCard.tsx
│   │           │   │   ├── CreateClassColorPick.tsx
│   │           │   │   ├── CreateClassJadual.tsx
│   │           │   │   ├── JadualSubjek.tsx
│   │           │   │   ├── KelasCard.tsx
│   │           │   │   ├── KelasCardEdit.tsx
│   │           │   │   ├── KelasCardMuridSection.tsx
│   │           │   │   ├── KelasCardRpmSection.tsx
│   │           │   │   ├── KelasMainContainer.tsx
│   │           │   │   └── kelasStorage.ts
│   │           │   ├── murid/
│   │           │   │   ├── MuridCard.tsx
│   │           │   │   ├── MuridMainContainer.tsx
│   │           │   │   └── MuridTable.tsx
│   │           │   └── rp/
│   │           │       ├── dskp/
│   │           │       │   ├── bm/
│   │           │       │   │   ├── bm_tahun1_dskp.json
│   │           │       │   │   ├── bm_tahun2_dskp.json
│   │           │       │   │   ├── bm_tahun3_dskp.json
│   │           │       │   │   ├── bm_tahun4_dskp.json
│   │           │       │   │   ├── bm_tahun5_dskp.json
│   │           │       │   │   └── bm_tahun6_dskp.json
│   │           │       │   └── DskpMainContainer.tsx
│   │           │       ├── element/
│   │           │       │   ├── ElementMainContainer.tsx
│   │           │       │   ├── emk-all-elements.json
│   │           │       │   ├── kbat-all-methods.json
│   │           │       │   └── pak21-all-activities.json
│   │           │       ├── rph/
│   │           │       │   ├── form/
│   │           │       │   │   ├── bot-helper/
│   │           │       │   │   │   ├── rphBotFields.ts
│   │           │       │   │   │   ├── rphBotPull.ts
│   │           │       │   │   │   ├── rphBotSchema.ts
│   │           │       │   │   │   └── useRphBotTable.ts
│   │           │       │   │   ├── mid-helper/
│   │           │       │   │   │   ├── rphMidFields.ts
│   │           │       │   │   │   ├── rphMidPull.ts
│   │           │       │   │   │   ├── rphMidSchema.ts
│   │           │       │   │   │   └── useRphMidTable.ts
│   │           │       │   │   ├── top-helper/
│   │           │       │   │   │   ├── rphTopFields.ts
│   │           │       │   │   │   ├── rphTopPull.ts
│   │           │       │   │   │   ├── rphTopSchema.ts
│   │           │       │   │   │   ├── rphTopSupabasePull.ts
│   │           │       │   │   │   └── useRphTopTable.ts
│   │           │       │   │   ├── RphForm.tsx
│   │           │       │   │   ├── RphFormDelete.tsx
│   │           │       │   │   ├── RphFormExport.tsx
│   │           │       │   │   ├── RphFormExportDocx.tsx
│   │           │       │   │   ├── RphFormExportPdf.tsx
│   │           │       │   │   ├── RphFormFooter.tsx
│   │           │       │   │   ├── RphFormHeader.tsx
│   │           │       │   │   ├── RphFormMainContain.tsx
│   │           │       │   │   └── rphWeekCalendar.ts
│   │           │       │   └── RphMainContainer.tsx
│   │           │       ├── rpm/
│   │           │       │   └── RpmMainContainer.tsx
│   │           │       ├── rpt/
│   │           │       │   └── RptMainContainer.tsx
│   │           │       └── RpMainContainer.tsx
│   │           ├── teacher/
│   │           │   └── TeacherDashboard.tsx
│   │           └── ui/
│   │               └── PaletteUi.tsx
│   ├── lib/
│   │   ├── authz/
│   │   │   ├── permissions.ts
│   │   │   └── roles.ts
│   │   ├── mail/
│   │   │   └── resend.ts
│   │   ├── security/
│   │   │   ├── argonHash.ts
│   │   │   ├── createProtectedAction.ts
│   │   │   ├── cryptoOtp.ts
│   │   │   ├── errorNormalization.ts
│   │   │   ├── rateLimit.ts
│   │   │   └── secureQuery.ts
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── jadualRepository.ts
│   │   │   ├── kelasRepository.ts
│   │   │   ├── queryLimits.ts
│   │   │   ├── server.ts
│   │   │   └── types.ts
│   │   └── env.ts
│   ├── repositories/
│   │   ├── interfaces.ts
│   │   ├── supabaseRptRepository.ts
│   │   └── supabaseUserRepository.ts
│   ├── types/
│   │   └── css.d.ts
│   └── middleware.ts
├── .env.example
├── .env.local
├── .gitattributes
├── .gitignore
├── .npmrc
├── eslint.config.mjs
├── next-env.d.ts
├── package-lock.json
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── tsconfig.tsbuildinfo
```

### All File Paths from Root

- `.clinerules/file-creation-lock.md` — `C:\Users\dxiau\sip-main\.clinerules\file-creation-lock.md`
- `.env.example` — `C:\Users\dxiau\sip-main\.env.example`
- `.env.local` — `C:\Users\dxiau\sip-main\.env.local`
- `.gitattributes` — `C:\Users\dxiau\sip-main\.gitattributes`
- `.gitignore` — `C:\Users\dxiau\sip-main\.gitignore`
- `.npmrc` — `C:\Users\dxiau\sip-main\.npmrc`
- `dev-py/combine_related_files.py` — `C:\Users\dxiau\sip-main\dev-py\combine_related_files.py`
- `dev-py/find_related_files.py` — `C:\Users\dxiau\sip-main\dev-py\find_related_files.py`
- `dev-py/get_project_tree.py` — `C:\Users\dxiau\sip-main\dev-py\get_project_tree.py`
- `dev-py/md-saved/combined-related-src-features-dashboard-components-shared-kelas-KelasMainContainer.md` — `C:\Users\dxiau\sip-main\dev-py\md-saved\combined-related-src-features-dashboard-components-shared-kelas-KelasMainContainer.md`
- `dev-py/md-saved/combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md` — `C:\Users\dxiau\sip-main\dev-py\md-saved\combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md`
- `dev-py/Supabase Snippet Untitled query.csv` — `C:\Users\dxiau\sip-main\dev-py\Supabase Snippet Untitled query.csv`
- `dev-py/tree_and_related_files.py` — `C:\Users\dxiau\sip-main\dev-py\tree_and_related_files.py`
- `dev-py/tree_combine_files.py` — `C:\Users\dxiau\sip-main\dev-py\tree_combine_files.py`
- `eslint.config.mjs` — `C:\Users\dxiau\sip-main\eslint.config.mjs`
- `md/APP_ROUTES_API_AND_SHARED_UI_SPEC.md` — `C:\Users\dxiau\sip-main\md\APP_ROUTES_API_AND_SHARED_UI_SPEC.md`
- `md/AUTH_ARCHITECTURE_AND_RULES.md` — `C:\Users\dxiau\sip-main\md\AUTH_ARCHITECTURE_AND_RULES.md`
- `md/CURRICULUM_DATA_SPEC.md` — `C:\Users\dxiau\sip-main\md\CURRICULUM_DATA_SPEC.md`
- `md/FEATURES_WORKFLOWS_SPEC.md` — `C:\Users\dxiau\sip-main\md\FEATURES_WORKFLOWS_SPEC.md`
- `md/MIDDLEWARE_AND_GUARD_SPEC.md` — `C:\Users\dxiau\sip-main\md\MIDDLEWARE_AND_GUARD_SPEC.md`
- `md/NEU_THEME_SPEC.md` — `C:\Users\dxiau\sip-main\md\NEU_THEME_SPEC.md`
- `md/REPOSITORIES_AND_SECURITY_SPEC.md` — `C:\Users\dxiau\sip-main\md\REPOSITORIES_AND_SECURITY_SPEC.md`
- `md/RESPONSIVE_VIEW_SPEC.md` — `C:\Users\dxiau\sip-main\md\RESPONSIVE_VIEW_SPEC.md`
- `md/ROOT_CONFIG_SPEC.md` — `C:\Users\dxiau\sip-main\md\ROOT_CONFIG_SPEC.md`
- `md/tree-2.md` — `C:\Users\dxiau\sip-main\md\tree-2.md`
- `next-env.d.ts` — `C:\Users\dxiau\sip-main\next-env.d.ts`
- `package-lock.json` — `C:\Users\dxiau\sip-main\package-lock.json`
- `package.json` — `C:\Users\dxiau\sip-main\package.json`
- `pnpm-lock.yaml` — `C:\Users\dxiau\sip-main\pnpm-lock.yaml`
- `pnpm-workspace.yaml` — `C:\Users\dxiau\sip-main\pnpm-workspace.yaml`
- `postcss.config.js` — `C:\Users\dxiau\sip-main\postcss.config.js`
- `public/icons/aduan.svg` — `C:\Users\dxiau\sip-main\public\icons\aduan.svg`
- `public/icons/arrow-down-up.svg` — `C:\Users\dxiau\sip-main\public\icons\arrow-down-up.svg`
- `public/icons/circle-plus.svg` — `C:\Users\dxiau\sip-main\public\icons\circle-plus.svg`
- `public/icons/circle-user.svg` — `C:\Users\dxiau\sip-main\public\icons\circle-user.svg`
- `public/icons/class.svg` — `C:\Users\dxiau\sip-main\public\icons\class.svg`
- `public/icons/close.svg` — `C:\Users\dxiau\sip-main\public\icons\close.svg`
- `public/icons/download.svg` — `C:\Users\dxiau\sip-main\public\icons\download.svg`
- `public/icons/ellipsis-vertical.svg` — `C:\Users\dxiau\sip-main\public\icons\ellipsis-vertical.svg`
- `public/icons/eye.svg` — `C:\Users\dxiau\sip-main\public\icons\eye.svg`
- `public/icons/jadual.svg` — `C:\Users\dxiau\sip-main\public\icons\jadual.svg`
- `public/icons/languages.svg` — `C:\Users\dxiau\sip-main\public\icons\languages.svg`
- `public/icons/light-dark-theme.svg` — `C:\Users\dxiau\sip-main\public\icons\light-dark-theme.svg`
- `public/icons/palette.svg` — `C:\Users\dxiau\sip-main\public\icons\palette.svg`
- `public/icons/power.svg` — `C:\Users\dxiau\sip-main\public\icons\power.svg`
- `public/icons/printer.svg` — `C:\Users\dxiau\sip-main\public\icons\printer.svg`
- `public/icons/rp-icon.svg` — `C:\Users\dxiau\sip-main\public\icons\rp-icon.svg`
- `public/icons/search.svg` — `C:\Users\dxiau\sip-main\public\icons\search.svg`
- `public/icons/settings.svg` — `C:\Users\dxiau\sip-main\public\icons\settings.svg`
- `public/icons/triangle-exclamation-point.svg` — `C:\Users\dxiau\sip-main\public\icons\triangle-exclamation-point.svg`
- `public/images/jata-kedah.png` — `C:\Users\dxiau\sip-main\public\images\jata-kedah.png`
- `public/images/jata-negara.png` — `C:\Users\dxiau\sip-main\public\images\jata-negara.png`
- `src/actions/getUserAction.ts` — `C:\Users\dxiau\sip-main\src\actions\getUserAction.ts`
- `src/app/(auth)/forgot-password/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\forgot-password\page.tsx`
- `src/app/(auth)/login/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\login\page.tsx`
- `src/app/(auth)/reset-password/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\reset-password\page.tsx`
- `src/app/(auth)/signup/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\signup\page.tsx`
- `src/app/(auth)/verify-email/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\verify-email\page.tsx`
- `src/app/(dashboard)/dashboard/layout.tsx` — `C:\Users\dxiau\sip-main\src\app\(dashboard)\dashboard\layout.tsx`
- `src/app/(dashboard)/dashboard/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(dashboard)\dashboard\page.tsx`
- `src/app/(dev)/styleguide/components/CalendarPickerShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\CalendarPickerShowcase.tsx`
- `src/app/(dev)/styleguide/components/ColorPaletteShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\ColorPaletteShowcase.tsx`
- `src/app/(dev)/styleguide/components/DropdownShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\DropdownShowcase.tsx`
- `src/app/(dev)/styleguide/components/InputsAndPickersShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\InputsAndPickersShowcase.tsx`
- `src/app/(dev)/styleguide/components/InteractiveControlsShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\InteractiveControlsShowcase.tsx`
- `src/app/(dev)/styleguide/components/LayoutHierarchyShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\LayoutHierarchyShowcase.tsx`
- `src/app/(dev)/styleguide/components/ThemeTokensShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\ThemeTokensShowcase.tsx`
- `src/app/(dev)/styleguide/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\page.tsx`
- `src/app/auth/callback/route.ts` — `C:\Users\dxiau\sip-main\src\app\auth\callback\route.ts`
- `src/app/globals.css` — `C:\Users\dxiau\sip-main\src\app\globals.css`
- `src/app/layout.tsx` — `C:\Users\dxiau\sip-main\src\app\layout.tsx`
- `src/app/page.tsx` — `C:\Users\dxiau\sip-main\src\app\page.tsx`
- `src/components/layout/AppMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\AppMainContainer.tsx`
- `src/components/layout/AppShell.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\AppShell.tsx`
- `src/components/layout/BotNavBar.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\BotNavBar.tsx`
- `src/components/layout/SettingsMenu.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\SettingsMenu.tsx`
- `src/components/layout/SideNavBar.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\SideNavBar.tsx`
- `src/components/layout/SiteFooter.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\SiteFooter.tsx`
- `src/components/layout/SiteHeader.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\SiteHeader.tsx`
- `src/data/curriculum/presets/index.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\index.ts`
- `src/data/curriculum/presets/induksiPresets.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\induksiPresets.ts`
- `src/data/curriculum/presets/pdpc-template.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\pdpc-template.json`
- `src/data/curriculum/presets/pdpcActivityPresets.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\pdpcActivityPresets.ts`
- `src/data/curriculum/presets/penutupPresets.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\penutupPresets.ts`
- `src/data/curriculum/presets/refleksiPresets.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\refleksiPresets.ts`
- `src/data/curriculum/rpt/sekolah-menengah/bm/sm-bm-year-2.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-menengah\bm\sm-bm-year-2.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-1.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-1.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-2.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-2.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-3.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-3.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-4.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-4.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-5.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-5.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-6.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-6.json`
- `src/data/curriculum/seedLoader.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\seedLoader.ts`
- `src/data/curriculum/types.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\types.ts`
- `src/features/authentication/actions/authenticationOAuthActions.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\authenticationOAuthActions.ts`
- `src/features/authentication/actions/authenticationPasswordActions.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\authenticationPasswordActions.ts`
- `src/features/authentication/actions/authenticationSessionActions.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\authenticationSessionActions.ts`
- `src/features/authentication/actions/authenticationVerificationActions.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\authenticationVerificationActions.ts`
- `src/features/authentication/actions/resendVerificationEmail.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\resendVerificationEmail.ts`
- `src/features/authentication/authenticationTypes.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\authenticationTypes.ts`
- `src/features/authentication/components/AccountNotFoundRefreshRedirect.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\AccountNotFoundRefreshRedirect.tsx`
- `src/features/authentication/components/DashboardAuthGuard.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\DashboardAuthGuard.tsx`
- `src/features/authentication/components/ForgotPasswordForm.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\ForgotPasswordForm.tsx`
- `src/features/authentication/components/LoginForm.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\LoginForm.tsx`
- `src/features/authentication/components/LogoutButton.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\LogoutButton.tsx`
- `src/features/authentication/components/ResendVerificationButton.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\ResendVerificationButton.tsx`
- `src/features/authentication/components/ResendVerifyButton.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\ResendVerifyButton.tsx`
- `src/features/authentication/components/ResetPasswordForm.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\ResetPasswordForm.tsx`
- `src/features/authentication/components/SignupForm.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\SignupForm.tsx`
- `src/features/authentication/components/VerifyEmailBox.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\VerifyEmailBox.tsx`
- `src/features/authentication/helpers/authenticationErrors.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\helpers\authenticationErrors.ts`
- `src/features/authentication/helpers/authenticationMaskEmail.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\helpers\authenticationMaskEmail.ts`
- `src/features/authentication/helpers/authenticationRedirect.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\helpers\authenticationRedirect.ts`
- `src/features/authentication/helpers/authenticationTokens.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\helpers\authenticationTokens.ts`
- `src/features/authentication/index.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\index.ts`
- `src/features/dashboard/actions/teacherDashboardActions.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\actions\teacherDashboardActions.ts`
- `src/features/dashboard/components/shared/jadual/JadualCard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\jadual\JadualCard.tsx`
- `src/features/dashboard/components/shared/jadual/JadualKeseluruhan.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\jadual\JadualKeseluruhan.tsx`
- `src/features/dashboard/components/shared/jadual/JadualMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\jadual\JadualMainContainer.tsx`
- `src/features/dashboard/components/shared/kelas/CreateClassCard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassCard.tsx`
- `src/features/dashboard/components/shared/kelas/CreateClassColorPick.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassColorPick.tsx`
- `src/features/dashboard/components/shared/kelas/CreateClassJadual.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassJadual.tsx`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardCurrentWeekUtils.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardCurrentWeekUtils.ts`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardKelasStorage.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardKelasStorage.ts`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardMuatTurunExportBridge.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardMuatTurunExportBridge.ts`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardRptProgressStorage.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardRptProgressStorage.ts`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardRptResolver.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardRptResolver.ts`
- `src/features/dashboard/components/shared/kelas/JadualSubjek.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\JadualSubjek.tsx`
- `src/features/dashboard/components/shared/kelas/KelasCard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCard.tsx`
- `src/features/dashboard/components/shared/kelas/KelasCardEdit.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardEdit.tsx`
- `src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardMuridSection.tsx`
- `src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardRpmSection.tsx`
- `src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasMainContainer.tsx`
- `src/features/dashboard/components/shared/kelas/kelasStorage.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\kelasStorage.ts`
- `src/features/dashboard/components/shared/murid/MuridCard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\murid\MuridCard.tsx`
- `src/features/dashboard/components/shared/murid/MuridMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\murid\MuridMainContainer.tsx`
- `src/features/dashboard/components/shared/murid/MuridTable.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\murid\MuridTable.tsx`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun1_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun1_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun2_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun2_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun3_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun3_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun4_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun4_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun5_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun5_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun6_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun6_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/DskpMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\DskpMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/element/ElementMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\element\ElementMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/element/emk-all-elements.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\element\emk-all-elements.json`
- `src/features/dashboard/components/shared/rp/element/kbat-all-methods.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\element\kbat-all-methods.json`
- `src/features/dashboard/components/shared/rp/element/pak21-all-activities.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\element\pak21-all-activities.json`
- `src/features/dashboard/components/shared/rp/rph/form/bot-helper/rphBotFields.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\bot-helper\rphBotFields.ts`
- `src/features/dashboard/components/shared/rp/rph/form/bot-helper/rphBotPull.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\bot-helper\rphBotPull.ts`
- `src/features/dashboard/components/shared/rp/rph/form/bot-helper/rphBotSchema.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\bot-helper\rphBotSchema.ts`
- `src/features/dashboard/components/shared/rp/rph/form/bot-helper/useRphBotTable.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\bot-helper\useRphBotTable.ts`
- `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidFields.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidFields.ts`
- `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidPull.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidPull.ts`
- `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidSchema.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidSchema.ts`
- `src/features/dashboard/components/shared/rp/rph/form/mid-helper/useRphMidTable.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\useRphMidTable.ts`
- `src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphForm.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormDelete.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormDelete.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormExport.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExport.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormExportDocx.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExportDocx.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormExportPdf.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExportPdf.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormFooter.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormFooter.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormHeader.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormHeader.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormMainContain.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/rphWeekCalendar.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\rphWeekCalendar.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopFields.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopFields.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopPull.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopPull.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopSchema.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopSchema.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopSupabasePull.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopSupabasePull.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/useRphTopTable.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\useRphTopTable.ts`
- `src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\RphMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/rpm/RpmMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rpm\RpmMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/RpMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\RpMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/rpt/RptMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rpt\RptMainContainer.tsx`
- `src/features/dashboard/components/teacher/TeacherDashboard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\teacher\TeacherDashboard.tsx`
- `src/features/dashboard/components/ui/PaletteUi.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\ui\PaletteUi.tsx`
- `src/lib/authz/permissions.ts` — `C:\Users\dxiau\sip-main\src\lib\authz\permissions.ts`
- `src/lib/authz/roles.ts` — `C:\Users\dxiau\sip-main\src\lib\authz\roles.ts`
- `src/lib/env.ts` — `C:\Users\dxiau\sip-main\src\lib\env.ts`
- `src/lib/mail/resend.ts` — `C:\Users\dxiau\sip-main\src\lib\mail\resend.ts`
- `src/lib/security/argonHash.ts` — `C:\Users\dxiau\sip-main\src\lib\security\argonHash.ts`
- `src/lib/security/createProtectedAction.ts` — `C:\Users\dxiau\sip-main\src\lib\security\createProtectedAction.ts`
- `src/lib/security/cryptoOtp.ts` — `C:\Users\dxiau\sip-main\src\lib\security\cryptoOtp.ts`
- `src/lib/security/errorNormalization.ts` — `C:\Users\dxiau\sip-main\src\lib\security\errorNormalization.ts`
- `src/lib/security/rateLimit.ts` — `C:\Users\dxiau\sip-main\src\lib\security\rateLimit.ts`
- `src/lib/security/secureQuery.ts` — `C:\Users\dxiau\sip-main\src\lib\security\secureQuery.ts`
- `src/lib/supabase/client.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\client.ts`
- `src/lib/supabase/jadualRepository.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\jadualRepository.ts`
- `src/lib/supabase/kelasRepository.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\kelasRepository.ts`
- `src/lib/supabase/queryLimits.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\queryLimits.ts`
- `src/lib/supabase/server.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\server.ts`
- `src/lib/supabase/types.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\types.ts`
- `src/middleware.ts` — `C:\Users\dxiau\sip-main\src\middleware.ts`
- `src/repositories/interfaces.ts` — `C:\Users\dxiau\sip-main\src\repositories\interfaces.ts`
- `src/repositories/supabaseRptRepository.ts` — `C:\Users\dxiau\sip-main\src\repositories\supabaseRptRepository.ts`
- `src/repositories/supabaseUserRepository.ts` — `C:\Users\dxiau\sip-main\src\repositories\supabaseUserRepository.ts`
- `src/types/css.d.ts` — `C:\Users\dxiau\sip-main\src\types\css.d.ts`
- `tailwind.config.js` — `C:\Users\dxiau\sip-main\tailwind.config.js`
- `tsconfig.json` — `C:\Users\dxiau\sip-main\tsconfig.json`
- `tsconfig.tsbuildinfo` — `C:\Users\dxiau\sip-main\tsconfig.tsbuildinfo`

---

## 2. Combined Files Summary: `src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx`

**Target File:** `src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardRpmSection.tsx`)
**Project Root:** `C:\Users\dxiau\sip-main`
**Related Files Combined:** 15

### Included Files Index

- Target: `src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx`
- 1. `src/features/dashboard/components/shared/kelas/KelasCard.tsx` — Imports From (Outgoing) (via `./KelasCard`); Imported By (Incoming) (via `./KelasCardRpmSection`); Exports & Symbols (target imports `KelasCardRpmSection`; references `KelasCardRpmSection`); Path & Name References (mentions `KelasCardRpmSection`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- 2. `src/features/dashboard/components/shared/kelas/helpers/kelasCardCurrentWeekUtils.ts` — Imports From (Outgoing) (via `./helpers/kelasCardCurrentWeekUtils`); Exports & Symbols (target uses `formatMingguLabel`, `getCurrentSchoolWeekNumber`, `isSameWeek`, `parseWeekNumber`)
- 3. `src/features/dashboard/components/shared/kelas/helpers/kelasCardRptProgressStorage.ts` — Imports From (Outgoing) (via `./helpers/kelasCardRptProgressStorage`); Exports & Symbols (target uses `RPT_PROGRESS_STORAGE_KEY`, `RPT_PROGRESS_UPDATED_EVENT`, `RPT_STATUS_SYNC_EVENT`, `RptProgressStoreMap`, `RptStatusValue`, `getRptItemStatus`, `isRptItemDone`, `loadRptProgressMap`, `setRptItemStatus`)
- 4. `src/features/dashboard/components/shared/kelas/helpers/kelasCardRptResolver.ts` — Imports From (Outgoing) (via `./helpers/kelasCardRptResolver`); Exports & Symbols (target uses `RawRptSourceItem`, `resolveKelasRpmEntriesForWeek`)
- 5. `dev-py/md-saved/combined-related-src-features-dashboard-components-shared-kelas-KelasMainContainer.md` — Exports & Symbols (references `KelasCardRpmSection`, `KelasCardRpmSectionProps`); Path & Name References (mentions `KelasCardRpmSection`)
- 6. `dev-py/md-saved/combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md` — Exports & Symbols (references `KelasCardRpmSection`); Path & Name References (mentions `KelasCardRpmSection`)
- 7. `md/tree-2.md` — Exports & Symbols (references `KelasCardRpmSection`); Path & Name References (mentions `KelasCardRpmSection`)
- 8. `src/features/dashboard/components/shared/kelas/CreateClassCard.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- 9. `src/features/dashboard/components/shared/kelas/CreateClassColorPick.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- 10. `src/features/dashboard/components/shared/kelas/CreateClassJadual.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- 11. `src/features/dashboard/components/shared/kelas/JadualSubjek.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- 12. `src/features/dashboard/components/shared/kelas/KelasCardEdit.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- 13. `src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- 14. `src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- 15. `src/features/dashboard/components/shared/kelas/kelasStorage.ts` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)

---

## 3. Target File

### `src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx`

- **Role:** Target File
- **File Name:** `KelasCardRpmSection.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardRpmSection.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx
// src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import type { KelasRpmEntry } from './KelasCard';
import {
  formatMingguLabel,
  getCurrentSchoolWeekNumber,
  isSameWeek,
  parseWeekNumber,
} from './helpers/kelasCardCurrentWeekUtils';
import {
  getRptItemStatus,
  isRptItemDone,
  loadRptProgressMap,
  RPT_PROGRESS_STORAGE_KEY,
  RPT_PROGRESS_UPDATED_EVENT,
  RPT_STATUS_SYNC_EVENT,
  setRptItemStatus,
  type RptProgressStoreMap,
  type RptStatusValue,
} from './helpers/kelasCardRptProgressStorage';
import {
  resolveKelasRpmEntriesForWeek,
  type RawRptSourceItem,
} from './helpers/kelasCardRptResolver';

export interface KelasCardRpmSectionProps {
  rptId?: string | undefined;
  namaKelas: string;
  tahun: number | string;
  subjek: string;
  rpmEntries: readonly KelasRpmEntry[];
  rptSourceItems?: readonly RawRptSourceItem[] | undefined;
  defaultExpanded?: boolean | undefined;
  onToggleEntryStatus?:
    | ((entry: KelasRpmEntry, nextStatus: RptStatusValue) => Promise<void> | void)
    | undefined;
}

const ALL_WEEKS_VALUE = 'ALL_WEEKS';

function ShowIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M2.25 10C3.95 6.65 6.75 4.75 10 4.75C13.25 4.75 16.05 6.65 17.75 10C16.05 13.35 13.25 15.25 10 15.25C6.75 15.25 3.95 13.35 2.25 10Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="2.25" />
    </svg>
  );
}

function HideIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M3 3L17 17M8.4 8.5A2.25 2.25 0 0 0 11.5 11.6M6.3 6.4C4.65 7.4 3.3 8.8 2.25 10C3.95 13.35 6.75 15.25 10 15.25C11.6 15.25 13.05 14.78 14.25 13.95M11.6 5.05C15.1 5.65 16.95 8.15 17.75 10C17.2 11.1 16.5 12.05 15.65 12.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DoneCheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-emerald-600"
    >
      <circle cx="10" cy="10" r="7.5" className="fill-emerald-50" />
      <path
        d="M6.75 10.25L8.9 12.4L13.4 7.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PendingCircleIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-slate-400"
    >
      <circle cx="10" cy="10" r="7.5" />
    </svg>
  );
}

function formatShortMingguNumber(mingguValue: string): string {
  const num = parseWeekNumber(mingguValue);
  return num !== null ? String(num) : mingguValue;
}

function normalizeWeekOptionValue(rawWeek: string | number | undefined): string {
  if (rawWeek === undefined || rawWeek === null) {
    return '';
  }
  const str = String(rawWeek).trim();
  if (!str) {
    return '';
  }
  const num = parseWeekNumber(str);
  if (num !== null) {
    return `Minggu ${num}`;
  }
  return str.replace(/\s+/g, ' ');
}

function matchesSelectedWeekStrict(
  entryMinggu: string | number | undefined,
  selectedWeek: string,
): boolean {
  if (!selectedWeek) {
    return false;
  }
  const normalizedEntry = normalizeWeekOptionValue(entryMinggu);
  const normalizedSelected = normalizeWeekOptionValue(selectedWeek);
  if (!normalizedEntry || !normalizedSelected) {
    return false;
  }
  if (normalizedEntry.toLowerCase() === normalizedSelected.toLowerCase()) {
    return true;
  }
  const numEntry = parseWeekNumber(normalizedEntry);
  const numSelected = parseWeekNumber(normalizedSelected);
  if (numEntry !== null && numSelected !== null) {
    return numEntry === numSelected;
  }
  return false;
}

export function KelasCardRpmSection({
  rptId,
  namaKelas,
  tahun,
  subjek,
  rpmEntries,
  rptSourceItems,
  defaultExpanded = false,
  onToggleEntryStatus,
}: KelasCardRpmSectionProps) {
  const currentWeekNumber = useMemo(() => getCurrentSchoolWeekNumber(), []);
  const currentWeekLabel = useMemo(
    () => formatMingguLabel(currentWeekNumber),
    [currentWeekNumber],
  );

  const [showRpm, setShowRpm] = useState<boolean>(defaultExpanded);
  const [selectedWeek, setSelectedWeek] = useState<string>(currentWeekLabel);
  const [onlyDoneFilter, setOnlyDoneFilter] = useState<boolean>(false);
  const [progressMap, setProgressMap] = useState<RptProgressStoreMap>({});
  const [statusOverrides, setStatusOverrides] = useState<
    Record<string, RptStatusValue>
  >({});

  useEffect(() => {
    setProgressMap(loadRptProgressMap());

    const handleProgressSync = () => {
      setProgressMap(loadRptProgressMap());
      setStatusOverrides({});
    };

    const handleStorageEvent = (event: StorageEvent) => {
      if (event.key === null || event.key === RPT_PROGRESS_STORAGE_KEY) {
        setProgressMap(loadRptProgressMap());
        setStatusOverrides({});
      }
    };

    window.addEventListener(RPT_PROGRESS_UPDATED_EVENT, handleProgressSync);
    window.addEventListener(RPT_STATUS_SYNC_EVENT, handleProgressSync);
    window.addEventListener('storage', handleStorageEvent);
    return () => {
      window.removeEventListener(
        RPT_PROGRESS_UPDATED_EVENT,
        handleProgressSync,
      );
      window.removeEventListener(RPT_STATUS_SYNC_EVENT, handleProgressSync);
      window.removeEventListener('storage', handleStorageEvent);
    };
  }, []);

  const allScopedEntries = useMemo(() => {
    return resolveKelasRpmEntriesForWeek({
      ...(rptId ? { rptId } : {}),
      tahun,
      subjek,
      selectedWeek: currentWeekLabel,
      isAllWeeks: true,
      kelasRpmEntries: rpmEntries,
      ...(rptSourceItems !== undefined
        ? { externalRptItems: rptSourceItems }
        : {}),
    });
  }, [rptId, tahun, subjek, currentWeekLabel, rpmEntries, rptSourceItems]);

  const availableWeeks = useMemo(() => {
    const weekNumbers = new Set<number>();
    const nonNumericLabels = new Map<string, string>();

    for (const entry of allScopedEntries) {
      const normalized = normalizeWeekOptionValue(entry.minggu);
      if (!normalized) {
        continue;
      }

      const parsedNum = parseWeekNumber(normalized);
      if (parsedNum !== null) {
        weekNumbers.add(parsedNum);
      } else {
        const key = normalized.toLowerCase();
        if (!nonNumericLabels.has(key)) {
          nonNumericLabels.set(key, normalized);
        }
      }
    }

    const sortedNumericWeeks = Array.from(weekNumbers)
      .sort((a, b) => a - b)
      .map((weekNum) => `Minggu ${weekNum}`);

    return [...sortedNumericWeeks, ...Array.from(nonNumericLabels.values())];
  }, [allScopedEntries]);

  useEffect(() => {
    if (selectedWeek === ALL_WEEKS_VALUE) {
      return;
    }

    if (availableWeeks.length === 0) {
      if (selectedWeek !== '') {
        setSelectedWeek('');
      }
      return;
    }

    const exactMatch = availableWeeks.find(
      (w) => w.toLowerCase() === selectedWeek.toLowerCase(),
    );
    if (exactMatch) {
      if (exactMatch !== selectedWeek) {
        setSelectedWeek(exactMatch);
      }
      return;
    }

    const matchingCurrentWeek = availableWeeks.find((w) =>
      isSameWeek(w, currentWeekLabel),
    );
    setSelectedWeek(matchingCurrentWeek ?? availableWeeks[0]!);
  }, [availableWeeks, selectedWeek, currentWeekLabel]);

  const isAllWeeksSelected = selectedWeek === ALL_WEEKS_VALUE;

  const resolvedWeekEntries = useMemo(() => {
    if (isAllWeeksSelected) {
      return allScopedEntries;
    }
    if (!selectedWeek) {
      return [];
    }
    return allScopedEntries.filter((entry) =>
      matchesSelectedWeekStrict(entry.minggu, selectedWeek),
    );
  }, [allScopedEntries, isAllWeeksSelected, selectedWeek]);

  const rowsWithDoneState = useMemo(() => {
    return resolvedWeekEntries.map((rpm) => {
      const effectiveMinggu = normalizeWeekOptionValue(rpm.minggu) || selectedWeek;
      const scope = {
        tahun,
        namaKelas,
        subjek,
        minggu: effectiveMinggu,
      };
      const storedStatus = getRptItemStatus(scope, rpm.id, progressMap);
      const syncedDone = isRptItemDone(scope, rpm.id, progressMap);
      const overrideStatus = statusOverrides[rpm.id];
      const explicitStatus = rpm.status?.trim().toLowerCase();

      const isDone =
        overrideStatus !== undefined
          ? overrideStatus === 'Done'
          : storedStatus !== undefined
            ? storedStatus === 'Done'
            : explicitStatus === 'progress' || explicitStatus === 'pending'
              ? false
              : syncedDone ||
                explicitStatus === 'done' ||
                explicitStatus === 'selesai';

      const displayMinggu = effectiveMinggu || '-';
      const shortM = formatShortMingguNumber(displayMinggu);

      return {
        ...rpm,
        status: (isDone ? 'Done' : 'Progress') as RptStatusValue,
        displayMinggu,
        shortM,
        temaText: rpm.tema?.trim() || '-',
        tajukText: rpm.tajuk?.trim() || '-',
        skText: rpm.standardKandungan?.trim() || '-',
        spText: rpm.standardPembelajaran?.trim() || rpm.fokus?.trim() || '-',
        rujukanText: rpm.rujukan?.trim() || '-',
        isDone,
      };
    });
  }, [
    resolvedWeekEntries,
    tahun,
    namaKelas,
    subjek,
    selectedWeek,
    progressMap,
    statusOverrides,
  ]);

  const handleToggleRow = async (
    row: (typeof rowsWithDoneState)[number],
  ): Promise<void> => {
    const nextStatus: RptStatusValue = row.isDone ? 'Progress' : 'Done';
    setStatusOverrides((prev) => ({
      ...prev,
      [row.id]: nextStatus,
    }));

    setRptItemStatus(
      {
        tahun,
        namaKelas,
        subjek,
        minggu: row.displayMinggu,
      },
      row.id,
      nextStatus,
      'ui',
    );
    setProgressMap(loadRptProgressMap());

    if (onToggleEntryStatus) {
      try {
        await onToggleEntryStatus(
          {
            ...row,
            status: nextStatus,
          },
          nextStatus,
        );
      } catch {
        setStatusOverrides((prev) => ({
          ...prev,
          [row.id]: row.isDone ? 'Done' : 'Progress',
        }));
      }
    }
  };

  const doneCount = useMemo(
    () => rowsWithDoneState.filter((row) => row.isDone).length,
    [rowsWithDoneState],
  );

  const visibleRows = useMemo(() => {
    if (!onlyDoneFilter) {
      return rowsWithDoneState;
    }
    return rowsWithDoneState.filter((row) => row.isDone);
  }, [rowsWithDoneState, onlyDoneFilter]);

  const activeWeekLabel = isAllWeeksSelected
    ? 'Semua Minggu'
    : selectedWeek || 'Tiada Minggu';

  return (
    <div className="min-w-0 space-y-2 border-t border-slate-300/70 pt-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <p className="m-0 truncate font-normal text-slate-800">
            Rancangan Pengajaran Mingguan
          </p>
          <span className="shrink-0 font-normal tabular-nums text-slate-500">
            ({doneCount}/{rowsWithDoneState.length})
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowRpm((prev) => !prev)}
          aria-expanded={showRpm}
          aria-pressed={showRpm}
          aria-label={`Togol Rancangan Pengajaran Mingguan ${namaKelas}`}
          title={showRpm ? 'Hide' : 'Show'}
          className={`inline-flex h-7 w-7 items-center justify-center rounded-md border transition focus:outline-none ${
            showRpm
              ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {showRpm ? <ShowIcon /> : <HideIcon />}
        </button>
      </div>

      {showRpm && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--neu-border-radius-sm)] border border-slate-300/80 bg-white/85 px-2.5 py-1.5">
            <span className="truncate font-normal text-slate-700">
              {isAllWeeksSelected
                ? 'Semua Minggu'
                : `${activeWeekLabel}${
                    selectedWeek && isSameWeek(selectedWeek, currentWeekLabel)
                      ? ' (Minggu Semasa)'
                      : ''
                  }`}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setOnlyDoneFilter((prev) => !prev)}
                aria-pressed={onlyDoneFilter}
                className={`rounded-[var(--neu-border-radius-sm)] border px-2 py-0.5 font-normal transition focus:outline-none ${
                  onlyDoneFilter
                    ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Selesai ({doneCount})
              </button>

              <select
                aria-label={`Pilih Minggu RPM ${namaKelas}`}
                value={selectedWeek}
                onChange={(e) => setSelectedWeek(e.target.value)}
                disabled={availableWeeks.length === 0}
                className="rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-2 py-0.5 font-normal text-slate-800 focus:border-slate-500 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
              >
                {availableWeeks.length > 0 ? (
                  <>
                    <option value={ALL_WEEKS_VALUE}>Semua Minggu</option>
                    {availableWeeks.map((weekLabel) => (
                      <option key={weekLabel} value={weekLabel}>
                        {weekLabel}
                        {isSameWeek(weekLabel, currentWeekLabel)
                          ? ' (Semasa)'
                          : ''}
                      </option>
                    ))}
                  </>
                ) : (
                  <option value="">Tiada Minggu</option>
                )}
              </select>
            </div>
          </div>

          {visibleRows.length > 0 ? (
            <div className="w-full max-w-full overflow-x-auto rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/95">
              <table className="w-full min-w-[760px] border-collapse text-left font-normal text-slate-900">
                <thead>
                  <tr className="border-b border-slate-300 bg-slate-100/90 text-slate-800">
                    <th className="px-2.5 py-2 font-normal">Status</th>
                    <th className="px-2.5 py-2 font-normal">M</th>
                    <th className="px-2.5 py-2 font-normal">Tema</th>
                    <th className="px-2.5 py-2 font-normal">Tajuk / Aktiviti</th>
                    <th className="px-2.5 py-2 font-normal">
                      Standard Kandungan
                    </th>
                    <th className="px-2.5 py-2 font-normal">
                      Standard Pembelajaran
                    </th>
                    <th className="px-2.5 py-2 font-normal">Rujukan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {visibleRows.map((rpm) => (
                    <tr
                      key={rpm.id}
                      className={
                        rpm.isDone ? 'bg-emerald-50/60' : 'bg-white/90'
                      }
                    >
                      <td className="px-2.5 py-2 align-top">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={rpm.isDone}
                          onClick={() => void handleToggleRow(rpm)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-800 transition hover:bg-slate-50 focus:outline-none"
                          title={
                            rpm.isDone
                              ? 'Klik untuk tukar kepada Progress'
                              : 'Klik untuk tukar kepada Done'
                          }
                        >
                          {rpm.isDone ? (
                            <DoneCheckIcon />
                          ) : (
                            <PendingCircleIcon />
                          )}
                          <span>{rpm.isDone ? 'Done' : 'Progress'}</span>
                        </button>
                      </td>
                      <td className="px-2.5 py-2 align-top tabular-nums">
                        {rpm.shortM}
                      </td>
                      <td className="px-2.5 py-2 align-top text-slate-800">
                        {rpm.temaText}
                      </td>
                      <td className="px-2.5 py-2 align-top text-slate-900">
                        {rpm.tajukText}
                      </td>
                      <td className="px-2.5 py-2 align-top text-slate-700">
                        {rpm.skText}
                      </td>
                      <td className="px-2.5 py-2 align-top text-slate-700">
                        {rpm.spText}
                      </td>
                      <td className="px-2.5 py-2 align-top text-slate-600">
                        {rpm.rujukanText}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/80 px-3 py-3 text-center font-normal text-slate-500">
              {onlyDoneFilter
                ? `Tiada rekod RPH selesai untuk ${activeWeekLabel}.`
                : `Tiada rekod RPM untuk ${activeWeekLabel}.`}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default KelasCardRpmSection;
```

---

## 4. Combined Related Files

### `src/features/dashboard/components/shared/kelas/KelasCard.tsx`

- **Role:** Imports From (Outgoing) (via `./KelasCard`); Imported By (Incoming) (via `./KelasCardRpmSection`); Exports & Symbols (target imports `KelasCardRpmSection`; references `KelasCardRpmSection`); Path & Name References (mentions `KelasCardRpmSection`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `KelasCard.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCard.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/KelasCard.tsx
// src/features/dashboard/components/shared/kelas/KelasCard.tsx
'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  formatSubjekShort,
  JadualSubjek,
  type JadualSubjekSlot,
} from './JadualSubjek';
import {
  KELAS_CARD_THEMES,
  KelasCardEdit,
  type KelasCardTheme,
} from './KelasCardEdit';
import { KelasCardMuridSection } from './KelasCardMuridSection';
import { KelasCardRpmSection } from './KelasCardRpmSection';
import {
  loadKelasFromStorage,
  saveKelasToStorage,
} from './helpers/kelasCardKelasStorage';

export { KELAS_CARD_THEMES, type KelasCardTheme } from './KelasCardEdit';

export interface KelasRpmEntry {
  id: string;
  rptId?: string | undefined;
  minggu: string;
  tema?: string | undefined;
  tajuk: string;
  standardKandungan?: string | undefined;
  standardPembelajaran?: string | undefined;
  rujukan?: string | undefined;
  fokus: string;
  status?: string | undefined;
}

export interface KelasMuridEntry {
  id: string;
  nama: string;
  markah?: number | string | undefined;
  tahapPenguasaan?: string | undefined;
}

export interface KelasCardData {
  id: string;
  rptId?: string | undefined;
  namaKelas: string;
  tahun: number | string;
  subjek: string;
  jadual?: readonly JadualSubjekSlot[] | undefined;
  rpmList?: readonly KelasRpmEntry[] | undefined;
  muridList?: readonly KelasMuridEntry[] | undefined;
  theme?: KelasCardTheme | undefined;
}

export interface KelasCardProps {
  className?: string | undefined;
  kelas: KelasCardData;
  siblingKelas?: readonly KelasCardData[] | undefined;
  colorIndex?: number | undefined;
  defaultExpanded?: boolean | undefined;
  onSelectKelas?: ((kelas: KelasCardData) => void) | undefined;
  onEditKelas?: ((updatedKelas: KelasCardData) => void) | undefined;
  onDeleteKelas?: ((kelasId: string) => void) | undefined;
}

interface NormalizableJadualSlot {
  hari: string;
  masa: string;
  subjek?: string | undefined;
  kumpulan?: string | undefined;
}

const ELLIPSIS_ICON_SRC = '/icons/ellipsis-vertical.svg';
const KELAS_UPDATED_EVENT = 'erph:kelas:updated';

const FOOTER_MATCHED_BASE_BUTTON =
  '!h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.75em] !py-[0.45em] font-normal leading-none sm:!px-[1.25em] sm:!py-[0.65em]';

function formatKelasHeadingLabel(
  tahun: number | string | undefined,
  namaKelas: string,
): string {
  const trimmedName = namaKelas.trim();
  const rawTahun = String(tahun ?? '').trim();
  if (!rawTahun) {
    return trimmedName;
  }

  const tahunDigits = rawTahun.match(/\d+/)?.[0] ?? rawTahun;
  if (!trimmedName) {
    return tahunDigits;
  }

  const startsWithSameTahun = new RegExp(
    `^(?:tahun\\s*)?${tahunDigits}(?:\\s+|$)`,
    'i',
  ).test(trimmedName);

  if (startsWithSameTahun) {
    return trimmedName;
  }

  return `${tahunDigits} ${trimmedName}`;
}

function normalizeCompactRange(masa: string): {
  startStr: string;
  endStr: string;
  startMin: number;
  endMin: number;
} {
  const cleaned = masa
    .replace(/\s+/g, '')
    .replace(/[–—]/g, '-')
    .replace(/:/g, '');
  const match = cleaned.match(/^(\d{3,4})-(\d{3,4})$/);
  if (!match?.[1] || !match?.[2]) {
    return { startStr: '', endStr: '', startMin: -1, endMin: -1 };
  }

  const startStr = match[1].padStart(4, '0');
  const endStr = match[2].padStart(4, '0');

  const sh = Number.parseInt(startStr.slice(0, 2), 10);
  const sm = Number.parseInt(startStr.slice(2, 4), 10);
  const eh = Number.parseInt(endStr.slice(0, 2), 10);
  const em = Number.parseInt(endStr.slice(2, 4), 10);

  if (
    Number.isNaN(sh) ||
    Number.isNaN(sm) ||
    Number.isNaN(eh) ||
    Number.isNaN(em) ||
    sm >= 60 ||
    em >= 60
  ) {
    return { startStr, endStr, startMin: -1, endMin: -1 };
  }

  return {
    startStr,
    endStr,
    startMin: sh * 60 + sm,
    endMin: eh * 60 + em,
  };
}

function getSubjectCompareKey(
  subjek: string | undefined,
  fallback: string,
): string {
  const raw =
    typeof subjek === 'string' && subjek.trim().length > 0
      ? subjek.trim()
      : fallback.trim();
  const shortCode = formatSubjekShort(raw);
  return (shortCode || raw).toLowerCase();
}

export function mergeAdjacentSameSubjekSlots(
  slots: readonly JadualSubjekSlot[] | undefined,
  defaultSubjek: string,
): JadualSubjekSlot[] {
  const rawList: readonly unknown[] = Array.isArray(slots) ? slots : [];
  if (rawList.length === 0) {
    return [];
  }

  const validSlots: NormalizableJadualSlot[] = [];
  for (const item of rawList) {
    if (typeof item !== 'object' || item === null) {
      continue;
    }
    const rec = item as Record<string, unknown>;
    const rawHari = typeof rec.hari === 'string' ? rec.hari.trim() : '';
    const rawMasa = typeof rec.masa === 'string' ? rec.masa.trim() : '';
    if (!rawHari || !rawMasa) {
      continue;
    }
    const rawSubjek = typeof rec.subjek === 'string' ? rec.subjek : undefined;
    const rawKumpulan =
      typeof rec.kumpulan === 'string' ? rec.kumpulan : undefined;

    validSlots.push({
      hari: rawHari,
      masa: rawMasa,
      ...(rawSubjek !== undefined ? { subjek: rawSubjek } : {}),
      ...(rawKumpulan !== undefined ? { kumpulan: rawKumpulan } : {}),
    });
  }

  if (validSlots.length <= 1) {
    return validSlots as JadualSubjekSlot[];
  }

  const byDay = new Map<string, NormalizableJadualSlot[]>();
  for (const slot of validSlots) {
    const dayKey = slot.hari;
    const list = byDay.get(dayKey) ?? [];
    list.push(slot);
    byDay.set(dayKey, list);
  }

  const mergedResult: NormalizableJadualSlot[] = [];

  for (const daySlots of byDay.values()) {
    const sorted = [...daySlots].sort((a, b) => {
      const aRange = normalizeCompactRange(a.masa);
      const bRange = normalizeCompactRange(b.masa);
      if (
        aRange.startMin >= 0 &&
        bRange.startMin >= 0 &&
        aRange.startMin !== bRange.startMin
      ) {
        return aRange.startMin - bRange.startMin;
      }
      return a.masa.localeCompare(b.masa);
    });

    let current: NormalizableJadualSlot | null = null;
    let currentRange = { startStr: '', endStr: '', startMin: -1, endMin: -1 };

    for (const slot of sorted) {
      const slotRange = normalizeCompactRange(slot.masa);
      if (!current) {
        current = { ...slot };
        currentRange = slotRange;
        continue;
      }

      const sameSubject =
        getSubjectCompareKey(current.subjek, defaultSubjek) ===
        getSubjectCompareKey(slot.subjek, defaultSubjek);

      const isAdjacent =
        currentRange.endMin >= 0 &&
        slotRange.startMin >= 0 &&
        slotRange.startMin <= currentRange.endMin;

      if (sameSubject && isAdjacent) {
        const nextEndStr =
          slotRange.endMin > currentRange.endMin
            ? slotRange.endStr
            : currentRange.endStr;
        const nextEndMin = Math.max(currentRange.endMin, slotRange.endMin);
        const nextStartStr = currentRange.startStr || slotRange.startStr;

        current = {
          ...current,
          masa:
            nextStartStr && nextEndStr
              ? `${nextStartStr}-${nextEndStr}`
              : current.masa,
        };
        currentRange = {
          startStr: nextStartStr,
          endStr: nextEndStr,
          startMin: currentRange.startMin,
          endMin: nextEndMin,
        };
      } else {
        mergedResult.push(current);
        current = { ...slot };
        currentRange = slotRange;
      }
    }

    if (current) {
      mergedResult.push(current);
    }
  }

  return mergedResult as JadualSubjekSlot[];
}

function getSlotSurfaceHex(surfaceHex: string): string {
  const normalized = surfaceHex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    return '#ffffff';
  }
  const r = Number.parseInt(normalized.slice(0, 2), 16);
  const g = Number.parseInt(normalized.slice(2, 4), 16);
  const b = Number.parseInt(normalized.slice(4, 6), 16);
  const blend = (channel: number) => Math.round(channel * 0.45 + 255 * 0.55);
  return `rgb(${blend(r)}, ${blend(g)}, ${blend(b)})`;
}

function EllipsisVerticalIcon() {
  return (
    <span
      aria-hidden="true"
      style={{
        WebkitMaskImage: `url(${ELLIPSIS_ICON_SRC})`,
        maskImage: `url(${ELLIPSIS_ICON_SRC})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
      }}
      className="inline-block h-4 w-4 shrink-0 bg-current"
    />
  );
}

interface DeleteKelasConfirmPopupProps {
  namaKelas: string;
  subjek: string;
  onCancel: () => void;
  onConfirm: () => void;
}

function DeleteKelasConfirmPopup({
  namaKelas,
  subjek,
  onCancel,
  onConfirm,
}: DeleteKelasConfirmPopupProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-kelas-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 text-left shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h4
          id="delete-kelas-popup-title"
          className="m-0 text-base font-medium text-slate-900"
        >
          Are you sure you want to delete this data?
        </h4>
        <p className="mt-2 mb-0 text-xs text-slate-600">
          Kelas:{' '}
          <span className="font-medium text-slate-900">
            {namaKelas} ({subjek})
          </span>
        </p>

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg border border-rose-600 bg-rose-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-rose-700 focus:outline-none"
          >
            Padam
          </button>
        </div>
      </div>
    </div>
  );
}

function persistEditedKelasToStorage(updatedKelas: KelasCardData): void {
  const existing = loadKelasFromStorage([]);
  const next = existing.map((item) =>
    item.id === updatedKelas.id ? { ...item, ...updatedKelas } : item,
  );
  saveKelasToStorage(next);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(KELAS_UPDATED_EVENT));
  }
}

export function KelasCard({
  className = '',
  kelas,
  siblingKelas = [],
  colorIndex = 0,
  defaultExpanded = false,
  onSelectKelas,
  onEditKelas,
  onDeleteKelas,
}: KelasCardProps) {
  const [localKelas, setLocalKelas] = useState<KelasCardData>(kelas);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [isEditingCard, setIsEditingCard] = useState<boolean>(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState<boolean>(false);

  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setLocalKelas(kelas);
  }, [kelas]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [menuOpen]);

  const fallbackTheme =
    KELAS_CARD_THEMES[Math.abs(colorIndex) % KELAS_CARD_THEMES.length] ??
    KELAS_CARD_THEMES[0]!;
  const activeTheme = localKelas.theme ?? fallbackTheme;
  const rpmEntries = localKelas.rpmList ?? [];
  const muridEntries = localKelas.muridList ?? [];

  const kelasHeadingLabel = useMemo(
    () => formatKelasHeadingLabel(localKelas.tahun, localKelas.namaKelas),
    [localKelas.tahun, localKelas.namaKelas],
  );

  const mergedJadualSlots = useMemo(
    () => mergeAdjacentSameSubjekSlots(localKelas.jadual, localKelas.subjek),
    [localKelas.jadual, localKelas.subjek],
  );

  const slotSurfaceHex = useMemo(
    () => getSlotSurfaceHex(activeTheme.surfaceHex),
    [activeTheme.surfaceHex],
  );

  const handleSaveEditedKelas = (updated: KelasCardData): void => {
    const normalizedUpdated: KelasCardData = {
      ...updated,
      jadual: mergeAdjacentSameSubjekSlots(updated.jadual, updated.subjek),
    };
    setLocalKelas(normalizedUpdated);
    setIsEditingCard(false);
    if (onEditKelas) {
      onEditKelas(normalizedUpdated);
    } else {
      persistEditedKelasToStorage(normalizedUpdated);
    }
  };

  const handleConfirmDelete = (): void => {
    setConfirmDeleteOpen(false);
    onDeleteKelas?.(localKelas.id);
  };

  if (isEditingCard) {
    return (
      <KelasCardEdit
        className={className}
        kelas={localKelas}
        siblingKelas={siblingKelas}
        initialTheme={activeTheme}
        onCancel={() => setIsEditingCard(false)}
        onSave={handleSaveEditedKelas}
      />
    );
  }

  return (
    <article
      aria-label={`Kelas ${kelasHeadingLabel}`}
      style={{
        fontFamily: 'var(--neu-font-family)',
        backgroundColor: activeTheme.surfaceHex,
      }}
      className={`uni-font-scope neu-card -ml-4 -mr-4 flex w-[calc(100%+2rem)] min-w-0 flex-col justify-between gap-2 rounded-[var(--neu-border-radius-md)] border border-slate-300 p-1.5 font-normal sm:mx-0 sm:w-full sm:max-w-full sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <div className="min-w-0 space-y-4">
        {/* Top bar: Tahun + Nama Kelas on left, Subjek + 3-dot menu on top right */}
        <div className="flex min-w-0 items-center justify-between gap-2 border-b border-slate-300/70 pb-3">
          <h3 className="m-0 min-w-0 truncate font-normal text-slate-900">
            {kelasHeadingLabel}
          </h3>

          <div className="flex shrink-0 items-center gap-1.5">
            <span
              className={`rounded-[var(--neu-border-radius-sm)] border px-3 py-1 font-normal ${activeTheme.badgeClass}`}
            >
              {localKelas.subjek}
            </span>

            <div ref={menuContainerRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                aria-label={`Pilihan tindakan ${kelasHeadingLabel}`}
                title="Tindakan"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-300/90 bg-white/90 text-slate-700 transition hover:bg-white focus:outline-none"
              >
                <EllipsisVerticalIcon />
              </button>

              {menuOpen ? (
                <div
                  role="menu"
                  className="absolute right-0 z-30 mt-1.5 w-32 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setIsEditingCard(true);
                    }}
                    className="flex w-full items-center px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    Edit
                  </button>

                  {onDeleteKelas ? (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMenuOpen(false);
                        setConfirmDeleteOpen(true);
                      }}
                      className="flex w-full items-center px-3 py-1.5 text-xs font-medium text-rose-600 transition hover:bg-rose-50"
                    >
                      Padam
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* JadualSubjek shown directly without label or visibility toggle */}
        <JadualSubjek
          className="max-sm:uni-font-tiny"
          slots={mergedJadualSlots}
          headerBgColor={activeTheme.headerHex}
          slotBgColor={activeTheme.headerHex}
          emptySlotBgColor={slotSurfaceHex}
        />

        {/* Rancangan Pengajaran Mingguan section */}
        <KelasCardRpmSection
          rptId={localKelas.rptId}
          namaKelas={localKelas.namaKelas}
          tahun={localKelas.tahun}
          subjek={localKelas.subjek}
          rpmEntries={rpmEntries}
          defaultExpanded={defaultExpanded}
        />

        {/* Murid section */}
        <KelasCardMuridSection
          namaKelas={localKelas.namaKelas}
          muridEntries={muridEntries}
          defaultExpanded={defaultExpanded}
        />
      </div>

      {onSelectKelas ? (
        <div className="flex items-center justify-end gap-[0.75rem] pt-1 sm:gap-[1rem]">
          <button
            type="button"
            onClick={() => onSelectKelas(localKelas)}
            className={`neu-button neu-button-primary ${FOOTER_MATCHED_BASE_BUTTON}`}
          >
            Pilih Kelas
          </button>
        </div>
      ) : null}

      {confirmDeleteOpen ? (
        <DeleteKelasConfirmPopup
          namaKelas={kelasHeadingLabel}
          subjek={localKelas.subjek}
          onCancel={() => setConfirmDeleteOpen(false)}
          onConfirm={handleConfirmDelete}
        />
      ) : null}
    </article>
  );
}

export default KelasCard;
```

---

### `src/features/dashboard/components/shared/kelas/helpers/kelasCardCurrentWeekUtils.ts`

- **Role:** Imports From (Outgoing) (via `./helpers/kelasCardCurrentWeekUtils`); Exports & Symbols (target uses `formatMingguLabel`, `getCurrentSchoolWeekNumber`, `isSameWeek`, `parseWeekNumber`)
- **File Name:** `kelasCardCurrentWeekUtils.ts`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardCurrentWeekUtils.ts`

```ts
// src/features/dashboard/components/shared/kelas/helpers/kelasCardCurrentWeekUtils.ts
// src/features/dashboard/components/shared/kelas/helpers/kelasCardCurrentWeekUtils.ts

export const DEFAULT_TOTAL_SCHOOL_WEEKS = 42;

/**
 * Resolves the ISO-style week number (1..53) for a given date.
 * Defaults to today's date (`new Date()`).
 */
export function getIsoWeekNumber(date: Date = new Date()): number {
  const target = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()),
  );
  const dayNumber = target.getUTCDay() || 7;
  target.setUTCDate(target.getUTCDate() + 4 - dayNumber);
  const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
  const diffDays = Math.floor(
    (target.getTime() - yearStart.getTime()) / 86_400_000,
  );
  return Math.ceil((diffDays + 1) / 7);
}

/**
 * Resolves the current academic week number (clamped to 1..maxWeeks)
 * based on today's date (or an optional reference school start date).
 */
export function getCurrentSchoolWeekNumber(
  date: Date = new Date(),
  schoolStartDate?: Date,
  maxWeeks: number = DEFAULT_TOTAL_SCHOOL_WEEKS,
): number {
  if (schoolStartDate instanceof Date && !Number.isNaN(schoolStartDate.getTime())) {
    const startUtc = Date.UTC(
      schoolStartDate.getFullYear(),
      schoolStartDate.getMonth(),
      schoolStartDate.getDate(),
    );
    const currentUtc = Date.UTC(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
    );
    const diffWeeks = Math.floor((currentUtc - startUtc) / (7 * 86_400_000)) + 1;
    return Math.min(Math.max(diffWeeks, 1), maxWeeks);
  }

  const isoWeek = getIsoWeekNumber(date);
  return Math.min(Math.max(isoWeek, 1), maxWeeks);
}

/**
 * Extracts a numeric week index from strings like "Minggu 12", "M12", or "12".
 */
export function parseWeekNumber(weekValue: string | number): number | null {
  if (typeof weekValue === 'number') {
    return Number.isFinite(weekValue) && weekValue > 0
      ? Math.floor(weekValue)
      : null;
  }

  const trimmed = weekValue.trim();
  if (!trimmed) {
    return null;
  }

  const match = trimmed.match(/\d+/);
  if (!match?.[0]) {
    return null;
  }

  const parsed = Number.parseInt(match[0], 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

/**
 * Formats a week number or raw label into canonical "Minggu X" format.
 */
export function formatMingguLabel(weekValue: string | number): string {
  const num = parseWeekNumber(weekValue);
  if (num !== null) {
    return `Minggu ${num}`;
  }
  const raw = String(weekValue).trim();
  return raw || 'Minggu 1';
}

/**
 * Compares two week representations (e.g. "Minggu 5" vs 5 vs "M5") for equality.
 */
export function isSameWeek(
  a: string | number,
  b: string | number,
): boolean {
  const numA = parseWeekNumber(a);
  const numB = parseWeekNumber(b);
  if (numA !== null && numB !== null) {
    return numA === numB;
  }
  return (
    String(a).trim().toLowerCase() === String(b).trim().toLowerCase()
  );
}
```

---

### `src/features/dashboard/components/shared/kelas/helpers/kelasCardRptProgressStorage.ts`

- **Role:** Imports From (Outgoing) (via `./helpers/kelasCardRptProgressStorage`); Exports & Symbols (target uses `RPT_PROGRESS_STORAGE_KEY`, `RPT_PROGRESS_UPDATED_EVENT`, `RPT_STATUS_SYNC_EVENT`, `RptProgressStoreMap`, `RptStatusValue`, `getRptItemStatus`, `isRptItemDone`, `loadRptProgressMap`, `setRptItemStatus`)
- **File Name:** `kelasCardRptProgressStorage.ts`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardRptProgressStorage.ts`

```ts
// src/features/dashboard/components/shared/kelas/helpers/kelasCardRptProgressStorage.ts
// src/features/dashboard/components/shared/kelas/helpers/kelasCardRptProgressStorage.ts
import { formatMingguLabel } from './kelasCardCurrentWeekUtils';

export type RptDownloadChannel = 'pdf' | 'docx' | 'ui';
export type RptStatusValue = 'Progress' | 'Done';

export interface RptItemProgressRecord {
  scopeKey: string;
  tahun: string;
  namaKelas: string;
  subjek: string;
  minggu: string;
  itemId: string;
  done: boolean;
  status: RptStatusValue;
  channel: RptDownloadChannel;
  updatedAt: string;
}

export interface RptClassScope {
  tahun: string | number;
  namaKelas: string;
  subjek: string;
  minggu: string | number;
}

export type RptProgressStoreMap = Record<string, RptItemProgressRecord>;

export const RPT_PROGRESS_STORAGE_KEY = 'erph:rpt:progress:v1';
export const RPT_PROGRESS_UPDATED_EVENT = 'erph:rpt-progress:updated';
export const RPT_STATUS_SYNC_EVENT = 'sip:rpm-sync';

function normalizeToken(value: string | number): string {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function normalizeTahunToken(tahun: string | number): string {
  const raw = normalizeToken(tahun);
  const digits = raw.match(/\d+/)?.[0];
  return digits ? `tahun ${digits}` : raw;
}

function extractWeekToken(minggu: string | number): string {
  const formatted = formatMingguLabel(minggu);
  const digits = formatted.match(/\d+/)?.[0];
  return digits ? `minggu ${digits}` : normalizeToken(formatted);
}

export function buildRptClassPrefix(
  tahun: string | number,
  namaKelas: string,
  subjek: string,
): string {
  return [
    normalizeTahunToken(tahun),
    normalizeToken(namaKelas),
    normalizeToken(subjek),
  ].join('::');
}

export function buildRptItemScopeKey(
  scope: RptClassScope,
  itemId: string,
): string {
  const classPrefix = buildRptClassPrefix(
    scope.tahun,
    scope.namaKelas,
    scope.subjek,
  );
  const mingguToken = extractWeekToken(scope.minggu);
  const itemToken = normalizeToken(itemId);
  return `${classPrefix}::${mingguToken}::${itemToken}`;
}

export function loadRptProgressMap(): RptProgressStoreMap {
  if (typeof window === 'undefined') {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(RPT_PROGRESS_STORAGE_KEY);
    if (!raw) {
      return {};
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    return parsed as RptProgressStoreMap;
  } catch {
    return {};
  }
}

export function saveRptProgressMap(map: RptProgressStoreMap): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(RPT_PROGRESS_STORAGE_KEY, JSON.stringify(map));
    window.dispatchEvent(new Event(RPT_PROGRESS_UPDATED_EVENT));
    window.dispatchEvent(new Event(RPT_STATUS_SYNC_EVENT));
  } catch {
    // Ignore storage quota or private mode errors cleanly
  }
}

export function getRptItemStatus(
  scope: RptClassScope,
  itemId: string,
  progressMap?: RptProgressStoreMap,
): RptStatusValue | undefined {
  const map = progressMap ?? loadRptProgressMap();
  const key = buildRptItemScopeKey(scope, itemId);
  const record = map[key];
  if (record) {
    return record.done || record.status === 'Done' ? 'Done' : 'Progress';
  }

  const targetItem = normalizeToken(itemId);
  const targetWeek = extractWeekToken(scope.minggu);
  const targetPrefix = buildRptClassPrefix(
    scope.tahun,
    scope.namaKelas,
    scope.subjek,
  );

  for (const entry of Object.values(map)) {
    if (!entry || typeof entry !== 'object') {
      continue;
    }
    const entryItem = normalizeToken(entry.itemId ?? '');
    if (entryItem !== targetItem) {
      continue;
    }
    const entryWeek = extractWeekToken(entry.minggu ?? '');
    if (targetWeek && entryWeek && targetWeek !== entryWeek) {
      continue;
    }
    const entryPrefix = buildRptClassPrefix(
      entry.tahun ?? '',
      entry.namaKelas ?? '',
      entry.subjek ?? '',
    );
    const sameClass =
      !normalizeToken(scope.namaKelas) ||
      !normalizeToken(entry.namaKelas) ||
      entryPrefix === targetPrefix;
    if (sameClass) {
      return entry.done || entry.status === 'Done' ? 'Done' : 'Progress';
    }
  }

  return undefined;
}

export function isRptItemDone(
  scope: RptClassScope,
  itemId: string,
  progressMap?: RptProgressStoreMap,
): boolean {
  return getRptItemStatus(scope, itemId, progressMap) === 'Done';
}

export function setRptItemStatus(
  scope: RptClassScope,
  itemId: string,
  nextStatus: RptStatusValue,
  channel: RptDownloadChannel = 'ui',
): RptProgressStoreMap {
  const cleanId = itemId.trim();
  if (!cleanId) {
    return loadRptProgressMap();
  }

  const current = loadRptProgressMap();
  const next: RptProgressStoreMap = { ...current };
  const key = buildRptItemScopeKey(scope, cleanId);
  const isDone = nextStatus === 'Done';

  next[key] = {
    scopeKey: key,
    tahun: normalizeTahunToken(scope.tahun),
    namaKelas: scope.namaKelas.trim(),
    subjek: scope.subjek.trim(),
    minggu: formatMingguLabel(scope.minggu),
    itemId: cleanId,
    done: isDone,
    status: nextStatus,
    channel,
    updatedAt: new Date().toISOString(),
  };

  saveRptProgressMap(next);
  return next;
}

export function markRptItemsDone(
  scope: RptClassScope,
  itemIds: readonly string[],
  channel: RptDownloadChannel,
): RptProgressStoreMap {
  const current = loadRptProgressMap();
  const next: RptProgressStoreMap = { ...current };
  const nowIso = new Date().toISOString();
  const normalizedMinggu = formatMingguLabel(scope.minggu);

  for (const rawId of itemIds) {
    const itemId = rawId.trim();
    if (!itemId) {
      continue;
    }
    const key = buildRptItemScopeKey(scope, itemId);
    next[key] = {
      scopeKey: key,
      tahun: normalizeTahunToken(scope.tahun),
      namaKelas: scope.namaKelas.trim(),
      subjek: scope.subjek.trim(),
      minggu: normalizedMinggu,
      itemId,
      done: true,
      status: 'Done',
      channel,
      updatedAt: nowIso,
    };
  }

  saveRptProgressMap(next);
  return next;
}

export function toggleRptItemDone(
  scope: RptClassScope,
  itemId: string,
  channel: RptDownloadChannel = 'pdf',
): RptProgressStoreMap {
  const currentlyDone = isRptItemDone(scope, itemId);
  return setRptItemStatus(
    scope,
    itemId,
    currentlyDone ? 'Progress' : 'Done',
    channel,
  );
}
```

---

### `src/features/dashboard/components/shared/kelas/helpers/kelasCardRptResolver.ts`

- **Role:** Imports From (Outgoing) (via `./helpers/kelasCardRptResolver`); Exports & Symbols (target uses `RawRptSourceItem`, `resolveKelasRpmEntriesForWeek`)
- **File Name:** `kelasCardRptResolver.ts`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardRptResolver.ts`

```ts
// src/features/dashboard/components/shared/kelas/helpers/kelasCardRptResolver.ts
// src/features/dashboard/components/shared/kelas/helpers/kelasCardRptResolver.ts
import { loadDefaultRptDatasets } from '@/data/curriculum/seedLoader';
import type { KelasRpmEntry } from '../KelasCard';
import {
  formatMingguLabel,
  isSameWeek,
  parseWeekNumber,
} from './kelasCardCurrentWeekUtils';

export interface RawRptSourceItem {
  id?: string | undefined;
  rptId?: string | undefined;
  minggu?: string | number | undefined;
  week?: string | number | undefined;
  m?: string | number | undefined;
  tema?: string | undefined;
  theme?: string | undefined;
  tajuk?: string | undefined;
  tajukAktiviti?: string | undefined;
  tajuk_aktiviti?: string | undefined;
  aktiviti?: string | undefined;
  topic?: string | undefined;
  title?: string | undefined;
  unit?: string | undefined;
  standardKandungan?: string | undefined;
  standard_kandungan?: string | undefined;
  contentStandard?: string | undefined;
  sk?: string | undefined;
  standardPembelajaran?: string | undefined;
  standard_pembelajaran?: string | undefined;
  learningStandard?: string | undefined;
  sp?: string | undefined;
  rujukan?: string | undefined;
  reference?: string | undefined;
  fokus?: string | undefined;
  kemahiran?: string | undefined;
  status?: string | undefined;
  tahun?: string | number | undefined;
  tingkatan?: string | number | undefined;
  cohortLabel?: string | undefined;
  year?: string | number | undefined;
  subjek?: string | undefined;
  subject?: string | undefined;
  items?: readonly RawRptSourceItem[] | undefined;
  entries?: readonly RawRptSourceItem[] | undefined;
  weeks?: readonly RawRptSourceItem[] | undefined;
}

interface InheritedRptContext {
  tahun?: string | number | undefined;
  subjek?: string | undefined;
  minggu?: string | number | undefined;
  rptId?: string | undefined;
}

function toSafeString(value: unknown): string {
  if (
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  ) {
    return String(value);
  }
  return '';
}

function normalizeText(value: unknown): string {
  return toSafeString(value)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function extractTahunNumber(item: RawRptSourceItem): string {
  const raw =
    item.tahun ?? item.tingkatan ?? item.cohortLabel ?? item.year;
  const digits = toSafeString(raw).match(/\d+/)?.[0];
  return digits ? digits : normalizeText(raw);
}

function normalizeSubjekName(subjek: string | undefined): string {
  const raw = normalizeText(subjek);
  if (!raw) return '';
  if (raw === 'bm' || raw.includes('bahasa melayu')) return 'bahasa melayu';
  if (
    raw === 'bi' ||
    raw.includes('bahasa inggeris') ||
    raw.includes('english')
  ) {
    return 'bahasa inggeris';
  }
  if (raw === 'mat' || raw === 'mt' || raw.includes('matematik')) {
    return 'matematik';
  }
  if (raw === 'sn' || raw.includes('sains')) return 'sains';
  if (raw === 'sej' || raw === 'sj' || raw.includes('sejarah')) {
    return 'sejarah';
  }
  return raw;
}

function loadSeededRptRows(): RawRptSourceItem[] {
  try {
    const datasets = loadDefaultRptDatasets();
    const rows: RawRptSourceItem[] = [];

    for (const dataset of datasets) {
      const datasetRptId = `${dataset.level}:${dataset.subject}:${dataset.cohortLabel}`
        .toLowerCase()
        .replace(/\s+/g, '-');

      dataset.items.forEach((unit, idx) => {
        rows.push({
          id: `${datasetRptId}-w${unit.week}-${idx + 1}`,
          rptId: datasetRptId,
          week: unit.week,
          theme: unit.theme,
          topic: unit.topic,
          contentStandard: unit.contentStandard,
          learningStandard: unit.learningStandard,
          cohortLabel: dataset.cohortLabel,
          subject: dataset.subject,
        });
      });
    }

    return rows;
  } catch {
    return [];
  }
}

/**
 * Flattens nested RPT JSON structures (e.g. week wrappers with `items` / `entries`)
 * into flat row items while preserving week/tahun/subjek/rptId context.
 */
function flattenRptJsonRecords(
  records: readonly RawRptSourceItem[],
  inherited: InheritedRptContext = {},
): RawRptSourceItem[] {
  const output: RawRptSourceItem[] = [];

  for (const record of records) {
    if (!record || typeof record !== 'object') continue;

    const nextTahun =
      record.tahun ??
      record.tingkatan ??
      record.cohortLabel ??
      record.year ??
      inherited.tahun;
    const nextSubjek = record.subjek ?? record.subject ?? inherited.subjek;
    const nextMinggu =
      record.minggu ?? record.week ?? record.m ?? inherited.minggu;
    const nextRptId = record.rptId ?? inherited.rptId;

    const nextContext: InheritedRptContext = {
      tahun: nextTahun,
      subjek: nextSubjek,
      minggu: nextMinggu,
      rptId: nextRptId,
    };

    const nestedList =
      record.items ?? record.entries ?? record.weeks ?? undefined;

    if (Array.isArray(nestedList) && nestedList.length > 0) {
      const childRows = flattenRptJsonRecords(nestedList, nextContext);
      output.push(...childRows);
    } else {
      output.push({
        ...record,
        ...(nextTahun !== undefined && record.tahun === undefined
          ? { tahun: nextTahun }
          : {}),
        ...(nextSubjek !== undefined && record.subjek === undefined
          ? { subjek: nextSubjek }
          : {}),
        ...(nextMinggu !== undefined && record.minggu === undefined
          ? { minggu: nextMinggu }
          : {}),
        ...(nextRptId !== undefined && record.rptId === undefined
          ? { rptId: nextRptId }
          : {}),
      });
    }
  }

  return output;
}

/**
 * Loads RPT items from explicit props, browser storage cache, or default
 * curriculum datasets.
 */
export function loadExternalRptItems(
  explicitItems?: readonly RawRptSourceItem[],
): RawRptSourceItem[] {
  if (Array.isArray(explicitItems) && explicitItems.length > 0) {
    return flattenRptJsonRecords(explicitItems);
  }

  if (typeof window !== 'undefined') {
    const candidateKeys = [
      'erph:rpt:items:v1',
      'erph:rpt:data:v1',
      'erph_rpt_items',
    ];

    for (const key of candidateKeys) {
      try {
        const raw = window.localStorage.getItem(key);
        if (!raw) continue;
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const flattened = flattenRptJsonRecords(parsed as RawRptSourceItem[]);
          if (flattened.length > 0) return flattened;
        }
        if (parsed && typeof parsed === 'object') {
          const record = parsed as RawRptSourceItem;
          const nested = record.items ?? record.entries ?? record.weeks;
          if (Array.isArray(nested)) {
            const flattened = flattenRptJsonRecords(nested);
            if (flattened.length > 0) return flattened;
          }
        }
      } catch {
        // Ignore malformed storage entries
      }
    }
  }

  return loadSeededRptRows();
}

function mapRawRptToRpmEntry(
  item: RawRptSourceItem,
  fallbackMinggu: string,
  index: number,
  rptId?: string,
): KelasRpmEntry {
  const weekSource = item.minggu ?? item.week ?? item.m ?? fallbackMinggu;
  const mingguLabel = formatMingguLabel(weekSource);
  const weekNum = parseWeekNumber(mingguLabel) ?? 1;

  const tema = item.tema?.trim() || item.theme?.trim() || undefined;
  const tajuk =
    item.tajuk?.trim() ||
    item.tajukAktiviti?.trim() ||
    item.tajuk_aktiviti?.trim() ||
    item.aktiviti?.trim() ||
    item.topic?.trim() ||
    item.title?.trim() ||
    item.unit?.trim() ||
    `Unit ${index + 1}`;

  const standardKandungan =
    item.standardKandungan?.trim() ||
    item.standard_kandungan?.trim() ||
    item.contentStandard?.trim() ||
    item.sk?.trim() ||
    undefined;

  const standardPembelajaran =
    item.standardPembelajaran?.trim() ||
    item.standard_pembelajaran?.trim() ||
    item.learningStandard?.trim() ||
    item.sp?.trim() ||
    undefined;

  const rujukan = item.rujukan?.trim() || item.reference?.trim() || undefined;

  const fokus =
    item.fokus?.trim() ||
    item.kemahiran?.trim() ||
    standardPembelajaran ||
    standardKandungan ||
    `Pengajaran & pembelajaran ${mingguLabel}`;

  const resolvedRptId = item.rptId?.trim() || rptId?.trim() || undefined;
  const id = item.id?.trim() || `rpt-w${weekNum}-row-${index + 1}`;

  return {
    id,
    ...(resolvedRptId ? { rptId: resolvedRptId } : {}),
    minggu: mingguLabel,
    ...(tema ? { tema } : {}),
    tajuk,
    ...(standardKandungan ? { standardKandungan } : {}),
    ...(standardPembelajaran ? { standardPembelajaran } : {}),
    ...(rujukan ? { rujukan } : {}),
    fokus,
    ...(item.status ? { status: item.status } : {}),
  };
}

function deduplicateRpmEntries(entries: readonly KelasRpmEntry[]): KelasRpmEntry[] {
  const seenContentKeys = new Set<string>();
  const seenIds = new Set<string>();
  const unique: KelasRpmEntry[] = [];

  for (const entry of entries) {
    const contentKey = [
      normalizeText(formatMingguLabel(entry.minggu)),
      normalizeText(entry.tema ?? ''),
      normalizeText(entry.tajuk),
      normalizeText(entry.standardKandungan ?? ''),
      normalizeText(entry.standardPembelajaran ?? entry.fokus ?? ''),
      normalizeText(entry.rujukan ?? ''),
    ].join('||');

    if (seenContentKeys.has(contentKey)) {
      continue;
    }
    seenContentKeys.add(contentKey);

    let uniqueId = entry.id;
    if (!uniqueId || seenIds.has(uniqueId)) {
      let suffix = 2;
      const baseId = uniqueId || 'rpm-row';
      while (seenIds.has(`${baseId}-${suffix}`)) {
        suffix += 1;
      }
      uniqueId = `${baseId}-${suffix}`;
    }
    seenIds.add(uniqueId);

    unique.push({
      ...entry,
      id: uniqueId,
    });
  }

  return unique;
}

/**
 * Resolves real RPT rows matching `rptId` (when present), `tahun`, `subjek`,
 * and `selectedWeek` (or all weeks when `isAllWeeks` is true).
 */
export function resolveKelasRpmEntriesForWeek(params: {
  rptId?: string;
  tahun: string | number;
  subjek: string;
  selectedWeek: string;
  isAllWeeks: boolean;
  kelasRpmEntries?: readonly KelasRpmEntry[];
  externalRptItems?: readonly RawRptSourceItem[];
}): KelasRpmEntry[] {
  const {
    rptId,
    tahun,
    subjek,
    selectedWeek,
    isAllWeeks,
    kelasRpmEntries = [],
    externalRptItems,
  } = params;

  const normalizedRptId = normalizeText(rptId);
  const targetTahun =
    toSafeString(tahun).match(/\d+/)?.[0] ?? normalizeText(tahun);
  const targetSubjek = normalizeSubjekName(subjek);

  if (kelasRpmEntries.length > 0) {
    const scopedEntries = kelasRpmEntries.filter((entry) => {
      if (normalizedRptId && entry.rptId) {
        return normalizeText(entry.rptId) === normalizedRptId;
      }
      return true;
    });

    const filtered = isAllWeeks
      ? [...scopedEntries]
      : scopedEntries.filter((entry) =>
          isSameWeek(entry.minggu, selectedWeek),
        );

    return deduplicateRpmEntries(filtered).sort((a, b) => {
      const wA = parseWeekNumber(a.minggu) ?? Number.MAX_SAFE_INTEGER;
      const wB = parseWeekNumber(b.minggu) ?? Number.MAX_SAFE_INTEGER;
      return wA - wB;
    });
  }

  const allRptRows = loadExternalRptItems(externalRptItems);

  const matchingRpt = allRptRows
    .filter((item) => {
      const itemRptId = normalizeText(item.rptId);
      if (normalizedRptId) {
        if (itemRptId) {
          return itemRptId === normalizedRptId;
        }
        return false;
      }

      const itemTahun = extractTahunNumber(item);
      const itemSubjek = normalizeSubjekName(item.subjek ?? item.subject);

      const tahunMatches = !targetTahun || itemTahun === targetTahun;
      const subjekMatches = !targetSubjek || itemSubjek === targetSubjek;
      return tahunMatches && subjekMatches;
    })
    .filter((item) => {
      if (isAllWeeks) return true;
      const itemWeek = item.minggu ?? item.week ?? item.m;
      return itemWeek !== undefined && isSameWeek(itemWeek, selectedWeek);
    });

  const mapped = matchingRpt.map((item, idx) =>
    mapRawRptToRpmEntry(
      item,
      isAllWeeks ? 'Minggu 1' : selectedWeek,
      idx,
      rptId,
    ),
  );

  return deduplicateRpmEntries(mapped).sort((a, b) => {
    const wA = parseWeekNumber(a.minggu) ?? Number.MAX_SAFE_INTEGER;
    const wB = parseWeekNumber(b.minggu) ?? Number.MAX_SAFE_INTEGER;
    return wA - wB;
  });
}
```

---

### `dev-py/md-saved/combined-related-src-features-dashboard-components-shared-kelas-KelasMainContainer.md`

- **Role:** Exports & Symbols (references `KelasCardRpmSection`, `KelasCardRpmSectionProps`); Path & Name References (mentions `KelasCardRpmSection`)
- **File Name:** `combined-related-src-features-dashboard-components-shared-kelas-KelasMainContainer.md`
- **Full Path:** `C:\Users\dxiau\sip-main\dev-py\md-saved\combined-related-src-features-dashboard-components-shared-kelas-KelasMainContainer.md`

```markdown
<!-- dev-py/md-saved/combined-related-src-features-dashboard-components-shared-kelas-KelasMainContainer.md -->
# Project Tree & Combined Related Files: `src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx`

## 1. Project Tree & All File Paths: `sip-main`

**Root Path:** `C:\Users\dxiau\sip-main`
**Total Files:** 199

### Folder Tree

```text
sip-main/
├── .clinerules/
│   └── file-creation-lock.md
├── dev-py/
│   ├── md-saved/
│   │   └── combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md
│   ├── combine_related_files.py
│   ├── find_related_files.py
│   ├── get_project_tree.py
│   ├── Supabase Snippet Untitled query.csv
│   ├── tree_and_related_files.py
│   └── tree_combine_files.py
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
├── src/
│   ├── actions/
│   │   └── getUserAction.ts
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── forgot-password/
│   │   │   │   └── page.tsx
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── reset-password/
│   │   │   │   └── page.tsx
│   │   │   ├── signup/
│   │   │   │   └── page.tsx
│   │   │   └── verify-email/
│   │   │       └── page.tsx
│   │   ├── (dashboard)/
│   │   │   └── dashboard/
│   │   │       ├── layout.tsx
│   │   │       └── page.tsx
│   │   ├── (dev)/
│   │   │   └── styleguide/
│   │   │       ├── components/
│   │   │       │   ├── CalendarPickerShowcase.tsx
│   │   │       │   ├── ColorPaletteShowcase.tsx
│   │   │       │   ├── DropdownShowcase.tsx
│   │   │       │   ├── InputsAndPickersShowcase.tsx
│   │   │       │   ├── InteractiveControlsShowcase.tsx
│   │   │       │   ├── LayoutHierarchyShowcase.tsx
│   │   │       │   └── ThemeTokensShowcase.tsx
│   │   │       └── page.tsx
│   │   ├── auth/
│   │   │   └── callback/
│   │   │       └── route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── layout/
│   │       ├── AppMainContainer.tsx
│   │       ├── AppShell.tsx
│   │       ├── BotNavBar.tsx
│   │       ├── SettingsMenu.tsx
│   │       ├── SideNavBar.tsx
│   │       ├── SiteFooter.tsx
│   │       └── SiteHeader.tsx
│   ├── data/
│   │   └── curriculum/
│   │       ├── presets/
│   │       │   ├── index.ts
│   │       │   ├── induksiPresets.ts
│   │       │   ├── pdpc-template.json
│   │       │   ├── pdpcActivityPresets.ts
│   │       │   ├── penutupPresets.ts
│   │       │   └── refleksiPresets.ts
│   │       ├── rpt/
│   │       │   ├── sekolah-menengah/
│   │       │   │   └── bm/
│   │       │   │       └── sm-bm-year-2.json
│   │       │   └── sekolah-rendah/
│   │       │       └── bm/
│   │       │           ├── sr-bm-year-1.json
│   │       │           ├── sr-bm-year-2.json
│   │       │           ├── sr-bm-year-3.json
│   │       │           ├── sr-bm-year-4.json
│   │       │           ├── sr-bm-year-5.json
│   │       │           └── sr-bm-year-6.json
│   │       ├── seedLoader.ts
│   │       └── types.ts
│   ├── features/
│   │   ├── authentication/
│   │   │   ├── actions/
│   │   │   │   ├── authenticationOAuthActions.ts
│   │   │   │   ├── authenticationPasswordActions.ts
│   │   │   │   ├── authenticationSessionActions.ts
│   │   │   │   ├── authenticationVerificationActions.ts
│   │   │   │   └── resendVerificationEmail.ts
│   │   │   ├── components/
│   │   │   │   ├── AccountNotFoundRefreshRedirect.tsx
│   │   │   │   ├── DashboardAuthGuard.tsx
│   │   │   │   ├── ForgotPasswordForm.tsx
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── LogoutButton.tsx
│   │   │   │   ├── ResendVerificationButton.tsx
│   │   │   │   ├── ResendVerifyButton.tsx
│   │   │   │   ├── ResetPasswordForm.tsx
│   │   │   │   ├── SignupForm.tsx
│   │   │   │   └── VerifyEmailBox.tsx
│   │   │   ├── helpers/
│   │   │   │   ├── authenticationErrors.ts
│   │   │   │   ├── authenticationMaskEmail.ts
│   │   │   │   ├── authenticationRedirect.ts
│   │   │   │   └── authenticationTokens.ts
│   │   │   ├── authenticationTypes.ts
│   │   │   └── index.ts
│   │   └── dashboard/
│   │       ├── actions/
│   │       │   └── teacherDashboardActions.ts
│   │       └── components/
│   │           ├── shared/
│   │           │   ├── jadual/
│   │           │   │   ├── JadualCard.tsx
│   │           │   │   ├── JadualKeseluruhan.tsx
│   │           │   │   └── JadualMainContainer.tsx
│   │           │   ├── kelas/
│   │           │   │   ├── helpers/
│   │           │   │   │   ├── kelasCardCurrentWeekUtils.ts
│   │           │   │   │   ├── kelasCardKelasStorage.ts
│   │           │   │   │   ├── kelasCardMuatTurunExportBridge.ts
│   │           │   │   │   ├── kelasCardRptProgressStorage.ts
│   │           │   │   │   └── kelasCardRptResolver.ts
│   │           │   │   ├── CreateClassCard.tsx
│   │           │   │   ├── CreateClassColorPick.tsx
│   │           │   │   ├── CreateClassJadual.tsx
│   │           │   │   ├── JadualSubjek.tsx
│   │           │   │   ├── KelasCard.tsx
│   │           │   │   ├── KelasCardEdit.tsx
│   │           │   │   ├── KelasCardMuridSection.tsx
│   │           │   │   ├── KelasCardRpmSection.tsx
│   │           │   │   ├── KelasMainContainer.tsx
│   │           │   │   └── kelasStorage.ts
│   │           │   ├── murid/
│   │           │   │   ├── MuridCard.tsx
│   │           │   │   ├── MuridMainContainer.tsx
│   │           │   │   └── MuridTable.tsx
│   │           │   └── rp/
│   │           │       ├── dskp/
│   │           │       │   ├── bm/
│   │           │       │   │   ├── bm_tahun1_dskp.json
│   │           │       │   │   ├── bm_tahun2_dskp.json
│   │           │       │   │   ├── bm_tahun3_dskp.json
│   │           │       │   │   ├── bm_tahun4_dskp.json
│   │           │       │   │   ├── bm_tahun5_dskp.json
│   │           │       │   │   └── bm_tahun6_dskp.json
│   │           │       │   └── DskpMainContainer.tsx
│   │           │       ├── element/
│   │           │       │   ├── ElementMainContainer.tsx
│   │           │       │   ├── emk-all-elements.json
│   │           │       │   ├── kbat-all-methods.json
│   │           │       │   └── pak21-all-activities.json
│   │           │       ├── rph/
│   │           │       │   ├── form/
│   │           │       │   │   ├── bot-helper/
│   │           │       │   │   │   ├── rphBotFields.ts
│   │           │       │   │   │   ├── rphBotPull.ts
│   │           │       │   │   │   ├── rphBotSchema.ts
│   │           │       │   │   │   └── useRphBotTable.ts
│   │           │       │   │   ├── mid-helper/
│   │           │       │   │   │   ├── rphMidFields.ts
│   │           │       │   │   │   ├── rphMidPull.ts
│   │           │       │   │   │   ├── rphMidSchema.ts
│   │           │       │   │   │   └── useRphMidTable.ts
│   │           │       │   │   ├── top-helper/
│   │           │       │   │   │   ├── rphTopFields.ts
│   │           │       │   │   │   ├── rphTopPull.ts
│   │           │       │   │   │   ├── rphTopSchema.ts
│   │           │       │   │   │   ├── rphTopSupabasePull.ts
│   │           │       │   │   │   └── useRphTopTable.ts
│   │           │       │   │   ├── RphForm.tsx
│   │           │       │   │   ├── RphFormDelete.tsx
│   │           │       │   │   ├── RphFormExport.tsx
│   │           │       │   │   ├── RphFormExportDocx.tsx
│   │           │       │   │   ├── RphFormExportPdf.tsx
│   │           │       │   │   ├── RphFormFooter.tsx
│   │           │       │   │   ├── RphFormHeader.tsx
│   │           │       │   │   ├── RphFormMainContain.tsx
│   │           │       │   │   └── rphWeekCalendar.ts
│   │           │       │   └── RphMainContainer.tsx
│   │           │       ├── rpm/
│   │           │       │   └── RpmMainContainer.tsx
│   │           │       ├── rpt/
│   │           │       │   └── RptMainContainer.tsx
│   │           │       └── RpMainContainer.tsx
│   │           ├── teacher/
│   │           │   └── TeacherDashboard.tsx
│   │           └── ui/
│   │               └── PaletteUi.tsx
│   ├── lib/
│   │   ├── authz/
│   │   │   ├── permissions.ts
│   │   │   └── roles.ts
│   │   ├── mail/
│   │   │   └── resend.ts
│   │   ├── security/
│   │   │   ├── argonHash.ts
│   │   │   ├── createProtectedAction.ts
│   │   │   ├── cryptoOtp.ts
│   │   │   ├── errorNormalization.ts
│   │   │   ├── rateLimit.ts
│   │   │   └── secureQuery.ts
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── jadualRepository.ts
│   │   │   ├── kelasRepository.ts
│   │   │   ├── queryLimits.ts
│   │   │   ├── server.ts
│   │   │   └── types.ts
│   │   └── env.ts
│   ├── repositories/
│   │   ├── interfaces.ts
│   │   ├── supabaseRptRepository.ts
│   │   └── supabaseUserRepository.ts
│   ├── types/
│   │   └── css.d.ts
│   └── middleware.ts
├── .env.example
├── .env.local
├── .gitattributes
├── .gitignore
├── .npmrc
├── eslint.config.mjs
├── next-env.d.ts
├── package-lock.json
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── tsconfig.tsbuildinfo
```

### All File Paths from Root

- `.clinerules/file-creation-lock.md` — `C:\Users\dxiau\sip-main\.clinerules\file-creation-lock.md`
- `.env.example` — `C:\Users\dxiau\sip-main\.env.example`
- `.env.local` — `C:\Users\dxiau\sip-main\.env.local`
- `.gitattributes` — `C:\Users\dxiau\sip-main\.gitattributes`
- `.gitignore` — `C:\Users\dxiau\sip-main\.gitignore`
- `.npmrc` — `C:\Users\dxiau\sip-main\.npmrc`
- `dev-py/combine_related_files.py` — `C:\Users\dxiau\sip-main\dev-py\combine_related_files.py`
- `dev-py/find_related_files.py` — `C:\Users\dxiau\sip-main\dev-py\find_related_files.py`
- `dev-py/get_project_tree.py` — `C:\Users\dxiau\sip-main\dev-py\get_project_tree.py`
- `dev-py/md-saved/combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md` — `C:\Users\dxiau\sip-main\dev-py\md-saved\combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md`
- `dev-py/Supabase Snippet Untitled query.csv` — `C:\Users\dxiau\sip-main\dev-py\Supabase Snippet Untitled query.csv`
- `dev-py/tree_and_related_files.py` — `C:\Users\dxiau\sip-main\dev-py\tree_and_related_files.py`
- `dev-py/tree_combine_files.py` — `C:\Users\dxiau\sip-main\dev-py\tree_combine_files.py`
- `eslint.config.mjs` — `C:\Users\dxiau\sip-main\eslint.config.mjs`
- `md/APP_ROUTES_API_AND_SHARED_UI_SPEC.md` — `C:\Users\dxiau\sip-main\md\APP_ROUTES_API_AND_SHARED_UI_SPEC.md`
- `md/AUTH_ARCHITECTURE_AND_RULES.md` — `C:\Users\dxiau\sip-main\md\AUTH_ARCHITECTURE_AND_RULES.md`
- `md/CURRICULUM_DATA_SPEC.md` — `C:\Users\dxiau\sip-main\md\CURRICULUM_DATA_SPEC.md`
- `md/FEATURES_WORKFLOWS_SPEC.md` — `C:\Users\dxiau\sip-main\md\FEATURES_WORKFLOWS_SPEC.md`
- `md/MIDDLEWARE_AND_GUARD_SPEC.md` — `C:\Users\dxiau\sip-main\md\MIDDLEWARE_AND_GUARD_SPEC.md`
- `md/NEU_THEME_SPEC.md` — `C:\Users\dxiau\sip-main\md\NEU_THEME_SPEC.md`
- `md/REPOSITORIES_AND_SECURITY_SPEC.md` — `C:\Users\dxiau\sip-main\md\REPOSITORIES_AND_SECURITY_SPEC.md`
- `md/RESPONSIVE_VIEW_SPEC.md` — `C:\Users\dxiau\sip-main\md\RESPONSIVE_VIEW_SPEC.md`
- `md/ROOT_CONFIG_SPEC.md` — `C:\Users\dxiau\sip-main\md\ROOT_CONFIG_SPEC.md`
- `md/tree-2.md` — `C:\Users\dxiau\sip-main\md\tree-2.md`
- `next-env.d.ts` — `C:\Users\dxiau\sip-main\next-env.d.ts`
- `package-lock.json` — `C:\Users\dxiau\sip-main\package-lock.json`
- `package.json` — `C:\Users\dxiau\sip-main\package.json`
- `pnpm-lock.yaml` — `C:\Users\dxiau\sip-main\pnpm-lock.yaml`
- `pnpm-workspace.yaml` — `C:\Users\dxiau\sip-main\pnpm-workspace.yaml`
- `postcss.config.js` — `C:\Users\dxiau\sip-main\postcss.config.js`
- `public/icons/aduan.svg` — `C:\Users\dxiau\sip-main\public\icons\aduan.svg`
- `public/icons/arrow-down-up.svg` — `C:\Users\dxiau\sip-main\public\icons\arrow-down-up.svg`
- `public/icons/circle-plus.svg` — `C:\Users\dxiau\sip-main\public\icons\circle-plus.svg`
- `public/icons/circle-user.svg` — `C:\Users\dxiau\sip-main\public\icons\circle-user.svg`
- `public/icons/class.svg` — `C:\Users\dxiau\sip-main\public\icons\class.svg`
- `public/icons/close.svg` — `C:\Users\dxiau\sip-main\public\icons\close.svg`
- `public/icons/download.svg` — `C:\Users\dxiau\sip-main\public\icons\download.svg`
- `public/icons/ellipsis-vertical.svg` — `C:\Users\dxiau\sip-main\public\icons\ellipsis-vertical.svg`
- `public/icons/eye.svg` — `C:\Users\dxiau\sip-main\public\icons\eye.svg`
- `public/icons/jadual.svg` — `C:\Users\dxiau\sip-main\public\icons\jadual.svg`
- `public/icons/languages.svg` — `C:\Users\dxiau\sip-main\public\icons\languages.svg`
- `public/icons/light-dark-theme.svg` — `C:\Users\dxiau\sip-main\public\icons\light-dark-theme.svg`
- `public/icons/palette.svg` — `C:\Users\dxiau\sip-main\public\icons\palette.svg`
- `public/icons/power.svg` — `C:\Users\dxiau\sip-main\public\icons\power.svg`
- `public/icons/printer.svg` — `C:\Users\dxiau\sip-main\public\icons\printer.svg`
- `public/icons/rp-icon.svg` — `C:\Users\dxiau\sip-main\public\icons\rp-icon.svg`
- `public/icons/search.svg` — `C:\Users\dxiau\sip-main\public\icons\search.svg`
- `public/icons/settings.svg` — `C:\Users\dxiau\sip-main\public\icons\settings.svg`
- `public/icons/triangle-exclamation-point.svg` — `C:\Users\dxiau\sip-main\public\icons\triangle-exclamation-point.svg`
- `public/images/jata-kedah.png` — `C:\Users\dxiau\sip-main\public\images\jata-kedah.png`
- `public/images/jata-negara.png` — `C:\Users\dxiau\sip-main\public\images\jata-negara.png`
- `src/actions/getUserAction.ts` — `C:\Users\dxiau\sip-main\src\actions\getUserAction.ts`
- `src/app/(auth)/forgot-password/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\forgot-password\page.tsx`
- `src/app/(auth)/login/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\login\page.tsx`
- `src/app/(auth)/reset-password/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\reset-password\page.tsx`
- `src/app/(auth)/signup/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\signup\page.tsx`
- `src/app/(auth)/verify-email/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\verify-email\page.tsx`
- `src/app/(dashboard)/dashboard/layout.tsx` — `C:\Users\dxiau\sip-main\src\app\(dashboard)\dashboard\layout.tsx`
- `src/app/(dashboard)/dashboard/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(dashboard)\dashboard\page.tsx`
- `src/app/(dev)/styleguide/components/CalendarPickerShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\CalendarPickerShowcase.tsx`
- `src/app/(dev)/styleguide/components/ColorPaletteShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\ColorPaletteShowcase.tsx`
- `src/app/(dev)/styleguide/components/DropdownShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\DropdownShowcase.tsx`
- `src/app/(dev)/styleguide/components/InputsAndPickersShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\InputsAndPickersShowcase.tsx`
- `src/app/(dev)/styleguide/components/InteractiveControlsShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\InteractiveControlsShowcase.tsx`
- `src/app/(dev)/styleguide/components/LayoutHierarchyShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\LayoutHierarchyShowcase.tsx`
- `src/app/(dev)/styleguide/components/ThemeTokensShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\ThemeTokensShowcase.tsx`
- `src/app/(dev)/styleguide/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\page.tsx`
- `src/app/auth/callback/route.ts` — `C:\Users\dxiau\sip-main\src\app\auth\callback\route.ts`
- `src/app/globals.css` — `C:\Users\dxiau\sip-main\src\app\globals.css`
- `src/app/layout.tsx` — `C:\Users\dxiau\sip-main\src\app\layout.tsx`
- `src/app/page.tsx` — `C:\Users\dxiau\sip-main\src\app\page.tsx`
- `src/components/layout/AppMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\AppMainContainer.tsx`
- `src/components/layout/AppShell.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\AppShell.tsx`
- `src/components/layout/BotNavBar.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\BotNavBar.tsx`
- `src/components/layout/SettingsMenu.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\SettingsMenu.tsx`
- `src/components/layout/SideNavBar.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\SideNavBar.tsx`
- `src/components/layout/SiteFooter.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\SiteFooter.tsx`
- `src/components/layout/SiteHeader.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\SiteHeader.tsx`
- `src/data/curriculum/presets/index.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\index.ts`
- `src/data/curriculum/presets/induksiPresets.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\induksiPresets.ts`
- `src/data/curriculum/presets/pdpc-template.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\pdpc-template.json`
- `src/data/curriculum/presets/pdpcActivityPresets.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\pdpcActivityPresets.ts`
- `src/data/curriculum/presets/penutupPresets.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\penutupPresets.ts`
- `src/data/curriculum/presets/refleksiPresets.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\refleksiPresets.ts`
- `src/data/curriculum/rpt/sekolah-menengah/bm/sm-bm-year-2.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-menengah\bm\sm-bm-year-2.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-1.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-1.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-2.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-2.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-3.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-3.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-4.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-4.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-5.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-5.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-6.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-6.json`
- `src/data/curriculum/seedLoader.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\seedLoader.ts`
- `src/data/curriculum/types.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\types.ts`
- `src/features/authentication/actions/authenticationOAuthActions.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\authenticationOAuthActions.ts`
- `src/features/authentication/actions/authenticationPasswordActions.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\authenticationPasswordActions.ts`
- `src/features/authentication/actions/authenticationSessionActions.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\authenticationSessionActions.ts`
- `src/features/authentication/actions/authenticationVerificationActions.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\authenticationVerificationActions.ts`
- `src/features/authentication/actions/resendVerificationEmail.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\resendVerificationEmail.ts`
- `src/features/authentication/authenticationTypes.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\authenticationTypes.ts`
- `src/features/authentication/components/AccountNotFoundRefreshRedirect.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\AccountNotFoundRefreshRedirect.tsx`
- `src/features/authentication/components/DashboardAuthGuard.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\DashboardAuthGuard.tsx`
- `src/features/authentication/components/ForgotPasswordForm.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\ForgotPasswordForm.tsx`
- `src/features/authentication/components/LoginForm.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\LoginForm.tsx`
- `src/features/authentication/components/LogoutButton.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\LogoutButton.tsx`
- `src/features/authentication/components/ResendVerificationButton.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\ResendVerificationButton.tsx`
- `src/features/authentication/components/ResendVerifyButton.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\ResendVerifyButton.tsx`
- `src/features/authentication/components/ResetPasswordForm.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\ResetPasswordForm.tsx`
- `src/features/authentication/components/SignupForm.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\SignupForm.tsx`
- `src/features/authentication/components/VerifyEmailBox.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\VerifyEmailBox.tsx`
- `src/features/authentication/helpers/authenticationErrors.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\helpers\authenticationErrors.ts`
- `src/features/authentication/helpers/authenticationMaskEmail.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\helpers\authenticationMaskEmail.ts`
- `src/features/authentication/helpers/authenticationRedirect.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\helpers\authenticationRedirect.ts`
- `src/features/authentication/helpers/authenticationTokens.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\helpers\authenticationTokens.ts`
- `src/features/authentication/index.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\index.ts`
- `src/features/dashboard/actions/teacherDashboardActions.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\actions\teacherDashboardActions.ts`
- `src/features/dashboard/components/shared/jadual/JadualCard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\jadual\JadualCard.tsx`
- `src/features/dashboard/components/shared/jadual/JadualKeseluruhan.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\jadual\JadualKeseluruhan.tsx`
- `src/features/dashboard/components/shared/jadual/JadualMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\jadual\JadualMainContainer.tsx`
- `src/features/dashboard/components/shared/kelas/CreateClassCard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassCard.tsx`
- `src/features/dashboard/components/shared/kelas/CreateClassColorPick.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassColorPick.tsx`
- `src/features/dashboard/components/shared/kelas/CreateClassJadual.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassJadual.tsx`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardCurrentWeekUtils.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardCurrentWeekUtils.ts`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardKelasStorage.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardKelasStorage.ts`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardMuatTurunExportBridge.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardMuatTurunExportBridge.ts`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardRptProgressStorage.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardRptProgressStorage.ts`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardRptResolver.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardRptResolver.ts`
- `src/features/dashboard/components/shared/kelas/JadualSubjek.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\JadualSubjek.tsx`
- `src/features/dashboard/components/shared/kelas/KelasCard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCard.tsx`
- `src/features/dashboard/components/shared/kelas/KelasCardEdit.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardEdit.tsx`
- `src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardMuridSection.tsx`
- `src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardRpmSection.tsx`
- `src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasMainContainer.tsx`
- `src/features/dashboard/components/shared/kelas/kelasStorage.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\kelasStorage.ts`
- `src/features/dashboard/components/shared/murid/MuridCard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\murid\MuridCard.tsx`
- `src/features/dashboard/components/shared/murid/MuridMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\murid\MuridMainContainer.tsx`
- `src/features/dashboard/components/shared/murid/MuridTable.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\murid\MuridTable.tsx`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun1_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun1_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun2_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun2_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun3_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun3_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun4_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun4_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun5_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun5_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun6_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun6_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/DskpMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\DskpMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/element/ElementMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\element\ElementMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/element/emk-all-elements.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\element\emk-all-elements.json`
- `src/features/dashboard/components/shared/rp/element/kbat-all-methods.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\element\kbat-all-methods.json`
- `src/features/dashboard/components/shared/rp/element/pak21-all-activities.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\element\pak21-all-activities.json`
- `src/features/dashboard/components/shared/rp/rph/form/bot-helper/rphBotFields.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\bot-helper\rphBotFields.ts`
- `src/features/dashboard/components/shared/rp/rph/form/bot-helper/rphBotPull.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\bot-helper\rphBotPull.ts`
- `src/features/dashboard/components/shared/rp/rph/form/bot-helper/rphBotSchema.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\bot-helper\rphBotSchema.ts`
- `src/features/dashboard/components/shared/rp/rph/form/bot-helper/useRphBotTable.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\bot-helper\useRphBotTable.ts`
- `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidFields.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidFields.ts`
- `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidPull.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidPull.ts`
- `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidSchema.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidSchema.ts`
- `src/features/dashboard/components/shared/rp/rph/form/mid-helper/useRphMidTable.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\useRphMidTable.ts`
- `src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphForm.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormDelete.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormDelete.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormExport.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExport.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormExportDocx.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExportDocx.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormExportPdf.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExportPdf.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormFooter.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormFooter.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormHeader.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormHeader.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormMainContain.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/rphWeekCalendar.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\rphWeekCalendar.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopFields.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopFields.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopPull.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopPull.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopSchema.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopSchema.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopSupabasePull.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopSupabasePull.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/useRphTopTable.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\useRphTopTable.ts`
- `src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\RphMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/rpm/RpmMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rpm\RpmMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/RpMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\RpMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/rpt/RptMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rpt\RptMainContainer.tsx`
- `src/features/dashboard/components/teacher/TeacherDashboard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\teacher\TeacherDashboard.tsx`
- `src/features/dashboard/components/ui/PaletteUi.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\ui\PaletteUi.tsx`
- `src/lib/authz/permissions.ts` — `C:\Users\dxiau\sip-main\src\lib\authz\permissions.ts`
- `src/lib/authz/roles.ts` — `C:\Users\dxiau\sip-main\src\lib\authz\roles.ts`
- `src/lib/env.ts` — `C:\Users\dxiau\sip-main\src\lib\env.ts`
- `src/lib/mail/resend.ts` — `C:\Users\dxiau\sip-main\src\lib\mail\resend.ts`
- `src/lib/security/argonHash.ts` — `C:\Users\dxiau\sip-main\src\lib\security\argonHash.ts`
- `src/lib/security/createProtectedAction.ts` — `C:\Users\dxiau\sip-main\src\lib\security\createProtectedAction.ts`
- `src/lib/security/cryptoOtp.ts` — `C:\Users\dxiau\sip-main\src\lib\security\cryptoOtp.ts`
- `src/lib/security/errorNormalization.ts` — `C:\Users\dxiau\sip-main\src\lib\security\errorNormalization.ts`
- `src/lib/security/rateLimit.ts` — `C:\Users\dxiau\sip-main\src\lib\security\rateLimit.ts`
- `src/lib/security/secureQuery.ts` — `C:\Users\dxiau\sip-main\src\lib\security\secureQuery.ts`
- `src/lib/supabase/client.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\client.ts`
- `src/lib/supabase/jadualRepository.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\jadualRepository.ts`
- `src/lib/supabase/kelasRepository.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\kelasRepository.ts`
- `src/lib/supabase/queryLimits.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\queryLimits.ts`
- `src/lib/supabase/server.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\server.ts`
- `src/lib/supabase/types.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\types.ts`
- `src/middleware.ts` — `C:\Users\dxiau\sip-main\src\middleware.ts`
- `src/repositories/interfaces.ts` — `C:\Users\dxiau\sip-main\src\repositories\interfaces.ts`
- `src/repositories/supabaseRptRepository.ts` — `C:\Users\dxiau\sip-main\src\repositories\supabaseRptRepository.ts`
- `src/repositories/supabaseUserRepository.ts` — `C:\Users\dxiau\sip-main\src\repositories\supabaseUserRepository.ts`
- `src/types/css.d.ts` — `C:\Users\dxiau\sip-main\src\types\css.d.ts`
- `tailwind.config.js` — `C:\Users\dxiau\sip-main\tailwind.config.js`
- `tsconfig.json` — `C:\Users\dxiau\sip-main\tsconfig.json`
- `tsconfig.tsbuildinfo` — `C:\Users\dxiau\sip-main\tsconfig.tsbuildinfo`

---

## 2. Combined Files Summary: `src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx`

**Target File:** `src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasMainContainer.tsx`)
**Project Root:** `C:\Users\dxiau\sip-main`
**Related Files Combined:** 16

### Included Files Index

- Target: `src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx`
- 1. `src/lib/supabase/client.ts` — Imports From (Outgoing) (via `@/lib/supabase/client`); Exports & Symbols (target uses `getSupabaseBrowserClient`)
- 2. `src/lib/supabase/kelasRepository.ts` — Imports From (Outgoing) (via `@/lib/supabase/kelasRepository`); Exports & Symbols (target uses `KelasRecordView`, `createUserKelas`, `deleteUserKelas`, `fetchUserKelasList`)
- 3. `src/features/dashboard/components/shared/kelas/CreateClassCard.tsx` — Imports From (Outgoing) (via `./CreateClassCard`); Exports & Symbols (target uses `CreateClassCard`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- 4. `src/features/dashboard/components/shared/kelas/KelasCard.tsx` — Imports From (Outgoing) (via `./KelasCard`); Exports & Symbols (target uses `KelasCard`, `KelasCardData`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- 5. `src/app/page.tsx` — Imported By (Incoming) (via `@/features/dashboard/components/shared/kelas/KelasMainContainer`); Exports & Symbols (target imports `KelasMainContainer`; references `KelasMainContainer`); Path & Name References (mentions `KelasMainContainer`)
- 6. `src/components/layout/AppShell.tsx` — Imported By (Incoming) (via `@/features/dashboard/components/shared/kelas/KelasMainContainer`); Exports & Symbols (target imports `KelasMainContainer`; references `KelasMainContainer`); Path & Name References (mentions `KelasMainContainer`)
- 7. `src/features/dashboard/components/teacher/TeacherDashboard.tsx` — Imported By (Incoming) (via `@/features/dashboard/components/shared/kelas/KelasMainContainer`); Exports & Symbols (target imports `KelasMainContainer`; references `KelasMainContainer`); Path & Name References (mentions `KelasMainContainer`)
- 8. `dev-py/md-saved/combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md` — Exports & Symbols (references `KelasMainContainer`); Path & Name References (mentions `KelasMainContainer`)
- 9. `md/tree-2.md` — Exports & Symbols (references `KelasMainContainer`); Path & Name References (mentions `KelasMainContainer`)
- 10. `src/features/dashboard/components/shared/kelas/CreateClassColorPick.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- 11. `src/features/dashboard/components/shared/kelas/CreateClassJadual.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- 12. `src/features/dashboard/components/shared/kelas/JadualSubjek.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- 13. `src/features/dashboard/components/shared/kelas/KelasCardEdit.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- 14. `src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- 15. `src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- 16. `src/features/dashboard/components/shared/kelas/kelasStorage.ts` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)

---

## 3. Target File

### `src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx`

- **Role:** Target File
- **File Name:** `KelasMainContainer.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasMainContainer.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx
// src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx
'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import {
  createUserKelas,
  deleteUserKelas,
  fetchUserKelasList,
  type KelasRecordView,
} from '@/lib/supabase/kelasRepository';
import { CreateClassCard } from './CreateClassCard';
import { KelasCard, type KelasCardData } from './KelasCard';

export interface KelasMainContainerProps {
  className?: string | undefined;
  kelasList?: readonly KelasCardData[] | undefined;
  onSelectKelas?: ((kelas: KelasCardData) => void) | undefined;
  onClassCreated?: ((createdKelas: KelasCardData) => Promise<void> | void) | undefined;
  onClassDeleted?: ((kelasId: string) => Promise<void> | void) | undefined;
  userId?: string | null | undefined;
}

const EMPTY_KELAS_LIST: readonly KelasCardData[] = [];

const FOOTER_MATCHED_PRIMARY_BUTTON =
  'neu-button neu-button-primary shrink-0 !h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.75em] !py-[0.45em] font-normal leading-none sm:!px-[1.25em] sm:!py-[0.65em]';

function mapRecordToCardData(record: KelasRecordView): KelasCardData {
  return {
    id: record.id,
    namaKelas: record.namaKelas,
    tahun: record.tahun,
    subjek: record.subjek,
    jadual: record.jadual.map((slot, idx) => ({
      id: slot.id ?? `${record.id}-jadual-${String(idx)}`,
      hari: slot.hari,
      masa: slot.masa,
      subjek: slot.subjek,
      ...(slot.catatan !== undefined ? { catatan: slot.catatan } : {}),
    })),
    muridList: record.muridList.map((student, idx) => ({
      id: student.id ?? `${record.id}-murid-${String(idx)}`,
      nama: student.nama,
      ...(typeof student.markah === 'number'
        ? { markah: student.markah }
        : {}),
      ...(student.tahapPenguasaan !== undefined
        ? { tahapPenguasaan: student.tahapPenguasaan }
        : {}),
    })),
    rpmList: [],
    theme: record.theme,
  };
}

export function KelasMainContainer({
  className = '',
  kelasList = EMPTY_KELAS_LIST,
  onSelectKelas,
  onClassCreated,
  onClassDeleted,
  userId,
}: KelasMainContainerProps) {
  const [items, setItems] = useState<KelasCardData[]>(() => [...kelasList]);
  const [resolvedUserId, setResolvedUserId] = useState<string | null>(
    userId ?? null,
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function resolveSessionAndLoad(): Promise<void> {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        let activeUserId = userId ?? null;
        if (!activeUserId) {
          const supabase = getSupabaseBrowserClient();
          const { data, error } = await supabase.auth.getUser();
          if (error) {
            throw new Error(error.message);
          }
          activeUserId = data.user?.id ?? null;
        }

        if (!active) {
          return;
        }

        setResolvedUserId(activeUserId);

        if (!activeUserId) {
          setItems([...kelasList]);
          return;
        }

        const records = await fetchUserKelasList(activeUserId);
        if (!active) {
          return;
        }

        setItems(records.map(mapRecordToCardData));
      } catch (err) {
        if (!active) {
          return;
        }
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal memuatkan senarai kelas.',
        );
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void resolveSessionAndLoad();

    return () => {
      active = false;
    };
  }, [kelasList, userId]);

  const handleCreateKelas = useCallback(
    async (newKelas: KelasCardData): Promise<void> => {
      setErrorMessage(null);

      if (!resolvedUserId) {
        setItems((prev) => [...prev, newKelas]);
        setIsFormOpen(false);
        if (onClassCreated) {
          await onClassCreated(newKelas);
        }
        return;
      }

      try {
        const created = await createUserKelas({
          userId: resolvedUserId,
          namaKelas: newKelas.namaKelas,
          tahun: newKelas.tahun,
          subjek: newKelas.subjek,
          jadual: (newKelas.jadual ?? []).map((slot) => ({
            hari: slot.hari,
            masa: slot.masa,
            subjek: slot.subjek,
            ...(slot.catatan !== undefined ? { catatan: slot.catatan } : {}),
          })),
          muridList: (newKelas.muridList ?? []).map((student) => ({
            nama: student.nama,
            ...(student.markah !== undefined ? { markah: student.markah } : {}),
            ...(student.tahapPenguasaan !== undefined
              ? { tahapPenguasaan: student.tahapPenguasaan }
              : {}),
          })),
          ...(newKelas.theme !== undefined ? { theme: newKelas.theme } : {}),
        });

        const mapped = mapRecordToCardData(created);
        setItems((prev) => [...prev, mapped]);
        setIsFormOpen(false);
        if (onClassCreated) {
          await onClassCreated(mapped);
        }
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal menyimpan kelas baharu.',
        );
      }
    },
    [resolvedUserId, onClassCreated],
  );

  const handleDeleteKelas = useCallback(
    async (kelasId: string): Promise<void> => {
      setErrorMessage(null);

      try {
        await deleteUserKelas(kelasId);
        setItems((prev) => prev.filter((item) => item.id !== kelasId));
        if (onClassDeleted) {
          await onClassDeleted(kelasId);
        }
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal memadam kelas.',
        );
      }
    },
    [onClassDeleted],
  );

  return (
    <section
      aria-label="Senarai Kelas"
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card w-full min-w-0 overflow-x-clip font-normal !ml-0 !mr-0 !px-0 ${className}`.trim()}
    >
      <div className="mb-4 flex min-w-0 items-center justify-between gap-3 px-[1.5rem]">
        <h2 className="m-0 font-normal">Kelas</h2>

        <button
          type="button"
          onClick={() => setIsFormOpen((prev) => !prev)}
          className={FOOTER_MATCHED_PRIMARY_BUTTON}
        >
          + Kelas
        </button>
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="mb-4 px-[1.5rem] text-sm font-normal text-rose-700"
        >
          {errorMessage}
        </div>
      ) : null}

      {isFormOpen ? (
        <div className="mb-4 grid min-w-0 grid-cols-1 px-[1.5rem]">
          <CreateClassCard
            existingKelas={items}
            onCreateKelas={(newKelas) => {
              void handleCreateKelas(newKelas);
            }}
            onCancel={() => setIsFormOpen(false)}
          />
        </div>
      ) : null}

      <div className="grid min-w-0 grid-cols-1 gap-4 px-[1.5rem]">
        {isLoading ? (
          <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300 bg-white px-4 py-8 text-center font-normal text-slate-500">
            Memuatkan senarai kelas...
          </div>
        ) : items.length > 0 ? (
          items.map((kelas, index) => (
            <KelasCard
              key={kelas.id}
              kelas={kelas}
              colorIndex={index}
              onDeleteKelas={(kelasId) => {
                void handleDeleteKelas(kelasId);
              }}
              {...(onSelectKelas !== undefined ? { onSelectKelas } : {})}
            />
          ))
        ) : (
          <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300 bg-white px-4 py-8 text-center font-normal text-slate-500">
            Tiada kelas direkodkan.
          </div>
        )}
      </div>
    </section>
  );
}

export default KelasMainContainer;
```

---

## 4. Combined Related Files

### `src/lib/supabase/client.ts`

- **Role:** Imports From (Outgoing) (via `@/lib/supabase/client`); Exports & Symbols (target uses `getSupabaseBrowserClient`)
- **File Name:** `client.ts`
- **Full Path:** `C:\Users\dxiau\sip-main\src\lib\supabase\client.ts`

```ts
// src/lib/supabase/client.ts
// src/lib/supabase/client.ts
'use client';

import { createBrowserClient } from '@supabase/ssr';
import type { Database } from './types';

type BrowserSupabaseClient = ReturnType<typeof createBrowserClient<Database>>;

let browserClient: BrowserSupabaseClient | null = null;

export function getSupabaseBrowserClient(): BrowserSupabaseClient {
  if (browserClient !== null) {
    return browserClient;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) {
    throw new Error(
      'Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in environment variables.',
    );
  }

  const client = createBrowserClient<Database>(url, publishableKey);
  browserClient = client;

  return client;
}
```

---

### `src/lib/supabase/kelasRepository.ts`

- **Role:** Imports From (Outgoing) (via `@/lib/supabase/kelasRepository`); Exports & Symbols (target uses `KelasRecordView`, `createUserKelas`, `deleteUserKelas`, `fetchUserKelasList`)
- **File Name:** `kelasRepository.ts`
- **Full Path:** `C:\Users\dxiau\sip-main\src\lib\supabase\kelasRepository.ts`

```ts
// src/lib/supabase/kelasRepository.ts
// src/lib/supabase/kelasRepository.ts
'use client';

import { z } from 'zod';
import {
  setRptItemStatus,
  type RptStatusValue,
} from '@/features/dashboard/components/shared/kelas/helpers/kelasCardRptProgressStorage';
import { getSupabaseBrowserClient } from './client';
import { JADUAL_RPM_SYNC_EVENT } from './jadualRepository';
import type {
  ClassRptItemRow,
  Database,
  KelasJadualRow,
  MuridRow,
  TeacherClassRow,
} from './types';

const MAX_CLASSES_PER_USER = 100;
const MAX_JADUAL_PER_FETCH = 3000;
const MAX_MURID_PER_FETCH = 20000;
const MAX_RPT_ITEMS_PER_CLASS = 250;

type Tables = Database['public']['Tables'];

export interface KelasJadualInput {
  id?: string;
  hari: string;
  masa: string;
  subjek: string;
  catatan?: string;
}

export interface KelasMuridInput {
  id?: string;
  nama: string;
  markah?: number | string | null;
  tahapPenguasaan?: string;
  catatan?: string;
}

export interface KelasRpmViewItem {
  id: string;
  rptId: string;
  minggu: string;
  weekNumber: number;
  tema: string;
  unit: string;
  tajuk: string;
  standardKandungan: string;
  standardPembelajaran: string;
  rujukan: string;
  fokus: string;
  isDone: boolean;
  status: RptStatusValue;
}

export interface KelasRecordView {
  id: string;
  userId: string;
  namaKelas: string;
  tahun: string;
  subjek: string;
  schoolLevel: string;
  academicYear: number;
  jumlahMurid: number;
  kumpulan: string;
  jadual: KelasJadualInput[];
  muridList: KelasMuridInput[];
  theme: {
    surfaceHex: string;
    headerHex: string;
    badgeClass: string;
  };
}

export interface MuridRecordView {
  id: string;
  kelasId: string;
  userId: string;
  nama: string;
  markah: number | null;
  tahapPenguasaan: string;
  catatan: string;
  sortOrder: number;
}

const DEFAULT_THEME = {
  surfaceHex: '#ecfdf5',
  headerHex: '#22c55e',
  badgeClass: 'border-emerald-300 bg-emerald-100/80 text-emerald-900',
} as const;

const TEACHER_CLASS_COLUMNS =
  'id, teacher_id, class_name, subject, cohort_label, school_level, academic_year, created_at, updated_at';

const KELAS_JADUAL_COLUMNS =
  'id, kelas_id, user_id, hari, masa, start_minutes, end_minutes, subjek, catatan, sort_order, created_at';

const MURID_COLUMNS =
  'id, kelas_id, user_id, nama, markah, tahap_penguasaan, catatan, sort_order, created_at, updated_at';

const CLASS_RPT_ITEM_COLUMNS =
  'id, class_id, teacher_id, subject, cohort_label, week, theme, topic, content_standard, learning_standard, rujukan, status, sort_order, created_at, updated_at';

const createKelasInputSchema = z.object({
  userId: z.string().trim().min(1, 'User ID is required'),
  namaKelas: z.string().trim().min(1, 'Class name is required').max(120),
  tahun: z.union([z.string().trim().min(1), z.number().int().positive()]),
  subjek: z.string().trim().min(1, 'Subject is required').max(120),
  schoolLevel: z.string().trim().min(1).max(60).optional(),
  academicYear: z.number().int().min(2000).max(2100).optional(),
  kumpulan: z.string().trim().max(80).optional(),
  jadual: z
    .array(
      z.object({
        hari: z.string().trim().min(1),
        masa: z.string().trim().min(1),
        subjek: z.string().trim().min(1),
        catatan: z.string().optional(),
      }),
    )
    .optional(),
  muridList: z
    .array(
      z.object({
        nama: z.string().trim().min(1),
        markah: z.union([z.number(), z.string(), z.null()]).optional(),
        tahapPenguasaan: z.string().optional(),
        catatan: z.string().optional(),
      }),
    )
    .optional(),
  theme: z
    .object({
      surfaceHex: z.string().trim().min(1),
      headerHex: z.string().trim().min(1),
      badgeClass: z.string().trim().min(1),
    })
    .optional(),
});

const muridMutationInputSchema = z.object({
  userId: z.string().trim().min(1, 'User ID is required'),
  kelasId: z.string().trim().min(1, 'Kelas ID is required'),
  nama: z.string().trim().min(1, 'Student name is required').max(160),
  markah: z.union([z.number(), z.string(), z.null()]).optional(),
  tahapPenguasaan: z.string().trim().max(60).optional(),
  catatan: z.string().trim().max(400).optional(),
  sortOrder: z.number().int().nonnegative().optional(),
});

const setRptItemDoneSchema = z.object({
  userId: z.string().trim().min(1, 'User ID is required'),
  kelasId: z.string().trim().min(1, 'Kelas ID is required'),
  rptItemId: z.string().trim().min(1, 'RPT item ID is required'),
  weekNumber: z.number().int().nonnegative('Week number must be 0 or greater'),
  isDone: z.boolean(),
  namaKelas: z.string().trim().optional(),
  tahun: z.union([z.string().trim(), z.number().int()]).optional(),
  subjek: z.string().trim().optional(),
});

function extractYearNumber(tahun: string | number): number | null {
  const match = String(tahun).match(/\d+/);
  if (!match) {
    return null;
  }
  const parsed = Number.parseInt(match[0], 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

function formatCohortLabel(tahun: string | number): string {
  const raw = String(tahun).trim();
  if (!raw) {
    return 'Tahun 1';
  }
  if (/^tahun\s+\d+/i.test(raw)) {
    return raw;
  }
  const num = extractYearNumber(raw);
  return num !== null ? `Tahun ${num}` : raw;
}

function parseOptionalMarkah(
  value: number | string | null | undefined,
): number | null {
  if (value === null || value === undefined || value === '') {
    return null;
  }
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function mapTeacherClassToView(
  classRow: TeacherClassRow,
  jadualRows: KelasJadualRow[],
  muridRows: MuridRow[],
  options?: {
    kumpulan?: string;
    theme?: {
      surfaceHex: string;
      headerHex: string;
      badgeClass: string;
    };
  },
): KelasRecordView {
  const sortedMurid = [...muridRows].sort((a, b) => a.sort_order - b.sort_order);
  const derivedKumpulan =
    options?.kumpulan || sortedMurid[0]?.tahap_penguasaan || 'Kumpulan 2';

  return {
    id: classRow.id,
    userId: classRow.teacher_id,
    namaKelas: classRow.class_name,
    tahun: classRow.cohort_label,
    subjek: classRow.subject,
    schoolLevel: classRow.school_level,
    academicYear: classRow.academic_year,
    jumlahMurid: sortedMurid.length,
    kumpulan: derivedKumpulan,
    jadual: [...jadualRows]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((slot) => ({
        id: slot.id,
        hari: slot.hari,
        masa: slot.masa,
        subjek: slot.subjek,
        catatan: slot.catatan,
      })),
    muridList: sortedMurid.map((student) => ({
      id: student.id,
      nama: student.nama,
      markah: student.markah,
      tahapPenguasaan: student.tahap_penguasaan,
      catatan: student.catatan,
    })),
    theme: options?.theme ?? { ...DEFAULT_THEME },
  };
}

function mapMuridRowToView(row: MuridRow): MuridRecordView {
  return {
    id: row.id,
    kelasId: row.kelas_id,
    userId: row.user_id,
    nama: row.nama,
    markah: row.markah,
    tahapPenguasaan: row.tahap_penguasaan,
    catatan: row.catatan,
    sortOrder: row.sort_order,
  };
}

export async function fetchUserKelasList(
  userId: string,
): Promise<KelasRecordView[]> {
  if (!userId.trim()) {
    throw new Error('Cannot fetch classes without a user ID.');
  }

  const supabase = getSupabaseBrowserClient();

  const { data: kelasData, error: kelasError } = await supabase
    .from('teacher_classes')
    .select(TEACHER_CLASS_COLUMNS)
    .eq('teacher_id', userId)
    .order('created_at', { ascending: true })
    .range(0, MAX_CLASSES_PER_USER - 1);

  if (kelasError) {
    throw new Error(`Failed to fetch teacher_classes: ${kelasError.message}`);
  }

  const classes = (kelasData ?? []) as TeacherClassRow[];
  if (classes.length === 0) {
    return [];
  }

  const kelasIds = classes.map((item) => item.id);

  const [jadualRes, muridRes] = await Promise.all([
    supabase
      .from('kelas_jadual')
      .select(KELAS_JADUAL_COLUMNS)
      .eq('user_id', userId)
      .in('kelas_id', kelasIds)
      .order('sort_order', { ascending: true })
      .range(0, MAX_JADUAL_PER_FETCH - 1),
    supabase
      .from('murid')
      .select(MURID_COLUMNS)
      .eq('user_id', userId)
      .in('kelas_id', kelasIds)
      .order('sort_order', { ascending: true })
      .range(0, MAX_MURID_PER_FETCH - 1),
  ]);

  if (jadualRes.error) {
    throw new Error(`Failed to fetch kelas_jadual: ${jadualRes.error.message}`);
  }
  if (muridRes.error) {
    throw new Error(`Failed to fetch murid: ${muridRes.error.message}`);
  }

  const jadualByKelas = new Map<string, KelasJadualRow[]>();
  for (const row of (jadualRes.data ?? []) as KelasJadualRow[]) {
    const existing = jadualByKelas.get(row.kelas_id) ?? [];
    existing.push(row);
    jadualByKelas.set(row.kelas_id, existing);
  }

  const muridByKelas = new Map<string, MuridRow[]>();
  for (const row of (muridRes.data ?? []) as MuridRow[]) {
    const existing = muridByKelas.get(row.kelas_id) ?? [];
    existing.push(row);
    muridByKelas.set(row.kelas_id, existing);
  }

  return classes.map((row) =>
    mapTeacherClassToView(
      row,
      jadualByKelas.get(row.id) ?? [],
      muridByKelas.get(row.id) ?? [],
    ),
  );
}

export async function createUserKelas(
  rawInput: z.infer<typeof createKelasInputSchema>,
): Promise<KelasRecordView> {
  const parsed = createKelasInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    const message = parsed.error.issues.map((i) => i.message).join('; ');
    throw new Error(`Invalid kelas payload: ${message}`);
  }

  const input = parsed.data;
  const supabase = getSupabaseBrowserClient();
  const muridEntries = input.muridList ?? [];
  const jadualSlots = input.jadual ?? [];
  const cohortLabel = formatCohortLabel(input.tahun);
  const yearNum = extractYearNumber(input.tahun) ?? 1;
  const schoolLevel =
    input.schoolLevel ?? (yearNum >= 7 ? 'sekolah-menengah' : 'sekolah-rendah');
  const academicYear = input.academicYear ?? new Date().getFullYear();
  const kumpulan =
    input.kumpulan || muridEntries[0]?.tahapPenguasaan || 'Kumpulan 2';

  const classPayload: Tables['teacher_classes']['Insert'] = {
    teacher_id: input.userId,
    class_name: input.namaKelas,
    subject: input.subjek,
    cohort_label: cohortLabel,
    school_level: schoolLevel,
    academic_year: academicYear,
  };

  const { data: insertedClass, error: classError } = await supabase
    .from('teacher_classes')
    .insert(classPayload as never)
    .select(TEACHER_CLASS_COLUMNS)
    .single();

  if (classError || !insertedClass) {
    throw new Error(
      `Failed to create teacher_classes row: ${classError?.message ?? 'No row returned'}`,
    );
  }

  const createdClass = insertedClass as TeacherClassRow;

  const jadualPayload: Tables['kelas_jadual']['Insert'][] = jadualSlots.map(
    (slot, index) => ({
      kelas_id: createdClass.id,
      user_id: input.userId,
      hari: slot.hari,
      masa: slot.masa,
      subjek: slot.subjek || createdClass.subject,
      catatan: slot.catatan ?? '',
      sort_order: index,
    }),
  );

  const muridPayload: Tables['murid']['Insert'][] = muridEntries.map(
    (student, index) => ({
      kelas_id: createdClass.id,
      user_id: input.userId,
      nama: student.nama,
      markah: parseOptionalMarkah(student.markah),
      tahap_penguasaan: student.tahapPenguasaan ?? kumpulan,
      catatan: student.catatan ?? '',
      sort_order: index,
    }),
  );

  const jadualPromise =
    jadualPayload.length > 0
      ? supabase
          .from('kelas_jadual')
          .insert(jadualPayload as never)
          .select(KELAS_JADUAL_COLUMNS)
      : Promise.resolve({ data: [] as KelasJadualRow[], error: null });

  const muridPromise =
    muridPayload.length > 0
      ? supabase
          .from('murid')
          .insert(muridPayload as never)
          .select(MURID_COLUMNS)
      : Promise.resolve({ data: [] as MuridRow[], error: null });

  const [jadualRes, muridRes] = await Promise.all([jadualPromise, muridPromise]);

  if (jadualRes.error) {
    throw new Error(`Failed to insert kelas_jadual: ${jadualRes.error.message}`);
  }
  if (muridRes.error) {
    throw new Error(`Failed to insert murid: ${muridRes.error.message}`);
  }

  return mapTeacherClassToView(
    createdClass,
    (jadualRes.data ?? []) as KelasJadualRow[],
    (muridRes.data ?? []) as MuridRow[],
    {
      kumpulan,
      ...(input.theme !== undefined ? { theme: input.theme } : {}),
    },
  );
}

export async function deleteUserKelas(kelasId: string): Promise<void> {
  if (!kelasId.trim()) {
    throw new Error('Cannot delete kelas without an ID.');
  }

  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase
    .from('teacher_classes')
    .delete()
    .eq('id', kelasId);

  if (error) {
    throw new Error(`Failed to delete teacher_classes row: ${error.message}`);
  }
}

export async function createMuridRow(
  rawInput: z.infer<typeof muridMutationInputSchema>,
): Promise<MuridRecordView> {
  const parsed = muridMutationInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    const message = parsed.error.issues.map((i) => i.message).join('; ');
    throw new Error(`Invalid murid payload: ${message}`);
  }

  const input = parsed.data;
  const supabase = getSupabaseBrowserClient();

  const insertPayload: Tables['murid']['Insert'] = {
    kelas_id: input.kelasId,
    user_id: input.userId,
    nama: input.nama,
    markah: parseOptionalMarkah(input.markah),
    tahap_penguasaan: input.tahapPenguasaan ?? '',
    catatan: input.catatan ?? '',
    sort_order: input.sortOrder ?? 0,
  };

  const { data, error } = await supabase
    .from('murid')
    .insert(insertPayload as never)
    .select(MURID_COLUMNS)
    .single();

  if (error || !data) {
    throw new Error(
      `Failed to insert murid: ${error?.message ?? 'No row returned'}`,
    );
  }

  return mapMuridRowToView(data);
}

export async function updateMuridRow(
  muridId: string,
  rawInput: z.infer<typeof muridMutationInputSchema>,
): Promise<MuridRecordView> {
  if (!muridId.trim()) {
    throw new Error('Cannot update murid without an ID.');
  }

  const parsed = muridMutationInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    const message = parsed.error.issues.map((i) => i.message).join('; ');
    throw new Error(`Invalid murid payload: ${message}`);
  }

  const input = parsed.data;
  const supabase = getSupabaseBrowserClient();

  const updatePayload: Tables['murid']['Update'] = {
    nama: input.nama,
    markah: parseOptionalMarkah(input.markah),
    tahap_penguasaan: input.tahapPenguasaan ?? '',
    catatan: input.catatan ?? '',
    ...(input.sortOrder !== undefined ? { sort_order: input.sortOrder } : {}),
  };

  const { data, error } = await supabase
    .from('murid')
    .update(updatePayload as never)
    .eq('id', muridId)
    .eq('user_id', input.userId)
    .select(MURID_COLUMNS)
    .single();

  if (error || !data) {
    throw new Error(
      `Failed to update murid: ${error?.message ?? 'No row returned'}`,
    );
  }

  return mapMuridRowToView(data);
}

export async function deleteMuridRow(muridId: string): Promise<void> {
  if (!muridId.trim()) {
    throw new Error('Cannot delete murid without an ID.');
  }

  const supabase = getSupabaseBrowserClient();
  const { error } = await supabase.from('murid').delete().eq('id', muridId);
  if (error) {
    throw new Error(`Failed to delete murid: ${error.message}`);
  }
}

export async function fetchKelasWeeklyRpm(params: {
  kelasId: string;
  tahun: string | number;
  subjek: string;
  weekNumber?: number;
}): Promise<KelasRpmViewItem[]> {
  if (!params.kelasId.trim() || !params.subjek.trim()) {
    return [];
  }

  const supabase = getSupabaseBrowserClient();

  let query = supabase
    .from('class_rpt_items')
    .select(CLASS_RPT_ITEM_COLUMNS)
    .eq('class_id', params.kelasId)
    .order('week', { ascending: true })
    .order('sort_order', { ascending: true })
    .range(0, MAX_RPT_ITEMS_PER_CLASS - 1);

  if (typeof params.weekNumber === 'number') {
    query = query.eq('week', params.weekNumber);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(`Failed to fetch class_rpt_items: ${error.message}`);
  }

  const rows = (data ?? []) as ClassRptItemRow[];
  return rows.map((item) => {
    const normalized = item.status.trim().toLowerCase();
    const isDone = normalized === 'done' || normalized === 'selesai';
    const status: RptStatusValue = isDone ? 'Done' : 'Progress';

    return {
      id: item.id,
      rptId: item.id,
      minggu: `Minggu ${item.week}`,
      weekNumber: item.week,
      tema: item.theme,
      unit: item.cohort_label,
      tajuk: item.topic,
      standardKandungan: item.content_standard,
      standardPembelajaran: item.learning_standard,
      rujukan: item.rujukan,
      fokus: item.topic,
      isDone,
      status,
    };
  });
}

export async function setKelasRptItemDone(params: {
  userId: string;
  kelasId: string;
  rptItemId: string;
  weekNumber: number;
  isDone: boolean;
  namaKelas?: string;
  tahun?: string | number;
  subjek?: string;
}): Promise<void> {
  const parsed = setRptItemDoneSchema.safeParse(params);
  if (!parsed.success) {
    const message = parsed.error.issues.map((i) => i.message).join('; ');
    throw new Error(`Invalid RPT progress payload: ${message}`);
  }

  const valid = parsed.data;
  const supabase = getSupabaseBrowserClient();
  const nextStatus: RptStatusValue = valid.isDone ? 'Done' : 'Progress';

  const rptUpdatePayload: Tables['class_rpt_items']['Update'] = {
    status: nextStatus,
  };

  const { error } = await supabase
    .from('class_rpt_items')
    .update(rptUpdatePayload as never)
    .eq('id', valid.rptItemId)
    .eq('class_id', valid.kelasId)
    .eq('teacher_id', valid.userId);

  if (error) {
    throw new Error(`Failed to update class_rpt_items status: ${error.message}`);
  }

  if (typeof window !== 'undefined') {
    if (valid.namaKelas) {
      setRptItemStatus(
        {
          tahun: valid.tahun ?? '',
          namaKelas: valid.namaKelas,
          subjek: valid.subjek ?? '',
          minggu: `Minggu ${String(valid.weekNumber)}`,
        },
        valid.rptItemId,
        nextStatus,
        'ui',
      );
    }
    window.dispatchEvent(new Event(JADUAL_RPM_SYNC_EVENT));
  }
}
```

---

### `src/features/dashboard/components/shared/kelas/CreateClassCard.tsx`

- **Role:** Imports From (Outgoing) (via `./CreateClassCard`); Exports & Symbols (target uses `CreateClassCard`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `CreateClassCard.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassCard.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/CreateClassCard.tsx
// src/features/dashboard/components/shared/kelas/CreateClassCard.tsx
'use client';

import React, { useMemo, useState } from 'react';
import { type KelasCardData, type KelasMuridEntry } from './KelasCard';
import { type JADUAL_HARI_LIST } from './JadualSubjek';
import {
  buildJadualSlotsFromSelection,
  buildOccupiedSlotMap,
  CREATE_CLASS_PERIOD_SLOTS,
  CreateClassJadual,
} from './CreateClassJadual';
import {
  type ColorToneSet,
  CreateClassColorPick,
  DEFAULT_GREEN_COLOR_INDEX,
  resolveColorToneSet,
} from './CreateClassColorPick';

export interface CreateClassCardProps {
  className?: string | undefined;
  existingKelas?: readonly KelasCardData[] | undefined;
  onCreateKelas: (newKelas: KelasCardData) => void;
  onCancel?: (() => void) | undefined;
}

const TAHUN_OPTIONS = [
  'Tahun 1',
  'Tahun 2',
  'Tahun 3',
  'Tahun 4',
  'Tahun 5',
  'Tahun 6',
] as const;

const SUBJECT_OPTIONS = [
  'Bahasa Melayu',
  'Bahasa Inggeris',
  'Matematik',
  'Sejarah',
  'Sains',
] as const;

const KUMPULAN_DEFAULT = 'Kumpulan 2';
const KUMPULAN_ALT = 'Kumpulan 1';

const FOOTER_MATCHED_BASE_BUTTON =
  '!h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.75em] !py-[0.45em] font-normal leading-none sm:!px-[1.25em] sm:!py-[0.65em]';

function getSubjectCode(subjek: string): string {
  switch (subjek) {
    case 'Bahasa Melayu':
      return 'BM';
    case 'Bahasa Inggeris':
      return 'BI';
    case 'Matematik':
      return 'MT';
    case 'Sejarah':
      return 'SJ';
    case 'Sains':
      return 'SN';
    default:
      return subjek.slice(0, 2).toUpperCase() || 'SUB';
  }
}

export function CreateClassCard({
  className = '',
  existingKelas = [],
  onCreateKelas,
  onCancel,
}: CreateClassCardProps) {
  const [tahun, setTahun] = useState<string>('');
  const [namaKelas, setNamaKelas] = useState<string>('');
  const [subjek, setSubjek] = useState<string>('');
  const [jumlahMurid, setJumlahMurid] = useState<string>('');
  const [kumpulan, setKumpulan] = useState<string>(KUMPULAN_DEFAULT);
  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(
    DEFAULT_GREEN_COLOR_INDEX,
  );
  const [customHex, setCustomHex] = useState<string>('#22c55e');
  const [isCustomColor, setIsCustomColor] = useState<boolean>(false);
  const [hasPickedColor, setHasPickedColor] = useState<boolean>(false);
  const [selectedPeriods, setSelectedPeriods] = useState<Record<string, boolean>>(
    {},
  );
  const [formError, setFormError] = useState<string>('');

  const occupiedSlotsByKey = useMemo(
    () => buildOccupiedSlotMap(existingKelas),
    [existingKelas],
  );

  const toneSet: ColorToneSet = useMemo(
    () => resolveColorToneSet(isCustomColor, customHex, selectedColorIndex),
    [isCustomColor, customHex, selectedColorIndex],
  );

  const subjectBadgeCode = useMemo(
    () => getSubjectCode(subjek),
    [subjek],
  );

  const handleToggleKumpulan = (): void => {
    setKumpulan((prev) =>
      prev === KUMPULAN_DEFAULT ? KUMPULAN_ALT : KUMPULAN_DEFAULT,
    );
    if (formError) {
      setFormError('');
    }
  };

  const handleTogglePeriod = (
    hari: (typeof JADUAL_HARI_LIST)[number],
    periodId: string,
  ): void => {
    const key = `${hari}__${periodId}`;
    const occupiedSlot = occupiedSlotsByKey[key];
    if (occupiedSlot) {
      setFormError(
        `Slot ${hari} (${periodId}) sudah digunakan oleh kelas ${occupiedSlot.namaKelas}.`,
      );
      return;
    }
    setSelectedPeriods((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    if (formError) {
      setFormError('');
    }
  };

  const handleToggleMergedSegment = (
    hari: (typeof JADUAL_HARI_LIST)[number],
    startIndex: number,
    endIndex: number,
  ): void => {
    setSelectedPeriods((prev) => {
      const next = { ...prev };
      for (let i = startIndex; i <= endIndex; i += 1) {
        const slot = CREATE_CLASS_PERIOD_SLOTS[i];
        if (slot) {
          next[`${hari}__${slot.id}`] = false;
        }
      }
      return next;
    });
    if (formError) {
      setFormError('');
    }
  };

  const resetForm = (): void => {
    setTahun('');
    setNamaKelas('');
    setSubjek('');
    setJumlahMurid('');
    setKumpulan(KUMPULAN_DEFAULT);
    setSelectedColorIndex(DEFAULT_GREEN_COLOR_INDEX);
    setCustomHex('#22c55e');
    setIsCustomColor(false);
    setHasPickedColor(false);
    setSelectedPeriods({});
    setFormError('');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (!tahun.trim()) {
      setFormError('Sila pilih Tahun.');
      return;
    }

    const trimmedNamaKelas = namaKelas.trim();
    if (!trimmedNamaKelas) {
      setFormError('Sila isi Nama Kelas.');
      return;
    }

    if (!subjek.trim()) {
      setFormError('Sila pilih Subjek.');
      return;
    }

    if (!hasPickedColor) {
      setFormError('Sila pilih Warna kelas pada palet.');
      return;
    }

    const parsedCount = Number.parseInt(jumlahMurid, 10);
    if (!Number.isFinite(parsedCount) || parsedCount < 1) {
      setFormError('Sila isi Jumlah Murid (sekurang-kurangnya 1).');
      return;
    }

    const hasClash = Object.entries(selectedPeriods).some(
      ([key, isPicked]) => isPicked && Boolean(occupiedSlotsByKey[key]),
    );
    if (hasClash) {
      setFormError(
        'Terdapat pertindihan masa dengan kelas sedia ada. Sila pilih slot kosong.',
      );
      return;
    }

    const resolvedKumpulan = kumpulan.trim() || KUMPULAN_DEFAULT;

    const jadualSlots = buildJadualSlotsFromSelection(
      selectedPeriods,
      subjek,
      resolvedKumpulan,
      occupiedSlotsByKey,
    );
    if (jadualSlots.length === 0) {
      setFormError('Sila pilih sekurang-kurangnya satu slot masa pada jadual.');
      return;
    }

    const studentCount = Math.min(parsedCount, 200);
    const muridList: KelasMuridEntry[] = Array.from(
      { length: studentCount },
      (_, idx) => ({
        id: `murid-${Date.now()}-${idx + 1}`,
        nama: `Murid ${idx + 1}`,
        tahapPenguasaan: resolvedKumpulan,
      }),
    );

    const newKelas: KelasCardData = {
      id: `kelas-${Date.now()}`,
      namaKelas: trimmedNamaKelas,
      tahun,
      subjek,
      jadual: jadualSlots,
      muridList,
      rpmList: [],
      theme: toneSet.cardTheme,
    };

    setFormError('');
    onCreateKelas(newKelas);
    resetForm();
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      style={{
        fontFamily: 'var(--neu-font-family)',
        backgroundColor: toneSet.cardLightHex,
      }}
      className={`uni-font-scope neu-card -ml-4 -mr-4 flex w-[calc(100%+2rem)] min-w-0 flex-col justify-between gap-2 overflow-visible rounded-[var(--neu-border-radius-md)] border border-slate-300 p-1.5 font-normal text-slate-900 sm:mx-0 sm:w-full sm:max-w-full sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <style>{`
        .no-spinner::-webkit-outer-spin-button,
        .no-spinner::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        .no-spinner {
          -moz-appearance: textfield;
        }
      `}</style>

      <div className="grid w-full min-w-0 grid-cols-[minmax(0,0.8fr)_minmax(0,1.15fr)_minmax(0,1.1fr)_auto_minmax(0,0.7fr)_minmax(0,1.05fr)] items-end gap-1 sm:grid-cols-[minmax(3.6rem,0.65fr)_minmax(5.5rem,1.25fr)_minmax(5.5rem,1.1fr)_auto_minmax(3.8rem,0.7fr)_minmax(4.8rem,0.9fr)] sm:gap-2">
        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Tahun*</span>
          <select
            value={tahun}
            onChange={(e) => {
              setTahun(e.target.value);
              if (formError) setFormError('');
            }}
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            <option value="">Pilih</option>
            {TAHUN_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">
            Nama Kelas*
          </span>
          <input
            type="text"
            value={namaKelas}
            onChange={(e) => {
              setNamaKelas(e.target.value);
              if (formError) setFormError('');
            }}
            placeholder="Bestari"
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-1 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2.5 sm:py-1.5"
          />
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Subjek*</span>
          <select
            value={subjek}
            onChange={(e) => {
              setSubjek(e.target.value);
              if (formError) setFormError('');
            }}
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            <option value="">Pilih</option>
            {SUBJECT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <CreateClassColorPick
          selectedColorIndex={selectedColorIndex}
          customHex={customHex}
          isCustomColor={isCustomColor}
          pickedExactHex={toneSet.pickedExactHex}
          onSelectPresetColor={(idx) => {
            setIsCustomColor(false);
            setSelectedColorIndex(idx);
            setHasPickedColor(true);
            if (formError) setFormError('');
          }}
          onSelectCustomColor={(hex) => {
            setCustomHex(hex);
            setIsCustomColor(true);
            setHasPickedColor(true);
            if (formError) setFormError('');
          }}
        />

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">
            Jumlah Murid*
          </span>
          <input
            type="number"
            min={1}
            max={200}
            value={jumlahMurid}
            onChange={(e) => {
              setJumlahMurid(e.target.value);
              if (formError) setFormError('');
            }}
            className="no-spinner h-7 w-full min-w-0 appearance-none rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 tabular-nums focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          />
        </label>

        <div className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Kumpulan</span>
          <button
            type="button"
            onClick={handleToggleKumpulan}
            aria-label="Tukar Kumpulan"
            className="h-7 w-full min-w-0 truncate rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white/90 px-0.5 py-0.5 text-center font-normal text-slate-900 hover:bg-white focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            {kumpulan}
          </button>
        </div>
      </div>

      <CreateClassJadual
        selectedPeriods={selectedPeriods}
        occupiedSlotsByKey={occupiedSlotsByKey}
        onTogglePeriod={handleTogglePeriod}
        onToggleMergedSegment={handleToggleMergedSegment}
        subjectBadgeCode={subjectBadgeCode}
        dayHeaderDarkHex={toneSet.dayHeaderDarkHex}
        emptyCellLightHex={toneSet.emptyCellLightHex}
        pickedExactHex={toneSet.pickedExactHex}
      />

      {formError ? (
        <p className="m-0 font-normal text-red-600">{formError}</p>
      ) : null}

      <div className="flex items-center justify-end gap-[0.75rem] pt-1 sm:gap-[1rem]">
        {onCancel ? (
          <button
            type="button"
            onClick={() => {
              resetForm();
              onCancel();
            }}
            className={`neu-button neu-button-secondary ${FOOTER_MATCHED_BASE_BUTTON}`}
          >
            Batal
          </button>
        ) : null}
        <button
          type="submit"
          className={`neu-button neu-button-primary ${FOOTER_MATCHED_BASE_BUTTON}`}
        >
          Simpan
        </button>
      </div>
    </form>
  );
}

export default CreateClassCard;
```

---

### `src/features/dashboard/components/shared/kelas/KelasCard.tsx`

- **Role:** Imports From (Outgoing) (via `./KelasCard`); Exports & Symbols (target uses `KelasCard`, `KelasCardData`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `KelasCard.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCard.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/KelasCard.tsx
// src/features/dashboard/components/shared/kelas/KelasCard.tsx
'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  formatSubjekShort,
  JadualSubjek,
  type JadualSubjekSlot,
} from './JadualSubjek';
import {
  KELAS_CARD_THEMES,
  KelasCardEdit,
  type KelasCardTheme,
} from './KelasCardEdit';
import { KelasCardMuridSection } from './KelasCardMuridSection';
import { KelasCardRpmSection } from './KelasCardRpmSection';
import {
  loadKelasFromStorage,
  saveKelasToStorage,
} from './helpers/kelasCardKelasStorage';

export { KELAS_CARD_THEMES, type KelasCardTheme } from './KelasCardEdit';

export interface KelasRpmEntry {
  id: string;
  rptId?: string | undefined;
  minggu: string;
  tema?: string | undefined;
  tajuk: string;
  standardKandungan?: string | undefined;
  standardPembelajaran?: string | undefined;
  rujukan?: string | undefined;
  fokus: string;
  status?: string | undefined;
}

export interface KelasMuridEntry {
  id: string;
  nama: string;
  markah?: number | string | undefined;
  tahapPenguasaan?: string | undefined;
}

export interface KelasCardData {
  id: string;
  rptId?: string | undefined;
  namaKelas: string;
  tahun: number | string;
  subjek: string;
  jadual?: readonly JadualSubjekSlot[] | undefined;
  rpmList?: readonly KelasRpmEntry[] | undefined;
  muridList?: readonly KelasMuridEntry[] | undefined;
  theme?: KelasCardTheme | undefined;
}

export interface KelasCardProps {
  className?: string | undefined;
  kelas: KelasCardData;
  siblingKelas?: readonly KelasCardData[] | undefined;
  colorIndex?: number | undefined;
  defaultExpanded?: boolean | undefined;
  onSelectKelas?: ((kelas: KelasCardData) => void) | undefined;
  onEditKelas?: ((updatedKelas: KelasCardData) => void) | undefined;
  onDeleteKelas?: ((kelasId: string) => void) | undefined;
}

interface NormalizableJadualSlot {
  hari: string;
  masa: string;
  subjek?: string | undefined;
  kumpulan?: string | undefined;
}

const ELLIPSIS_ICON_SRC = '/icons/ellipsis-vertical.svg';
const KELAS_UPDATED_EVENT = 'erph:kelas:updated';

const FOOTER_MATCHED_BASE_BUTTON =
  '!h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.75em] !py-[0.45em] font-normal leading-none sm:!px-[1.25em] sm:!py-[0.65em]';

function formatKelasHeadingLabel(
  tahun: number | string | undefined,
  namaKelas: string,
): string {
  const trimmedName = namaKelas.trim();
  const rawTahun = String(tahun ?? '').trim();
  if (!rawTahun) {
    return trimmedName;
  }

  const tahunDigits = rawTahun.match(/\d+/)?.[0] ?? rawTahun;
  if (!trimmedName) {
    return tahunDigits;
  }

  const startsWithSameTahun = new RegExp(
    `^(?:tahun\\s*)?${tahunDigits}(?:\\s+|$)`,
    'i',
  ).test(trimmedName);

  if (startsWithSameTahun) {
    return trimmedName;
  }

  return `${tahunDigits} ${trimmedName}`;
}

function normalizeCompactRange(masa: string): {
  startStr: string;
  endStr: string;
  startMin: number;
  endMin: number;
} {
  const cleaned = masa
    .replace(/\s+/g, '')
    .replace(/[–—]/g, '-')
    .replace(/:/g, '');
  const match = cleaned.match(/^(\d{3,4})-(\d{3,4})$/);
  if (!match?.[1] || !match?.[2]) {
    return { startStr: '', endStr: '', startMin: -1, endMin: -1 };
  }

  const startStr = match[1].padStart(4, '0');
  const endStr = match[2].padStart(4, '0');

  const sh = Number.parseInt(startStr.slice(0, 2), 10);
  const sm = Number.parseInt(startStr.slice(2, 4), 10);
  const eh = Number.parseInt(endStr.slice(0, 2), 10);
  const em = Number.parseInt(endStr.slice(2, 4), 10);

  if (
    Number.isNaN(sh) ||
    Number.isNaN(sm) ||
    Number.isNaN(eh) ||
    Number.isNaN(em) ||
    sm >= 60 ||
    em >= 60
  ) {
    return { startStr, endStr, startMin: -1, endMin: -1 };
  }

  return {
    startStr,
    endStr,
    startMin: sh * 60 + sm,
    endMin: eh * 60 + em,
  };
}

function getSubjectCompareKey(
  subjek: string | undefined,
  fallback: string,
): string {
  const raw =
    typeof subjek === 'string' && subjek.trim().length > 0
      ? subjek.trim()
      : fallback.trim();
  const shortCode = formatSubjekShort(raw);
  return (shortCode || raw).toLowerCase();
}

export function mergeAdjacentSameSubjekSlots(
  slots: readonly JadualSubjekSlot[] | undefined,
  defaultSubjek: string,
): JadualSubjekSlot[] {
  const rawList: readonly unknown[] = Array.isArray(slots) ? slots : [];
  if (rawList.length === 0) {
    return [];
  }

  const validSlots: NormalizableJadualSlot[] = [];
  for (const item of rawList) {
    if (typeof item !== 'object' || item === null) {
      continue;
    }
    const rec = item as Record<string, unknown>;
    const rawHari = typeof rec.hari === 'string' ? rec.hari.trim() : '';
    const rawMasa = typeof rec.masa === 'string' ? rec.masa.trim() : '';
    if (!rawHari || !rawMasa) {
      continue;
    }
    const rawSubjek = typeof rec.subjek === 'string' ? rec.subjek : undefined;
    const rawKumpulan =
      typeof rec.kumpulan === 'string' ? rec.kumpulan : undefined;

    validSlots.push({
      hari: rawHari,
      masa: rawMasa,
      ...(rawSubjek !== undefined ? { subjek: rawSubjek } : {}),
      ...(rawKumpulan !== undefined ? { kumpulan: rawKumpulan } : {}),
    });
  }

  if (validSlots.length <= 1) {
    return validSlots as JadualSubjekSlot[];
  }

  const byDay = new Map<string, NormalizableJadualSlot[]>();
  for (const slot of validSlots) {
    const dayKey = slot.hari;
    const list = byDay.get(dayKey) ?? [];
    list.push(slot);
    byDay.set(dayKey, list);
  }

  const mergedResult: NormalizableJadualSlot[] = [];

  for (const daySlots of byDay.values()) {
    const sorted = [...daySlots].sort((a, b) => {
      const aRange = normalizeCompactRange(a.masa);
      const bRange = normalizeCompactRange(b.masa);
      if (
        aRange.startMin >= 0 &&
        bRange.startMin >= 0 &&
        aRange.startMin !== bRange.startMin
      ) {
        return aRange.startMin - bRange.startMin;
      }
      return a.masa.localeCompare(b.masa);
    });

    let current: NormalizableJadualSlot | null = null;
    let currentRange = { startStr: '', endStr: '', startMin: -1, endMin: -1 };

    for (const slot of sorted) {
      const slotRange = normalizeCompactRange(slot.masa);
      if (!current) {
        current = { ...slot };
        currentRange = slotRange;
        continue;
      }

      const sameSubject =
        getSubjectCompareKey(current.subjek, defaultSubjek) ===
        getSubjectCompareKey(slot.subjek, defaultSubjek);

      const isAdjacent =
        currentRange.endMin >= 0 &&
        slotRange.startMin >= 0 &&
        slotRange.startMin <= currentRange.endMin;

      if (sameSubject && isAdjacent) {
        const nextEndStr =
          slotRange.endMin > currentRange.endMin
            ? slotRange.endStr
            : currentRange.endStr;
        const nextEndMin = Math.max(currentRange.endMin, slotRange.endMin);
        const nextStartStr = currentRange.startStr || slotRange.startStr;

        current = {
          ...current,
          masa:
            nextStartStr && nextEndStr
              ? `${nextStartStr}-${nextEndStr}`
              : current.masa,
        };
        currentRange = {
          startStr: nextStartStr,
          endStr: nextEndStr,
          startMin: currentRange.startMin,
          endMin: nextEndMin,
        };
      } else {
        mergedResult.push(current);
        current = { ...slot };
        currentRange = slotRange;
      }
    }

    if (current) {
      mergedResult.push(current);
    }
  }

  return mergedResult as JadualSubjekSlot[];
}

function getSlotSurfaceHex(surfaceHex: string): string {
  const normalized = surfaceHex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    return '#ffffff';
  }
  const r = Number.parseInt(normalized.slice(0, 2), 16);
  const g = Number.parseInt(normalized.slice(2, 4), 16);
  const b = Number.parseInt(normalized.slice(4, 6), 16);
  const blend = (channel: number) => Math.round(channel * 0.45 + 255 * 0.55);
  return `rgb(${blend(r)}, ${blend(g)}, ${blend(b)})`;
}

function EllipsisVerticalIcon() {
  return (
    <span
      aria-hidden="true"
      style={{
        WebkitMaskImage: `url(${ELLIPSIS_ICON_SRC})`,
        maskImage: `url(${ELLIPSIS_ICON_SRC})`,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
      }}
      className="inline-block h-4 w-4 shrink-0 bg-current"
    />
  );
}

interface DeleteKelasConfirmPopupProps {
  namaKelas: string;
  subjek: string;
  onCancel: () => void;
  onConfirm: () => void;
}

function DeleteKelasConfirmPopup({
  namaKelas,
  subjek,
  onCancel,
  onConfirm,
}: DeleteKelasConfirmPopupProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-kelas-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 text-left shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h4
          id="delete-kelas-popup-title"
          className="m-0 text-base font-medium text-slate-900"
        >
          Are you sure you want to delete this data?
        </h4>
        <p className="mt-2 mb-0 text-xs text-slate-600">
          Kelas:{' '}
          <span className="font-medium text-slate-900">
            {namaKelas} ({subjek})
          </span>
        </p>

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg border border-rose-600 bg-rose-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-rose-700 focus:outline-none"
          >
            Padam
          </button>
        </div>
      </div>
    </div>
  );
}

function persistEditedKelasToStorage(updatedKelas: KelasCardData): void {
  const existing = loadKelasFromStorage([]);
  const next = existing.map((item) =>
    item.id === updatedKelas.id ? { ...item, ...updatedKelas } : item,
  );
  saveKelasToStorage(next);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(KELAS_UPDATED_EVENT));
  }
}

export function KelasCard({
  className = '',
  kelas,
  siblingKelas = [],
  colorIndex = 0,
  defaultExpanded = false,
  onSelectKelas,
  onEditKelas,
  onDeleteKelas,
}: KelasCardProps) {
  const [localKelas, setLocalKelas] = useState<KelasCardData>(kelas);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [isEditingCard, setIsEditingCard] = useState<boolean>(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState<boolean>(false);

  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setLocalKelas(kelas);
  }, [kelas]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [menuOpen]);

  const fallbackTheme =
    KELAS_CARD_THEMES[Math.abs(colorIndex) % KELAS_CARD_THEMES.length] ??
    KELAS_CARD_THEMES[0]!;
  const activeTheme = localKelas.theme ?? fallbackTheme;
  const rpmEntries = localKelas.rpmList ?? [];
  const muridEntries = localKelas.muridList ?? [];

  const kelasHeadingLabel = useMemo(
    () => formatKelasHeadingLabel(localKelas.tahun, localKelas.namaKelas),
    [localKelas.tahun, localKelas.namaKelas],
  );

  const mergedJadualSlots = useMemo(
    () => mergeAdjacentSameSubjekSlots(localKelas.jadual, localKelas.subjek),
    [localKelas.jadual, localKelas.subjek],
  );

  const slotSurfaceHex = useMemo(
    () => getSlotSurfaceHex(activeTheme.surfaceHex),
    [activeTheme.surfaceHex],
  );

  const handleSaveEditedKelas = (updated: KelasCardData): void => {
    const normalizedUpdated: KelasCardData = {
      ...updated,
      jadual: mergeAdjacentSameSubjekSlots(updated.jadual, updated.subjek),
    };
    setLocalKelas(normalizedUpdated);
    setIsEditingCard(false);
    if (onEditKelas) {
      onEditKelas(normalizedUpdated);
    } else {
      persistEditedKelasToStorage(normalizedUpdated);
    }
  };

  const handleConfirmDelete = (): void => {
    setConfirmDeleteOpen(false);
    onDeleteKelas?.(localKelas.id);
  };

  if (isEditingCard) {
    return (
      <KelasCardEdit
        className={className}
        kelas={localKelas}
        siblingKelas={siblingKelas}
        initialTheme={activeTheme}
        onCancel={() => setIsEditingCard(false)}
        onSave={handleSaveEditedKelas}
      />
    );
  }

  return (
    <article
      aria-label={`Kelas ${kelasHeadingLabel}`}
      style={{
        fontFamily: 'var(--neu-font-family)',
        backgroundColor: activeTheme.surfaceHex,
      }}
      className={`uni-font-scope neu-card -ml-4 -mr-4 flex w-[calc(100%+2rem)] min-w-0 flex-col justify-between gap-2 rounded-[var(--neu-border-radius-md)] border border-slate-300 p-1.5 font-normal sm:mx-0 sm:w-full sm:max-w-full sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <div className="min-w-0 space-y-4">
        {/* Top bar: Tahun + Nama Kelas on left, Subjek + 3-dot menu on top right */}
        <div className="flex min-w-0 items-center justify-between gap-2 border-b border-slate-300/70 pb-3">
          <h3 className="m-0 min-w-0 truncate font-normal text-slate-900">
            {kelasHeadingLabel}
          </h3>

          <div className="flex shrink-0 items-center gap-1.5">
            <span
              className={`rounded-[var(--neu-border-radius-sm)] border px-3 py-1 font-normal ${activeTheme.badgeClass}`}
            >
              {localKelas.subjek}
            </span>

            <div ref={menuContainerRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                aria-label={`Pilihan tindakan ${kelasHeadingLabel}`}
                title="Tindakan"
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-300/90 bg-white/90 text-slate-700 transition hover:bg-white focus:outline-none"
              >
                <EllipsisVerticalIcon />
              </button>

              {menuOpen ? (
                <div
                  role="menu"
                  className="absolute right-0 z-30 mt-1.5 w-32 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      setIsEditingCard(true);
                    }}
                    className="flex w-full items-center px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    Edit
                  </button>

                  {onDeleteKelas ? (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMenuOpen(false);
                        setConfirmDeleteOpen(true);
                      }}
                      className="flex w-full items-center px-3 py-1.5 text-xs font-medium text-rose-600 transition hover:bg-rose-50"
                    >
                      Padam
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* JadualSubjek shown directly without label or visibility toggle */}
        <JadualSubjek
          className="max-sm:uni-font-tiny"
          slots={mergedJadualSlots}
          headerBgColor={activeTheme.headerHex}
          slotBgColor={activeTheme.headerHex}
          emptySlotBgColor={slotSurfaceHex}
        />

        {/* Rancangan Pengajaran Mingguan section */}
        <KelasCardRpmSection
          rptId={localKelas.rptId}
          namaKelas={localKelas.namaKelas}
          tahun={localKelas.tahun}
          subjek={localKelas.subjek}
          rpmEntries={rpmEntries}
          defaultExpanded={defaultExpanded}
        />

        {/* Murid section */}
        <KelasCardMuridSection
          namaKelas={localKelas.namaKelas}
          muridEntries={muridEntries}
          defaultExpanded={defaultExpanded}
        />
      </div>

      {onSelectKelas ? (
        <div className="flex items-center justify-end gap-[0.75rem] pt-1 sm:gap-[1rem]">
          <button
            type="button"
            onClick={() => onSelectKelas(localKelas)}
            className={`neu-button neu-button-primary ${FOOTER_MATCHED_BASE_BUTTON}`}
          >
            Pilih Kelas
          </button>
        </div>
      ) : null}

      {confirmDeleteOpen ? (
        <DeleteKelasConfirmPopup
          namaKelas={kelasHeadingLabel}
          subjek={localKelas.subjek}
          onCancel={() => setConfirmDeleteOpen(false)}
          onConfirm={handleConfirmDelete}
        />
      ) : null}
    </article>
  );
}

export default KelasCard;
```

---

### `src/app/page.tsx`

- **Role:** Imported By (Incoming) (via `@/features/dashboard/components/shared/kelas/KelasMainContainer`); Exports & Symbols (target imports `KelasMainContainer`; references `KelasMainContainer`); Path & Name References (mentions `KelasMainContainer`)
- **File Name:** `page.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\app\page.tsx`

```tsx
// src/app/page.tsx
// src/app/page.tsx
'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import type { BotNavTabKey } from '@/components/layout/BotNavBar';
import { JadualMainContainer } from '@/features/dashboard/components/shared/jadual/JadualMainContainer';
import { KelasMainContainer } from '@/features/dashboard/components/shared/kelas/KelasMainContainer';
import { MuridMainContainer } from '@/features/dashboard/components/shared/murid/MuridMainContainer';
import { RpMainContainer } from '@/features/dashboard/components/shared/rp/RpMainContainer';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<BotNavTabKey>('home');

  return (
    <div
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className="text-[1rem]"
    >
      <AppShell
        activeTab={activeTab}
        pageSubtitle="Sistem Integrasi Pengajaran"
        pageTitle="eRPH Online"
        roleLabel="Tetamu"
        onSelectTab={setActiveTab}
      >
        {activeTab === 'home' ? <RpMainContainer /> : null}
        {activeTab === 'jadual' ? <JadualMainContainer /> : null}
        {activeTab === 'kelas' ? <KelasMainContainer /> : null}
        {activeTab === 'murid' ? <MuridMainContainer /> : null}
      </AppShell>
    </div>
  );
}
```

---

### `src/components/layout/AppShell.tsx`

- **Role:** Imported By (Incoming) (via `@/features/dashboard/components/shared/kelas/KelasMainContainer`); Exports & Symbols (target imports `KelasMainContainer`; references `KelasMainContainer`); Path & Name References (mentions `KelasMainContainer`)
- **File Name:** `AppShell.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\components\layout\AppShell.tsx`

```tsx
// src/components/layout/AppShell.tsx
// src/components/layout/AppShell.tsx
'use client';

import type { ReactNode } from 'react';
import { useState, useTransition } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AppMainContainer } from '@/components/layout/AppMainContainer';
import {
  BotNavBar,
  type BotNavTabItem,
  type BotNavTabKey,
} from '@/components/layout/BotNavBar';
import {
  SettingsMenu,
  type SettingsActionKey,
} from '@/components/layout/SettingsMenu';
import { SideNavBar } from '@/components/layout/SideNavBar';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { JadualMainContainer } from '@/features/dashboard/components/shared/jadual/JadualMainContainer';
import { KelasMainContainer } from '@/features/dashboard/components/shared/kelas/KelasMainContainer';
import { MuridMainContainer } from '@/features/dashboard/components/shared/murid/MuridMainContainer';
import { RpMainContainer } from '@/features/dashboard/components/shared/rp/RpMainContainer';
import { signOutAction } from '@/features/authentication/actions/authenticationSessionActions';

export interface AppShellProps {
  children?: ReactNode;
  activeTab?: BotNavTabKey;
  onSelectTab?: (tab: BotNavTabKey) => void;
  navTabs?: readonly BotNavTabItem[];
  showBotNav?: boolean;
  pageTitle?: string;
  pageSubtitle?: string;
  userName?: string | null;
  userEmail?: string | null;
  isAuthenticated?: boolean;
  roleLabel?: string;
  isSigningOut?: boolean;
  onSettingsAction?: (action: SettingsActionKey) => void | Promise<void>;
  isSettingsOpen?: boolean;
  onToggleSettings?: () => void;
  onCloseSettings?: () => void;
  className?: string;
}

function renderActiveMainContainer(activeTab: BotNavTabKey): ReactNode {
  switch (activeTab) {
    case 'home':
      return <RpMainContainer />;
    case 'jadual':
      return <JadualMainContainer />;
    case 'kelas':
      return <KelasMainContainer />;
    case 'murid':
      return <MuridMainContainer />;
  }
}

export function AppShell({
  children,
  activeTab: controlledActiveTab,
  onSelectTab,
  navTabs,
  showBotNav = true,
  pageTitle,
  pageSubtitle,
  userName = null,
  userEmail = null,
  isAuthenticated: controlledIsAuthenticated,
  roleLabel = 'Tetamu',
  isSigningOut: controlledIsSigningOut = false,
  onSettingsAction,
  isSettingsOpen: controlledIsSettingsOpen,
  onToggleSettings,
  onCloseSettings,
  className = '',
}: AppShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isDashboardRoute =
    pathname === '/dashboard' || pathname.startsWith('/dashboard/');

  const [internalActiveTab, setInternalActiveTab] = useState<BotNavTabKey>('home');
  const [internalSettingsOpen, setInternalSettingsOpen] = useState(false);
  const [isPendingSignOut, startSignOutTransition] = useTransition();

  const resolvedAuthenticated =
    typeof controlledIsAuthenticated === 'boolean'
      ? controlledIsAuthenticated
      : Boolean(userEmail);

  const isSigningOut = controlledIsSigningOut || isPendingSignOut;

  const isTabControlled = typeof controlledActiveTab === 'string';
  const activeTab = isTabControlled ? controlledActiveTab : internalActiveTab;

  const isSettingsControlled = typeof controlledIsSettingsOpen === 'boolean';
  const isSettingsOpen =
    resolvedAuthenticated &&
    (isSettingsControlled ? controlledIsSettingsOpen : internalSettingsOpen);

  const handleTabSelect = (tab: BotNavTabKey) => {
    if (!isTabControlled) {
      setInternalActiveTab(tab);
    }
    onSelectTab?.(tab);
  };

  const handleToggleSettings = () => {
    if (!resolvedAuthenticated) {
      return;
    }
    if (onToggleSettings) {
      onToggleSettings();
    }
    if (!isSettingsControlled) {
      setInternalSettingsOpen((prev) => !prev);
    }
  };

  const handleCloseSettings = () => {
    if (onCloseSettings) {
      onCloseSettings();
    }
    if (!isSettingsControlled) {
      setInternalSettingsOpen(false);
    }
  };

  const handleSignOut = async () => {
    if (isSigningOut) {
      return;
    }

    if (onSettingsAction) {
      await onSettingsAction('sign-out');
      return;
    }

    startSignOutTransition(async () => {
      const result = await signOutAction();
      handleCloseSettings();
      router.push(result.ok && result.redirectTo ? result.redirectTo : '/login');
      router.refresh();
    });
  };

  const handleSettingsSelectAction = async (action: SettingsActionKey) => {
    if (isSigningOut) {
      return;
    }

    if (onSettingsAction) {
      await onSettingsAction(action);
      if (action !== 'sign-out') {
        handleCloseSettings();
      }
      return;
    }

    if (action === 'sign-out') {
      await handleSignOut();
      return;
    }

    handleCloseSettings();
  };

  return (
    <div
      className={`uni-font-scope neu-flat flex min-h-dvh flex-col font-normal ${className}`.trim()}
      style={{
        fontFamily: 'var(--neu-font-family)',
        backgroundColor: 'var(--neu-bg-base)',
        color: 'var(--neu-text-primary)',
      }}
    >
      <div className="mx-auto mt-4 w-full max-w-6xl px-1.5 sm:px-[1rem]">
        <SiteHeader
          activeTab={activeTab}
          {...(navTabs !== undefined ? { navTabs } : {})}
          {...(pageTitle !== undefined ? { title: pageTitle } : {})}
          {...(pageSubtitle !== undefined ? { subtitle: pageSubtitle } : {})}
          userName={userName}
          isAuthenticated={resolvedAuthenticated}
          isSigningOut={isSigningOut}
          onOpenSettings={handleToggleSettings}
          onLogout={handleSignOut}
          onSelectTab={handleTabSelect}
        />
      </div>

      {!isDashboardRoute && isSettingsOpen ? (
        <SettingsMenu
          isSigningOut={isSigningOut}
          roleLabel={roleLabel}
          userEmail={userEmail}
          onClose={handleCloseSettings}
          onSelectAction={(action) => {
            void handleSettingsSelectAction(action);
          }}
        />
      ) : null}

      <div className="flex flex-1 flex-col">
        <div className="mx-auto mt-[1rem] flex w-full max-w-6xl flex-1 px-1.5 sm:px-[1rem]">
          <AppMainContainer className="flex flex-1 items-start gap-0 !px-0.5 !py-5 sm:!px-0 sm:!py-[1rem]">
            {showBotNav ? (
              <SideNavBar
                activeTab={activeTab}
                {...(navTabs !== undefined ? { tabs: navTabs } : {})}
                onSelectTab={handleTabSelect}
                className="!ml-0 !rounded-none lg:!border-0 lg:!bg-transparent lg:!p-0 lg:!shadow-none"
              />
            ) : null}

            <main
              className={`min-w-0 flex-1 !pr-0 font-normal lg:!pl-[1rem] ${
                showBotNav
                  ? 'pb-[4.5rem] lg:!pb-0'
                  : 'pb-[3.5rem] sm:pb-[2.5rem] lg:!pb-0'
              }`}
            >
              {children ?? renderActiveMainContainer(activeTab)}
            </main>
          </AppMainContainer>
        </div>

        {showBotNav ? (
          <BotNavBar
            activeTab={activeTab}
            {...(navTabs !== undefined ? { tabs: navTabs } : {})}
            onSelectTab={handleTabSelect}
          />
        ) : null}
      </div>

      <SiteFooter />
    </div>
  );
}

export default AppShell;
```

---

### `src/features/dashboard/components/teacher/TeacherDashboard.tsx`

- **Role:** Imported By (Incoming) (via `@/features/dashboard/components/shared/kelas/KelasMainContainer`); Exports & Symbols (target imports `KelasMainContainer`; references `KelasMainContainer`); Path & Name References (mentions `KelasMainContainer`)
- **File Name:** `TeacherDashboard.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\teacher\TeacherDashboard.tsx`

```tsx
// src/features/dashboard/components/teacher/TeacherDashboard.tsx
// src/features/dashboard/components/teacher/TeacherDashboard.tsx
'use client';

import React, { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import type { BotNavTabKey } from '@/components/layout/BotNavBar';
import { JadualMainContainer } from '@/features/dashboard/components/shared/jadual/JadualMainContainer';
import { KelasMainContainer } from '@/features/dashboard/components/shared/kelas/KelasMainContainer';
import { MuridMainContainer } from '@/features/dashboard/components/shared/murid/MuridMainContainer';
import { RpMainContainer } from '@/features/dashboard/components/shared/rp/RpMainContainer';

export interface TeacherDashboardProps {
  userId?: string | null;
  userName?: string | null;
  userEmail?: string | null;
  isAuthenticated?: boolean;
  className?: string;
}

export function TeacherDashboard({
  userId = null,
  userName = null,
  userEmail = null,
  isAuthenticated = false,
  className = '',
}: TeacherDashboardProps) {
  const [activeTab, setActiveTab] = useState<BotNavTabKey>('home');

  return (
    <AppShell
      activeTab={activeTab}
      pageSubtitle="Sistem Integrasi Pengajaran"
      pageTitle="eRPH Online"
      roleLabel="Guru"
      userName={userName}
      userEmail={userEmail}
      isAuthenticated={isAuthenticated}
      onSelectTab={setActiveTab}
    >
      <section
        aria-label="Teacher Dashboard"
        style={{ fontFamily: 'var(--neu-font-family)' }}
        className={`uni-font-scope neu-card w-full min-w-0 font-normal ${className}`.trim()}
        data-user-id={userId ?? ''}
      >
        <div className="border-b border-slate-300/70 pb-3">
          <h1 className="m-0 text-lg font-normal text-slate-900 sm:text-xl">
            Teacher Dashboard
          </h1>
        </div>

        <div className="mt-4 min-w-0">
          {activeTab === 'home' ? <RpMainContainer /> : null}
          {activeTab === 'jadual' ? <JadualMainContainer /> : null}
          {activeTab === 'kelas' ? <KelasMainContainer /> : null}
          {activeTab === 'murid' ? <MuridMainContainer /> : null}
        </div>
      </section>
    </AppShell>
  );
}

export default TeacherDashboard;
```

---

### `dev-py/md-saved/combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md`

- **Role:** Exports & Symbols (references `KelasMainContainer`); Path & Name References (mentions `KelasMainContainer`)
- **File Name:** `combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md`
- **Full Path:** `C:\Users\dxiau\sip-main\dev-py\md-saved\combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md`

```markdown
<!-- dev-py/md-saved/combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md -->
# Project Tree & Combined Related Files: `src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx`

## 1. Project Tree & All File Paths: `sip-main`

**Root Path:** `C:\Users\dxiau\sip-main`
**Total Files:** 197

### Folder Tree

```text
sip-main/
├── .clinerules/
│   └── file-creation-lock.md
├── dev-py/
│   ├── md-saved/
│   ├── combine_related_files.py
│   ├── find_related_files.py
│   ├── get_project_tree.py
│   ├── tree_and_related_files.py
│   └── tree_combine_files.py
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
├── src/
│   ├── actions/
│   │   └── getUserAction.ts
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── forgot-password/
│   │   │   │   └── page.tsx
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── reset-password/
│   │   │   │   └── page.tsx
│   │   │   ├── signup/
│   │   │   │   └── page.tsx
│   │   │   └── verify-email/
│   │   │       └── page.tsx
│   │   ├── (dashboard)/
│   │   │   └── dashboard/
│   │   │       ├── layout.tsx
│   │   │       └── page.tsx
│   │   ├── (dev)/
│   │   │   └── styleguide/
│   │   │       ├── components/
│   │   │       │   ├── CalendarPickerShowcase.tsx
│   │   │       │   ├── ColorPaletteShowcase.tsx
│   │   │       │   ├── DropdownShowcase.tsx
│   │   │       │   ├── InputsAndPickersShowcase.tsx
│   │   │       │   ├── InteractiveControlsShowcase.tsx
│   │   │       │   ├── LayoutHierarchyShowcase.tsx
│   │   │       │   └── ThemeTokensShowcase.tsx
│   │   │       └── page.tsx
│   │   ├── auth/
│   │   │   └── callback/
│   │   │       └── route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── layout/
│   │       ├── AppMainContainer.tsx
│   │       ├── AppShell.tsx
│   │       ├── BotNavBar.tsx
│   │       ├── SettingsMenu.tsx
│   │       ├── SideNavBar.tsx
│   │       ├── SiteFooter.tsx
│   │       └── SiteHeader.tsx
│   ├── data/
│   │   └── curriculum/
│   │       ├── presets/
│   │       │   ├── index.ts
│   │       │   ├── induksiPresets.ts
│   │       │   ├── pdpc-template.json
│   │       │   ├── pdpcActivityPresets.ts
│   │       │   ├── penutupPresets.ts
│   │       │   └── refleksiPresets.ts
│   │       ├── rpt/
│   │       │   ├── sekolah-menengah/
│   │       │   │   └── bm/
│   │       │   │       └── sm-bm-year-2.json
│   │       │   └── sekolah-rendah/
│   │       │       └── bm/
│   │       │           ├── sr-bm-year-1.json
│   │       │           ├── sr-bm-year-2.json
│   │       │           ├── sr-bm-year-3.json
│   │       │           ├── sr-bm-year-4.json
│   │       │           ├── sr-bm-year-5.json
│   │       │           └── sr-bm-year-6.json
│   │       ├── seedLoader.ts
│   │       └── types.ts
│   ├── features/
│   │   ├── authentication/
│   │   │   ├── actions/
│   │   │   │   ├── authenticationOAuthActions.ts
│   │   │   │   ├── authenticationPasswordActions.ts
│   │   │   │   ├── authenticationSessionActions.ts
│   │   │   │   ├── authenticationVerificationActions.ts
│   │   │   │   └── resendVerificationEmail.ts
│   │   │   ├── components/
│   │   │   │   ├── AccountNotFoundRefreshRedirect.tsx
│   │   │   │   ├── DashboardAuthGuard.tsx
│   │   │   │   ├── ForgotPasswordForm.tsx
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── LogoutButton.tsx
│   │   │   │   ├── ResendVerificationButton.tsx
│   │   │   │   ├── ResendVerifyButton.tsx
│   │   │   │   ├── ResetPasswordForm.tsx
│   │   │   │   ├── SignupForm.tsx
│   │   │   │   └── VerifyEmailBox.tsx
│   │   │   ├── helpers/
│   │   │   │   ├── authenticationErrors.ts
│   │   │   │   ├── authenticationMaskEmail.ts
│   │   │   │   ├── authenticationRedirect.ts
│   │   │   │   └── authenticationTokens.ts
│   │   │   ├── authenticationTypes.ts
│   │   │   └── index.ts
│   │   └── dashboard/
│   │       ├── actions/
│   │       │   └── teacherDashboardActions.ts
│   │       └── components/
│   │           ├── shared/
│   │           │   ├── jadual/
│   │           │   │   ├── JadualCard.tsx
│   │           │   │   ├── JadualKeseluruhan.tsx
│   │           │   │   └── JadualMainContainer.tsx
│   │           │   ├── kelas/
│   │           │   │   ├── helpers/
│   │           │   │   │   ├── kelasCardCurrentWeekUtils.ts
│   │           │   │   │   ├── kelasCardKelasStorage.ts
│   │           │   │   │   ├── kelasCardMuatTurunExportBridge.ts
│   │           │   │   │   ├── kelasCardRptProgressStorage.ts
│   │           │   │   │   └── kelasCardRptResolver.ts
│   │           │   │   ├── CreateClassCard.tsx
│   │           │   │   ├── CreateClassColorPick.tsx
│   │           │   │   ├── CreateClassJadual.tsx
│   │           │   │   ├── JadualSubjek.tsx
│   │           │   │   ├── KelasCard.tsx
│   │           │   │   ├── KelasCardEdit.tsx
│   │           │   │   ├── KelasCardMuridSection.tsx
│   │           │   │   ├── KelasCardRpmSection.tsx
│   │           │   │   ├── KelasMainContainer.tsx
│   │           │   │   └── kelasStorage.ts
│   │           │   ├── murid/
│   │           │   │   ├── MuridCard.tsx
│   │           │   │   ├── MuridMainContainer.tsx
│   │           │   │   └── MuridTable.tsx
│   │           │   └── rp/
│   │           │       ├── dskp/
│   │           │       │   ├── bm/
│   │           │       │   │   ├── bm_tahun1_dskp.json
│   │           │       │   │   ├── bm_tahun2_dskp.json
│   │           │       │   │   ├── bm_tahun3_dskp.json
│   │           │       │   │   ├── bm_tahun4_dskp.json
│   │           │       │   │   ├── bm_tahun5_dskp.json
│   │           │       │   │   └── bm_tahun6_dskp.json
│   │           │       │   └── DskpMainContainer.tsx
│   │           │       ├── element/
│   │           │       │   ├── ElementMainContainer.tsx
│   │           │       │   ├── emk-all-elements.json
│   │           │       │   ├── kbat-all-methods.json
│   │           │       │   └── pak21-all-activities.json
│   │           │       ├── rph/
│   │           │       │   ├── form/
│   │           │       │   │   ├── bot-helper/
│   │           │       │   │   │   ├── rphBotFields.ts
│   │           │       │   │   │   ├── rphBotPull.ts
│   │           │       │   │   │   ├── rphBotSchema.ts
│   │           │       │   │   │   └── useRphBotTable.ts
│   │           │       │   │   ├── mid-helper/
│   │           │       │   │   │   ├── rphMidFields.ts
│   │           │       │   │   │   ├── rphMidPull.ts
│   │           │       │   │   │   ├── rphMidSchema.ts
│   │           │       │   │   │   └── useRphMidTable.ts
│   │           │       │   │   ├── top-helper/
│   │           │       │   │   │   ├── rphTopFields.ts
│   │           │       │   │   │   ├── rphTopPull.ts
│   │           │       │   │   │   ├── rphTopSchema.ts
│   │           │       │   │   │   ├── rphTopSupabasePull.ts
│   │           │       │   │   │   └── useRphTopTable.ts
│   │           │       │   │   ├── RphForm.tsx
│   │           │       │   │   ├── RphFormDelete.tsx
│   │           │       │   │   ├── RphFormExport.tsx
│   │           │       │   │   ├── RphFormExportDocx.tsx
│   │           │       │   │   ├── RphFormExportPdf.tsx
│   │           │       │   │   ├── RphFormFooter.tsx
│   │           │       │   │   ├── RphFormHeader.tsx
│   │           │       │   │   ├── RphFormMainContain.tsx
│   │           │       │   │   └── rphWeekCalendar.ts
│   │           │       │   └── RphMainContainer.tsx
│   │           │       ├── rpm/
│   │           │       │   └── RpmMainContainer.tsx
│   │           │       ├── rpt/
│   │           │       │   └── RptMainContainer.tsx
│   │           │       └── RpMainContainer.tsx
│   │           ├── teacher/
│   │           │   └── TeacherDashboard.tsx
│   │           └── ui/
│   │               └── PaletteUi.tsx
│   ├── lib/
│   │   ├── authz/
│   │   │   ├── permissions.ts
│   │   │   └── roles.ts
│   │   ├── mail/
│   │   │   └── resend.ts
│   │   ├── security/
│   │   │   ├── argonHash.ts
│   │   │   ├── createProtectedAction.ts
│   │   │   ├── cryptoOtp.ts
│   │   │   ├── errorNormalization.ts
│   │   │   ├── rateLimit.ts
│   │   │   └── secureQuery.ts
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── jadualRepository.ts
│   │   │   ├── kelasRepository.ts
│   │   │   ├── queryLimits.ts
│   │   │   ├── server.ts
│   │   │   └── types.ts
│   │   └── env.ts
│   ├── repositories/
│   │   ├── interfaces.ts
│   │   ├── supabaseRptRepository.ts
│   │   └── supabaseUserRepository.ts
│   ├── types/
│   │   └── css.d.ts
│   └── middleware.ts
├── .env.example
├── .env.local
├── .gitattributes
├── .gitignore
├── .npmrc
├── eslint.config.mjs
├── next-env.d.ts
├── package-lock.json
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── tsconfig.tsbuildinfo
```

### All File Paths from Root

- `.clinerules/file-creation-lock.md` — `C:\Users\dxiau\sip-main\.clinerules\file-creation-lock.md`
- `.env.example` — `C:\Users\dxiau\sip-main\.env.example`
- `.env.local` — `C:\Users\dxiau\sip-main\.env.local`
- `.gitattributes` — `C:\Users\dxiau\sip-main\.gitattributes`
- `.gitignore` — `C:\Users\dxiau\sip-main\.gitignore`
- `.npmrc` — `C:\Users\dxiau\sip-main\.npmrc`
- `dev-py/combine_related_files.py` — `C:\Users\dxiau\sip-main\dev-py\combine_related_files.py`
- `dev-py/find_related_files.py` — `C:\Users\dxiau\sip-main\dev-py\find_related_files.py`
- `dev-py/get_project_tree.py` — `C:\Users\dxiau\sip-main\dev-py\get_project_tree.py`
- `dev-py/tree_and_related_files.py` — `C:\Users\dxiau\sip-main\dev-py\tree_and_related_files.py`
- `dev-py/tree_combine_files.py` — `C:\Users\dxiau\sip-main\dev-py\tree_combine_files.py`
- `eslint.config.mjs` — `C:\Users\dxiau\sip-main\eslint.config.mjs`
- `md/APP_ROUTES_API_AND_SHARED_UI_SPEC.md` — `C:\Users\dxiau\sip-main\md\APP_ROUTES_API_AND_SHARED_UI_SPEC.md`
- `md/AUTH_ARCHITECTURE_AND_RULES.md` — `C:\Users\dxiau\sip-main\md\AUTH_ARCHITECTURE_AND_RULES.md`
- `md/CURRICULUM_DATA_SPEC.md` — `C:\Users\dxiau\sip-main\md\CURRICULUM_DATA_SPEC.md`
- `md/FEATURES_WORKFLOWS_SPEC.md` — `C:\Users\dxiau\sip-main\md\FEATURES_WORKFLOWS_SPEC.md`
- `md/MIDDLEWARE_AND_GUARD_SPEC.md` — `C:\Users\dxiau\sip-main\md\MIDDLEWARE_AND_GUARD_SPEC.md`
- `md/NEU_THEME_SPEC.md` — `C:\Users\dxiau\sip-main\md\NEU_THEME_SPEC.md`
- `md/REPOSITORIES_AND_SECURITY_SPEC.md` — `C:\Users\dxiau\sip-main\md\REPOSITORIES_AND_SECURITY_SPEC.md`
- `md/RESPONSIVE_VIEW_SPEC.md` — `C:\Users\dxiau\sip-main\md\RESPONSIVE_VIEW_SPEC.md`
- `md/ROOT_CONFIG_SPEC.md` — `C:\Users\dxiau\sip-main\md\ROOT_CONFIG_SPEC.md`
- `md/tree-2.md` — `C:\Users\dxiau\sip-main\md\tree-2.md`
- `next-env.d.ts` — `C:\Users\dxiau\sip-main\next-env.d.ts`
- `package-lock.json` — `C:\Users\dxiau\sip-main\package-lock.json`
- `package.json` — `C:\Users\dxiau\sip-main\package.json`
- `pnpm-lock.yaml` — `C:\Users\dxiau\sip-main\pnpm-lock.yaml`
- `pnpm-workspace.yaml` — `C:\Users\dxiau\sip-main\pnpm-workspace.yaml`
- `postcss.config.js` — `C:\Users\dxiau\sip-main\postcss.config.js`
- `public/icons/aduan.svg` — `C:\Users\dxiau\sip-main\public\icons\aduan.svg`
- `public/icons/arrow-down-up.svg` — `C:\Users\dxiau\sip-main\public\icons\arrow-down-up.svg`
- `public/icons/circle-plus.svg` — `C:\Users\dxiau\sip-main\public\icons\circle-plus.svg`
- `public/icons/circle-user.svg` — `C:\Users\dxiau\sip-main\public\icons\circle-user.svg`
- `public/icons/class.svg` — `C:\Users\dxiau\sip-main\public\icons\class.svg`
- `public/icons/close.svg` — `C:\Users\dxiau\sip-main\public\icons\close.svg`
- `public/icons/download.svg` — `C:\Users\dxiau\sip-main\public\icons\download.svg`
- `public/icons/ellipsis-vertical.svg` — `C:\Users\dxiau\sip-main\public\icons\ellipsis-vertical.svg`
- `public/icons/eye.svg` — `C:\Users\dxiau\sip-main\public\icons\eye.svg`
- `public/icons/jadual.svg` — `C:\Users\dxiau\sip-main\public\icons\jadual.svg`
- `public/icons/languages.svg` — `C:\Users\dxiau\sip-main\public\icons\languages.svg`
- `public/icons/light-dark-theme.svg` — `C:\Users\dxiau\sip-main\public\icons\light-dark-theme.svg`
- `public/icons/palette.svg` — `C:\Users\dxiau\sip-main\public\icons\palette.svg`
- `public/icons/power.svg` — `C:\Users\dxiau\sip-main\public\icons\power.svg`
- `public/icons/printer.svg` — `C:\Users\dxiau\sip-main\public\icons\printer.svg`
- `public/icons/rp-icon.svg` — `C:\Users\dxiau\sip-main\public\icons\rp-icon.svg`
- `public/icons/search.svg` — `C:\Users\dxiau\sip-main\public\icons\search.svg`
- `public/icons/settings.svg` — `C:\Users\dxiau\sip-main\public\icons\settings.svg`
- `public/icons/triangle-exclamation-point.svg` — `C:\Users\dxiau\sip-main\public\icons\triangle-exclamation-point.svg`
- `public/images/jata-kedah.png` — `C:\Users\dxiau\sip-main\public\images\jata-kedah.png`
- `public/images/jata-negara.png` — `C:\Users\dxiau\sip-main\public\images\jata-negara.png`
- `src/actions/getUserAction.ts` — `C:\Users\dxiau\sip-main\src\actions\getUserAction.ts`
- `src/app/(auth)/forgot-password/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\forgot-password\page.tsx`
- `src/app/(auth)/login/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\login\page.tsx`
- `src/app/(auth)/reset-password/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\reset-password\page.tsx`
- `src/app/(auth)/signup/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\signup\page.tsx`
- `src/app/(auth)/verify-email/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\verify-email\page.tsx`
- `src/app/(dashboard)/dashboard/layout.tsx` — `C:\Users\dxiau\sip-main\src\app\(dashboard)\dashboard\layout.tsx`
- `src/app/(dashboard)/dashboard/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(dashboard)\dashboard\page.tsx`
- `src/app/(dev)/styleguide/components/CalendarPickerShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\CalendarPickerShowcase.tsx`
- `src/app/(dev)/styleguide/components/ColorPaletteShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\ColorPaletteShowcase.tsx`
- `src/app/(dev)/styleguide/components/DropdownShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\DropdownShowcase.tsx`
- `src/app/(dev)/styleguide/components/InputsAndPickersShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\InputsAndPickersShowcase.tsx`
- `src/app/(dev)/styleguide/components/InteractiveControlsShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\InteractiveControlsShowcase.tsx`
- `src/app/(dev)/styleguide/components/LayoutHierarchyShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\LayoutHierarchyShowcase.tsx`
- `src/app/(dev)/styleguide/components/ThemeTokensShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\ThemeTokensShowcase.tsx`
- `src/app/(dev)/styleguide/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\page.tsx`
- `src/app/auth/callback/route.ts` — `C:\Users\dxiau\sip-main\src\app\auth\callback\route.ts`
- `src/app/globals.css` — `C:\Users\dxiau\sip-main\src\app\globals.css`
- `src/app/layout.tsx` — `C:\Users\dxiau\sip-main\src\app\layout.tsx`
- `src/app/page.tsx` — `C:\Users\dxiau\sip-main\src\app\page.tsx`
- `src/components/layout/AppMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\AppMainContainer.tsx`
- `src/components/layout/AppShell.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\AppShell.tsx`
- `src/components/layout/BotNavBar.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\BotNavBar.tsx`
- `src/components/layout/SettingsMenu.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\SettingsMenu.tsx`
- `src/components/layout/SideNavBar.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\SideNavBar.tsx`
- `src/components/layout/SiteFooter.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\SiteFooter.tsx`
- `src/components/layout/SiteHeader.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\SiteHeader.tsx`
- `src/data/curriculum/presets/index.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\index.ts`
- `src/data/curriculum/presets/induksiPresets.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\induksiPresets.ts`
- `src/data/curriculum/presets/pdpc-template.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\pdpc-template.json`
- `src/data/curriculum/presets/pdpcActivityPresets.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\pdpcActivityPresets.ts`
- `src/data/curriculum/presets/penutupPresets.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\penutupPresets.ts`
- `src/data/curriculum/presets/refleksiPresets.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\refleksiPresets.ts`
- `src/data/curriculum/rpt/sekolah-menengah/bm/sm-bm-year-2.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-menengah\bm\sm-bm-year-2.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-1.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-1.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-2.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-2.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-3.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-3.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-4.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-4.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-5.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-5.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-6.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-6.json`
- `src/data/curriculum/seedLoader.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\seedLoader.ts`
- `src/data/curriculum/types.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\types.ts`
- `src/features/authentication/actions/authenticationOAuthActions.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\authenticationOAuthActions.ts`
- `src/features/authentication/actions/authenticationPasswordActions.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\authenticationPasswordActions.ts`
- `src/features/authentication/actions/authenticationSessionActions.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\authenticationSessionActions.ts`
- `src/features/authentication/actions/authenticationVerificationActions.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\authenticationVerificationActions.ts`
- `src/features/authentication/actions/resendVerificationEmail.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\resendVerificationEmail.ts`
- `src/features/authentication/authenticationTypes.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\authenticationTypes.ts`
- `src/features/authentication/components/AccountNotFoundRefreshRedirect.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\AccountNotFoundRefreshRedirect.tsx`
- `src/features/authentication/components/DashboardAuthGuard.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\DashboardAuthGuard.tsx`
- `src/features/authentication/components/ForgotPasswordForm.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\ForgotPasswordForm.tsx`
- `src/features/authentication/components/LoginForm.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\LoginForm.tsx`
- `src/features/authentication/components/LogoutButton.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\LogoutButton.tsx`
- `src/features/authentication/components/ResendVerificationButton.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\ResendVerificationButton.tsx`
- `src/features/authentication/components/ResendVerifyButton.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\ResendVerifyButton.tsx`
- `src/features/authentication/components/ResetPasswordForm.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\ResetPasswordForm.tsx`
- `src/features/authentication/components/SignupForm.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\SignupForm.tsx`
- `src/features/authentication/components/VerifyEmailBox.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\VerifyEmailBox.tsx`
- `src/features/authentication/helpers/authenticationErrors.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\helpers\authenticationErrors.ts`
- `src/features/authentication/helpers/authenticationMaskEmail.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\helpers\authenticationMaskEmail.ts`
- `src/features/authentication/helpers/authenticationRedirect.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\helpers\authenticationRedirect.ts`
- `src/features/authentication/helpers/authenticationTokens.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\helpers\authenticationTokens.ts`
- `src/features/authentication/index.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\index.ts`
- `src/features/dashboard/actions/teacherDashboardActions.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\actions\teacherDashboardActions.ts`
- `src/features/dashboard/components/shared/jadual/JadualCard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\jadual\JadualCard.tsx`
- `src/features/dashboard/components/shared/jadual/JadualKeseluruhan.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\jadual\JadualKeseluruhan.tsx`
- `src/features/dashboard/components/shared/jadual/JadualMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\jadual\JadualMainContainer.tsx`
- `src/features/dashboard/components/shared/kelas/CreateClassCard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassCard.tsx`
- `src/features/dashboard/components/shared/kelas/CreateClassColorPick.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassColorPick.tsx`
- `src/features/dashboard/components/shared/kelas/CreateClassJadual.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassJadual.tsx`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardCurrentWeekUtils.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardCurrentWeekUtils.ts`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardKelasStorage.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardKelasStorage.ts`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardMuatTurunExportBridge.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardMuatTurunExportBridge.ts`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardRptProgressStorage.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardRptProgressStorage.ts`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardRptResolver.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardRptResolver.ts`
- `src/features/dashboard/components/shared/kelas/JadualSubjek.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\JadualSubjek.tsx`
- `src/features/dashboard/components/shared/kelas/KelasCard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCard.tsx`
- `src/features/dashboard/components/shared/kelas/KelasCardEdit.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardEdit.tsx`
- `src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardMuridSection.tsx`
- `src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardRpmSection.tsx`
- `src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasMainContainer.tsx`
- `src/features/dashboard/components/shared/kelas/kelasStorage.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\kelasStorage.ts`
- `src/features/dashboard/components/shared/murid/MuridCard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\murid\MuridCard.tsx`
- `src/features/dashboard/components/shared/murid/MuridMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\murid\MuridMainContainer.tsx`
- `src/features/dashboard/components/shared/murid/MuridTable.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\murid\MuridTable.tsx`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun1_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun1_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun2_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun2_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun3_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun3_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun4_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun4_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun5_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun5_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun6_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun6_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/DskpMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\DskpMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/element/ElementMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\element\ElementMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/element/emk-all-elements.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\element\emk-all-elements.json`
- `src/features/dashboard/components/shared/rp/element/kbat-all-methods.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\element\kbat-all-methods.json`
- `src/features/dashboard/components/shared/rp/element/pak21-all-activities.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\element\pak21-all-activities.json`
- `src/features/dashboard/components/shared/rp/rph/form/bot-helper/rphBotFields.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\bot-helper\rphBotFields.ts`
- `src/features/dashboard/components/shared/rp/rph/form/bot-helper/rphBotPull.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\bot-helper\rphBotPull.ts`
- `src/features/dashboard/components/shared/rp/rph/form/bot-helper/rphBotSchema.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\bot-helper\rphBotSchema.ts`
- `src/features/dashboard/components/shared/rp/rph/form/bot-helper/useRphBotTable.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\bot-helper\useRphBotTable.ts`
- `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidFields.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidFields.ts`
- `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidPull.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidPull.ts`
- `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidSchema.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidSchema.ts`
- `src/features/dashboard/components/shared/rp/rph/form/mid-helper/useRphMidTable.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\useRphMidTable.ts`
- `src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphForm.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormDelete.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormDelete.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormExport.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExport.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormExportDocx.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExportDocx.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormExportPdf.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExportPdf.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormFooter.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormFooter.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormHeader.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormHeader.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormMainContain.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/rphWeekCalendar.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\rphWeekCalendar.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopFields.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopFields.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopPull.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopPull.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopSchema.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopSchema.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopSupabasePull.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopSupabasePull.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/useRphTopTable.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\useRphTopTable.ts`
- `src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\RphMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/rpm/RpmMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rpm\RpmMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/RpMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\RpMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/rpt/RptMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rpt\RptMainContainer.tsx`
- `src/features/dashboard/components/teacher/TeacherDashboard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\teacher\TeacherDashboard.tsx`
- `src/features/dashboard/components/ui/PaletteUi.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\ui\PaletteUi.tsx`
- `src/lib/authz/permissions.ts` — `C:\Users\dxiau\sip-main\src\lib\authz\permissions.ts`
- `src/lib/authz/roles.ts` — `C:\Users\dxiau\sip-main\src\lib\authz\roles.ts`
- `src/lib/env.ts` — `C:\Users\dxiau\sip-main\src\lib\env.ts`
- `src/lib/mail/resend.ts` — `C:\Users\dxiau\sip-main\src\lib\mail\resend.ts`
- `src/lib/security/argonHash.ts` — `C:\Users\dxiau\sip-main\src\lib\security\argonHash.ts`
- `src/lib/security/createProtectedAction.ts` — `C:\Users\dxiau\sip-main\src\lib\security\createProtectedAction.ts`
- `src/lib/security/cryptoOtp.ts` — `C:\Users\dxiau\sip-main\src\lib\security\cryptoOtp.ts`
- `src/lib/security/errorNormalization.ts` — `C:\Users\dxiau\sip-main\src\lib\security\errorNormalization.ts`
- `src/lib/security/rateLimit.ts` — `C:\Users\dxiau\sip-main\src\lib\security\rateLimit.ts`
- `src/lib/security/secureQuery.ts` — `C:\Users\dxiau\sip-main\src\lib\security\secureQuery.ts`
- `src/lib/supabase/client.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\client.ts`
- `src/lib/supabase/jadualRepository.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\jadualRepository.ts`
- `src/lib/supabase/kelasRepository.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\kelasRepository.ts`
- `src/lib/supabase/queryLimits.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\queryLimits.ts`
- `src/lib/supabase/server.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\server.ts`
- `src/lib/supabase/types.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\types.ts`
- `src/middleware.ts` — `C:\Users\dxiau\sip-main\src\middleware.ts`
- `src/repositories/interfaces.ts` — `C:\Users\dxiau\sip-main\src\repositories\interfaces.ts`
- `src/repositories/supabaseRptRepository.ts` — `C:\Users\dxiau\sip-main\src\repositories\supabaseRptRepository.ts`
- `src/repositories/supabaseUserRepository.ts` — `C:\Users\dxiau\sip-main\src\repositories\supabaseUserRepository.ts`
- `src/types/css.d.ts` — `C:\Users\dxiau\sip-main\src\types\css.d.ts`
- `tailwind.config.js` — `C:\Users\dxiau\sip-main\tailwind.config.js`
- `tsconfig.json` — `C:\Users\dxiau\sip-main\tsconfig.json`
- `tsconfig.tsbuildinfo` — `C:\Users\dxiau\sip-main\tsconfig.tsbuildinfo`

---

## 2. Combined Files Summary: `src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx`

**Target File:** `src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphForm.tsx`)
**Project Root:** `C:\Users\dxiau\sip-main`
**Related Files Combined:** 11

### Included Files Index

- Target: `src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx`
- 1. `src/features/dashboard/components/shared/rp/rph/form/RphFormHeader.tsx` — Imports From (Outgoing) (via `./RphFormHeader`); Exports & Symbols (target uses `RphFormHeader`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- 2. `src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx` — Imports From (Outgoing) (via `./RphFormMainContain`); Exports & Symbols (target uses `RphFormMainContain`, `RphFormMainContainProps`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- 3. `src/features/dashboard/components/shared/rp/rph/form/RphFormFooter.tsx` — Imports From (Outgoing) (via `./RphFormFooter`); Exports & Symbols (target uses `RphFormFooter`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- 4. `src/features/dashboard/components/shared/rp/rph/form/rphWeekCalendar.ts` — Imports From (Outgoing) (via `./rphWeekCalendar`); Exports & Symbols (target uses `formatIsoDateLocal`, `resolveRphMinggu`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- 5. `src/features/dashboard/components/shared/rp/rph/form/RphFormExportDocx.tsx` — Imports From (Outgoing) (via `./RphFormExportDocx`); Exports & Symbols (target uses `RphDocxData`, `RphFormExportDocx`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- 6. `src/features/dashboard/components/shared/rp/rph/form/RphFormExportPdf.tsx` — Imports From (Outgoing) (via `./RphFormExportPdf`); Exports & Symbols (target uses `RphFormExportPdf`, `RphPdfOptions`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- 7. `src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx` — Imported By (Incoming) (via `@/features/dashboard/components/shared/rp/rph/form/RphForm`); Exports & Symbols (target imports `RphForm`, `RphFormProps`; references `RphForm`, `RphFormProps`); Path & Name References (mentions `RphForm`)
- 8. `src/features/dashboard/components/shared/rp/RpMainContainer.tsx` — Imported By (Incoming) (via `@/features/dashboard/components/shared/rp/rph/form/RphForm`); Exports & Symbols (target imports `RphForm`, `RphFormProps`; references `RphForm`, `RphFormProps`); Path & Name References (mentions `RphForm`)
- 9. `md/tree-2.md` — Exports & Symbols (references `RphForm`); Path & Name References (mentions `RphForm`)
- 10. `src/features/dashboard/components/shared/rp/rph/form/RphFormDelete.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- 11. `src/features/dashboard/components/shared/rp/rph/form/RphFormExport.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)

---

## 3. Target File

### `src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx`

- **Role:** Target File
- **File Name:** `RphForm.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphForm.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx
// src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { RphFormHeader } from "./RphFormHeader";
import {
  RphFormMainContain,
  type RphFormMainContainProps,
} from "./RphFormMainContain";
import { RphFormFooter } from "./RphFormFooter";
import { formatIsoDateLocal, resolveRphMinggu } from "./rphWeekCalendar";
import type { RphDocxData } from "./RphFormExportDocx";
import type { RphPdfOptions } from "./RphFormExportPdf";

export interface RphFormProps {
  minggu?: number | string | undefined;
  data?: RphDocxData | undefined;
  pdfOptions?: RphPdfOptions | undefined;
  selectedClassId?: string | undefined;
  midTableName?: string | undefined;
  topFetcher?: RphFormMainContainProps["topFetcher"];
  midFetcher?: RphFormMainContainProps["midFetcher"];
  onDelete?: (() => void) | undefined;
  deleteDisabled?: boolean | undefined;
  downloadDisabled?: boolean | undefined;
  className?: string | undefined;
}

export function RphForm({
  minggu,
  data,
  pdfOptions,
  selectedClassId,
  topFetcher,
  midFetcher,
  onDelete,
  deleteDisabled = false,
  downloadDisabled = false,
  className = "",
}: RphFormProps) {
  const [headerColor, setHeaderColor] = useState("#dcfce7");
  const todayIso = useMemo(() => formatIsoDateLocal(new Date()), []);

  const externalTarikh =
    typeof data?.tarikh === "string" && data.tarikh.trim().length > 0
      ? data.tarikh.trim()
      : undefined;

  const [selectedTarikh, setSelectedTarikh] = useState<string>(
    () => externalTarikh ?? todayIso,
  );

  const prevExternalTarikhRef = useRef<string | undefined>(externalTarikh);
  useEffect(() => {
    if (
      externalTarikh !== undefined &&
      externalTarikh !== prevExternalTarikhRef.current
    ) {
      prevExternalTarikhRef.current = externalTarikh;
      setSelectedTarikh(externalTarikh);
    }
  }, [externalTarikh]);

  const activeTarikh = selectedTarikh || todayIso;
  const activeMinggu = useMemo(
    () => resolveRphMinggu(minggu, activeTarikh),
    [minggu, activeTarikh],
  );

  const syncedData: RphDocxData = {
    ...data,
    tarikh: activeTarikh,
    minggu: activeMinggu,
  };

  return (
    <section
      aria-label="Halaman A4 — Borang RPH"
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope -mx-4 flex w-[calc(100%+2rem)] min-w-0 flex-col gap-2 rounded-none bg-white p-1.5 font-normal sm:mx-0 sm:min-h-[297mm] sm:w-[210mm] sm:max-w-full sm:shrink-0 sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <RphFormHeader
        minggu={activeMinggu}
        data={syncedData}
        pdfOptions={pdfOptions}
        disabled={downloadDisabled}
        tableHeaderColor={headerColor}
        onTableHeaderColorChange={setHeaderColor}
      />

      <RphFormMainContain
        className="min-w-0 flex-1"
        headerColor={headerColor}
        minggu={activeMinggu}
        tarikh={activeTarikh}
        onTarikhChange={setSelectedTarikh}
        {...(selectedClassId !== undefined ? { selectedClassId } : {})}
        {...(topFetcher !== undefined ? { topFetcher } : {})}
        {...(midFetcher !== undefined ? { midFetcher } : {})}
      />

      <RphFormFooter
        data={syncedData}
        pdfOptions={pdfOptions}
        {...(onDelete !== undefined ? { onDelete } : {})}
        deleteDisabled={deleteDisabled}
        downloadDisabled={downloadDisabled}
      />
    </section>
  );
}

export default RphForm;
```

---

## 4. Combined Related Files

### `src/features/dashboard/components/shared/rp/rph/form/RphFormHeader.tsx`

- **Role:** Imports From (Outgoing) (via `./RphFormHeader`); Exports & Symbols (target uses `RphFormHeader`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- **File Name:** `RphFormHeader.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormHeader.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormHeader.tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormHeader.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import type { RphDocxData } from "./RphFormExportDocx";
import type { RphPdfOptions } from "./RphFormExportPdf";
import { exportRphToDocx } from "./RphFormExportDocx";
import { exportRphToPdf } from "./RphFormExportPdf";
import { resolveRphMinggu } from "./rphWeekCalendar";
import { PaletteUi } from "@/features/dashboard/components/ui/PaletteUi";

export interface RphFormHeaderProps {
  minggu?: number | string | undefined;
  data?: RphDocxData | undefined;
  pdfOptions?: RphPdfOptions | undefined;
  disabled?: boolean | undefined;
  tableHeaderColor?: string | undefined;
  onTableHeaderColorChange?: ((color: string) => void) | undefined;
}

const JATA_NEGARA_SRC = "/images/jata-negara.png";

export function RphFormHeader({
  minggu,
  data,
  pdfOptions,
  disabled = false,
  tableHeaderColor = "#dcfce7",
  onTableHeaderColorChange,
}: RphFormHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const resolvedMinggu = resolveRphMinggu(minggu, data?.tarikh);

  const resolvedData: RphDocxData = {
    minggu: resolvedMinggu,
    ...data,
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleMouseDown = (event: MouseEvent): void => {
      const target = event.target as Node | null;
      if (menuRef.current && target && !menuRef.current.contains(target)) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleMouseDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown);
    };
  }, [isOpen]);

  const handleToggle = (): void => {
    if (disabled) {
      return;
    }
    setIsOpen((prev) => !prev);
  };

  const handleDocx = (): void => {
    void exportRphToDocx(resolvedData);
    setIsOpen(false);
  };

  const handlePdf = (): void => {
    void exportRphToPdf({
      data: resolvedData,
      ...pdfOptions,
    });
    setIsOpen(false);
  };

  return (
    <header
      style={{ fontFamily: "var(--neu-font-family)" }}
      className="uni-font-scope grid w-full min-w-0 grid-cols-[1fr_auto_1fr] grid-rows-[auto_auto_auto] items-stretch font-normal text-slate-900"
    >
      {/* Row 1, Col 1: Empty */}
      <div
        className="col-start-1 row-start-1 flex h-full min-w-0 items-center justify-center px-[0.375rem] py-[0.125rem] sm:px-[0.5rem] sm:py-[0.1875rem]"
        aria-hidden="true"
      />

      {/* Row 1, Col 2: Jata Negara */}
      <div className="col-start-2 row-start-1 flex h-full min-w-0 items-center justify-center px-[0.375rem] py-[0.125rem] sm:px-[0.5rem] sm:py-[0.1875rem]">
        {!imgFailed && (
          <img
            src={JATA_NEGARA_SRC}
            alt="Jata Negara"
            width={104}
            height={88}
            onError={() => setImgFailed(true)}
            className="mx-auto h-[3.049rem] w-auto shrink-0 object-contain sm:h-[5.445rem]"
          />
        )}
      </div>

      {/* Row 1, Col 3: Muat Turun button at top-right with --neu-border-radius-sm */}
      <div className="col-start-3 row-start-1 flex h-full min-w-0 items-start justify-end p-0">
        <div ref={menuRef} className="relative inline-flex flex-col items-end">
          <button
            type="button"
            onClick={handleToggle}
            disabled={disabled}
            aria-expanded={isOpen}
            aria-haspopup="menu"
            style={{
              borderRadius: "var(--neu-border-radius-sm)",
              fontFamily: "var(--neu-font-family)",
            }}
            className="neu-button neu-button-primary !h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !border-0 !px-[0.75em] !py-[0.5em] font-normal leading-none sm:!px-[1.25em] sm:!py-[0.6em]"
          >
            Muat Turun
          </button>

          {isOpen && (
            <div
              role="menu"
              className="absolute top-full right-0 z-20 mt-[0.25rem] flex w-[4.25rem] flex-col gap-[0.15rem] sm:mt-[0.375rem] sm:w-full sm:gap-[0.375rem]"
            >
              <button
                type="button"
                role="menuitem"
                onClick={handleDocx}
                disabled={disabled}
                style={{
                  borderRadius: "var(--neu-border-radius-sm)",
                  fontFamily: "var(--neu-font-family)",
                }}
                className="neu-button neu-button-secondary !h-auto !min-h-0 w-full !rounded-[var(--neu-border-radius-sm)] !border-0 !px-[0.6em] !py-[0.4em] text-center font-normal leading-none sm:!px-[1em] sm:!py-[0.5em]"
              >
                .docx
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={handlePdf}
                disabled={disabled}
                style={{
                  borderRadius: "var(--neu-border-radius-sm)",
                  fontFamily: "var(--neu-font-family)",
                }}
                className="neu-button neu-button-secondary !h-auto !min-h-0 w-full !rounded-[var(--neu-border-radius-sm)] !border-0 !px-[0.6em] !py-[0.4em] text-center font-normal leading-none sm:!px-[1em] sm:!py-[0.5em]"
              >
                .pdf
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Row 2, Col 1: Empty */}
      <div
        className="col-start-1 row-start-2 flex h-full min-w-0 items-center justify-center px-[0.5rem] py-0 sm:px-[0.75rem] sm:py-[0.0625rem]"
        aria-hidden="true"
      />

      {/* Row 2, Col 2: KEMENTERIAN PENDIDIKAN MALAYSIA */}
      <div className="col-start-2 row-start-2 flex h-full min-w-0 items-center justify-center px-[0.5rem] py-0 sm:px-[0.75rem] sm:py-[0.0625rem]">
        <p className="mb-0 w-full text-center font-normal leading-none tracking-wide text-slate-500">
          KEMENTERIAN PENDIDIKAN MALAYSIA
        </p>
      </div>

      {/* Row 2, Col 3: Empty */}
      <div
        className="col-start-3 row-start-2 flex h-full min-w-0 items-center justify-center px-[0.5rem] py-0 sm:px-[0.75rem] sm:py-[0.0625rem]"
        aria-hidden="true"
      />

      {/* Row 3, Col 1: Palet warna aligned flush left */}
      <div className="col-start-1 row-start-3 flex h-full min-w-0 items-stretch justify-start p-0">
        <PaletteUi
          value={tableHeaderColor}
          onChange={onTableHeaderColorChange}
          className="h-full w-auto justify-start"
        />
      </div>

      {/* Row 3, Col 2: RANCANGAN PENGAJARAN HARIAN (MINGGU ...) */}
      <div className="col-start-2 row-start-3 flex h-full min-w-0 items-center justify-center px-[0.5rem] py-[0.0625rem] sm:px-[0.75rem] sm:py-[0.125rem]">
        <p className="mb-0 w-full text-center font-normal leading-tight tracking-wide text-slate-900">
          RANCANGAN PENGAJARAN HARIAN (MINGGU {resolvedMinggu})
        </p>
      </div>

      {/* Row 3, Col 3: Empty */}
      <div
        className="col-start-3 row-start-3 flex h-full min-w-0 items-center justify-center px-[0.5rem] py-[0.0625rem] sm:px-[0.75rem] sm:py-[0.125rem]"
        aria-hidden="true"
      />
    </header>
  );
}

export default RphFormHeader;
```

---

### `src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx`

- **Role:** Imports From (Outgoing) (via `./RphFormMainContain`); Exports & Symbols (target uses `RphFormMainContain`, `RphFormMainContainProps`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- **File Name:** `RphFormMainContain.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormMainContain.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx
"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { formatIsoDateLocal, getMalayDayFromDate } from "./rphWeekCalendar";
import {
  RPH_TOP_FIELDS,
  type RphTopFieldKey,
  type RphTopFieldMeta,
  type RphTopValues,
} from "./top-helper/rphTopFields";
import {
  createRphTopSupabaseFetcher,
  type RphTopPullFetcher,
} from "./top-helper/rphTopPull";
import { useRphTopTable } from "./top-helper/useRphTopTable";
import {
  RPH_MID_FIELDS,
  type RphMidFieldKey,
  type RphMidFieldMeta,
  type RphMidValues,
} from "./mid-helper/rphMidFields";
import {
  createRphMidSupabaseFetcher,
  type RphMidPullFetcher,
} from "./mid-helper/rphMidPull";
import { useRphMidTable } from "./mid-helper/useRphMidTable";
import {
  RPH_BOT_FIELDS,
  type RphBotFieldKey,
  type RphBotFieldMeta,
  type RphBotValues,
} from "./bot-helper/rphBotFields";
import type { RphBotPullFetcher } from "./bot-helper/rphBotPull";
import { useRphBotTable } from "./bot-helper/useRphBotTable";

export const NO_LESSON_TODAY_MESSAGE =
  "Tiada pengajaran dijumpai pada hari ini";

export interface RphFieldInputProps<
  TField extends { key: string; label: string; placeholder: string },
> {
  field: TField;
  value?: string;
  error?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export type RphTopInputProps = RphFieldInputProps<RphTopFieldMeta>;
export type RphMidInputProps = RphFieldInputProps<RphMidFieldMeta>;
export type RphBotInputProps = RphFieldInputProps<RphBotFieldMeta>;

export interface RphTopSlotProps {
  field: RphTopFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export interface RphMidSlotProps {
  field: RphMidFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export interface RphBotSlotProps {
  field: RphBotFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export type {
  RphTopFieldKey,
  RphTopFieldMeta,
  RphTopValues,
  RphMidFieldKey,
  RphMidFieldMeta,
  RphMidValues,
  RphBotFieldKey,
  RphBotFieldMeta,
  RphBotValues,
};

export { RPH_TOP_FIELDS, RPH_MID_FIELDS, RPH_BOT_FIELDS };

export type RphTableFieldKey =
  | RphTopFieldKey
  | RphMidFieldKey
  | RphBotFieldKey;

export type RphTableFieldMeta =
  | RphTopFieldMeta
  | RphMidFieldMeta
  | RphBotFieldMeta;

export interface RphTableSlotProps {
  field: RphTableFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export interface RphFormMainContainProps {
  className?: string;
  headerColor?: string;
  showErrors?: boolean;
  selectedClassId?: string;
  minggu?: number | string;
  tarikh?: string;
  onTarikhChange?: (nextTarikh: string) => void;
  midTableName?: string;
  autoPullTopOnMount?: boolean;
  autoPullMidOnMount?: boolean;
  initialTopValues?: Partial<RphTopValues>;
  initialMidValues?: Partial<RphMidValues>;
  initialBotValues?: Partial<RphBotValues>;
  topFetcher?: RphTopPullFetcher;
  midFetcher?: RphMidPullFetcher;
  botFetcher?: RphBotPullFetcher;
  renderFieldSlot?: (props: RphTableSlotProps) => React.ReactNode;
  renderTopSlot?: (props: RphTopSlotProps) => React.ReactNode;
  renderMidSlot?: (props: RphMidSlotProps) => React.ReactNode;
  renderBotSlot?: (props: RphBotSlotProps) => React.ReactNode;
}

export const RPH_TABLE_FIELDS: readonly RphTableFieldMeta[] = [
  ...RPH_TOP_FIELDS,
  ...RPH_MID_FIELDS,
  ...RPH_BOT_FIELDS,
] as const;

interface TeacherClassOption {
  id: string;
  class_name: string;
  subject: string;
}

interface JadualTimeSlot {
  masa: string;
  hingga: string;
  subjek: string;
}

function formatMinutesToHhMm(mins: unknown): string {
  if (typeof mins !== "number" || !Number.isFinite(mins) || mins < 0) {
    return "";
  }
  const total = Math.floor(mins);
  const hh = String(Math.floor(total / 60) % 24).padStart(2, "0");
  const mm = String(total % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}

function normalizeTimeValue(raw: unknown): string {
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim();
  const hhmmss = trimmed.match(/^(\d{2}:\d{2}):\d{2}$/);
  return hhmmss?.[1] ?? trimmed;
}

function parseMasaAndHingga(row: {
  masa?: unknown;
  start_minutes?: unknown;
  end_minutes?: unknown;
}): { masa: string; hingga: string } {
  const rawMasa = typeof row.masa === "string" ? row.masa.trim() : "";
  const rangeMatch = rawMasa.match(
    /(\d{1,2}:\d{2})(?::\d{2})?\s*(?:-|–|—|hingga|to|sampai)\s*(\d{1,2}:\d{2})(?::\d{2})?/i,
  );

  const fromMinutesStart = formatMinutesToHhMm(row.start_minutes);
  const fromMinutesEnd = formatMinutesToHhMm(row.end_minutes);

  const masa =
    (rangeMatch?.[1] ? normalizeTimeValue(rangeMatch[1]) : "") ||
    fromMinutesStart ||
    normalizeTimeValue(rawMasa);

  const hingga =
    (rangeMatch?.[2] ? normalizeTimeValue(rangeMatch[2]) : "") ||
    fromMinutesEnd ||
    "";

  return { masa, hingga };
}

async function fetchTeacherClassesList(): Promise<TeacherClassOption[]> {
  const supabase = getSupabaseBrowserClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return [];
  }

  const { data, error } = await supabase
    .from("teacher_classes")
    .select("id, class_name, subject")
    .eq("teacher_id", authData.user.id)
    .order("class_name", { ascending: true });

  if (error || !Array.isArray(data)) {
    return [];
  }

  return (data as Array<Record<string, unknown>>)
    .map((row) => ({
      id: String(row.id ?? ""),
      class_name: String(row.class_name ?? "").trim(),
      subject: String(row.subject ?? "").trim(),
    }))
    .filter((item) => item.id && item.class_name);
}

async function fetchKelasJadualSlotForDay(params: {
  kelasId?: string | undefined;
  subjek?: string | undefined;
  hari: string;
}): Promise<JadualTimeSlot | null> {
  if (!params.kelasId || params.kelasId.trim().length === 0) {
    return null;
  }

  const supabase = getSupabaseBrowserClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return null;
  }

  const { data, error } = await supabase
    .from("kelas_jadual")
    .select("hari, masa, start_minutes, end_minutes, subjek, sort_order")
    .eq("kelas_id", params.kelasId.trim())
    .eq("user_id", authData.user.id)
    .order("sort_order", { ascending: true });

  if (error || !Array.isArray(data)) {
    return null;
  }

  const targetDayLower = params.hari.trim().toLowerCase();
  const rows = data as Array<Record<string, unknown>>;
  const dayMatchedRows = rows.filter(
    (row) =>
      String(row.hari ?? "")
        .trim()
        .toLowerCase() === targetDayLower,
  );

  if (dayMatchedRows.length === 0) {
    return null;
  }

  const cleanSubject = params.subjek?.trim().toLowerCase() ?? "";
  const bestRow =
    (cleanSubject
      ? dayMatchedRows.find((row) =>
          String(row.subjek ?? "")
            .toLowerCase()
            .includes(cleanSubject),
        )
      : undefined) ?? dayMatchedRows[0];

  if (!bestRow) {
    return null;
  }

  const { masa, hingga } = parseMasaAndHingga(bestRow);
  const subjek = String(bestRow.subjek ?? "").trim();

  if (!masa && !hingga && !subjek) {
    return null;
  }

  return { masa, hingga, subjek };
}

function useRowSyncedTextareaHeight(
  ref: React.RefObject<HTMLTextAreaElement | null>,
  value?: string,
) {
  const syncWithRowHeight = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    el.style.height = "";
    if (el.scrollHeight > el.clientHeight) {
      el.style.height = `${el.scrollHeight}px`;
    }
  }, [ref]);

  useEffect(() => {
    syncWithRowHeight();
  }, [syncWithRowHeight, value]);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const rowEl = el.closest("tr") ?? el.parentElement;
    if (!rowEl) return;

    const observer = new ResizeObserver(() => {
      syncWithRowHeight();
    });
    observer.observe(rowEl);

    return () => {
      observer.disconnect();
    };
  }, [ref, syncWithRowHeight]);

  return syncWithRowHeight;
}

function renderFieldError(error?: string, showErrors = true): React.ReactNode {
  if (!showErrors || !error) {
    return null;
  }
  return (
    <span
      role="alert"
      className="mt-0.5 block max-w-full break-words px-[0.25rem] font-normal leading-tight text-red-600"
    >
      {error}
    </span>
  );
}

interface KelasComboboxInputProps {
  field: RphTopFieldMeta;
  value: string;
  error?: string;
  options: TeacherClassOption[];
  onChange: (value: string) => void;
  onSelectClass?: (cls: TeacherClassOption) => void;
  className?: string;
}

function KelasComboboxInput({
  field,
  value,
  error,
  options,
  onChange,
  onSelectClass,
  className = "",
}: KelasComboboxInputProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (wrapperRef.current && target && !wrapperRef.current.contains(target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  const filteredOptions = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return options;
    const matches = options.filter((opt) =>
      opt.class_name.toLowerCase().includes(q),
    );
    return matches.length > 0 ? matches : options;
  }, [options, value]);

  const borderStateClass = error
    ? "border border-red-600 focus:border-red-600"
    : "border-0 focus:outline-none";

  return (
    <div ref={wrapperRef} className="relative w-full min-w-0 max-w-full">
      <div className="flex w-full min-w-0 items-center bg-white">
        <input
          type="text"
          name={field.key}
          aria-label={field.label}
          aria-invalid={Boolean(error)}
          aria-expanded={open}
          autoComplete="off"
          placeholder={field.placeholder}
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
          }}
          style={{ fontFamily: "var(--neu-font-family)" }}
          className={`block min-h-[2em] w-full min-w-0 flex-1 overflow-hidden rounded-[0.25rem] ${borderStateClass} bg-white px-[0.25rem] py-[0.125rem] font-normal leading-tight text-slate-900 focus:outline-none sm:px-[0.5rem] sm:py-[0.1875rem] ${className}`.trim()}
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label="Senarai Kelas"
          onClick={() => setOpen((prev) => !prev)}
          className="shrink-0 px-1.5 py-0.5 text-slate-500 hover:text-slate-900 focus:outline-none"
        >
          ▾
        </button>
      </div>

      {open && filteredOptions.length > 0 && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 top-full z-30 mt-0.5 max-h-48 overflow-y-auto rounded-[0.25rem] border border-slate-300 bg-white py-1 shadow-md"
        >
          {filteredOptions.map((opt) => (
            <li key={opt.id}>
              <button
                type="button"
                role="option"
                aria-selected={opt.class_name === value}
                onMouseDown={(e) => {
                  e.preventDefault();
                  onChange(opt.class_name);
                  onSelectClass?.(opt);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between px-2.5 py-1.5 text-left text-slate-900 hover:bg-slate-100"
              >
                <span className="truncate font-normal">{opt.class_name}</span>
                {opt.subject ? (
                  <span className="ml-2 shrink-0 text-slate-500">
                    {opt.subject}
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function RphTopFieldInput({
  field,
  value,
  error,
  onChange,
  className = "",
}: RphTopInputProps) {
  const borderStateClass = error
    ? "border border-red-600 focus:border-red-600"
    : "border-0 focus:outline-none";
  const sharedClass = `block min-h-[2em] w-full min-w-0 max-w-full overflow-hidden rounded-[0.25rem] ${borderStateClass} bg-white px-[0.25rem] py-[0.125rem] font-normal leading-tight text-slate-900 focus:outline-none sm:px-[0.5rem] sm:py-[0.1875rem] ${className}`.trim();

  if (value !== undefined || onChange !== undefined) {
    return (
      <input
        type={field.inputType}
        name={field.key}
        aria-label={field.label}
        aria-invalid={Boolean(error)}
        placeholder={field.placeholder}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  return (
    <input
      type={field.inputType}
      name={field.key}
      aria-label={field.label}
      placeholder={field.placeholder}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={sharedClass}
    />
  );
}

export function RphMidFieldInput({
  field,
  value,
  error,
  onChange,
  className = "",
}: RphMidInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const syncHeight = useRowSyncedTextareaHeight(textareaRef, value);

  const borderStateClass = error
    ? "border border-red-600 focus:border-red-600"
    : "border-0 focus:outline-none";
  const sharedClass = `block min-h-[3.5em] w-full min-w-0 max-w-full resize-none overflow-hidden rounded-[0.25rem] ${borderStateClass} bg-white px-[0.35rem] py-[0.25rem] text-left align-top font-normal leading-snug text-slate-900 placeholder:text-left placeholder:align-top focus:outline-none sm:px-[0.5rem] sm:py-[0.3rem] ${className}`.trim();

  if (field.inputType === "textarea") {
    if (value !== undefined || onChange !== undefined) {
      return (
        <textarea
          ref={textareaRef}
          name={field.key}
          aria-label={field.label}
          aria-invalid={Boolean(error)}
          placeholder={field.placeholder}
          rows={1}
          value={value ?? ""}
          onChange={(e) => {
            onChange?.(e.target.value);
            requestAnimationFrame(syncHeight);
          }}
          style={{ fontFamily: "var(--neu-font-family)" }}
          className={sharedClass}
        />
      );
    }

    return (
      <textarea
        ref={textareaRef}
        name={field.key}
        aria-label={field.label}
        placeholder={field.placeholder}
        rows={1}
        onChange={() => {
          requestAnimationFrame(syncHeight);
        }}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  if (value !== undefined || onChange !== undefined) {
    return (
      <input
        type="text"
        name={field.key}
        aria-label={field.label}
        aria-invalid={Boolean(error)}
        placeholder={field.placeholder}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  return (
    <input
      type="text"
      name={field.key}
      aria-label={field.label}
      placeholder={field.placeholder}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={sharedClass}
    />
  );
}

export function RphBotFieldInput({
  field,
  value,
  error,
  onChange,
  className = "",
}: RphBotInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const syncHeight = useRowSyncedTextareaHeight(textareaRef, value);

  const defaultMinHeightClass =
    field.key === "aktivitiPdpc"
      ? "min-h-[8em]"
      : field.key === "refleksi"
        ? "min-h-[5em]"
        : "min-h-[3.5em]";

  const borderStateClass = error
    ? "border border-red-600 focus:border-red-600"
    : "border-0 focus:outline-none";
  const sharedClass = `block ${defaultMinHeightClass} w-full min-w-0 max-w-full resize-none overflow-hidden rounded-[0.25rem] ${borderStateClass} bg-white px-[0.35rem] py-[0.25rem] text-left align-top font-normal leading-snug text-slate-900 placeholder:text-left placeholder:align-top focus:outline-none sm:px-[0.5rem] sm:py-[0.3rem] ${className}`.trim();

  if (value !== undefined || onChange !== undefined) {
    return (
      <textarea
        ref={textareaRef}
        name={field.key}
        aria-label={field.label}
        aria-invalid={Boolean(error)}
        placeholder={field.placeholder}
        rows={1}
        value={value ?? ""}
        onChange={(e) => {
          onChange?.(e.target.value);
          requestAnimationFrame(syncHeight);
        }}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  return (
    <textarea
      ref={textareaRef}
      name={field.key}
      aria-label={field.label}
      placeholder={field.placeholder}
      rows={1}
      onChange={() => {
        requestAnimationFrame(syncHeight);
      }}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={sharedClass}
    />
  );
}

export function renderTopFieldInput(
  field: RphTopFieldMeta,
  options?: {
    value?: string;
    error?: string;
    onChange?: (value: string) => void;
    renderSlot?: (props: RphTopSlotProps) => React.ReactNode;
  },
): React.ReactNode {
  const safeValue = options?.value ?? "";
  const safeOnChange = options?.onChange ?? (() => {});

  if (options?.renderSlot) {
    return options.renderSlot({
      field,
      value: safeValue,
      ...(options.error !== undefined ? { error: options.error } : {}),
      onChange: safeOnChange,
    });
  }

  return (
    <RphTopFieldInput
      field={field}
      value={safeValue}
      {...(options?.error !== undefined ? { error: options.error } : {})}
      onChange={safeOnChange}
    />
  );
}

export function renderMidFieldInput(
  field: RphMidFieldMeta,
  options?: {
    value?: string;
    error?: string;
    onChange?: (value: string) => void;
    renderSlot?: (props: RphMidSlotProps) => React.ReactNode;
  },
): React.ReactNode {
  const safeValue = options?.value ?? "";
  const safeOnChange = options?.onChange ?? (() => {});

  if (options?.renderSlot) {
    return options.renderSlot({
      field,
      value: safeValue,
      ...(options.error !== undefined ? { error: options.error } : {}),
      onChange: safeOnChange,
    });
  }

  return (
    <RphMidFieldInput
      field={field}
      value={safeValue}
      {...(options?.error !== undefined ? { error: options.error } : {})}
      onChange={safeOnChange}
    />
  );
}

export function renderBotFieldInput(
  field: RphBotFieldMeta,
  options?: {
    value?: string;
    error?: string;
    onChange?: (value: string) => void;
    renderSlot?: (props: RphBotSlotProps) => React.ReactNode;
  },
): React.ReactNode {
  const safeValue = options?.value ?? "";
  const safeOnChange = options?.onChange ?? (() => {});

  if (options?.renderSlot) {
    return options.renderSlot({
      field,
      value: safeValue,
      ...(options.error !== undefined ? { error: options.error } : {}),
      onChange: safeOnChange,
    });
  }

  return (
    <RphBotFieldInput
      field={field}
      value={safeValue}
      {...(options?.error !== undefined ? { error: options.error } : {})}
      onChange={safeOnChange}
    />
  );
}

export function RphFormMainContain({
  className = "",
  headerColor = "#dcfce7",
  showErrors = true,
  selectedClassId,
  minggu,
  tarikh,
  onTarikhChange,
  autoPullTopOnMount = true,
  autoPullMidOnMount = true,
  initialTopValues,
  initialMidValues,
  initialBotValues,
  topFetcher,
  midFetcher,
  botFetcher,
  renderFieldSlot,
  renderTopSlot,
  renderMidSlot,
  renderBotSlot,
}: RphFormMainContainProps) {
  const todayIso = useMemo(() => formatIsoDateLocal(new Date()), []);
  const [classOptions, setClassOptions] = useState<TeacherClassOption[]>([]);
  const [resolvedClassId, setResolvedClassId] = useState<string | undefined>(
    selectedClassId,
  );

  useEffect(() => {
    if (selectedClassId !== undefined) {
      setResolvedClassId(selectedClassId);
    }
  }, [selectedClassId]);

  useEffect(() => {
    let active = true;
    void fetchTeacherClassesList().then((list) => {
      if (!active) return;
      setClassOptions(list);
    });
    return () => {
      active = false;
    };
  }, []);

  const effectiveInitialTopValues = useMemo<Partial<RphTopValues>>(
    () => ({
      tarikh: tarikh ?? initialTopValues?.tarikh ?? todayIso,
      hari: getMalayDayFromDate(tarikh ?? initialTopValues?.tarikh ?? todayIso),
      ...initialTopValues,
    }),
    [tarikh, initialTopValues, todayIso],
  );

  const activeClassId = resolvedClassId ?? selectedClassId;

  const effectiveTopFetcher = useMemo<RphTopPullFetcher>(
    () =>
      topFetcher ??
      createRphTopSupabaseFetcher(
        activeClassId !== undefined ? { classId: activeClassId } : undefined,
      ),
    [topFetcher, activeClassId],
  );

  const topTable = useRphTopTable({
    initialValues: effectiveInitialTopValues,
    defaultFetcher: effectiveTopFetcher,
  });

  const activeTarikh = topTable.values.tarikh || tarikh || todayIso;
  const derivedHari = useMemo(
    () => getMalayDayFromDate(activeTarikh),
    [activeTarikh],
  );

  const handleSelectClassOption = useCallback(
    (cls: TeacherClassOption) => {
      setResolvedClassId(cls.id);
      if (cls.subject && !topTable.values.subjek.trim()) {
        topTable.setFieldValue("subjek", cls.subject);
      }
    },
    [topTable],
  );

  const handleTopFieldChange = useCallback(
    (key: RphTopFieldKey, nextVal: string) => {
      topTable.setFieldValue(key, nextVal);
      if (key === "tarikh") {
        onTarikhChange?.(nextVal);
        topTable.setFieldValue("hari", getMalayDayFromDate(nextVal));
      } else if (key === "kelas") {
        const matched = classOptions.find(
          (c) => c.class_name.toLowerCase() === nextVal.trim().toLowerCase(),
        );
        setResolvedClassId(matched ? matched.id : undefined);
      }
    },
    [topTable, onTarikhChange, classOptions],
  );

  useEffect(() => {
    if (topTable.values.hari !== derivedHari) {
      topTable.setFieldValue("hari", derivedHari);
    }
  }, [derivedHari, topTable]);

  const effectiveMidFetcher = useMemo<RphMidPullFetcher>(
    () =>
      midFetcher ??
      createRphMidSupabaseFetcher({
        ...(activeClassId !== undefined ? { classId: activeClassId } : {}),
        ...(topTable.values.subjek ? { subject: topTable.values.subjek } : {}),
        ...(minggu !== undefined ? { week: minggu } : {}),
        date: activeTarikh,
      }),
    [
      midFetcher,
      activeClassId,
      topTable.values.subjek,
      minggu,
      activeTarikh,
    ],
  );

  const midTable = useRphMidTable({
    ...(initialMidValues !== undefined ? { initialValues: initialMidValues } : {}),
    defaultFetcher: effectiveMidFetcher,
  });

  const botTable = useRphBotTable({
    ...(initialBotValues !== undefined ? { initialValues: initialBotValues } : {}),
    ...(botFetcher !== undefined ? { defaultFetcher: botFetcher } : {}),
  });

  const didAutoPullTopRef = useRef(false);
  const lastClassPullIdRef = useRef<string | undefined>(selectedClassId);
  const lastJadualSyncKeyRef = useRef<string | null>(null);
  const jadualRequestSeqRef = useRef(0);
  const lastMidSyncKeyRef = useRef<string | null>(null);
  const midRequestSeqRef = useRef(0);

  useEffect(() => {
    if (!autoPullTopOnMount || didAutoPullTopRef.current) {
      return;
    }
    didAutoPullTopRef.current = true;
    void topTable.pullTopData(effectiveTopFetcher).then(() => {
      topTable.setFieldValue("hari", getMalayDayFromDate(activeTarikh));
    });
  }, [autoPullTopOnMount, effectiveTopFetcher, topTable, activeTarikh]);

  useEffect(() => {
    if (
      activeClassId &&
      activeClassId !== lastClassPullIdRef.current &&
      didAutoPullTopRef.current
    ) {
      lastClassPullIdRef.current = activeClassId;
      void topTable.pullTopData(effectiveTopFetcher).then(() => {
        topTable.setFieldValue("hari", getMalayDayFromDate(activeTarikh));
      });
    }
  }, [activeClassId, effectiveTopFetcher, topTable, activeTarikh]);

  useEffect(() => {
    const jadualKey = `${activeClassId ?? ""}::${topTable.values.subjek}::${derivedHari}`;
    if (lastJadualSyncKeyRef.current === jadualKey) {
      return;
    }
    lastJadualSyncKeyRef.current = jadualKey;

    const seq = ++jadualRequestSeqRef.current;
    void fetchKelasJadualSlotForDay({
      kelasId: activeClassId,
      subjek: topTable.values.subjek,
      hari: derivedHari,
    }).then((slot) => {
      if (jadualRequestSeqRef.current !== seq) {
        return;
      }

      if (slot) {
        if (slot.masa) {
          topTable.setFieldValue("masa", slot.masa);
        }
        if (slot.hingga) {
          topTable.setFieldValue("hingga", slot.hingga);
        }
        if (slot.subjek && !topTable.values.subjek.trim()) {
          topTable.setFieldValue("subjek", slot.subjek);
        }
        if (midTable.values.temaBidangTajuk === NO_LESSON_TODAY_MESSAGE) {
          midTable.setFieldValue("temaBidangTajuk", "");
        }
      } else if (activeClassId) {
        midTable.setFieldValue("temaBidangTajuk", NO_LESSON_TODAY_MESSAGE);
      }
    });
  }, [
    activeClassId,
    topTable,
    topTable.values.subjek,
    derivedHari,
    midTable,
  ]);

  useEffect(() => {
    if (!autoPullMidOnMount) {
      return;
    }

    const syncKey = `${activeClassId ?? ""}::${topTable.values.subjek}::${minggu ?? ""}::${activeTarikh}::${derivedHari}`;
    if (lastMidSyncKeyRef.current === syncKey) {
      return;
    }
    lastMidSyncKeyRef.current = syncKey;

    const seq = ++midRequestSeqRef.current;
    void midTable.pullMidData(effectiveMidFetcher).then((nextVals) => {
      if (midRequestSeqRef.current !== seq || !nextVals) {
        return;
      }
      if (
        midTable.values.temaBidangTajuk === NO_LESSON_TODAY_MESSAGE &&
        nextVals.temaBidangTajuk
      ) {
        midTable.setFieldValue("temaBidangTajuk", nextVals.temaBidangTajuk);
      }
    });
  }, [
    autoPullMidOnMount,
    effectiveMidFetcher,
    midTable,
    activeClassId,
    topTable.values.subjek,
    minggu,
    activeTarikh,
    derivedHari,
  ]);

  const namaField = RPH_TOP_FIELDS[0]!;
  const subjekField = RPH_TOP_FIELDS[1]!;
  const kelasField = RPH_TOP_FIELDS[2]!;
  const hariField = RPH_TOP_FIELDS[3]!;
  const tarikhField = RPH_TOP_FIELDS[4]!;
  const masaField = RPH_TOP_FIELDS[5]!;
  const hinggaField = RPH_TOP_FIELDS[6]!;

  const temaBidangTajukField = RPH_MID_FIELDS[0]!;
  const standardKandunganField = RPH_MID_FIELDS[1]!;
  const standardPembelajaranField = RPH_MID_FIELDS[2]!;

  const objektifPembelajaranField = RPH_BOT_FIELDS[0]!;
  const aktivitiPdpcField = RPH_BOT_FIELDS[1]!;
  const refleksiField = RPH_BOT_FIELDS[2]!;

  const resolveTopSlot: ((props: RphTopSlotProps) => React.ReactNode) | undefined =
    renderTopSlot ??
    (renderFieldSlot
      ? ({ field, value, error, onChange }) =>
          renderFieldSlot({
            field,
            value,
            ...(error !== undefined ? { error } : {}),
            onChange,
          })
      : undefined);

  const resolveMidSlot: ((props: RphMidSlotProps) => React.ReactNode) | undefined =
    renderMidSlot ??
    (renderFieldSlot
      ? ({ field, value, error, onChange }) =>
          renderFieldSlot({
            field,
            value,
            ...(error !== undefined ? { error } : {}),
            onChange,
          })
      : undefined);

  const resolveBotSlot: ((props: RphBotSlotProps) => React.ReactNode) | undefined =
    renderBotSlot ??
    (renderFieldSlot
      ? ({ field, value, error, onChange }) =>
          renderFieldSlot({
            field,
            value,
            ...(error !== undefined ? { error } : {}),
            onChange,
          })
      : undefined);

  const rowClass = "h-auto";

  const buildLabelCellClass = (minHeightClass = ""): string =>
    `w-[8.1em] min-w-0 max-w-full overflow-hidden border border-slate-300 p-0 text-left align-top font-normal text-slate-900 transition-colors duration-150 ${minHeightClass}`.trim();

  const buildValueCellClass = (minHeightClass = ""): string =>
    `min-w-0 max-w-full overflow-hidden border border-slate-300 bg-white p-0 align-top font-normal text-slate-900 ${minHeightClass}`.trim();

  const topLabelClass = buildLabelCellClass("min-h-[2em]");
  const topValueClass = buildValueCellClass("min-h-[2em]");
  const midLabelClass = buildLabelCellClass("min-h-[3.5em]");
  const midValueClass = buildValueCellClass("min-h-[3.5em]");
  const objLabelClass = buildLabelCellClass("min-h-[3.5em]");
  const objValueClass = buildValueCellClass("min-h-[3.5em]");
  const aktivitiLabelClass = buildLabelCellClass("min-h-[8em]");
  const aktivitiValueClass = buildValueCellClass("min-h-[8em]");
  const refleksiLabelClass = buildLabelCellClass("min-h-[5em]");
  const refleksiValueClass = buildValueCellClass("min-h-[5em]");

  const labelInnerClass =
    "flex w-full min-w-0 max-w-full items-start justify-start whitespace-pre-line break-words px-[0.35rem] py-[0.25rem] text-left font-normal leading-snug sm:px-[0.5rem] sm:py-[0.3rem]";
  const valueInnerClass =
    "flex w-full min-w-0 max-w-full flex-col items-stretch justify-start overflow-hidden p-[0.125rem] sm:p-0 [&>*:first-child]:w-full [&>*:first-child]:min-w-0 [&>*:first-child]:max-w-full";
  const headerCellStyle: React.CSSProperties = {
    backgroundColor: headerColor,
    fontFamily: "var(--neu-font-family)",
  };

  const renderTopCell = (field: RphTopFieldMeta) => {
    const fieldValue =
      field.key === "tarikh"
        ? topTable.values.tarikh || tarikh || todayIso
        : field.key === "hari"
          ? topTable.values.hari || derivedHari
          : topTable.values[field.key];

    if (field.key === "kelas" && !resolveTopSlot) {
      return (
        <div className={valueInnerClass}>
          <KelasComboboxInput
            field={field}
            value={fieldValue}
            {...(topTable.errors[field.key] !== undefined
              ? { error: topTable.errors[field.key] }
              : {})}
            options={classOptions}
            onChange={(nextVal) => handleTopFieldChange(field.key, nextVal)}
            onSelectClass={handleSelectClassOption}
          />
          {renderFieldError(topTable.errors[field.key], showErrors)}
        </div>
      );
    }

    return (
      <div className={valueInnerClass}>
        {renderTopFieldInput(field, {
          value: fieldValue,
          ...(topTable.errors[field.key] !== undefined
            ? { error: topTable.errors[field.key] }
            : {}),
          onChange: (nextVal) => handleTopFieldChange(field.key, nextVal),
          ...(resolveTopSlot !== undefined ? { renderSlot: resolveTopSlot } : {}),
        })}
        {renderFieldError(topTable.errors[field.key], showErrors)}
      </div>
    );
  };

  const renderMidCell = (field: RphMidFieldMeta) => (
    <div className={valueInnerClass}>
      {renderMidFieldInput(field, {
        value: midTable.values[field.key],
        ...(midTable.errors[field.key] !== undefined
          ? { error: midTable.errors[field.key] }
          : {}),
        onChange: (nextVal) => midTable.setFieldValue(field.key, nextVal),
        ...(resolveMidSlot !== undefined ? { renderSlot: resolveMidSlot } : {}),
      })}
      {renderFieldError(midTable.errors[field.key], showErrors)}
    </div>
  );

  const renderBotCell = (field: RphBotFieldMeta) => (
    <div className={valueInnerClass}>
      {renderBotFieldInput(field, {
        value: botTable.values[field.key],
        ...(botTable.errors[field.key] !== undefined
          ? { error: botTable.errors[field.key] }
          : {}),
        onChange: (nextVal) => botTable.setFieldValue(field.key, nextVal),
        ...(resolveBotSlot !== undefined ? { renderSlot: resolveBotSlot } : {}),
      })}
      {renderFieldError(botTable.errors[field.key], showErrors)}
    </div>
  );

  const pullErrors = [
    topTable.pullError,
    midTable.pullError,
    botTable.pullError,
  ].filter((msg): msg is string => Boolean(msg));

  const isAnyPulling =
    topTable.isPulling || midTable.isPulling || botTable.isPulling;

  const handlePullAll = async () => {
    await Promise.all([
      topTable.pullTopData(),
      midTable.pullMidData(),
      botTable.pullBotData(),
    ]);
  };

  const handleValidateAll = () => {
    const topRes = topTable.validateTopData();
    const midRes = midTable.validateMidData();
    const botRes = botTable.validateBotData();
    return {
      ok: topRes.ok && midRes.ok && botRes.ok,
      top: topRes.data,
      mid: midRes.data,
      bot: botRes.data,
    };
  };

  const handleResetAll = () => {
    topTable.resetValues();
    midTable.resetValues();
    botTable.resetValues();
  };

  return (
    <div
      data-pulling={isAnyPulling ? "true" : "false"}
      data-pull-count={String(pullErrors.length)}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope w-full min-w-0 max-w-full overflow-hidden font-normal ${className}`.trim()}
    >
      {showErrors && pullErrors.length > 0 && (
        <div
          role="status"
          aria-live="polite"
          className="border-b border-red-300 bg-red-50 px-[0.5rem] py-[0.25rem] font-normal text-red-700"
        >
          {pullErrors.map((msg, idx) => (
            <div key={`${msg}-${idx}`}>{msg}</div>
          ))}
        </div>
      )}

      <div className="w-full min-w-0 max-w-full overflow-x-auto">
        <table
          aria-label="Jadual Rancangan Pengajaran Harian"
          data-has-pull-handler={Boolean(handlePullAll)}
          data-has-validate-handler={Boolean(handleValidateAll)}
          data-has-reset-handler={Boolean(handleResetAll)}
          className="w-full min-w-0 max-w-full table-fixed border-collapse border border-slate-300 bg-white font-normal text-slate-900"
        >
          <colgroup>
            <col className="w-[8.1em]" />
            <col className="min-w-0" />
            <col className="w-[3.75rem] sm:w-[8rem]" />
            <col className="min-w-0" />
          </colgroup>
          <tbody>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{namaField.label}</div>
              </th>
              <td colSpan={3} className={topValueClass}>
                {renderTopCell(namaField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{subjekField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(subjekField)}</td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{kelasField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(kelasField)}</td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{hariField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(hariField)}</td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{tarikhField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(tarikhField)}</td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{masaField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(masaField)}</td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{hinggaField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(hinggaField)}</td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={midLabelClass}>
                <div className={labelInnerClass}>
                  {temaBidangTajukField.label}
                </div>
              </th>
              <td colSpan={3} className={midValueClass}>
                {renderMidCell(temaBidangTajukField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={midLabelClass}>
                <div className={labelInnerClass}>
                  {standardKandunganField.label}
                </div>
              </th>
              <td colSpan={3} className={midValueClass}>
                {renderMidCell(standardKandunganField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={midLabelClass}>
                <div className={labelInnerClass}>
                  {standardPembelajaranField.label}
                </div>
              </th>
              <td colSpan={3} className={midValueClass}>
                {renderMidCell(standardPembelajaranField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={objLabelClass}>
                <div className={labelInnerClass}>
                  {objektifPembelajaranField.label}
                </div>
              </th>
              <td colSpan={3} className={objValueClass}>
                {renderBotCell(objektifPembelajaranField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={aktivitiLabelClass}>
                <div className={labelInnerClass}>
                  {aktivitiPdpcField.label}
                </div>
              </th>
              <td colSpan={3} className={aktivitiValueClass}>
                {renderBotCell(aktivitiPdpcField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={refleksiLabelClass}>
                <div className={labelInnerClass}>{refleksiField.label}</div>
              </th>
              <td colSpan={3} className={refleksiValueClass}>
                {renderBotCell(refleksiField)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RphFormMainContain;
```

---

### `src/features/dashboard/components/shared/rp/rph/form/RphFormFooter.tsx`

- **Role:** Imports From (Outgoing) (via `./RphFormFooter`); Exports & Symbols (target uses `RphFormFooter`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- **File Name:** `RphFormFooter.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormFooter.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormFooter.tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormFooter.tsx
"use client";

import React from "react";
import { RphFormDelete } from "./RphFormDelete";
import { RphFormExport } from "./RphFormExport";
import type { RphDocxData } from "./RphFormExportDocx";
import type { RphPdfOptions } from "./RphFormExportPdf";

export interface RphFormFooterProps {
  data?: RphDocxData | undefined;
  pdfOptions?: RphPdfOptions | undefined;
  onDelete?: (() => void) | undefined;
  deleteDisabled?: boolean | undefined;
  downloadDisabled?: boolean | undefined;
}

const MATCHED_BUTTON_CLASSES =
  "[&_button]:!h-auto [&_button]:!min-h-0 [&_button]:w-fit [&_button]:whitespace-nowrap [&_button]:!rounded-[var(--neu-border-radius-sm)] [&_button]:!px-[0.75em] [&_button]:!py-[0.45em] [&_button]:font-normal [&_button]:leading-none sm:[&_button]:!px-[1.25em] sm:[&_button]:!py-[0.65em]";

export function RphFormFooter({
  data,
  pdfOptions,
  onDelete,
  deleteDisabled = false,
  downloadDisabled = false,
}: RphFormFooterProps) {
  return (
    <footer
      aria-label="Tindakan Borang RPH"
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope flex w-full min-w-0 items-center justify-between gap-[0.75rem] px-0 py-[0.1875rem] font-normal sm:gap-[1rem] sm:py-[0.25rem] ${MATCHED_BUTTON_CLASSES}`}
    >
      <RphFormDelete
        {...(onDelete !== undefined ? { onDelete } : {})}
        disabled={deleteDisabled}
        label="Padam"
      />

      <RphFormExport
        data={data}
        pdfOptions={pdfOptions}
        disabled={downloadDisabled}
        label="Muat Turun"
        dropDirection="up"
      />
    </footer>
  );
}

export default RphFormFooter;
```

---

### `src/features/dashboard/components/shared/rp/rph/form/rphWeekCalendar.ts`

- **Role:** Imports From (Outgoing) (via `./rphWeekCalendar`); Exports & Symbols (target uses `formatIsoDateLocal`, `resolveRphMinggu`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- **File Name:** `rphWeekCalendar.ts`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\rphWeekCalendar.ts`

```ts
// src/features/dashboard/components/shared/rp/rph/form/rphWeekCalendar.ts
// src/features/dashboard/components/shared/rp/rph/form/rphWeekCalendar.ts

export interface RphWeekRange {
  week: number;
  start: string; // YYYY-MM-DD
  end: string; // YYYY-MM-DD
}

// Add school term week ranges here when updating for the 2027 calendar
export const ACTIVE_SCHOOL_WEEKS: readonly RphWeekRange[] = [];

const MALAY_DAYS: readonly string[] = [
  "Ahad",
  "Isnin",
  "Selasa",
  "Rabu",
  "Khamis",
  "Jumaat",
  "Sabtu",
];

export function formatIsoDateLocal(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseDateInput(dateInput?: Date | string | undefined): Date {
  if (dateInput instanceof Date) {
    return Number.isNaN(dateInput.getTime()) ? new Date() : dateInput;
  }

  if (typeof dateInput === "string") {
    const trimmed = dateInput.trim();
    if (trimmed.length > 0) {
      const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (isoMatch?.[1] && isoMatch[2] && isoMatch[3]) {
        const parsed = new Date(
          Number(isoMatch[1]),
          Number(isoMatch[2]) - 1,
          Number(isoMatch[3]),
        );
        if (!Number.isNaN(parsed.getTime())) {
          return parsed;
        }
      }

      const fallback = new Date(trimmed);
      if (!Number.isNaN(fallback.getTime())) {
        return fallback;
      }
    }
  }

  return new Date();
}

export function getMalayDayFromDate(
  dateInput?: Date | string | undefined,
): string {
  const date = parseDateInput(dateInput);
  return MALAY_DAYS[date.getDay()] ?? "Rabu";
}

export function getCalendarWeekNumber(dateInput?: Date | string | undefined): number {
  const date = parseDateInput(dateInput);
  const isoDay = formatIsoDateLocal(date);

  const matchedRange = ACTIVE_SCHOOL_WEEKS.find(
    (range) => isoDay >= range.start && isoDay <= range.end,
  );
  if (matchedRange) {
    return matchedRange.week;
  }

  const startOfYear = new Date(date.getFullYear(), 0, 1);
  const diffDays = Math.floor(
    (date.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24),
  );
  return Math.max(1, Math.floor((diffDays + startOfYear.getDay()) / 7) + 1);
}

export function resolveRphMinggu(
  minggu?: number | string | undefined,
  referenceDate?: Date | string | undefined,
): number | string {
  if (minggu !== undefined && minggu !== null) {
    const trimmed = String(minggu).trim();
    if (trimmed.length > 0 && trimmed.toUpperCase() !== "X") {
      const numeric = Number(trimmed);
      if (Number.isSafeInteger(numeric) && numeric > 0) {
        return numeric;
      }
      return trimmed;
    }
  }

  return getCalendarWeekNumber(referenceDate);
}
```

---

### `src/features/dashboard/components/shared/rp/rph/form/RphFormExportDocx.tsx`

- **Role:** Imports From (Outgoing) (via `./RphFormExportDocx`); Exports & Symbols (target uses `RphDocxData`, `RphFormExportDocx`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- **File Name:** `RphFormExportDocx.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExportDocx.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormExportDocx.tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormExportDocx.tsx
"use client";

import React, { useState } from "react";
import {
  AlignmentType,
  BorderStyle,
  Document,
  ImageRun,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from "docx";

export interface RphDocxData {
  minggu?: string | number | undefined;
  tarikh?: string | undefined;
  hari?: string | undefined;
  masa?: string | undefined;
  kelas?: string | undefined;
  subjek?: string | undefined;
  tema?: string | undefined;
  tajuk?: string | undefined;
  objektif?: string | undefined;
  aktiviti?: string | undefined;
  refleksi?: string | undefined;
  jataNegaraSrc?: string | undefined;
}

export interface RphFormExportDocxProps {
  data?: RphDocxData | undefined;
  disabled?: boolean | undefined;
  label?: string | undefined;
  className?: string | undefined;
}

// A4 = 11906 DXA width; 1080 DXA (0.75in) left/right margins => 9746 DXA content width
const TABLE_WIDTH_DXA = 9746;
const LABEL_COL_DXA = 2400;
const VALUE_COL_DXA = TABLE_WIDTH_DXA - LABEL_COL_DXA;

const TABLE_BORDERS = {
  top: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
  left: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
  right: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
};

async function loadImageBytes(src: string): Promise<Uint8Array | null> {
  try {
    const response = await fetch(src);
    if (!response.ok) {
      return null;
    }
    const buffer = await response.arrayBuffer();
    return new Uint8Array(buffer);
  } catch {
    return null;
  }
}

function buildRow(label: string, value: string, labelHex = "F1F5F9"): TableRow {
  return new TableRow({
    children: [
      new TableCell({
        width: { size: LABEL_COL_DXA, type: WidthType.DXA },
        borders: TABLE_BORDERS,
        shading: { type: ShadingType.CLEAR, fill: labelHex, color: "auto" },
        margins: { top: 90, bottom: 90, left: 140, right: 140 },
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: label,
                bold: true,
                size: 20,
                color: "1E293B",
              }),
            ],
          }),
        ],
      }),
      new TableCell({
        width: { size: VALUE_COL_DXA, type: WidthType.DXA },
        borders: TABLE_BORDERS,
        shading: { type: ShadingType.CLEAR, fill: "FFFFFF", color: "auto" },
        margins: { top: 90, bottom: 90, left: 140, right: 140 },
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: value || "-",
                size: 20,
                color: "0F172A",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

export async function exportRphToDocx(data: RphDocxData = {}): Promise<void> {
  const minggu = String(data.minggu ?? "X");
  const crestSrc = data.jataNegaraSrc ?? "/images/jata-negara.png";
  const crestBytes = await loadImageBytes(crestSrc);

  const headerParagraphs: Paragraph[] = [];

  if (crestBytes && crestBytes.byteLength > 0) {
    headerParagraphs.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
        children: [
          new ImageRun({
            type: "png",
            data: crestBytes,
            transformation: { width: 72, height: 60 },
          }),
        ],
      }),
    );
  }

  headerParagraphs.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: "KEMENTERIAN PENDIDIKAN MALAYSIA",
          bold: true,
          size: 22,
          color: "0F172A",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 160 },
      children: [
        new TextRun({
          text: `RANCANGAN PENGAJARAN HARIAN (MINGGU ${minggu})`,
          bold: true,
          size: 22,
          color: "1E293B",
        }),
      ],
    }),
  );

  const table = new Table({
    width: { size: TABLE_WIDTH_DXA, type: WidthType.DXA },
    columnWidths: [LABEL_COL_DXA, VALUE_COL_DXA],
    rows: [
      buildRow(
        "Tarikh / Hari / Masa",
        `${data.tarikh ?? "-"} | ${data.hari ?? "-"} | ${data.masa ?? "-"}`,
        "F1F5F9",
      ),
      buildRow(
        "Kelas / Subjek",
        `${data.kelas ?? "-"} — ${data.subjek ?? "-"}`,
        "F1F5F9",
      ),
      buildRow(
        "Tema / Tajuk",
        `${data.tema ?? "-"} — ${data.tajuk ?? "-"}`,
        "F1F5F9",
      ),
      buildRow("Objektif", data.objektif ?? "", "E2E8F0"),
      buildRow("Aktiviti PdPc", data.aktiviti ?? "", "E2E8F0"),
      buildRow("Refleksi", data.refleksi ?? "", "E2E8F0"),
    ],
  });

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 },
            margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 },
          },
        },
        children: [...headerParagraphs, table],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `rph-minggu-${minggu}.docx`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function RphFormExportDocx({
  data,
  disabled = false,
  label = "Export DOCX",
  className = "",
}: RphFormExportDocxProps) {
  const [isExporting, setIsExporting] = useState(false);

  const handleClick = async (): Promise<void> => {
    if (isExporting || disabled) {
      return;
    }
    setIsExporting(true);
    try {
      await exportRphToDocx(data);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleClick()}
      disabled={disabled || isExporting}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope neu-button neu-button-primary font-normal ${className}`.trim()}
    >
      {isExporting ? "Menjana DOCX..." : label}
    </button>
  );
}

export default RphFormExportDocx;
```

---

### `src/features/dashboard/components/shared/rp/rph/form/RphFormExportPdf.tsx`

- **Role:** Imports From (Outgoing) (via `./RphFormExportPdf`); Exports & Symbols (target uses `RphFormExportPdf`, `RphPdfOptions`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- **File Name:** `RphFormExportPdf.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExportPdf.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormExportPdf.tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormExportPdf.tsx
"use client";

import React, { useState } from "react";
import {
  PDFDocument,
  PDFFont,
  PDFImage,
  PDFPage,
  StandardFonts,
  rgb,
} from "pdf-lib";
import type { RphDocxData } from "./RphFormExportDocx";

export interface RphPdfOptions {
  data?: RphDocxData | undefined;
}

export interface RphFormExportPdfProps {
  data?: RphDocxData | undefined;
  options?: RphPdfOptions | undefined;
  disabled?: boolean | undefined;
  label?: string | undefined;
  className?: string | undefined;
}

// A4 dimensions in PDF points (1 inch = 72 pt; 210mm x 297mm ≈ 595.28 x 841.89 pt)
const A4_WIDTH_PT = 595.28;
const A4_HEIGHT_PT = 841.89;
const MARGIN_X_PT = 36;
const MARGIN_TOP_PT = 36;
const MARGIN_BOTTOM_PT = 36;
const TABLE_WIDTH_PT = A4_WIDTH_PT - MARGIN_X_PT * 2;
const LABEL_COL_PT = 145;
const VALUE_COL_PT = TABLE_WIDTH_PT - LABEL_COL_PT;
const CELL_PAD_X_PT = 8;
const CELL_PAD_Y_PT = 6;
const FONT_SIZE_TITLE = 11;
const FONT_SIZE_BODY = 9.5;
const LINE_HEIGHT_BODY = 13;

interface RphRowSpec {
  label: string;
  value: string;
  labelFill: ReturnType<typeof rgb>;
}

async function fetchCrestBytes(src: string): Promise<Uint8Array | null> {
  try {
    const response = await fetch(src);
    if (!response.ok) {
      return null;
    }
    const buffer = await response.arrayBuffer();
    return new Uint8Array(buffer);
  } catch {
    return null;
  }
}

function sanitizePdfText(input: string): string {
  // StandardFonts in pdf-lib use WinAnsi; replace newlines cleanly and strip unsupported non-WinAnsi chars
  return input
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("")
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return code === 10 || (code >= 32 && code <= 126) || (code >= 160 && code <= 255);
    })
    .join("");
}

function wrapParagraphLines(
  rawText: string,
  font: PDFFont,
  fontSize: number,
  maxWidthPt: number,
): string[] {
  const safeText = sanitizePdfText(rawText);
  if (!safeText.trim()) {
    return ["-"];
  }

  const lines: string[] = [];
  const paragraphs = safeText.split("\n");

  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push("");
      continue;
    }

    let currentLine = "";
    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      const width = font.widthOfTextAtSize(candidate, fontSize);
      if (width <= maxWidthPt) {
        currentLine = candidate;
      } else {
        if (currentLine) {
          lines.push(currentLine);
        }
        // Handle single long tokens that exceed column width
        if (font.widthOfTextAtSize(word, fontSize) > maxWidthPt) {
          let chunk = "";
          for (const ch of word) {
            const nextChunk = chunk + ch;
            if (font.widthOfTextAtSize(nextChunk, fontSize) <= maxWidthPt) {
              chunk = nextChunk;
            } else {
              if (chunk) {
                lines.push(chunk);
              }
              chunk = ch;
            }
          }
          currentLine = chunk;
        } else {
          currentLine = word;
        }
      }
    }

    if (currentLine) {
      lines.push(currentLine);
    }
  }

  return lines.length > 0 ? lines : ["-"];
}

function drawCenteredText(
  page: PDFPage,
  text: string,
  yTopFromPageTop: number,
  font: PDFFont,
  fontSize: number,
  color: ReturnType<typeof rgb>,
): void {
  const safe = sanitizePdfText(text);
  const textWidth = font.widthOfTextAtSize(safe, fontSize);
  const x = (A4_WIDTH_PT - textWidth) / 2;
  const yBaseline = A4_HEIGHT_PT - yTopFromPageTop - fontSize;
  page.drawText(safe, {
    x,
    y: yBaseline,
    size: fontSize,
    font,
    color,
  });
}

export async function exportRphToPdf(options: RphPdfOptions = {}): Promise<void> {
  if (typeof window === "undefined") {
    return;
  }

  const data = options.data ?? {};
  const minggu = String(data.minggu ?? "X");
  const crestSrc = data.jataNegaraSrc ?? "/images/jata-negara.png";

  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  let embeddedCrest: PDFImage | null = null;
  const crestBytes = await fetchCrestBytes(crestSrc);
  if (crestBytes && crestBytes.byteLength > 0) {
    try {
      embeddedCrest = await pdfDoc.embedPng(crestBytes);
    } catch {
      embeddedCrest = null;
    }
  }

  const createA4Page = (): { page: PDFPage; cursorY: number } => {
    const page = pdfDoc.addPage([A4_WIDTH_PT, A4_HEIGHT_PT]);
    return { page, cursorY: MARGIN_TOP_PT };
  };

  let { page, cursorY } = createA4Page();

  if (embeddedCrest) {
    const crestWidth = 54;
    const crestHeight = 45;
    const crestX = (A4_WIDTH_PT - crestWidth) / 2;
    const crestYBaseline = A4_HEIGHT_PT - cursorY - crestHeight;
    page.drawImage(embeddedCrest, {
      x: crestX,
      y: crestYBaseline,
      width: crestWidth,
      height: crestHeight,
    });
    cursorY += crestHeight + 8;
  }

  drawCenteredText(
    page,
    "KEMENTERIAN PENDIDIKAN MALAYSIA",
    cursorY,
    fontBold,
    FONT_SIZE_TITLE,
    rgb(0.06, 0.09, 0.16),
  );
  cursorY += 16;

  drawCenteredText(
    page,
    `RANCANGAN PENGAJARAN HARIAN (MINGGU ${minggu})`,
    cursorY,
    fontBold,
    FONT_SIZE_TITLE,
    rgb(0.12, 0.16, 0.23),
  );
  cursorY += 22;

  const rows: RphRowSpec[] = [
    {
      label: "Tarikh / Hari / Masa",
      value: `${data.tarikh ?? "-"} | ${data.hari ?? "-"} | ${data.masa ?? "-"}`,
      labelFill: rgb(0.945, 0.96, 0.976),
    },
    {
      label: "Kelas / Subjek",
      value: `${data.kelas ?? "-"} — ${data.subjek ?? "-"}`,
      labelFill: rgb(0.945, 0.96, 0.976),
    },
    {
      label: "Tema / Tajuk",
      value: `${data.tema ?? "-"} — ${data.tajuk ?? "-"}`,
      labelFill: rgb(0.945, 0.96, 0.976),
    },
    {
      label: "Objektif",
      value: data.objektif ?? "",
      labelFill: rgb(0.886, 0.91, 0.941),
    },
    {
      label: "Aktiviti PdPc",
      value: data.aktiviti ?? "",
      labelFill: rgb(0.886, 0.91, 0.941),
    },
    {
      label: "Refleksi",
      value: data.refleksi ?? "",
      labelFill: rgb(0.886, 0.91, 0.941),
    },
  ];

  const borderColor = rgb(0.796, 0.835, 0.882);
  const labelTextColor = rgb(0.118, 0.161, 0.231);
  const valueTextColor = rgb(0.059, 0.09, 0.165);
  const whiteFill = rgb(1, 1, 1);

  for (const row of rows) {
    const labelLines = wrapParagraphLines(
      row.label,
      fontBold,
      FONT_SIZE_BODY,
      LABEL_COL_PT - CELL_PAD_X_PT * 2,
    );
    const valueLines = wrapParagraphLines(
      row.value,
      fontRegular,
      FONT_SIZE_BODY,
      VALUE_COL_PT - CELL_PAD_X_PT * 2,
    );

    const maxLines = Math.max(labelLines.length, valueLines.length, 1);
    const rowHeight = maxLines * LINE_HEIGHT_BODY + CELL_PAD_Y_PT * 2;

    if (cursorY + rowHeight > A4_HEIGHT_PT - MARGIN_BOTTOM_PT) {
      ({ page, cursorY } = createA4Page());
    }

    const rectYBottom = A4_HEIGHT_PT - cursorY - rowHeight;

    // Label cell fill & border
    page.drawRectangle({
      x: MARGIN_X_PT,
      y: rectYBottom,
      width: LABEL_COL_PT,
      height: rowHeight,
      color: row.labelFill,
      borderColor,
      borderWidth: 0.75,
    });

    // Value cell fill & border
    page.drawRectangle({
      x: MARGIN_X_PT + LABEL_COL_PT,
      y: rectYBottom,
      width: VALUE_COL_PT,
      height: rowHeight,
      color: whiteFill,
      borderColor,
      borderWidth: 0.75,
    });

    // Draw label lines
    labelLines.forEach((line, idx) => {
      if (!line) {
        return;
      }
      const lineY =
        A4_HEIGHT_PT -
        (cursorY + CELL_PAD_Y_PT + idx * LINE_HEIGHT_BODY + FONT_SIZE_BODY);
      page.drawText(line, {
        x: MARGIN_X_PT + CELL_PAD_X_PT,
        y: lineY,
        size: FONT_SIZE_BODY,
        font: fontBold,
        color: labelTextColor,
      });
    });

    // Draw value lines
    valueLines.forEach((line, idx) => {
      if (!line) {
        return;
      }
      const lineY =
        A4_HEIGHT_PT -
        (cursorY + CELL_PAD_Y_PT + idx * LINE_HEIGHT_BODY + FONT_SIZE_BODY);
      page.drawText(line, {
        x: MARGIN_X_PT + LABEL_COL_PT + CELL_PAD_X_PT,
        y: lineY,
        size: FONT_SIZE_BODY,
        font: fontRegular,
        color: valueTextColor,
      });
    });

    cursorY += rowHeight;
  }

  const pdfBytes = await pdfDoc.save();
  const arrayBuffer = new ArrayBuffer(pdfBytes.byteLength);
  new Uint8Array(arrayBuffer).set(pdfBytes);
  const blob = new Blob([arrayBuffer], { type: "application/pdf" });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `rph-minggu-${minggu}.pdf`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function RphFormExportPdf({
  data,
  options,
  disabled = false,
  label = "Export PDF",
  className = "",
}: RphFormExportPdfProps) {
  const [isExporting, setIsExporting] = useState(false);

  const handleClick = async (): Promise<void> => {
    if (isExporting || disabled) {
      return;
    }
    setIsExporting(true);
    try {
      const mergedOptions: RphPdfOptions = {
        data: data ?? options?.data,
      };
      await exportRphToPdf(mergedOptions);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleClick()}
      disabled={disabled || isExporting}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope neu-button neu-button-secondary font-normal ${className}`.trim()}
    >
      {isExporting ? "Menjana PDF..." : label}
    </button>
  );
}

export default RphFormExportPdf;
```

---

### `src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx`

- **Role:** Imported By (Incoming) (via `@/features/dashboard/components/shared/rp/rph/form/RphForm`); Exports & Symbols (target imports `RphForm`, `RphFormProps`; references `RphForm`, `RphFormProps`); Path & Name References (mentions `RphForm`)
- **File Name:** `RphMainContainer.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\RphMainContainer.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx
// src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx
'use client';

import React from 'react';
import {
  RphForm,
  type RphFormProps,
} from '@/features/dashboard/components/shared/rp/rph/form/RphForm';

export interface RphMainContainerProps {
  className?: string | undefined;
  minggu?: RphFormProps['minggu'];
  data?: RphFormProps['data'];
  pdfOptions?: RphFormProps['pdfOptions'];
  onDelete?: RphFormProps['onDelete'];
  deleteDisabled?: RphFormProps['deleteDisabled'];
  downloadDisabled?: RphFormProps['downloadDisabled'];
}

export function RphMainContainer({
  className = '',
  minggu,
  data,
  pdfOptions,
  onDelete,
  deleteDisabled,
  downloadDisabled,
}: RphMainContainerProps) {
  return (
    <div
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope m-0 w-full min-w-0 p-0 font-normal sm:flex sm:min-w-full sm:justify-center ${className}`.trim()}
    >
      <RphForm
        {...(minggu !== undefined ? { minggu } : {})}
        {...(data !== undefined ? { data } : {})}
        {...(pdfOptions !== undefined ? { pdfOptions } : {})}
        {...(onDelete !== undefined ? { onDelete } : {})}
        {...(deleteDisabled !== undefined ? { deleteDisabled } : {})}
        {...(downloadDisabled !== undefined ? { downloadDisabled } : {})}
      />
    </div>
  );
}

export default RphMainContainer;
```

---

### `src/features/dashboard/components/shared/rp/RpMainContainer.tsx`

- **Role:** Imported By (Incoming) (via `@/features/dashboard/components/shared/rp/rph/form/RphForm`); Exports & Symbols (target imports `RphForm`, `RphFormProps`; references `RphForm`, `RphFormProps`); Path & Name References (mentions `RphForm`)
- **File Name:** `RpMainContainer.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\RpMainContainer.tsx`

```tsx
// src/features/dashboard/components/shared/rp/RpMainContainer.tsx
// src/features/dashboard/components/shared/rp/RpMainContainer.tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  RphForm,
  type RphFormProps,
} from '@/features/dashboard/components/shared/rp/rph/form/RphForm';
import { RphMainContainer } from '@/features/dashboard/components/shared/rp/rph/RphMainContainer';
import { RpmMainContainer } from '@/features/dashboard/components/shared/rp/rpm/RpmMainContainer';
import { RptMainContainer } from '@/features/dashboard/components/shared/rp/rpt/RptMainContainer';
import { DskpMainContainer } from '@/features/dashboard/components/shared/rp/dskp/DskpMainContainer';
import { ElementMainContainer } from '@/features/dashboard/components/shared/rp/element/ElementMainContainer';

export const RP_MAIN_MAINTAINER = 'RpMainContainer';

export type RpCategoryKey = 'harian' | 'mingguan' | 'tahunan' | 'dskp' | 'element';

export interface RpCategoryOption {
  key: RpCategoryKey;
  label: string;
}

export const RP_CATEGORY_OPTIONS: readonly RpCategoryOption[] = [
  { key: 'harian', label: 'Harian' },
  { key: 'mingguan', label: 'Mingguan' },
  { key: 'tahunan', label: 'Tahunan' },
  { key: 'dskp', label: 'DSKP' },
  { key: 'element', label: 'Element' },
] as const;

const FALLBACK_CATEGORY_OPTION: RpCategoryOption = {
  key: 'harian',
  label: 'Harian',
};

export interface RpMainContainerProps {
  className?: string | undefined;
  defaultCategory?: RpCategoryKey | undefined;
  category?: RpCategoryKey | undefined;
  onCategoryChange?: ((category: RpCategoryKey) => void) | undefined;
  minggu?: RphFormProps['minggu'];
  data?: RphFormProps['data'];
  pdfOptions?: RphFormProps['pdfOptions'];
  onDelete?: RphFormProps['onDelete'];
  deleteDisabled?: RphFormProps['deleteDisabled'];
  downloadDisabled?: RphFormProps['downloadDisabled'];
}

function renderResolvedComponent(
  Component: unknown,
  componentName: string,
  props?: Record<string, unknown>,
): React.ReactNode {
  if (typeof Component !== 'function' && typeof Component !== 'object') {
    return (
      <div
        role="alert"
        className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 font-normal text-amber-900"
      >
        Komponen <code className="font-mono font-normal">{componentName}</code>{' '}
        tidak ditemui atau gagal dimuatkan. Semak eksport bernama{' '}
        <code className="font-mono font-normal">{componentName}</code> dan import
        berkaitan.
      </div>
    );
  }

  const ValidComponent = Component as React.ComponentType<Record<string, unknown>>;
  return <ValidComponent {...(props ?? {})} />;
}

export function RpMainContainer({
  className = '',
  defaultCategory = 'harian',
  category,
  onCategoryChange,
  minggu,
  data,
  pdfOptions,
  onDelete,
  deleteDisabled,
  downloadDisabled,
}: RpMainContainerProps) {
  const [internalCategory, setInternalCategory] =
    useState<RpCategoryKey>(defaultCategory);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const activeCategory = category ?? internalCategory;
  const activeOption =
    RP_CATEGORY_OPTIONS.find((item) => item.key === activeCategory) ??
    RP_CATEGORY_OPTIONS[0] ??
    FALLBACK_CATEGORY_OPTION;

  const handleSelectCategory = (nextCategory: RpCategoryKey): void => {
    if (category === undefined) {
      setInternalCategory(nextCategory);
    }
    onCategoryChange?.(nextCategory);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    if (!isDropdownOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
      }
    };

    const handleMouseDown = (event: MouseEvent): void => {
      const target = event.target as Node | null;
      if (dropdownRef.current && target && !dropdownRef.current.contains(target)) {
        setIsDropdownOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleMouseDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, [isDropdownOpen]);

  const hasRphFormProps =
    minggu !== undefined ||
    data !== undefined ||
    pdfOptions !== undefined ||
    onDelete !== undefined ||
    deleteDisabled !== undefined ||
    downloadDisabled !== undefined;

  const renderBody = (): React.ReactNode => {
    switch (activeCategory) {
      case 'harian':
        if (hasRphFormProps) {
          return (
            <div className="flex min-w-full justify-center">
              {renderResolvedComponent(RphForm, 'RphForm', {
                ...(minggu !== undefined ? { minggu } : {}),
                ...(data !== undefined ? { data } : {}),
                ...(pdfOptions !== undefined ? { pdfOptions } : {}),
                ...(onDelete !== undefined ? { onDelete } : {}),
                ...(deleteDisabled !== undefined ? { deleteDisabled } : {}),
                ...(downloadDisabled !== undefined ? { downloadDisabled } : {}),
              })}
            </div>
          );
        }
        return renderResolvedComponent(RphMainContainer, 'RphMainContainer');
      case 'mingguan':
        return renderResolvedComponent(RpmMainContainer, 'RpmMainContainer');
      case 'tahunan':
        return renderResolvedComponent(RptMainContainer, 'RptMainContainer');
      case 'dskp':
        return renderResolvedComponent(DskpMainContainer, 'DskpMainContainer');
      case 'element':
        return renderResolvedComponent(
          ElementMainContainer,
          'ElementMainContainer',
        );
    }
  };

  return (
    <section
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card !ml-0 !mr-0 w-full overflow-x-auto !px-0 font-normal ${className}`.trim()}
    >
      <div className="mb-4 flex w-full flex-row flex-wrap items-center justify-center gap-2 px-[1.5rem] text-center">
        <h2 className="m-0 whitespace-nowrap text-center font-normal text-slate-900">
          Rancangan Pengajaran
        </h2>

        <div ref={dropdownRef} className="relative inline-flex justify-center">
          <button
            type="button"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            aria-expanded={isDropdownOpen}
            aria-haspopup="listbox"
            aria-label="Pilih jenis Rancangan Pengajaran"
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-1 font-normal text-slate-900 shadow-2xs transition hover:bg-slate-50"
          >
            <span>{activeOption.label}</span>
            <span
              aria-hidden="true"
              className={`text-slate-600 transition-transform duration-150 ${
                isDropdownOpen ? 'rotate-180' : ''
              }`}
            >
              ▼
            </span>
          </button>

          {isDropdownOpen && (
            <div
              role="listbox"
              aria-label="Senarai jenis Rancangan Pengajaran"
              className="absolute top-full left-1/2 z-30 mt-1.5 min-w-44 -translate-x-1/2 rounded-lg border border-slate-300 bg-white py-1 shadow-lg"
            >
              {RP_CATEGORY_OPTIONS.map((option) => {
                const isSelected = option.key === activeCategory;
                return (
                  <button
                    key={option.key}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectCategory(option.key)}
                    className={`flex w-full items-center justify-between px-3.5 py-2 text-left font-normal transition ${
                      isSelected
                        ? 'bg-slate-100 text-slate-900'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{option.label}</span>
                    {isSelected && (
                      <span aria-hidden="true" className="text-slate-900">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="min-w-full px-[1.5rem]">{renderBody()}</div>
    </section>
  );
}

export default RpMainContainer;
```

---

### `md/tree-2.md`

- **Role:** Exports & Symbols (references `RphForm`); Path & Name References (mentions `RphForm`)
- **File Name:** `tree-2.md`
- **Full Path:** `C:\Users\dxiau\sip-main\md\tree-2.md`

```markdown
<!-- md/tree-2.md -->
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
```

---

### `src/features/dashboard/components/shared/rp/rph/form/RphFormDelete.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- **File Name:** `RphFormDelete.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormDelete.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormDelete.tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormDelete.tsx
"use client";

import React from "react";

export interface RphFormDeleteProps {
  onDelete?: (() => void) | undefined;
  disabled?: boolean | undefined;
  label?: string | undefined;
  className?: string | undefined;
}

export function RphFormDelete({
  onDelete,
  disabled = false,
  label = "Padam",
  className = "",
}: RphFormDeleteProps) {
  return (
    <button
      type="button"
      onClick={onDelete}
      disabled={disabled}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope neu-button neu-button-danger font-normal ${className}`.trim()}
    >
      {label}
    </button>
  );
}

export default RphFormDelete;
```

---

### `src/features/dashboard/components/shared/rp/rph/form/RphFormExport.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- **File Name:** `RphFormExport.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExport.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormExport.tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormExport.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { exportRphToDocx, type RphDocxData } from "./RphFormExportDocx";
import { exportRphToPdf, type RphPdfOptions } from "./RphFormExportPdf";

export interface RphFormExportProps {
  data?: RphDocxData | undefined;
  pdfOptions?: RphPdfOptions | undefined;
  disabled?: boolean | undefined;
  label?: string | undefined;
  dropDirection?: "up" | "down" | undefined;
  className?: string | undefined;
}

export function RphFormExport({
  data,
  pdfOptions,
  disabled = false,
  label = "Muat Turun",
  dropDirection = "down",
  className = "",
}: RphFormExportProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleMouseDown = (event: MouseEvent): void => {
      const target = event.target as Node | null;
      if (menuRef.current && target && !menuRef.current.contains(target)) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleMouseDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown);
    };
  }, [isOpen]);

  const handleToggle = (): void => {
    if (disabled) {
      return;
    }
    setIsOpen((prev) => !prev);
  };

  const handleDocxClick = (): void => {
    void exportRphToDocx(data);
    setIsOpen(false);
  };

  const handlePdfClick = (): void => {
    void exportRphToPdf({
      data: data ?? pdfOptions?.data,
      ...pdfOptions,
    });
    setIsOpen(false);
  };

  const mobilePositionClass =
    dropDirection === "up"
      ? "bottom-full right-0 mb-[0.375rem]"
      : "top-full right-0 mt-[0.375rem]";

  const desktopPositionClass =
    dropDirection === "up"
      ? "sm:bottom-full sm:left-0 sm:right-auto sm:mb-[0.375rem] sm:mt-0"
      : "sm:top-full sm:left-0 sm:right-auto sm:mt-[0.375rem] sm:mb-0";

  return (
    <div
      ref={menuRef}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope relative inline-flex min-w-0 flex-col font-normal ${className}`.trim()}
    >
      <button
        type="button"
        onClick={handleToggle}
        disabled={disabled}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="neu-button neu-button-primary w-full whitespace-nowrap rounded-[0.75rem] px-[0.95em] py-[0.55em] font-normal leading-none sm:rounded-[0.75rem] sm:px-[1.25em] sm:py-[0.65em]"
      >
        {label}
      </button>

      {isOpen && (
        <div
          role="menu"
          className={`absolute z-20 flex w-full min-w-[6rem] flex-col gap-[0.25rem] sm:w-full sm:min-w-0 sm:gap-[0.375rem] ${mobilePositionClass} ${desktopPositionClass}`}
        >
          <button
            type="button"
            role="menuitem"
            onClick={handleDocxClick}
            disabled={disabled}
            className="neu-button neu-button-secondary w-full rounded-[0.625rem] px-[0.8em] py-[0.45em] text-center font-normal leading-none sm:rounded-[0.625rem] sm:px-[1em] sm:py-[0.5em]"
          >
            .docx
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={handlePdfClick}
            disabled={disabled}
            className="neu-button neu-button-secondary w-full rounded-[0.625rem] px-[0.8em] py-[0.45em] text-center font-normal leading-none sm:rounded-[0.625rem] sm:px-[1em] sm:py-[0.5em]"
          >
            .pdf
          </button>
        </div>
      )}
    </div>
  );
}

export default RphFormExport;
```

---
```

---

### `md/tree-2.md`

- **Role:** Exports & Symbols (references `KelasMainContainer`); Path & Name References (mentions `KelasMainContainer`)
- **File Name:** `tree-2.md`
- **Full Path:** `C:\Users\dxiau\sip-main\md\tree-2.md`

```markdown
<!-- md/tree-2.md -->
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
```

---

### `src/features/dashboard/components/shared/kelas/CreateClassColorPick.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `CreateClassColorPick.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassColorPick.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/CreateClassColorPick.tsx
// src/features/dashboard/components/shared/kelas/CreateClassColorPick.tsx
'use client';

import React, { useRef, useState } from 'react';
import {
  KELAS_CARD_THEMES,
  type KelasCardTheme,
} from './KelasCard';

export interface ColorToneSet {
  cardLightHex: string;
  emptyCellLightHex: string;
  dayHeaderDarkHex: string;
  pickedExactHex: string;
  cardTheme: KelasCardTheme;
}

export interface CreateClassColorPickProps {
  className?: string | undefined;
  selectedColorIndex: number;
  customHex: string;
  isCustomColor: boolean;
  pickedExactHex: string;
  onSelectPresetColor: (index: number) => void;
  onSelectCustomColor: (hex: string) => void;
}

export const PRESET_TONE_HEXES: readonly string[] = [
  '#3b82f6',
  '#22c55e',
  '#f59e0b',
  '#ec4899',
  '#8b5cf6',
  '#06b6d4',
] as const;

export const DEFAULT_GREEN_COLOR_INDEX = 1;

const RAINBOW_GRADIENT =
  'conic-gradient(from 0deg, #ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)';

function normalizeHex(hex: string): string {
  const clean = hex.trim().replace('#', '');
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return `#${clean.toLowerCase()}`;
  }
  return '#22c55e';
}

function parseRgb(hex: string): { r: number; g: number; b: number } {
  const clean = normalizeHex(hex).slice(1);
  return {
    r: Number.parseInt(clean.slice(0, 2), 16),
    g: Number.parseInt(clean.slice(2, 4), 16),
    b: Number.parseInt(clean.slice(4, 6), 16),
  };
}

function toHexChannel(val: number): string {
  return Math.round(Math.min(Math.max(val, 0), 255))
    .toString(16)
    .padStart(2, '0');
}

function mixHexWithWhite(hex: string, whiteRatio: number): string {
  const { r, g, b } = parseRgb(hex);
  const clamped = Math.min(Math.max(whiteRatio, 0), 1);
  return `#${toHexChannel(r + (255 - r) * clamped)}${toHexChannel(g + (255 - g) * clamped)}${toHexChannel(b + (255 - b) * clamped)}`;
}

function mixHexWithBlack(hex: string, blackRatio: number): string {
  const { r, g, b } = parseRgb(hex);
  const clamped = Math.min(Math.max(blackRatio, 0), 1);
  return `#${toHexChannel(r * (1 - clamped))}${toHexChannel(g * (1 - clamped))}${toHexChannel(b * (1 - clamped))}`;
}

export function buildColorToneSet(
  rawHex: string,
  fallbackTheme?: KelasCardTheme,
): ColorToneSet {
  const pickedExactHex = normalizeHex(rawHex);
  const cardLightHex = mixHexWithWhite(pickedExactHex, 0.9);
  const emptyCellLightHex = mixHexWithWhite(pickedExactHex, 0.94);
  const dayHeaderDarkHex = mixHexWithBlack(pickedExactHex, 0.28);

  return {
    cardLightHex,
    emptyCellLightHex,
    dayHeaderDarkHex,
    pickedExactHex,
    cardTheme: {
      surfaceHex: cardLightHex,
      headerHex: pickedExactHex,
      badgeClass:
        fallbackTheme?.badgeClass ?? 'border-slate-300 bg-white/85 text-slate-900',
    },
  };
}

export function resolveColorToneSet(
  isCustomColor: boolean,
  customHex: string,
  selectedColorIndex: number,
): ColorToneSet {
  if (isCustomColor) {
    return buildColorToneSet(customHex);
  }
  const safeIdx = Math.abs(selectedColorIndex) % PRESET_TONE_HEXES.length;
  const presetHex =
    PRESET_TONE_HEXES[safeIdx] ??
    PRESET_TONE_HEXES[DEFAULT_GREEN_COLOR_INDEX]!;
  const fallbackTheme =
    KELAS_CARD_THEMES[safeIdx % KELAS_CARD_THEMES.length] ??
    KELAS_CARD_THEMES[DEFAULT_GREEN_COLOR_INDEX]!;
  return buildColorToneSet(presetHex, fallbackTheme);
}

export function CreateClassColorPick({
  className = '',
  selectedColorIndex,
  customHex,
  isCustomColor,
  pickedExactHex,
  onSelectPresetColor,
  onSelectCustomColor,
}: CreateClassColorPickProps) {
  const [isPaletteOpen, setIsPaletteOpen] = useState<boolean>(false);
  const customColorInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className={`relative flex shrink-0 flex-col ${className}`.trim()}>
      <div className="flex h-7 items-center rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white/90 px-1 sm:h-[34px] sm:px-2">
        <button
          type="button"
          onClick={() => setIsPaletteOpen((prev) => !prev)}
          aria-expanded={isPaletteOpen}
          aria-label="Pilih warna kelas"
          style={
            isCustomColor
              ? {
                  backgroundImage: RAINBOW_GRADIENT,
                  borderColor: '#0f172a',
                }
              : {
                  backgroundColor: pickedExactHex,
                  borderColor: '#0f172a',
                }
          }
          className="h-3.5 w-3.5 shrink-0 cursor-pointer rounded-full border border-slate-700 sm:h-4 sm:w-4"
        />
      </div>

      {isPaletteOpen ? (
        <div
          role="radiogroup"
          aria-label="Pilihan warna kelas"
          className="absolute top-full right-0 z-20 mt-1 flex w-max items-center gap-1.5 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white p-1.5 shadow-md"
        >
          {PRESET_TONE_HEXES.map((presetHex, idx) => {
            const isSelected = !isCustomColor && idx === selectedColorIndex;
            return (
              <button
                key={presetHex}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`Warna ${idx + 1}`}
                onClick={() => {
                  onSelectPresetColor(idx);
                  setIsPaletteOpen(false);
                }}
                style={{
                  backgroundColor: presetHex,
                  borderColor: isSelected ? '#0f172a' : '#94a3b8',
                }}
                className={`h-4 w-4 shrink-0 cursor-pointer rounded-full border transition-transform ${
                  isSelected
                    ? 'scale-110 ring-1 ring-slate-900/30'
                    : 'opacity-85 hover:opacity-100'
                }`}
              />
            );
          })}

          <button
            type="button"
            role="radio"
            aria-checked={isCustomColor}
            aria-label="Warna kustom pelangi"
            onClick={() => {
              onSelectCustomColor(customHex);
              customColorInputRef.current?.click();
            }}
            style={{
              backgroundImage: RAINBOW_GRADIENT,
              borderColor: isCustomColor ? '#0f172a' : '#94a3b8',
            }}
            className={`h-4 w-4 shrink-0 cursor-pointer rounded-full border transition-transform ${
              isCustomColor
                ? 'scale-110 ring-1 ring-slate-900/30'
                : 'opacity-90 hover:opacity-100'
            }`}
          />

          <input
            ref={customColorInputRef}
            type="color"
            value={customHex}
            aria-label="Pilih warna kustom"
            onChange={(e) => {
              onSelectCustomColor(e.target.value);
            }}
            className="sr-only"
          />
        </div>
      ) : null}
    </div>
  );
}

export default CreateClassColorPick;
```

---

### `src/features/dashboard/components/shared/kelas/CreateClassJadual.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `CreateClassJadual.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassJadual.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/CreateClassJadual.tsx
// src/features/dashboard/components/shared/kelas/CreateClassJadual.tsx
'use client';

import React from 'react';
import {
  formatSubjekShort,
  JADUAL_HARI_LIST,
  type JadualSubjekSlot,
} from './JadualSubjek';
import {
  KELAS_CARD_THEMES,
  type KelasCardTheme,
} from './KelasCard';

export interface OccupiedSlotInfo {
  kelasId: string;
  namaKelas: string;
  tahunLabel: string;
  subjek: string;
  masa: string;
  colorHex: string;
  surfaceHex: string;
}

export interface CreateClassJadualProps {
  className?: string | undefined;
  selectedPeriods: Record<string, boolean>;
  occupiedSlotsByKey?: Record<string, OccupiedSlotInfo> | undefined;
  onTogglePeriod: (
    hari: (typeof JADUAL_HARI_LIST)[number],
    periodId: string,
  ) => void;
  onToggleMergedSegment: (
    hari: (typeof JADUAL_HARI_LIST)[number],
    startIndex: number,
    endIndex: number,
  ) => void;
  subjectBadgeCode: string;
  dayHeaderDarkHex: string;
  emptyCellLightHex: string;
  pickedExactHex: string;
}

interface PeriodSlotDef {
  id: string;
  startLabel: string;
  endLabel: string;
  formattedRange: string;
}

export interface MergedPeriodSegment {
  key: string;
  startIndex: number;
  endIndex: number;
  span: number;
  startLabel: string;
  endLabel: string;
  formattedMasa: string;
}

interface OccupiedMergedSegment {
  key: string;
  startIndex: number;
  endIndex: number;
  span: number;
  info: OccupiedSlotInfo;
}

export const CREATE_CLASS_PERIOD_SLOTS: readonly PeriodSlotDef[] = [
  { id: '0730-0800', startLabel: '0730', endLabel: '0800', formattedRange: '07:30 - 08:00' },
  { id: '0800-0830', startLabel: '0800', endLabel: '0830', formattedRange: '08:00 - 08:30' },
  { id: '0830-0900', startLabel: '0830', endLabel: '0900', formattedRange: '08:30 - 09:00' },
  { id: '0900-0930', startLabel: '0900', endLabel: '0930', formattedRange: '09:00 - 09:30' },
  { id: '0930-1000', startLabel: '0930', endLabel: '1000', formattedRange: '09:30 - 10:00' },
  { id: '1000-1030', startLabel: '1000', endLabel: '1030', formattedRange: '10:00 - 10:30' },
  { id: '1030-1100', startLabel: '1030', endLabel: '1100', formattedRange: '10:30 - 11:00' },
  { id: '1100-1130', startLabel: '1100', endLabel: '1130', formattedRange: '11:00 - 11:30' },
  { id: '1130-1200', startLabel: '1130', endLabel: '1200', formattedRange: '11:30 - 12:00' },
  { id: '1200-1230', startLabel: '1200', endLabel: '1230', formattedRange: '12:00 - 12:30' },
  { id: '1230-1300', startLabel: '1230', endLabel: '1300', formattedRange: '12:30 - 13:00' },
  { id: '1300-1330', startLabel: '1300', endLabel: '1330', formattedRange: '13:00 - 13:30' },
] as const;

function compactTime(value: string): string {
  return value.replace(/\s+/g, '').replace(/[–—]/g, '-').replace(/:/g, '');
}

function parseMinutes(hhmm: string): number | null {
  const padded = hhmm.padStart(4, '0');
  if (!/^\d{4}$/.test(padded)) {
    return null;
  }
  const h = Number.parseInt(padded.slice(0, 2), 10);
  const m = Number.parseInt(padded.slice(2, 4), 10);
  if (Number.isNaN(h) || Number.isNaN(m)) {
    return null;
  }
  return h * 60 + m;
}

function formatTahunShort(tahun: string | number): string {
  const raw = String(tahun).trim();
  if (!raw) {
    return '';
  }
  const match = raw.match(/\d+/);
  return match ? match[0] : raw;
}

function splitClassNameLines(namaKelas: string): string[] {
  const words = namaKelas.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) {
    return words;
  }
  const [firstWord, ...restWords] = words;
  return [firstWord!, restWords.join(' ')];
}

export function buildOccupiedSlotMap(
  classes: readonly {
    id: string;
    namaKelas: string;
    tahun?: string | number | undefined;
    subjek: string;
    jadual?: readonly JadualSubjekSlot[] | undefined;
    theme?: KelasCardTheme | undefined;
  }[],
): Record<string, OccupiedSlotInfo> {
  const occupied: Record<string, OccupiedSlotInfo> = {};

  classes.forEach((kelas, classIdx) => {
    const fallbackTheme =
      KELAS_CARD_THEMES[classIdx % KELAS_CARD_THEMES.length] ??
      KELAS_CARD_THEMES[0]!;
    const colorHex = kelas.theme?.headerHex || fallbackTheme.headerHex;
    const surfaceHex = kelas.theme?.surfaceHex || fallbackTheme.surfaceHex;
    const tahunLabel = formatTahunShort(kelas.tahun ?? '');

    for (const slot of kelas.jadual ?? []) {
      const matchingHari = JADUAL_HARI_LIST.find(
        (h) => h.toLowerCase() === slot.hari.trim().toLowerCase(),
      );
      if (!matchingHari) {
        continue;
      }

      const normalizedMasa = compactTime(slot.masa);
      const [rawStart, rawEnd] = normalizedMasa.split('-');
      const slotStart = rawStart ? parseMinutes(rawStart) : null;
      const slotEnd = rawEnd ? parseMinutes(rawEnd) : null;

      for (const period of CREATE_CLASS_PERIOD_SLOTS) {
        const [pStartStr, pEndStr] = period.id.split('-');
        const pStart = pStartStr ? parseMinutes(pStartStr) : null;
        const pEnd = pEndStr ? parseMinutes(pEndStr) : null;

        const isMatch =
          normalizedMasa === period.id ||
          (slotStart !== null &&
            slotEnd !== null &&
            pStart !== null &&
            pEnd !== null &&
            slotStart <= pStart &&
            slotEnd >= pEnd);

        if (isMatch) {
          occupied[`${matchingHari}__${period.id}`] = {
            kelasId: kelas.id,
            namaKelas: kelas.namaKelas,
            tahunLabel,
            subjek: slot.subjek || kelas.subjek,
            masa: slot.masa,
            colorHex,
            surfaceHex,
          };
        }
      }
    }
  });

  return occupied;
}

export function buildOccupiedMergedSegments(
  hari: (typeof JADUAL_HARI_LIST)[number],
  occupiedMap: Record<string, OccupiedSlotInfo>,
): OccupiedMergedSegment[] {
  const segments: OccupiedMergedSegment[] = [];
  let runStartIndex: number | null = null;
  let runEndIndex: number | null = null;
  let activeInfo: OccupiedSlotInfo | null = null;

  const flushRun = () => {
    if (runStartIndex === null || runEndIndex === null || !activeInfo) {
      return;
    }
    const startSlot = CREATE_CLASS_PERIOD_SLOTS[runStartIndex]!;
    const endSlot = CREATE_CLASS_PERIOD_SLOTS[runEndIndex]!;
    segments.push({
      key: `occ__${hari}__${startSlot.id}__${endSlot.id}`,
      startIndex: runStartIndex,
      endIndex: runEndIndex,
      span: runEndIndex - runStartIndex + 1,
      info: activeInfo,
    });
    runStartIndex = null;
    runEndIndex = null;
    activeInfo = null;
  };

  CREATE_CLASS_PERIOD_SLOTS.forEach((slot, idx) => {
    const info = occupiedMap[`${hari}__${slot.id}`] ?? null;
    if (
      info &&
      activeInfo &&
      info.kelasId === activeInfo.kelasId &&
      runEndIndex === idx - 1
    ) {
      runEndIndex = idx;
    } else {
      flushRun();
      if (info) {
        runStartIndex = idx;
        runEndIndex = idx;
        activeInfo = info;
      }
    }
  });

  flushRun();
  return segments;
}

export function buildDayMergedSegments(
  hari: (typeof JADUAL_HARI_LIST)[number],
  selectedMap: Record<string, boolean>,
  occupiedMap: Record<string, OccupiedSlotInfo> = {},
): MergedPeriodSegment[] {
  const segments: MergedPeriodSegment[] = [];
  let runStartIndex: number | null = null;
  let runEndIndex: number | null = null;

  const flushRun = () => {
    if (runStartIndex === null || runEndIndex === null) {
      return;
    }
    const startSlot = CREATE_CLASS_PERIOD_SLOTS[runStartIndex]!;
    const endSlot = CREATE_CLASS_PERIOD_SLOTS[runEndIndex]!;
    const startFormatted = `${startSlot.startLabel.slice(0, 2)}:${startSlot.startLabel.slice(2)}`;
    const endFormatted = `${endSlot.endLabel.slice(0, 2)}:${endSlot.endLabel.slice(2)}`;

    segments.push({
      key: `${hari}__${startSlot.id}__${endSlot.id}`,
      startIndex: runStartIndex,
      endIndex: runEndIndex,
      span: runEndIndex - runStartIndex + 1,
      startLabel: startSlot.startLabel,
      endLabel: endSlot.endLabel,
      formattedMasa: `${startFormatted} - ${endFormatted}`,
    });

    runStartIndex = null;
    runEndIndex = null;
  };

  CREATE_CLASS_PERIOD_SLOTS.forEach((slot, idx) => {
    const key = `${hari}__${slot.id}`;
    const isSelected = Boolean(selectedMap[key]) && !occupiedMap[key];
    if (isSelected) {
      if (runStartIndex === null) {
        runStartIndex = idx;
      }
      runEndIndex = idx;
    } else if (runStartIndex !== null) {
      flushRun();
    }
  });

  if (runStartIndex !== null) {
    flushRun();
  }

  return segments;
}

export function buildJadualSlotsFromSelection(
  selectedMap: Record<string, boolean>,
  subjek: string,
  kumpulan: string,
  occupiedMap: Record<string, OccupiedSlotInfo> = {},
): JadualSubjekSlot[] {
  const slots: JadualSubjekSlot[] = [];

  for (const hari of JADUAL_HARI_LIST) {
    const mergedSegments = buildDayMergedSegments(
      hari,
      selectedMap,
      occupiedMap,
    );
    mergedSegments.forEach((seg, segIdx) => {
      slots.push({
        id: `slot-${hari.toLowerCase()}-${segIdx}-${Date.now()}`,
        hari,
        masa: seg.formattedMasa,
        subjek,
        ...(kumpulan ? { catatan: kumpulan } : {}),
      });
    });
  }

  return slots;
}

export function CreateClassJadual({
  className = '',
  selectedPeriods,
  occupiedSlotsByKey = {},
  onTogglePeriod,
  onToggleMergedSegment,
  subjectBadgeCode,
  dayHeaderDarkHex,
  emptyCellLightHex,
  pickedExactHex,
}: CreateClassJadualProps) {
  return (
    <div
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope w-full min-w-0 overflow-hidden rounded-[var(--neu-border-radius-md)] border border-slate-300 bg-white font-normal ${className}`.trim()}
    >
      <table
        aria-label="Jadual Slot Kelas Baru"
        className="max-sm:uni-font-tiny w-full table-fixed border-collapse bg-white text-center font-normal leading-tight text-slate-900"
      >
        <colgroup>
          <col className="w-12 sm:w-14" />
          {CREATE_CLASS_PERIOD_SLOTS.map((slot) => (
            <col key={slot.id} />
          ))}
        </colgroup>
        <thead>
          <tr
            style={{ backgroundColor: dayHeaderDarkHex }}
            className="text-white"
          >
            <th className="max-sm:h-8 max-sm:py-0.5 whitespace-nowrap border border-slate-300 px-0.5 py-1 font-normal leading-tight sm:px-0.5 sm:py-1.5">
              <span className="block">Hari/</span>
              <span className="block">Masa</span>
            </th>
            {CREATE_CLASS_PERIOD_SLOTS.map((slot) => (
              <th
                key={slot.id}
                className="max-sm:h-8 max-sm:py-0.5 break-words border border-slate-300 px-0.5 py-1 font-normal leading-tight tabular-nums sm:py-1.5"
              >
                <div>{slot.startLabel}</div>
                <div>{slot.endLabel}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {JADUAL_HARI_LIST.map((hari) => {
            const mergedSegments = buildDayMergedSegments(
              hari,
              selectedPeriods,
              occupiedSlotsByKey,
            );
            const occupiedSegments = buildOccupiedMergedSegments(
              hari,
              occupiedSlotsByKey,
            );
            const cells: React.ReactNode[] = [];
            let cursor = 0;

            while (cursor < CREATE_CLASS_PERIOD_SLOTS.length) {
              const matchingSelected = mergedSegments.find(
                (seg) => seg.startIndex === cursor,
              );
              const matchingOccupied = occupiedSegments.find(
                (seg) => seg.startIndex === cursor,
              );

              if (matchingOccupied) {
                const shortCode =
                  formatSubjekShort(matchingOccupied.info.subjek) || 'TERISI';
                const classNameLines = splitClassNameLines(
                  matchingOccupied.info.namaKelas,
                );
                cells.push(
                  <td
                    key={matchingOccupied.key}
                    colSpan={matchingOccupied.span}
                    aria-disabled="true"
                    title={`Slot telah diambil oleh ${matchingOccupied.info.namaKelas}${
                      matchingOccupied.info.tahunLabel
                        ? ` (Tahun ${matchingOccupied.info.tahunLabel})`
                        : ''
                    } · ${matchingOccupied.info.subjek} · ${matchingOccupied.info.masa}`}
                    style={{ backgroundColor: matchingOccupied.info.colorHex }}
                    className="max-sm:h-11 min-w-0 cursor-not-allowed select-none break-words border border-slate-300 p-0 text-center align-middle text-slate-950 sm:h-16 sm:p-0.5"
                  >
                    <div className="flex h-full w-full flex-col items-center justify-center overflow-hidden text-center leading-[1.15]">
                      <span className="max-w-full truncate font-normal">
                        {shortCode}
                      </span>
                      {matchingOccupied.info.tahunLabel ? (
                        <span className="max-sm:uni-font-tiny mt-0.5 max-w-full truncate font-normal tabular-nums text-slate-900 sm:text-[0.6rem]">
                          {matchingOccupied.info.tahunLabel}
                        </span>
                      ) : null}
                      {classNameLines.map((line, lineIdx) => (
                        <span
                          key={`${matchingOccupied.key}-line-${lineIdx}`}
                          className="max-sm:uni-font-tiny mt-0.5 max-w-full truncate font-normal text-slate-900/90 sm:text-[0.6rem]"
                        >
                          {line}
                        </span>
                      ))}
                    </div>
                  </td>,
                );
                cursor = matchingOccupied.endIndex + 1;
              } else if (matchingSelected) {
                cells.push(
                  <td
                    key={matchingSelected.key}
                    colSpan={matchingSelected.span}
                    onClick={() =>
                      onToggleMergedSegment(
                        hari,
                        matchingSelected.startIndex,
                        matchingSelected.endIndex,
                      )
                    }
                    role="button"
                    tabIndex={0}
                    aria-pressed={true}
                    aria-label={`${hari} ${matchingSelected.startLabel}-${matchingSelected.endLabel}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onToggleMergedSegment(
                          hari,
                          matchingSelected.startIndex,
                          matchingSelected.endIndex,
                        );
                      }
                    }}
                    style={{ backgroundColor: pickedExactHex }}
                    className="max-sm:h-11 min-w-0 cursor-pointer break-words border border-slate-300 p-0 text-center align-middle hover:brightness-95 focus:outline-none sm:h-16 sm:p-0.5"
                  >
                    <div className="flex h-full w-full items-center justify-center text-center leading-tight text-slate-950">
                      <span className="font-normal">{subjectBadgeCode}</span>
                    </div>
                  </td>,
                );
                cursor = matchingSelected.endIndex + 1;
              } else {
                const slot = CREATE_CLASS_PERIOD_SLOTS[cursor]!;
                const cellKey = `${hari}__${slot.id}`;
                cells.push(
                  <td
                    key={cellKey}
                    onClick={() => onTogglePeriod(hari, slot.id)}
                    role="button"
                    tabIndex={0}
                    aria-pressed={false}
                    aria-label={`${hari} ${slot.startLabel}-${slot.endLabel}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onTogglePeriod(hari, slot.id);
                      }
                    }}
                    style={{ backgroundColor: emptyCellLightHex }}
                    className="max-sm:h-11 min-w-0 cursor-pointer break-words border border-slate-300 p-0 text-center align-middle hover:brightness-95 focus:outline-none sm:h-16 sm:p-0.5"
                  >
                    <div className="h-full w-full" />
                  </td>,
                );
                cursor += 1;
              }
            }

            return (
              <tr key={hari}>
                <td
                  style={{ backgroundColor: dayHeaderDarkHex }}
                  className="max-sm:h-11 max-sm:py-0.5 whitespace-nowrap border border-slate-300 px-1 py-2 text-left font-normal leading-tight text-white sm:h-16 sm:px-1.5 sm:py-2.5"
                >
                  {hari}
                </td>
                {cells}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default CreateClassJadual;
```

---

### `src/features/dashboard/components/shared/kelas/JadualSubjek.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `JadualSubjek.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\JadualSubjek.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/JadualSubjek.tsx
// src/features/dashboard/components/shared/kelas/JadualSubjek.tsx
'use client';

import React, { useMemo } from 'react';

export interface JadualSubjekSlot {
  id: string;
  hari: string;
  masa: string;
  subjek: string;
  catatan?: string | undefined;
}

export interface JadualSubjekProps {
  className?: string | undefined;
  slots?: readonly JadualSubjekSlot[] | undefined;
  timeBlocks?: readonly string[] | undefined;
  headerBgColor?: string | undefined;
  slotBgColor?: string | undefined;
  emptySlotBgColor?: string | undefined;
  emptyText?: string | undefined;
}

export const JADUAL_HARI_LIST = [
  'Ahad',
  'Isnin',
  'Selasa',
  'Rabu',
  'Khamis',
] as const;

/**
 * 30-minute school timetable blocks from 0730-0800 up to 1300-1330 (0130).
 */
export const DEFAULT_30MIN_TIME_BLOCKS = [
  '0730-0800',
  '0800-0830',
  '0830-0900',
  '0900-0930',
  '0930-1000',
  '1000-1030',
  '1030-1100',
  '1100-1130',
  '1130-1200',
  '1200-1230',
  '1230-1300',
  '1300-1330',
] as const;

const SUBJEK_SHORT_MAP: Record<string, string> = {
  'bahasa melayu': 'BM',
  bm: 'BM',
  'bahasa inggeris': 'BI',
  bi: 'BI',
  matematik: 'MAT',
  mat: 'MAT',
  sejarah: 'SEJ',
  sej: 'SEJ',
  sains: 'SN',
  sn: 'SN',
};

export function formatSubjekShort(subjek: string): string {
  const trimmed = subjek.trim();
  if (!trimmed) {
    return '';
  }
  const mapped = SUBJEK_SHORT_MAP[trimmed.toLowerCase()];
  return mapped ?? trimmed;
}

function normalizeTimeRange(value: string): string {
  const cleaned = value
    .replace(/\s+/g, '')
    .replace(/[–—]/g, '-')
    .replace(/:/g, '');

  const match = cleaned.match(/^(\d{3,4})-(\d{3,4})$/);
  if (!match) {
    return cleaned;
  }

  const start = match[1]!.padStart(4, '0');
  const end = match[2]!.padStart(4, '0');
  return `${start}-${end}`;
}

function splitTimeBlock(block: string): [string, string] {
  const normalized = normalizeTimeRange(block);
  const parts = normalized.split('-');
  if (parts.length === 2 && parts[0] && parts[1]) {
    return [parts[0], parts[1]];
  }
  return [block, ''];
}

function parseStartMinutes(block: string): number | null {
  const normalized = normalizeTimeRange(block);
  const startPart = normalized.split('-')[0];
  if (!startPart || !/^\d{4}$/.test(startPart)) {
    return null;
  }

  const hours = Number.parseInt(startPart.slice(0, 2), 10);
  const minutes = Number.parseInt(startPart.slice(2, 4), 10);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return null;
  }

  return hours * 60 + minutes;
}

function parseEndMinutes(block: string): number | null {
  const normalized = normalizeTimeRange(block);
  const endPart = normalized.split('-')[1];
  if (!endPart || !/^\d{4}$/.test(endPart)) {
    return null;
  }

  const hours = Number.parseInt(endPart.slice(0, 2), 10);
  const minutes = Number.parseInt(endPart.slice(2, 4), 10);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return null;
  }

  return hours * 60 + minutes;
}

function slotMatchesBlock(slotMasa: string, block: string): boolean {
  const normalizedSlot = normalizeTimeRange(slotMasa);
  const normalizedBlock = normalizeTimeRange(block);

  if (normalizedSlot === normalizedBlock) {
    return true;
  }

  const blockStart = parseStartMinutes(normalizedBlock);
  const blockEnd = parseEndMinutes(normalizedBlock);
  const slotStart = parseStartMinutes(normalizedSlot);
  const slotEnd = parseEndMinutes(normalizedSlot);

  if (
    blockStart !== null &&
    blockEnd !== null &&
    slotStart !== null &&
    slotEnd !== null
  ) {
    return slotStart <= blockStart && slotEnd >= blockEnd;
  }

  return false;
}

interface RawBlockCell {
  block: string;
  matchedSlots: JadualSubjekSlot[];
  mergeKey: string;
}

interface MergedBlockCell {
  key: string;
  colSpan: number;
  matchedSlots: JadualSubjekSlot[];
}

function buildMergeKey(matchedSlots: readonly JadualSubjekSlot[]): string {
  if (matchedSlots.length === 0) {
    return '';
  }
  return matchedSlots
    .map((slot) => {
      const shortCode = formatSubjekShort(slot.subjek).toLowerCase();
      return shortCode || slot.subjek.trim().toLowerCase();
    })
    .filter(Boolean)
    .sort()
    .join('|');
}

function mergeAdjacentCells(cells: readonly RawBlockCell[]): MergedBlockCell[] {
  const merged: MergedBlockCell[] = [];
  let i = 0;

  while (i < cells.length) {
    const current = cells[i]!;
    if (current.matchedSlots.length === 0) {
      merged.push({
        key: current.block,
        colSpan: 1,
        matchedSlots: [],
      });
      i += 1;
      continue;
    }

    let span = 1;
    while (
      i + span < cells.length &&
      cells[i + span]!.matchedSlots.length > 0 &&
      cells[i + span]!.mergeKey === current.mergeKey
    ) {
      span += 1;
    }

    const dedupedSlots: JadualSubjekSlot[] = [];
    const seenKeys = new Set<string>();
    for (let offset = 0; offset < span; offset += 1) {
      for (const slot of cells[i + offset]!.matchedSlots) {
        const key = `${formatSubjekShort(slot.subjek).toLowerCase()}::${slot.catatan ?? ''}`;
        if (!seenKeys.has(key)) {
          seenKeys.add(key);
          dedupedSlots.push(slot);
        }
      }
    }

    merged.push({
      key: `${current.block}-span-${span}`,
      colSpan: span,
      matchedSlots: dedupedSlots.length > 0 ? dedupedSlots : current.matchedSlots,
    });

    i += span;
  }

  return merged;
}

export function JadualSubjek({
  className = '',
  slots = [],
  timeBlocks = DEFAULT_30MIN_TIME_BLOCKS,
  headerBgColor = '#f1f5f9',
  slotBgColor,
  emptySlotBgColor = '#ffffff',
}: JadualSubjekProps) {
  const blocks = useMemo(
    () => (timeBlocks.length > 0 ? timeBlocks : DEFAULT_30MIN_TIME_BLOCKS),
    [timeBlocks],
  );

  const activeSlotBg = slotBgColor ?? headerBgColor;

  return (
    <div
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope w-full min-w-0 overflow-hidden rounded-[var(--neu-border-radius-md)] border border-slate-300 bg-white font-normal ${className}`.trim()}
    >
      <table
        aria-label="Jadual Subjek Kelas"
        className="max-sm:uni-font-tiny w-full table-fixed border-collapse bg-white text-center font-normal leading-tight text-slate-900"
      >
        <colgroup>
          <col className="w-12 sm:w-14" />
          {blocks.map((block) => (
            <col key={block} />
          ))}
        </colgroup>
        <thead>
          <tr style={{ backgroundColor: headerBgColor }}>
            <th className="max-sm:h-8 max-sm:py-0.5 whitespace-nowrap border border-slate-300 px-0.5 py-1 font-normal leading-tight sm:px-0.5 sm:py-1.5">
              <span className="block">Hari/</span>
              <span className="block">Masa</span>
            </th>
            {blocks.map((block) => {
              const [startTime, endTime] = splitTimeBlock(block);
              return (
                <th
                  key={block}
                  className="max-sm:h-8 max-sm:py-0.5 break-words border border-slate-300 px-0.5 py-1 font-normal leading-tight tabular-nums sm:py-1.5"
                >
                  <span className="block">{startTime}</span>
                  {endTime ? <span className="block">{endTime}</span> : null}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {JADUAL_HARI_LIST.map((hari) => {
            const daySlots = slots.filter(
              (slot) => slot.hari.trim().toLowerCase() === hari.toLowerCase(),
            );

            const rawCells: RawBlockCell[] = blocks.map((block) => {
              const matchedSlots = daySlots.filter((slot) =>
                slotMatchesBlock(slot.masa, block),
              );
              return {
                block,
                matchedSlots,
                mergeKey: buildMergeKey(matchedSlots),
              };
            });

            const mergedCells = mergeAdjacentCells(rawCells);

            return (
              <tr key={hari}>
                <td
                  style={{ backgroundColor: emptySlotBgColor }}
                  className="max-sm:h-11 max-sm:py-0.5 whitespace-nowrap border border-slate-300 px-1 py-2 text-left font-normal leading-tight text-slate-900 sm:h-16 sm:px-1.5 sm:py-2.5"
                >
                  {hari}
                </td>
                {mergedCells.map((cell) => {
                  const hasMatchedSlot = cell.matchedSlots.length > 0;

                  return (
                    <td
                      key={`${hari}-${cell.key}`}
                      colSpan={cell.colSpan}
                      style={{
                        backgroundColor: hasMatchedSlot
                          ? activeSlotBg
                          : emptySlotBgColor,
                      }}
                      className="max-sm:h-11 min-w-0 break-words border border-slate-300 p-0 text-center align-middle sm:h-16 sm:p-0.5"
                    >
                      {hasMatchedSlot ? (
                        <div className="flex h-full w-full min-w-0 flex-col items-center justify-center gap-0.5 px-0.5 py-0.5">
                          {cell.matchedSlots.map((slot) => {
                            const shortSubjek = formatSubjekShort(slot.subjek);
                            const tooltipText = slot.catatan
                              ? `${slot.subjek} (${shortSubjek}) — ${slot.catatan}`
                              : `${slot.subjek} (${shortSubjek})`;

                            return (
                              <div
                                key={slot.id}
                                title={tooltipText}
                                className="w-full min-w-0 text-center leading-tight text-slate-950"
                              >
                                <div className="truncate font-normal">
                                  {shortSubjek}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : null}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default JadualSubjek;
```

---

### `src/features/dashboard/components/shared/kelas/KelasCardEdit.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `KelasCardEdit.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardEdit.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/KelasCardEdit.tsx
// src/features/dashboard/components/shared/kelas/KelasCardEdit.tsx
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  mergeAdjacentSameSubjekSlots,
  type KelasCardData,
  type KelasMuridEntry,
} from './KelasCard';
import type { JADUAL_HARI_LIST, JadualSubjekSlot } from './JadualSubjek';
import {
  buildJadualSlotsFromSelection,
  buildOccupiedSlotMap,
  CREATE_CLASS_PERIOD_SLOTS,
  CreateClassJadual,
} from './CreateClassJadual';
import {
  type ColorToneSet,
  CreateClassColorPick,
  DEFAULT_GREEN_COLOR_INDEX,
  resolveColorToneSet,
} from './CreateClassColorPick';

export interface KelasCardTheme {
  surfaceHex: string;
  headerHex: string;
  badgeClass: string;
}

export const KELAS_CARD_THEMES: readonly KelasCardTheme[] = [
  {
    surfaceHex: '#eff6ff',
    headerHex: '#dbeafe',
    badgeClass: 'border-blue-300 bg-blue-100/80 text-blue-900',
  },
  {
    surfaceHex: '#ecfdf5',
    headerHex: '#d1fae5',
    badgeClass: 'border-emerald-300 bg-emerald-100/80 text-emerald-900',
  },
  {
    surfaceHex: '#fffbeb',
    headerHex: '#fef3c7',
    badgeClass: 'border-amber-300 bg-amber-100/80 text-amber-900',
  },
  {
    surfaceHex: '#fdf2f8',
    headerHex: '#fce7f3',
    badgeClass: 'border-pink-300 bg-pink-100/80 text-pink-900',
  },
  {
    surfaceHex: '#f5f3ff',
    headerHex: '#ede9fe',
    badgeClass: 'border-violet-300 bg-violet-100/80 text-violet-900',
  },
  {
    surfaceHex: '#ecfeff',
    headerHex: '#cffafe',
    badgeClass: 'border-cyan-300 bg-cyan-100/80 text-cyan-900',
  },
] as const;

export interface KelasCardEditProps {
  className?: string | undefined;
  kelas: KelasCardData;
  siblingKelas?: readonly KelasCardData[] | undefined;
  initialTheme: KelasCardTheme;
  onCancel: () => void;
  onSave: (updated: KelasCardData) => void;
}

const TAHUN_OPTIONS = [
  'Tahun 1',
  'Tahun 2',
  'Tahun 3',
  'Tahun 4',
  'Tahun 5',
  'Tahun 6',
] as const;

const SUBJECT_OPTIONS = [
  'Bahasa Melayu',
  'Bahasa Inggeris',
  'Matematik',
  'Sejarah',
  'Sains',
] as const;

const KUMPULAN_DEFAULT = 'Kumpulan 2';
const KUMPULAN_ALT = 'Kumpulan 1';

const FOOTER_MATCHED_BASE_BUTTON =
  '!h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.75em] !py-[0.45em] font-normal leading-none sm:!px-[1.25em] sm:!py-[0.65em]';

function getSubjectCode(subjek: string): string {
  switch (subjek) {
    case 'Bahasa Melayu':
      return 'BM';
    case 'Bahasa Inggeris':
      return 'BI';
    case 'Matematik':
      return 'MT';
    case 'Sejarah':
      return 'SJ';
    case 'Sains':
      return 'SN';
    default:
      return subjek.slice(0, 2).toUpperCase() || 'SUB';
  }
}

function asUnknownRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

export function parseMinutesFromTime(value: unknown): number {
  if (typeof value !== 'string') {
    return -1;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return -1;
  }

  const colonMatch = trimmed.match(/^(\d{1,2})[:.](\d{2})$/);
  if (colonMatch?.[1] && colonMatch?.[2]) {
    const hours = Number.parseInt(colonMatch[1], 10);
    const mins = Number.parseInt(colonMatch[2], 10);
    if (Number.isFinite(hours) && Number.isFinite(mins) && mins < 60) {
      return hours * 60 + mins;
    }
  }

  const compactMatch = trimmed.match(/^(\d{3,4})$/);
  if (compactMatch?.[1]) {
    const padded = compactMatch[1].padStart(4, '0');
    const hours = Number.parseInt(padded.slice(0, 2), 10);
    const mins = Number.parseInt(padded.slice(2, 4), 10);
    if (Number.isFinite(hours) && Number.isFinite(mins) && mins < 60) {
      return hours * 60 + mins;
    }
  }

  return -1;
}

function parseTimeRangeString(value: unknown): {
  startMinutes: number;
  endMinutes: number;
} {
  if (typeof value !== 'string') {
    return { startMinutes: -1, endMinutes: -1 };
  }

  const rangeMatch = value
    .trim()
    .match(
      /(\d{1,2}[:.]?\d{2})\s*(?:-|–|—|\s+|to|hingga|sampai)\s*(\d{1,2}[:.]?\d{2})/i,
    );
  if (rangeMatch?.[1] && rangeMatch?.[2]) {
    const startMinutes = parseMinutesFromTime(rangeMatch[1]);
    const endMinutes = parseMinutesFromTime(rangeMatch[2]);
    if (startMinutes >= 0 && endMinutes > startMinutes) {
      return { startMinutes, endMinutes };
    }
  }

  return { startMinutes: -1, endMinutes: -1 };
}

function extractPeriodTimeRange(period: unknown): {
  startMinutes: number;
  endMinutes: number;
} {
  if (typeof period === 'string') {
    const parsedStr = parseTimeRangeString(period);
    if (
      parsedStr.startMinutes >= 0 &&
      parsedStr.endMinutes > parsedStr.startMinutes
    ) {
      return parsedStr;
    }
    const single = parseMinutesFromTime(period);
    if (single >= 0) {
      return { startMinutes: single, endMinutes: single + 30 };
    }
    return { startMinutes: -1, endMinutes: -1 };
  }

  const record = asUnknownRecord(period);
  if (Object.keys(record).length === 0) {
    return { startMinutes: -1, endMinutes: -1 };
  }

  const directStart =
    record.start ??
    record.mula ??
    record.dari ??
    record.jamMula ??
    record.startMinutes;
  const directEnd =
    record.end ??
    record.tamat ??
    record.hingga ??
    record.jamTamat ??
    record.endMinutes;

  const sMin =
    typeof directStart === 'number'
      ? directStart
      : parseMinutesFromTime(directStart);
  const eMin =
    typeof directEnd === 'number'
      ? directEnd
      : parseMinutesFromTime(directEnd);

  if (sMin >= 0 && eMin > sMin) {
    return { startMinutes: sMin, endMinutes: eMin };
  }

  for (const candidate of [
    record.masa,
    record.label,
    record.time,
    record.range,
    record.slot,
    record.id,
  ]) {
    const parsed = parseTimeRangeString(candidate);
    if (parsed.startMinutes >= 0 && parsed.endMinutes > parsed.startMinutes) {
      return parsed;
    }
  }

  for (const candidate of [record.label, record.id]) {
    const singleStart = parseMinutesFromTime(candidate);
    if (singleStart >= 0) {
      return { startMinutes: singleStart, endMinutes: singleStart + 30 };
    }
  }

  return { startMinutes: -1, endMinutes: -1 };
}

function extractSlotTimeRange(slot: JadualSubjekSlot): {
  startMinutes: number;
  endMinutes: number;
} {
  const record = asUnknownRecord(slot);
  const directStart = parseMinutesFromTime(
    record.mula ?? record.start ?? record.dari ?? record.jamMula,
  );
  const directEnd = parseMinutesFromTime(
    record.tamat ?? record.end ?? record.hingga ?? record.jamTamat,
  );

  if (directStart >= 0 && directEnd > directStart) {
    return { startMinutes: directStart, endMinutes: directEnd };
  }

  for (const candidate of [
    slot.masa,
    record.time,
    record.range,
    record.slot,
    record.id,
  ]) {
    const parsed = parseTimeRangeString(candidate);
    if (parsed.startMinutes >= 0 && parsed.endMinutes > parsed.startMinutes) {
      return parsed;
    }
  }

  if (directStart >= 0) {
    return { startMinutes: directStart, endMinutes: directStart + 30 };
  }

  return { startMinutes: -1, endMinutes: -1 };
}

export function buildInitialSelectedPeriods(
  jadual: readonly JadualSubjekSlot[] | undefined,
): Record<string, boolean> {
  const selected: Record<string, boolean> = {};
  if (!Array.isArray(jadual) || jadual.length === 0) {
    return selected;
  }

  const rawPeriods: readonly unknown[] = Array.isArray(CREATE_CLASS_PERIOD_SLOTS)
    ? CREATE_CLASS_PERIOD_SLOTS
    : [];

  const periodRanges = rawPeriods.map((period, idx) => {
    const rec = asUnknownRecord(period);
    const rawId = typeof rec.id === 'string' ? rec.id.trim() : '';
    const rawLabel = typeof rec.label === 'string' ? rec.label.trim() : '';
    const periodId = rawId || rawLabel || `period-${String(idx)}`;
    return {
      id: periodId,
      idx,
      ...extractPeriodTimeRange(period),
    };
  });

  for (const slot of jadual) {
    const slotRec = asUnknownRecord(slot);
    const rawHari = typeof slotRec.hari === 'string' ? slotRec.hari.trim() : '';
    if (!rawHari) {
      continue;
    }

    const typedSlot: JadualSubjekSlot = {
      ...(slot as JadualSubjekSlot),
      hari: rawHari,
      masa: typeof slotRec.masa === 'string' ? slotRec.masa : '',
    };

    const { startMinutes: slotStart, endMinutes: slotEnd } =
      extractSlotTimeRange(typedSlot);

    let matchedAny = false;

    if (slotStart >= 0 && slotEnd > slotStart) {
      for (const period of periodRanges) {
        if (
          period.startMinutes >= 0 &&
          period.endMinutes > period.startMinutes &&
          period.startMinutes >= slotStart &&
          period.endMinutes <= slotEnd
        ) {
          selected[`${rawHari}__${period.id}`] = true;
          matchedAny = true;
        }
      }

      if (!matchedAny) {
        for (const period of periodRanges) {
          if (
            period.startMinutes >= 0 &&
            period.endMinutes > period.startMinutes &&
            Math.max(slotStart, period.startMinutes) <
              Math.min(slotEnd, period.endMinutes)
          ) {
            selected[`${rawHari}__${period.id}`] = true;
            matchedAny = true;
          }
        }
      }
    }

    if (!matchedAny) {
      const explicitPeriodId =
        typeof slotRec.periodId === 'string' && slotRec.periodId.trim()
          ? slotRec.periodId.trim()
          : typeof slotRec.slotId === 'string' && slotRec.slotId.trim()
            ? slotRec.slotId.trim()
            : '';
      if (explicitPeriodId) {
        const idMatch = periodRanges.find(
          (p) => p.id === explicitPeriodId || String(p.idx) === explicitPeriodId,
        );
        if (idMatch) {
          selected[`${rawHari}__${idMatch.id}`] = true;
          matchedAny = true;
        }
      }
    }

    if (!matchedAny && slotStart < 0 && periodRanges[0]) {
      selected[`${rawHari}__${periodRanges[0].id}`] = true;
    }
  }

  return selected;
}

export function KelasCardEdit({
  className = '',
  kelas,
  siblingKelas = [],
  initialTheme,
  onCancel,
  onSave,
}: KelasCardEditProps) {
  const initialKumpulan =
    kelas.muridList?.[0]?.tahapPenguasaan || KUMPULAN_DEFAULT;

  const initialTahun = String(kelas.tahun ?? '');
  const initialNamaKelas = kelas.namaKelas ?? '';
  const initialSubjek = kelas.subjek ?? '';
  const initialJumlahMurid = String(kelas.muridList?.length ?? 0);

  const [tahun, setTahun] = useState<string>(initialTahun);
  const [namaKelas, setNamaKelas] = useState<string>(initialNamaKelas);
  const [subjek, setSubjek] = useState<string>(initialSubjek);
  const [jumlahMurid, setJumlahMurid] = useState<string>(initialJumlahMurid);
  const [kumpulan, setKumpulan] = useState<string>(initialKumpulan);

  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(() => {
    const matchedIdx = KELAS_CARD_THEMES.findIndex(
      (t) =>
        t.surfaceHex.toLowerCase() === initialTheme.surfaceHex.toLowerCase(),
    );
    return matchedIdx >= 0 ? matchedIdx : DEFAULT_GREEN_COLOR_INDEX;
  });
  const [customHex, setCustomHex] = useState<string>(initialTheme.surfaceHex);
  const [isCustomColor, setIsCustomColor] = useState<boolean>(() => {
    return !KELAS_CARD_THEMES.some(
      (t) =>
        t.surfaceHex.toLowerCase() === initialTheme.surfaceHex.toLowerCase(),
    );
  });
  const [hasChangedColor, setHasChangedColor] = useState<boolean>(false);

  const [selectedPeriods, setSelectedPeriods] = useState<Record<string, boolean>>(
    () => buildInitialSelectedPeriods(kelas.jadual),
  );
  const [hasChangedSchedule, setHasChangedSchedule] = useState<boolean>(false);
  const [formError, setFormError] = useState<string>('');

  useEffect(() => {
    setTahun(String(kelas.tahun ?? ''));
    setNamaKelas(kelas.namaKelas ?? '');
    setSubjek(kelas.subjek ?? '');
    setJumlahMurid(String(kelas.muridList?.length ?? 0));
    setKumpulan(kelas.muridList?.[0]?.tahapPenguasaan || KUMPULAN_DEFAULT);
    setSelectedPeriods(buildInitialSelectedPeriods(kelas.jadual));
    setHasChangedSchedule(false);
    setHasChangedColor(false);
    setCustomHex(initialTheme.surfaceHex);
    const matchedIdx = KELAS_CARD_THEMES.findIndex(
      (t) =>
        t.surfaceHex.toLowerCase() === initialTheme.surfaceHex.toLowerCase(),
    );
    setSelectedColorIndex(matchedIdx >= 0 ? matchedIdx : DEFAULT_GREEN_COLOR_INDEX);
    setIsCustomColor(matchedIdx < 0);
    setFormError('');
  }, [kelas, initialTheme]);

  const occupiedSlotsByKey = useMemo(() => {
    const others = siblingKelas.filter((item) => item.id !== kelas.id);
    return buildOccupiedSlotMap(others);
  }, [siblingKelas, kelas.id]);

  const resolvedToneSet: ColorToneSet = useMemo(
    () => resolveColorToneSet(isCustomColor, customHex, selectedColorIndex),
    [isCustomColor, customHex, selectedColorIndex],
  );

  const activeBackgroundHex = hasChangedColor
    ? resolvedToneSet.cardLightHex
    : initialTheme.surfaceHex;
  const activeDayHeaderHex = hasChangedColor
    ? resolvedToneSet.dayHeaderDarkHex
    : initialTheme.headerHex;
  const activeEmptyCellHex = hasChangedColor
    ? resolvedToneSet.emptyCellLightHex
    : initialTheme.surfaceHex;

  const subjectBadgeCode = useMemo(() => getSubjectCode(subjek), [subjek]);

  const handleToggleKumpulan = (): void => {
    setKumpulan((prev) =>
      prev === KUMPULAN_DEFAULT ? KUMPULAN_ALT : KUMPULAN_DEFAULT,
    );
    if (formError) {
      setFormError('');
    }
  };

  const handleTogglePeriod = (
    hari: (typeof JADUAL_HARI_LIST)[number],
    periodId: string,
  ): void => {
    const key = `${hari}__${periodId}`;
    const clashEntry = occupiedSlotsByKey[key];
    if (clashEntry) {
      setFormError(
        `Slot ${hari} (${periodId}) sudah digunakan oleh kelas ${clashEntry.namaKelas}.`,
      );
      return;
    }
    setHasChangedSchedule(true);
    setSelectedPeriods((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    if (formError) {
      setFormError('');
    }
  };

  const handleToggleMergedSegment = (
    hari: (typeof JADUAL_HARI_LIST)[number],
    startIndex: number,
    endIndex: number,
  ): void => {
    setHasChangedSchedule(true);
    setSelectedPeriods((prev) => {
      const next = { ...prev };
      for (let i = startIndex; i <= endIndex; i += 1) {
        const slot = CREATE_CLASS_PERIOD_SLOTS[i];
        if (slot) {
          next[`${hari}__${slot.id}`] = false;
        }
      }
      return next;
    });
    if (formError) {
      setFormError('');
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    const resolvedTahunRaw = tahun.trim() || String(kelas.tahun ?? '').trim();
    if (!resolvedTahunRaw) {
      setFormError('Sila pilih Tahun.');
      return;
    }

    const trimmedNamaKelas = namaKelas.trim() || kelas.namaKelas.trim();
    if (!trimmedNamaKelas) {
      setFormError('Sila isi Nama Kelas.');
      return;
    }

    const trimmedSubjek = subjek.trim() || kelas.subjek.trim();
    if (!trimmedSubjek) {
      setFormError('Sila pilih Subjek.');
      return;
    }

    const parsedCount = Number.parseInt(jumlahMurid, 10);
    const existingMurid = [...(kelas.muridList ?? [])];
    const targetCount =
      Number.isFinite(parsedCount) && parsedCount >= 0
        ? Math.min(parsedCount, 200)
        : existingMurid.length;

    const hasClash = Object.entries(selectedPeriods).some(
      ([key, isPicked]) => isPicked && Boolean(occupiedSlotsByKey[key]),
    );
    if (hasClash) {
      setFormError(
        'Terdapat pertindihan masa dengan kelas sedia ada. Sila pilih slot kosong.',
      );
      return;
    }

    const resolvedKumpulan = kumpulan.trim() || initialKumpulan;

    let nextJadual: readonly JadualSubjekSlot[] = kelas.jadual ?? [];
    if (hasChangedSchedule) {
      const rebuiltSlots = buildJadualSlotsFromSelection(
        selectedPeriods,
        trimmedSubjek,
        resolvedKumpulan,
        occupiedSlotsByKey,
      );
      nextJadual = mergeAdjacentSameSubjekSlots(rebuiltSlots, trimmedSubjek);
    } else if (
      (kelas.jadual?.length ?? 0) > 0 &&
      trimmedSubjek !== kelas.subjek.trim()
    ) {
      const updatedSubjectSlots = (kelas.jadual ?? []).map((slot) => ({
        ...slot,
        subjek: trimmedSubjek,
      }));
      nextJadual = mergeAdjacentSameSubjekSlots(
        updatedSubjectSlots,
        trimmedSubjek,
      );
    } else {
      nextJadual = mergeAdjacentSameSubjekSlots(nextJadual, trimmedSubjek);
    }

    let nextMuridList: KelasMuridEntry[] = existingMurid;
    if (targetCount < existingMurid.length) {
      nextMuridList = existingMurid.slice(0, targetCount);
    } else if (targetCount > existingMurid.length) {
      const additions: KelasMuridEntry[] = [];
      for (let idx = existingMurid.length; idx < targetCount; idx += 1) {
        additions.push({
          id: `murid-${kelas.id}-${Date.now()}-${idx + 1}`,
          nama: `Murid ${idx + 1}`,
          tahapPenguasaan: resolvedKumpulan,
        });
      }
      nextMuridList = [...existingMurid, ...additions];
    }

    const numericTahun = Number(resolvedTahunRaw);
    const resolvedTahun: number | string =
      /^\d+$/.test(resolvedTahunRaw) && Number.isFinite(numericTahun)
        ? numericTahun
        : resolvedTahunRaw;

    const nextTheme: KelasCardTheme = hasChangedColor
      ? resolvedToneSet.cardTheme
      : (kelas.theme ?? initialTheme);

    onSave({
      ...kelas,
      tahun: resolvedTahun,
      namaKelas: trimmedNamaKelas,
      subjek: trimmedSubjek,
      jadual: nextJadual,
      muridList: nextMuridList,
      rpmList: kelas.rpmList ?? [],
      theme: nextTheme,
    });
  };

  const isPresetTahun = TAHUN_OPTIONS.includes(
    tahun as (typeof TAHUN_OPTIONS)[number],
  );
  const isPresetSubject = SUBJECT_OPTIONS.includes(
    subjek as (typeof SUBJECT_OPTIONS)[number],
  );

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      style={{
        fontFamily: 'var(--neu-font-family)',
        backgroundColor: activeBackgroundHex,
      }}
      className={`uni-font-scope neu-card -ml-4 -mr-4 flex w-[calc(100%+2rem)] min-w-0 flex-col justify-between gap-2 overflow-visible rounded-[var(--neu-border-radius-md)] border border-slate-300 p-1.5 font-normal text-slate-900 sm:mx-0 sm:w-full sm:max-w-full sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <style>{`
        .no-spinner::-webkit-outer-spin-button,
        .no-spinner::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        .no-spinner {
          -moz-appearance: textfield;
        }
      `}</style>

      <div className="grid w-full min-w-0 grid-cols-[minmax(0,0.8fr)_minmax(0,1.15fr)_minmax(0,1.1fr)_auto_minmax(0,0.7fr)_minmax(0,1.05fr)] items-end gap-1 sm:grid-cols-[minmax(3.6rem,0.65fr)_minmax(5.5rem,1.25fr)_minmax(5.5rem,1.1fr)_auto_minmax(3.8rem,0.7fr)_minmax(4.8rem,0.9fr)] sm:gap-2">
        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Tahun*</span>
          <select
            value={isPresetTahun ? tahun : ''}
            onChange={(e) => {
              setTahun(e.target.value);
              if (formError) setFormError('');
            }}
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            <option value="">
              {!isPresetTahun && tahun.trim() ? tahun : 'Pilih'}
            </option>
            {TAHUN_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">
            Nama Kelas*
          </span>
          <input
            type="text"
            value={namaKelas}
            onChange={(e) => {
              setNamaKelas(e.target.value);
              if (formError) setFormError('');
            }}
            placeholder="Bestari"
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-1 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2.5 sm:py-1.5"
          />
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Subjek*</span>
          <select
            value={isPresetSubject ? subjek : ''}
            onChange={(e) => {
              setSubjek(e.target.value);
              if (formError) setFormError('');
            }}
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            <option value="">
              {!isPresetSubject && subjek.trim() ? subjek : 'Pilih'}
            </option>
            {SUBJECT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <CreateClassColorPick
          selectedColorIndex={selectedColorIndex}
          customHex={customHex}
          isCustomColor={isCustomColor}
          pickedExactHex={
            hasChangedColor
              ? resolvedToneSet.pickedExactHex
              : initialTheme.headerHex
          }
          onSelectPresetColor={(idx) => {
            setIsCustomColor(false);
            setSelectedColorIndex(idx);
            setHasChangedColor(true);
            if (formError) setFormError('');
          }}
          onSelectCustomColor={(hex) => {
            setCustomHex(hex);
            setIsCustomColor(true);
            setHasChangedColor(true);
            if (formError) setFormError('');
          }}
        />

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">
            Jumlah Murid*
          </span>
          <input
            type="number"
            min={0}
            max={200}
            value={jumlahMurid}
            onChange={(e) => {
              setJumlahMurid(e.target.value);
              if (formError) setFormError('');
            }}
            className="no-spinner h-7 w-full min-w-0 appearance-none rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 tabular-nums focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          />
        </label>

        <div className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Kumpulan</span>
          <button
            type="button"
            onClick={handleToggleKumpulan}
            aria-label="Tukar Kumpulan"
            className="h-7 w-full min-w-0 truncate rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white/90 px-0.5 py-0.5 text-center font-normal text-slate-900 hover:bg-white focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            {kumpulan}
          </button>
        </div>
      </div>

      <CreateClassJadual
        selectedPeriods={selectedPeriods}
        occupiedSlotsByKey={occupiedSlotsByKey}
        onTogglePeriod={handleTogglePeriod}
        onToggleMergedSegment={handleToggleMergedSegment}
        subjectBadgeCode={subjectBadgeCode}
        dayHeaderDarkHex={activeDayHeaderHex}
        emptyCellLightHex={activeEmptyCellHex}
        pickedExactHex={activeDayHeaderHex}
      />

      {formError ? (
        <p className="m-0 font-normal text-red-600">{formError}</p>
      ) : null}

      <div className="flex items-center justify-end gap-[0.75rem] pt-1 sm:gap-[1rem]">
        <button
          type="button"
          onClick={onCancel}
          className={`neu-button neu-button-secondary ${FOOTER_MATCHED_BASE_BUTTON}`}
        >
          Batal
        </button>
        <button
          type="submit"
          className={`neu-button neu-button-primary ${FOOTER_MATCHED_BASE_BUTTON}`}
        >
          Simpan
        </button>
      </div>
    </form>
  );
}

export default KelasCardEdit;
```

---

### `src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `KelasCardMuridSection.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardMuridSection.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx
// src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx
'use client';

import React, { useState } from 'react';
import type { KelasMuridEntry } from './KelasCard';

export interface KelasCardMuridSectionProps {
  namaKelas: string;
  muridEntries: readonly KelasMuridEntry[];
  defaultExpanded?: boolean | undefined;
}

function ShowIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M2.25 10C3.95 6.65 6.75 4.75 10 4.75C13.25 4.75 16.05 6.65 17.75 10C16.05 13.35 13.25 15.25 10 15.25C6.75 15.25 3.95 13.35 2.25 10Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="2.25" />
    </svg>
  );
}

function HideIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M3 3L17 17M8.4 8.5A2.25 2.25 0 0 0 11.5 11.6M6.3 6.4C4.65 7.4 3.3 8.8 2.25 10C3.95 13.35 6.75 15.25 10 15.25C11.6 15.25 13.05 14.78 14.25 13.95M11.6 5.05C15.1 5.65 16.95 8.15 17.75 10C17.2 11.1 16.5 12.05 15.65 12.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KelasCardMuridSection({
  namaKelas,
  muridEntries,
  defaultExpanded = false,
}: KelasCardMuridSectionProps) {
  const [showMurid, setShowMurid] = useState<boolean>(defaultExpanded);

  return (
    <div className="min-w-0 space-y-2 border-t border-slate-300/70 pt-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <p className="m-0 truncate font-normal text-slate-800">Murid</p>
          <span className="shrink-0 font-normal text-slate-500">
            ({muridEntries.length})
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowMurid((prev) => !prev)}
          aria-expanded={showMurid}
          aria-pressed={showMurid}
          aria-label={`Togol Senarai Murid ${namaKelas}`}
          title={showMurid ? 'Hide' : 'Show'}
          className={`inline-flex h-7 w-7 items-center justify-center rounded-md border transition focus:outline-none ${
            showMurid
              ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {showMurid ? <ShowIcon /> : <HideIcon />}
        </button>
      </div>

      {showMurid && (
        <>
          {muridEntries.length > 0 ? (
            <div className="divide-y divide-slate-200 rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/90 font-normal text-slate-900">
              {muridEntries.map((murid, index) => (
                <div
                  key={murid.id}
                  className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
                >
                  <div className="min-w-0">
                    <span className="mr-2 font-normal text-slate-500">
                      {index + 1}.
                    </span>
                    <span className="font-normal text-slate-900">
                      {murid.nama}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-normal text-slate-600">
                    {murid.markah !== undefined ? (
                      <span className="tabular-nums">
                        Markah: {murid.markah}
                      </span>
                    ) : null}
                    {murid.tahapPenguasaan ? (
                      <span className="rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-slate-100 px-2 py-0.5 font-normal text-slate-700">
                        {murid.tahapPenguasaan}
                      </span>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/80 px-3 py-3 text-center font-normal text-slate-500">
              Tiada rekod murid untuk kelas ini.
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default KelasCardMuridSection;
```

---

### `src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `KelasCardRpmSection.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardRpmSection.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx
// src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import type { KelasRpmEntry } from './KelasCard';
import {
  formatMingguLabel,
  getCurrentSchoolWeekNumber,
  isSameWeek,
  parseWeekNumber,
} from './helpers/kelasCardCurrentWeekUtils';
import {
  getRptItemStatus,
  isRptItemDone,
  loadRptProgressMap,
  RPT_PROGRESS_STORAGE_KEY,
  RPT_PROGRESS_UPDATED_EVENT,
  RPT_STATUS_SYNC_EVENT,
  setRptItemStatus,
  type RptProgressStoreMap,
  type RptStatusValue,
} from './helpers/kelasCardRptProgressStorage';
import {
  resolveKelasRpmEntriesForWeek,
  type RawRptSourceItem,
} from './helpers/kelasCardRptResolver';

export interface KelasCardRpmSectionProps {
  rptId?: string | undefined;
  namaKelas: string;
  tahun: number | string;
  subjek: string;
  rpmEntries: readonly KelasRpmEntry[];
  rptSourceItems?: readonly RawRptSourceItem[] | undefined;
  defaultExpanded?: boolean | undefined;
  onToggleEntryStatus?:
    | ((entry: KelasRpmEntry, nextStatus: RptStatusValue) => Promise<void> | void)
    | undefined;
}

const ALL_WEEKS_VALUE = 'ALL_WEEKS';

function ShowIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M2.25 10C3.95 6.65 6.75 4.75 10 4.75C13.25 4.75 16.05 6.65 17.75 10C16.05 13.35 13.25 15.25 10 15.25C6.75 15.25 3.95 13.35 2.25 10Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="2.25" />
    </svg>
  );
}

function HideIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M3 3L17 17M8.4 8.5A2.25 2.25 0 0 0 11.5 11.6M6.3 6.4C4.65 7.4 3.3 8.8 2.25 10C3.95 13.35 6.75 15.25 10 15.25C11.6 15.25 13.05 14.78 14.25 13.95M11.6 5.05C15.1 5.65 16.95 8.15 17.75 10C17.2 11.1 16.5 12.05 15.65 12.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DoneCheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-emerald-600"
    >
      <circle cx="10" cy="10" r="7.5" className="fill-emerald-50" />
      <path
        d="M6.75 10.25L8.9 12.4L13.4 7.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PendingCircleIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-slate-400"
    >
      <circle cx="10" cy="10" r="7.5" />
    </svg>
  );
}

function formatShortMingguNumber(mingguValue: string): string {
  const num = parseWeekNumber(mingguValue);
  return num !== null ? String(num) : mingguValue;
}

function normalizeWeekOptionValue(rawWeek: string | number | undefined): string {
  if (rawWeek === undefined || rawWeek === null) {
    return '';
  }
  const str = String(rawWeek).trim();
  if (!str) {
    return '';
  }
  const num = parseWeekNumber(str);
  if (num !== null) {
    return `Minggu ${num}`;
  }
  return str.replace(/\s+/g, ' ');
}

function matchesSelectedWeekStrict(
  entryMinggu: string | number | undefined,
  selectedWeek: string,
): boolean {
  if (!selectedWeek) {
    return false;
  }
  const normalizedEntry = normalizeWeekOptionValue(entryMinggu);
  const normalizedSelected = normalizeWeekOptionValue(selectedWeek);
  if (!normalizedEntry || !normalizedSelected) {
    return false;
  }
  if (normalizedEntry.toLowerCase() === normalizedSelected.toLowerCase()) {
    return true;
  }
  const numEntry = parseWeekNumber(normalizedEntry);
  const numSelected = parseWeekNumber(normalizedSelected);
  if (numEntry !== null && numSelected !== null) {
    return numEntry === numSelected;
  }
  return false;
}

export function KelasCardRpmSection({
  rptId,
  namaKelas,
  tahun,
  subjek,
  rpmEntries,
  rptSourceItems,
  defaultExpanded = false,
  onToggleEntryStatus,
}: KelasCardRpmSectionProps) {
  const currentWeekNumber = useMemo(() => getCurrentSchoolWeekNumber(), []);
  const currentWeekLabel = useMemo(
    () => formatMingguLabel(currentWeekNumber),
    [currentWeekNumber],
  );

  const [showRpm, setShowRpm] = useState<boolean>(defaultExpanded);
  const [selectedWeek, setSelectedWeek] = useState<string>(currentWeekLabel);
  const [onlyDoneFilter, setOnlyDoneFilter] = useState<boolean>(false);
  const [progressMap, setProgressMap] = useState<RptProgressStoreMap>({});
  const [statusOverrides, setStatusOverrides] = useState<
    Record<string, RptStatusValue>
  >({});

  useEffect(() => {
    setProgressMap(loadRptProgressMap());

    const handleProgressSync = () => {
      setProgressMap(loadRptProgressMap());
      setStatusOverrides({});
    };

    const handleStorageEvent = (event: StorageEvent) => {
      if (event.key === null || event.key === RPT_PROGRESS_STORAGE_KEY) {
        setProgressMap(loadRptProgressMap());
        setStatusOverrides({});
      }
    };

    window.addEventListener(RPT_PROGRESS_UPDATED_EVENT, handleProgressSync);
    window.addEventListener(RPT_STATUS_SYNC_EVENT, handleProgressSync);
    window.addEventListener('storage', handleStorageEvent);
    return () => {
      window.removeEventListener(
        RPT_PROGRESS_UPDATED_EVENT,
        handleProgressSync,
      );
      window.removeEventListener(RPT_STATUS_SYNC_EVENT, handleProgressSync);
      window.removeEventListener('storage', handleStorageEvent);
    };
  }, []);

  const allScopedEntries = useMemo(() => {
    return resolveKelasRpmEntriesForWeek({
      ...(rptId ? { rptId } : {}),
      tahun,
      subjek,
      selectedWeek: currentWeekLabel,
      isAllWeeks: true,
      kelasRpmEntries: rpmEntries,
      ...(rptSourceItems !== undefined
        ? { externalRptItems: rptSourceItems }
        : {}),
    });
  }, [rptId, tahun, subjek, currentWeekLabel, rpmEntries, rptSourceItems]);

  const availableWeeks = useMemo(() => {
    const weekNumbers = new Set<number>();
    const nonNumericLabels = new Map<string, string>();

    for (const entry of allScopedEntries) {
      const normalized = normalizeWeekOptionValue(entry.minggu);
      if (!normalized) {
        continue;
      }

      const parsedNum = parseWeekNumber(normalized);
      if (parsedNum !== null) {
        weekNumbers.add(parsedNum);
      } else {
        const key = normalized.toLowerCase();
        if (!nonNumericLabels.has(key)) {
          nonNumericLabels.set(key, normalized);
        }
      }
    }

    const sortedNumericWeeks = Array.from(weekNumbers)
      .sort((a, b) => a - b)
      .map((weekNum) => `Minggu ${weekNum}`);

    return [...sortedNumericWeeks, ...Array.from(nonNumericLabels.values())];
  }, [allScopedEntries]);

  useEffect(() => {
    if (selectedWeek === ALL_WEEKS_VALUE) {
      return;
    }

    if (availableWeeks.length === 0) {
      if (selectedWeek !== '') {
        setSelectedWeek('');
      }
      return;
    }

    const exactMatch = availableWeeks.find(
      (w) => w.toLowerCase() === selectedWeek.toLowerCase(),
    );
    if (exactMatch) {
      if (exactMatch !== selectedWeek) {
        setSelectedWeek(exactMatch);
      }
      return;
    }

    const matchingCurrentWeek = availableWeeks.find((w) =>
      isSameWeek(w, currentWeekLabel),
    );
    setSelectedWeek(matchingCurrentWeek ?? availableWeeks[0]!);
  }, [availableWeeks, selectedWeek, currentWeekLabel]);

  const isAllWeeksSelected = selectedWeek === ALL_WEEKS_VALUE;

  const resolvedWeekEntries = useMemo(() => {
    if (isAllWeeksSelected) {
      return allScopedEntries;
    }
    if (!selectedWeek) {
      return [];
    }
    return allScopedEntries.filter((entry) =>
      matchesSelectedWeekStrict(entry.minggu, selectedWeek),
    );
  }, [allScopedEntries, isAllWeeksSelected, selectedWeek]);

  const rowsWithDoneState = useMemo(() => {
    return resolvedWeekEntries.map((rpm) => {
      const effectiveMinggu = normalizeWeekOptionValue(rpm.minggu) || selectedWeek;
      const scope = {
        tahun,
        namaKelas,
        subjek,
        minggu: effectiveMinggu,
      };
      const storedStatus = getRptItemStatus(scope, rpm.id, progressMap);
      const syncedDone = isRptItemDone(scope, rpm.id, progressMap);
      const overrideStatus = statusOverrides[rpm.id];
      const explicitStatus = rpm.status?.trim().toLowerCase();

      const isDone =
        overrideStatus !== undefined
          ? overrideStatus === 'Done'
          : storedStatus !== undefined
            ? storedStatus === 'Done'
            : explicitStatus === 'progress' || explicitStatus === 'pending'
              ? false
              : syncedDone ||
                explicitStatus === 'done' ||
                explicitStatus === 'selesai';

      const displayMinggu = effectiveMinggu || '-';
      const shortM = formatShortMingguNumber(displayMinggu);

      return {
        ...rpm,
        status: (isDone ? 'Done' : 'Progress') as RptStatusValue,
        displayMinggu,
        shortM,
        temaText: rpm.tema?.trim() || '-',
        tajukText: rpm.tajuk?.trim() || '-',
        skText: rpm.standardKandungan?.trim() || '-',
        spText: rpm.standardPembelajaran?.trim() || rpm.fokus?.trim() || '-',
        rujukanText: rpm.rujukan?.trim() || '-',
        isDone,
      };
    });
  }, [
    resolvedWeekEntries,
    tahun,
    namaKelas,
    subjek,
    selectedWeek,
    progressMap,
    statusOverrides,
  ]);

  const handleToggleRow = async (
    row: (typeof rowsWithDoneState)[number],
  ): Promise<void> => {
    const nextStatus: RptStatusValue = row.isDone ? 'Progress' : 'Done';
    setStatusOverrides((prev) => ({
      ...prev,
      [row.id]: nextStatus,
    }));

    setRptItemStatus(
      {
        tahun,
        namaKelas,
        subjek,
        minggu: row.displayMinggu,
      },
      row.id,
      nextStatus,
      'ui',
    );
    setProgressMap(loadRptProgressMap());

    if (onToggleEntryStatus) {
      try {
        await onToggleEntryStatus(
          {
            ...row,
            status: nextStatus,
          },
          nextStatus,
        );
      } catch {
        setStatusOverrides((prev) => ({
          ...prev,
          [row.id]: row.isDone ? 'Done' : 'Progress',
        }));
      }
    }
  };

  const doneCount = useMemo(
    () => rowsWithDoneState.filter((row) => row.isDone).length,
    [rowsWithDoneState],
  );

  const visibleRows = useMemo(() => {
    if (!onlyDoneFilter) {
      return rowsWithDoneState;
    }
    return rowsWithDoneState.filter((row) => row.isDone);
  }, [rowsWithDoneState, onlyDoneFilter]);

  const activeWeekLabel = isAllWeeksSelected
    ? 'Semua Minggu'
    : selectedWeek || 'Tiada Minggu';

  return (
    <div className="min-w-0 space-y-2 border-t border-slate-300/70 pt-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <p className="m-0 truncate font-normal text-slate-800">
            Rancangan Pengajaran Mingguan
          </p>
          <span className="shrink-0 font-normal tabular-nums text-slate-500">
            ({doneCount}/{rowsWithDoneState.length})
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowRpm((prev) => !prev)}
          aria-expanded={showRpm}
          aria-pressed={showRpm}
          aria-label={`Togol Rancangan Pengajaran Mingguan ${namaKelas}`}
          title={showRpm ? 'Hide' : 'Show'}
          className={`inline-flex h-7 w-7 items-center justify-center rounded-md border transition focus:outline-none ${
            showRpm
              ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {showRpm ? <ShowIcon /> : <HideIcon />}
        </button>
      </div>

      {showRpm && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--neu-border-radius-sm)] border border-slate-300/80 bg-white/85 px-2.5 py-1.5">
            <span className="truncate font-normal text-slate-700">
              {isAllWeeksSelected
                ? 'Semua Minggu'
                : `${activeWeekLabel}${
                    selectedWeek && isSameWeek(selectedWeek, currentWeekLabel)
                      ? ' (Minggu Semasa)'
                      : ''
                  }`}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setOnlyDoneFilter((prev) => !prev)}
                aria-pressed={onlyDoneFilter}
                className={`rounded-[var(--neu-border-radius-sm)] border px-2 py-0.5 font-normal transition focus:outline-none ${
                  onlyDoneFilter
                    ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Selesai ({doneCount})
              </button>

              <select
                aria-label={`Pilih Minggu RPM ${namaKelas}`}
                value={selectedWeek}
                onChange={(e) => setSelectedWeek(e.target.value)}
                disabled={availableWeeks.length === 0}
                className="rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-2 py-0.5 font-normal text-slate-800 focus:border-slate-500 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
              >
                {availableWeeks.length > 0 ? (
                  <>
                    <option value={ALL_WEEKS_VALUE}>Semua Minggu</option>
                    {availableWeeks.map((weekLabel) => (
                      <option key={weekLabel} value={weekLabel}>
                        {weekLabel}
                        {isSameWeek(weekLabel, currentWeekLabel)
                          ? ' (Semasa)'
                          : ''}
                      </option>
                    ))}
                  </>
                ) : (
                  <option value="">Tiada Minggu</option>
                )}
              </select>
            </div>
          </div>

          {visibleRows.length > 0 ? (
            <div className="w-full max-w-full overflow-x-auto rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/95">
              <table className="w-full min-w-[760px] border-collapse text-left font-normal text-slate-900">
                <thead>
                  <tr className="border-b border-slate-300 bg-slate-100/90 text-slate-800">
                    <th className="px-2.5 py-2 font-normal">Status</th>
                    <th className="px-2.5 py-2 font-normal">M</th>
                    <th className="px-2.5 py-2 font-normal">Tema</th>
                    <th className="px-2.5 py-2 font-normal">Tajuk / Aktiviti</th>
                    <th className="px-2.5 py-2 font-normal">
                      Standard Kandungan
                    </th>
                    <th className="px-2.5 py-2 font-normal">
                      Standard Pembelajaran
                    </th>
                    <th className="px-2.5 py-2 font-normal">Rujukan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {visibleRows.map((rpm) => (
                    <tr
                      key={rpm.id}
                      className={
                        rpm.isDone ? 'bg-emerald-50/60' : 'bg-white/90'
                      }
                    >
                      <td className="px-2.5 py-2 align-top">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={rpm.isDone}
                          onClick={() => void handleToggleRow(rpm)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-800 transition hover:bg-slate-50 focus:outline-none"
                          title={
                            rpm.isDone
                              ? 'Klik untuk tukar kepada Progress'
                              : 'Klik untuk tukar kepada Done'
                          }
                        >
                          {rpm.isDone ? (
                            <DoneCheckIcon />
                          ) : (
                            <PendingCircleIcon />
                          )}
                          <span>{rpm.isDone ? 'Done' : 'Progress'}</span>
                        </button>
                      </td>
                      <td className="px-2.5 py-2 align-top tabular-nums">
                        {rpm.shortM}
                      </td>
                      <td className="px-2.5 py-2 align-top text-slate-800">
                        {rpm.temaText}
                      </td>
                      <td className="px-2.5 py-2 align-top text-slate-900">
                        {rpm.tajukText}
                      </td>
                      <td className="px-2.5 py-2 align-top text-slate-700">
                        {rpm.skText}
                      </td>
                      <td className="px-2.5 py-2 align-top text-slate-700">
                        {rpm.spText}
                      </td>
                      <td className="px-2.5 py-2 align-top text-slate-600">
                        {rpm.rujukanText}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/80 px-3 py-3 text-center font-normal text-slate-500">
              {onlyDoneFilter
                ? `Tiada rekod RPH selesai untuk ${activeWeekLabel}.`
                : `Tiada rekod RPM untuk ${activeWeekLabel}.`}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default KelasCardRpmSection;
```

---

### `src/features/dashboard/components/shared/kelas/kelasStorage.ts`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `kelasStorage.ts`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\kelasStorage.ts`

```ts
// src/features/dashboard/components/shared/kelas/kelasStorage.ts
// src/features/dashboard/components/shared/kelas/kelasStorage.ts
import type { KelasCardData } from './KelasCard';

export const KELAS_STORAGE_KEY = 'erph:kelas:v1';

interface StoredKelasPayload {
  version: 1;
  updatedAt: string;
  items: KelasCardData[];
}

function isValidKelasCardData(item: unknown): item is KelasCardData {
  if (!item || typeof item !== 'object') {
    return false;
  }
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.namaKelas === 'string' &&
    (typeof candidate.tahun === 'string' || typeof candidate.tahun === 'number') &&
    typeof candidate.subjek === 'string'
  );
}

export function loadKelasFromStorage(
  fallbackItems: readonly KelasCardData[],
): KelasCardData[] {
  if (typeof window === 'undefined') {
    return [...fallbackItems];
  }

  try {
    const raw = window.localStorage.getItem(KELAS_STORAGE_KEY);
    if (!raw) {
      return [...fallbackItems];
    }

    const parsed: unknown = JSON.parse(raw);

    // Support either versioned payload or raw array
    if (Array.isArray(parsed)) {
      const valid = parsed.filter(isValidKelasCardData);
      return valid;
    }

    if (parsed && typeof parsed === 'object') {
      const payload = parsed as Partial<StoredKelasPayload>;
      if (Array.isArray(payload.items)) {
        return payload.items.filter(isValidKelasCardData);
      }
    }

    return [...fallbackItems];
  } catch {
    return [...fallbackItems];
  }
}

export function saveKelasToStorage(items: readonly KelasCardData[]): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    const payload: StoredKelasPayload = {
      version: 1,
      updatedAt: new Date().toISOString(),
      items: [...items],
    };
    window.localStorage.setItem(KELAS_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota or private-browsing storage errors
  }
}

export function deleteKelasFromList(
  items: readonly KelasCardData[],
  kelasId: string,
): KelasCardData[] {
  return items.filter((item) => item.id !== kelasId);
}
```

---
```

---

### `dev-py/md-saved/combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md`

- **Role:** Exports & Symbols (references `KelasCardRpmSection`); Path & Name References (mentions `KelasCardRpmSection`)
- **File Name:** `combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md`
- **Full Path:** `C:\Users\dxiau\sip-main\dev-py\md-saved\combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md`

```markdown
<!-- dev-py/md-saved/combined-related-src-features-dashboard-components-shared-rp-rph-form-RphForm.md -->
# Project Tree & Combined Related Files: `src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx`

## 1. Project Tree & All File Paths: `sip-main`

**Root Path:** `C:\Users\dxiau\sip-main`
**Total Files:** 197

### Folder Tree

```text
sip-main/
├── .clinerules/
│   └── file-creation-lock.md
├── dev-py/
│   ├── md-saved/
│   ├── combine_related_files.py
│   ├── find_related_files.py
│   ├── get_project_tree.py
│   ├── tree_and_related_files.py
│   └── tree_combine_files.py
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
├── src/
│   ├── actions/
│   │   └── getUserAction.ts
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── forgot-password/
│   │   │   │   └── page.tsx
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   ├── reset-password/
│   │   │   │   └── page.tsx
│   │   │   ├── signup/
│   │   │   │   └── page.tsx
│   │   │   └── verify-email/
│   │   │       └── page.tsx
│   │   ├── (dashboard)/
│   │   │   └── dashboard/
│   │   │       ├── layout.tsx
│   │   │       └── page.tsx
│   │   ├── (dev)/
│   │   │   └── styleguide/
│   │   │       ├── components/
│   │   │       │   ├── CalendarPickerShowcase.tsx
│   │   │       │   ├── ColorPaletteShowcase.tsx
│   │   │       │   ├── DropdownShowcase.tsx
│   │   │       │   ├── InputsAndPickersShowcase.tsx
│   │   │       │   ├── InteractiveControlsShowcase.tsx
│   │   │       │   ├── LayoutHierarchyShowcase.tsx
│   │   │       │   └── ThemeTokensShowcase.tsx
│   │   │       └── page.tsx
│   │   ├── auth/
│   │   │   └── callback/
│   │   │       └── route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── layout/
│   │       ├── AppMainContainer.tsx
│   │       ├── AppShell.tsx
│   │       ├── BotNavBar.tsx
│   │       ├── SettingsMenu.tsx
│   │       ├── SideNavBar.tsx
│   │       ├── SiteFooter.tsx
│   │       └── SiteHeader.tsx
│   ├── data/
│   │   └── curriculum/
│   │       ├── presets/
│   │       │   ├── index.ts
│   │       │   ├── induksiPresets.ts
│   │       │   ├── pdpc-template.json
│   │       │   ├── pdpcActivityPresets.ts
│   │       │   ├── penutupPresets.ts
│   │       │   └── refleksiPresets.ts
│   │       ├── rpt/
│   │       │   ├── sekolah-menengah/
│   │       │   │   └── bm/
│   │       │   │       └── sm-bm-year-2.json
│   │       │   └── sekolah-rendah/
│   │       │       └── bm/
│   │       │           ├── sr-bm-year-1.json
│   │       │           ├── sr-bm-year-2.json
│   │       │           ├── sr-bm-year-3.json
│   │       │           ├── sr-bm-year-4.json
│   │       │           ├── sr-bm-year-5.json
│   │       │           └── sr-bm-year-6.json
│   │       ├── seedLoader.ts
│   │       └── types.ts
│   ├── features/
│   │   ├── authentication/
│   │   │   ├── actions/
│   │   │   │   ├── authenticationOAuthActions.ts
│   │   │   │   ├── authenticationPasswordActions.ts
│   │   │   │   ├── authenticationSessionActions.ts
│   │   │   │   ├── authenticationVerificationActions.ts
│   │   │   │   └── resendVerificationEmail.ts
│   │   │   ├── components/
│   │   │   │   ├── AccountNotFoundRefreshRedirect.tsx
│   │   │   │   ├── DashboardAuthGuard.tsx
│   │   │   │   ├── ForgotPasswordForm.tsx
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   ├── LogoutButton.tsx
│   │   │   │   ├── ResendVerificationButton.tsx
│   │   │   │   ├── ResendVerifyButton.tsx
│   │   │   │   ├── ResetPasswordForm.tsx
│   │   │   │   ├── SignupForm.tsx
│   │   │   │   └── VerifyEmailBox.tsx
│   │   │   ├── helpers/
│   │   │   │   ├── authenticationErrors.ts
│   │   │   │   ├── authenticationMaskEmail.ts
│   │   │   │   ├── authenticationRedirect.ts
│   │   │   │   └── authenticationTokens.ts
│   │   │   ├── authenticationTypes.ts
│   │   │   └── index.ts
│   │   └── dashboard/
│   │       ├── actions/
│   │       │   └── teacherDashboardActions.ts
│   │       └── components/
│   │           ├── shared/
│   │           │   ├── jadual/
│   │           │   │   ├── JadualCard.tsx
│   │           │   │   ├── JadualKeseluruhan.tsx
│   │           │   │   └── JadualMainContainer.tsx
│   │           │   ├── kelas/
│   │           │   │   ├── helpers/
│   │           │   │   │   ├── kelasCardCurrentWeekUtils.ts
│   │           │   │   │   ├── kelasCardKelasStorage.ts
│   │           │   │   │   ├── kelasCardMuatTurunExportBridge.ts
│   │           │   │   │   ├── kelasCardRptProgressStorage.ts
│   │           │   │   │   └── kelasCardRptResolver.ts
│   │           │   │   ├── CreateClassCard.tsx
│   │           │   │   ├── CreateClassColorPick.tsx
│   │           │   │   ├── CreateClassJadual.tsx
│   │           │   │   ├── JadualSubjek.tsx
│   │           │   │   ├── KelasCard.tsx
│   │           │   │   ├── KelasCardEdit.tsx
│   │           │   │   ├── KelasCardMuridSection.tsx
│   │           │   │   ├── KelasCardRpmSection.tsx
│   │           │   │   ├── KelasMainContainer.tsx
│   │           │   │   └── kelasStorage.ts
│   │           │   ├── murid/
│   │           │   │   ├── MuridCard.tsx
│   │           │   │   ├── MuridMainContainer.tsx
│   │           │   │   └── MuridTable.tsx
│   │           │   └── rp/
│   │           │       ├── dskp/
│   │           │       │   ├── bm/
│   │           │       │   │   ├── bm_tahun1_dskp.json
│   │           │       │   │   ├── bm_tahun2_dskp.json
│   │           │       │   │   ├── bm_tahun3_dskp.json
│   │           │       │   │   ├── bm_tahun4_dskp.json
│   │           │       │   │   ├── bm_tahun5_dskp.json
│   │           │       │   │   └── bm_tahun6_dskp.json
│   │           │       │   └── DskpMainContainer.tsx
│   │           │       ├── element/
│   │           │       │   ├── ElementMainContainer.tsx
│   │           │       │   ├── emk-all-elements.json
│   │           │       │   ├── kbat-all-methods.json
│   │           │       │   └── pak21-all-activities.json
│   │           │       ├── rph/
│   │           │       │   ├── form/
│   │           │       │   │   ├── bot-helper/
│   │           │       │   │   │   ├── rphBotFields.ts
│   │           │       │   │   │   ├── rphBotPull.ts
│   │           │       │   │   │   ├── rphBotSchema.ts
│   │           │       │   │   │   └── useRphBotTable.ts
│   │           │       │   │   ├── mid-helper/
│   │           │       │   │   │   ├── rphMidFields.ts
│   │           │       │   │   │   ├── rphMidPull.ts
│   │           │       │   │   │   ├── rphMidSchema.ts
│   │           │       │   │   │   └── useRphMidTable.ts
│   │           │       │   │   ├── top-helper/
│   │           │       │   │   │   ├── rphTopFields.ts
│   │           │       │   │   │   ├── rphTopPull.ts
│   │           │       │   │   │   ├── rphTopSchema.ts
│   │           │       │   │   │   ├── rphTopSupabasePull.ts
│   │           │       │   │   │   └── useRphTopTable.ts
│   │           │       │   │   ├── RphForm.tsx
│   │           │       │   │   ├── RphFormDelete.tsx
│   │           │       │   │   ├── RphFormExport.tsx
│   │           │       │   │   ├── RphFormExportDocx.tsx
│   │           │       │   │   ├── RphFormExportPdf.tsx
│   │           │       │   │   ├── RphFormFooter.tsx
│   │           │       │   │   ├── RphFormHeader.tsx
│   │           │       │   │   ├── RphFormMainContain.tsx
│   │           │       │   │   └── rphWeekCalendar.ts
│   │           │       │   └── RphMainContainer.tsx
│   │           │       ├── rpm/
│   │           │       │   └── RpmMainContainer.tsx
│   │           │       ├── rpt/
│   │           │       │   └── RptMainContainer.tsx
│   │           │       └── RpMainContainer.tsx
│   │           ├── teacher/
│   │           │   └── TeacherDashboard.tsx
│   │           └── ui/
│   │               └── PaletteUi.tsx
│   ├── lib/
│   │   ├── authz/
│   │   │   ├── permissions.ts
│   │   │   └── roles.ts
│   │   ├── mail/
│   │   │   └── resend.ts
│   │   ├── security/
│   │   │   ├── argonHash.ts
│   │   │   ├── createProtectedAction.ts
│   │   │   ├── cryptoOtp.ts
│   │   │   ├── errorNormalization.ts
│   │   │   ├── rateLimit.ts
│   │   │   └── secureQuery.ts
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── jadualRepository.ts
│   │   │   ├── kelasRepository.ts
│   │   │   ├── queryLimits.ts
│   │   │   ├── server.ts
│   │   │   └── types.ts
│   │   └── env.ts
│   ├── repositories/
│   │   ├── interfaces.ts
│   │   ├── supabaseRptRepository.ts
│   │   └── supabaseUserRepository.ts
│   ├── types/
│   │   └── css.d.ts
│   └── middleware.ts
├── .env.example
├── .env.local
├── .gitattributes
├── .gitignore
├── .npmrc
├── eslint.config.mjs
├── next-env.d.ts
├── package-lock.json
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── tsconfig.tsbuildinfo
```

### All File Paths from Root

- `.clinerules/file-creation-lock.md` — `C:\Users\dxiau\sip-main\.clinerules\file-creation-lock.md`
- `.env.example` — `C:\Users\dxiau\sip-main\.env.example`
- `.env.local` — `C:\Users\dxiau\sip-main\.env.local`
- `.gitattributes` — `C:\Users\dxiau\sip-main\.gitattributes`
- `.gitignore` — `C:\Users\dxiau\sip-main\.gitignore`
- `.npmrc` — `C:\Users\dxiau\sip-main\.npmrc`
- `dev-py/combine_related_files.py` — `C:\Users\dxiau\sip-main\dev-py\combine_related_files.py`
- `dev-py/find_related_files.py` — `C:\Users\dxiau\sip-main\dev-py\find_related_files.py`
- `dev-py/get_project_tree.py` — `C:\Users\dxiau\sip-main\dev-py\get_project_tree.py`
- `dev-py/tree_and_related_files.py` — `C:\Users\dxiau\sip-main\dev-py\tree_and_related_files.py`
- `dev-py/tree_combine_files.py` — `C:\Users\dxiau\sip-main\dev-py\tree_combine_files.py`
- `eslint.config.mjs` — `C:\Users\dxiau\sip-main\eslint.config.mjs`
- `md/APP_ROUTES_API_AND_SHARED_UI_SPEC.md` — `C:\Users\dxiau\sip-main\md\APP_ROUTES_API_AND_SHARED_UI_SPEC.md`
- `md/AUTH_ARCHITECTURE_AND_RULES.md` — `C:\Users\dxiau\sip-main\md\AUTH_ARCHITECTURE_AND_RULES.md`
- `md/CURRICULUM_DATA_SPEC.md` — `C:\Users\dxiau\sip-main\md\CURRICULUM_DATA_SPEC.md`
- `md/FEATURES_WORKFLOWS_SPEC.md` — `C:\Users\dxiau\sip-main\md\FEATURES_WORKFLOWS_SPEC.md`
- `md/MIDDLEWARE_AND_GUARD_SPEC.md` — `C:\Users\dxiau\sip-main\md\MIDDLEWARE_AND_GUARD_SPEC.md`
- `md/NEU_THEME_SPEC.md` — `C:\Users\dxiau\sip-main\md\NEU_THEME_SPEC.md`
- `md/REPOSITORIES_AND_SECURITY_SPEC.md` — `C:\Users\dxiau\sip-main\md\REPOSITORIES_AND_SECURITY_SPEC.md`
- `md/RESPONSIVE_VIEW_SPEC.md` — `C:\Users\dxiau\sip-main\md\RESPONSIVE_VIEW_SPEC.md`
- `md/ROOT_CONFIG_SPEC.md` — `C:\Users\dxiau\sip-main\md\ROOT_CONFIG_SPEC.md`
- `md/tree-2.md` — `C:\Users\dxiau\sip-main\md\tree-2.md`
- `next-env.d.ts` — `C:\Users\dxiau\sip-main\next-env.d.ts`
- `package-lock.json` — `C:\Users\dxiau\sip-main\package-lock.json`
- `package.json` — `C:\Users\dxiau\sip-main\package.json`
- `pnpm-lock.yaml` — `C:\Users\dxiau\sip-main\pnpm-lock.yaml`
- `pnpm-workspace.yaml` — `C:\Users\dxiau\sip-main\pnpm-workspace.yaml`
- `postcss.config.js` — `C:\Users\dxiau\sip-main\postcss.config.js`
- `public/icons/aduan.svg` — `C:\Users\dxiau\sip-main\public\icons\aduan.svg`
- `public/icons/arrow-down-up.svg` — `C:\Users\dxiau\sip-main\public\icons\arrow-down-up.svg`
- `public/icons/circle-plus.svg` — `C:\Users\dxiau\sip-main\public\icons\circle-plus.svg`
- `public/icons/circle-user.svg` — `C:\Users\dxiau\sip-main\public\icons\circle-user.svg`
- `public/icons/class.svg` — `C:\Users\dxiau\sip-main\public\icons\class.svg`
- `public/icons/close.svg` — `C:\Users\dxiau\sip-main\public\icons\close.svg`
- `public/icons/download.svg` — `C:\Users\dxiau\sip-main\public\icons\download.svg`
- `public/icons/ellipsis-vertical.svg` — `C:\Users\dxiau\sip-main\public\icons\ellipsis-vertical.svg`
- `public/icons/eye.svg` — `C:\Users\dxiau\sip-main\public\icons\eye.svg`
- `public/icons/jadual.svg` — `C:\Users\dxiau\sip-main\public\icons\jadual.svg`
- `public/icons/languages.svg` — `C:\Users\dxiau\sip-main\public\icons\languages.svg`
- `public/icons/light-dark-theme.svg` — `C:\Users\dxiau\sip-main\public\icons\light-dark-theme.svg`
- `public/icons/palette.svg` — `C:\Users\dxiau\sip-main\public\icons\palette.svg`
- `public/icons/power.svg` — `C:\Users\dxiau\sip-main\public\icons\power.svg`
- `public/icons/printer.svg` — `C:\Users\dxiau\sip-main\public\icons\printer.svg`
- `public/icons/rp-icon.svg` — `C:\Users\dxiau\sip-main\public\icons\rp-icon.svg`
- `public/icons/search.svg` — `C:\Users\dxiau\sip-main\public\icons\search.svg`
- `public/icons/settings.svg` — `C:\Users\dxiau\sip-main\public\icons\settings.svg`
- `public/icons/triangle-exclamation-point.svg` — `C:\Users\dxiau\sip-main\public\icons\triangle-exclamation-point.svg`
- `public/images/jata-kedah.png` — `C:\Users\dxiau\sip-main\public\images\jata-kedah.png`
- `public/images/jata-negara.png` — `C:\Users\dxiau\sip-main\public\images\jata-negara.png`
- `src/actions/getUserAction.ts` — `C:\Users\dxiau\sip-main\src\actions\getUserAction.ts`
- `src/app/(auth)/forgot-password/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\forgot-password\page.tsx`
- `src/app/(auth)/login/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\login\page.tsx`
- `src/app/(auth)/reset-password/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\reset-password\page.tsx`
- `src/app/(auth)/signup/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\signup\page.tsx`
- `src/app/(auth)/verify-email/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(auth)\verify-email\page.tsx`
- `src/app/(dashboard)/dashboard/layout.tsx` — `C:\Users\dxiau\sip-main\src\app\(dashboard)\dashboard\layout.tsx`
- `src/app/(dashboard)/dashboard/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(dashboard)\dashboard\page.tsx`
- `src/app/(dev)/styleguide/components/CalendarPickerShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\CalendarPickerShowcase.tsx`
- `src/app/(dev)/styleguide/components/ColorPaletteShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\ColorPaletteShowcase.tsx`
- `src/app/(dev)/styleguide/components/DropdownShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\DropdownShowcase.tsx`
- `src/app/(dev)/styleguide/components/InputsAndPickersShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\InputsAndPickersShowcase.tsx`
- `src/app/(dev)/styleguide/components/InteractiveControlsShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\InteractiveControlsShowcase.tsx`
- `src/app/(dev)/styleguide/components/LayoutHierarchyShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\LayoutHierarchyShowcase.tsx`
- `src/app/(dev)/styleguide/components/ThemeTokensShowcase.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\components\ThemeTokensShowcase.tsx`
- `src/app/(dev)/styleguide/page.tsx` — `C:\Users\dxiau\sip-main\src\app\(dev)\styleguide\page.tsx`
- `src/app/auth/callback/route.ts` — `C:\Users\dxiau\sip-main\src\app\auth\callback\route.ts`
- `src/app/globals.css` — `C:\Users\dxiau\sip-main\src\app\globals.css`
- `src/app/layout.tsx` — `C:\Users\dxiau\sip-main\src\app\layout.tsx`
- `src/app/page.tsx` — `C:\Users\dxiau\sip-main\src\app\page.tsx`
- `src/components/layout/AppMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\AppMainContainer.tsx`
- `src/components/layout/AppShell.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\AppShell.tsx`
- `src/components/layout/BotNavBar.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\BotNavBar.tsx`
- `src/components/layout/SettingsMenu.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\SettingsMenu.tsx`
- `src/components/layout/SideNavBar.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\SideNavBar.tsx`
- `src/components/layout/SiteFooter.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\SiteFooter.tsx`
- `src/components/layout/SiteHeader.tsx` — `C:\Users\dxiau\sip-main\src\components\layout\SiteHeader.tsx`
- `src/data/curriculum/presets/index.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\index.ts`
- `src/data/curriculum/presets/induksiPresets.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\induksiPresets.ts`
- `src/data/curriculum/presets/pdpc-template.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\pdpc-template.json`
- `src/data/curriculum/presets/pdpcActivityPresets.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\pdpcActivityPresets.ts`
- `src/data/curriculum/presets/penutupPresets.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\penutupPresets.ts`
- `src/data/curriculum/presets/refleksiPresets.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\presets\refleksiPresets.ts`
- `src/data/curriculum/rpt/sekolah-menengah/bm/sm-bm-year-2.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-menengah\bm\sm-bm-year-2.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-1.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-1.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-2.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-2.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-3.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-3.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-4.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-4.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-5.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-5.json`
- `src/data/curriculum/rpt/sekolah-rendah/bm/sr-bm-year-6.json` — `C:\Users\dxiau\sip-main\src\data\curriculum\rpt\sekolah-rendah\bm\sr-bm-year-6.json`
- `src/data/curriculum/seedLoader.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\seedLoader.ts`
- `src/data/curriculum/types.ts` — `C:\Users\dxiau\sip-main\src\data\curriculum\types.ts`
- `src/features/authentication/actions/authenticationOAuthActions.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\authenticationOAuthActions.ts`
- `src/features/authentication/actions/authenticationPasswordActions.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\authenticationPasswordActions.ts`
- `src/features/authentication/actions/authenticationSessionActions.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\authenticationSessionActions.ts`
- `src/features/authentication/actions/authenticationVerificationActions.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\authenticationVerificationActions.ts`
- `src/features/authentication/actions/resendVerificationEmail.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\actions\resendVerificationEmail.ts`
- `src/features/authentication/authenticationTypes.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\authenticationTypes.ts`
- `src/features/authentication/components/AccountNotFoundRefreshRedirect.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\AccountNotFoundRefreshRedirect.tsx`
- `src/features/authentication/components/DashboardAuthGuard.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\DashboardAuthGuard.tsx`
- `src/features/authentication/components/ForgotPasswordForm.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\ForgotPasswordForm.tsx`
- `src/features/authentication/components/LoginForm.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\LoginForm.tsx`
- `src/features/authentication/components/LogoutButton.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\LogoutButton.tsx`
- `src/features/authentication/components/ResendVerificationButton.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\ResendVerificationButton.tsx`
- `src/features/authentication/components/ResendVerifyButton.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\ResendVerifyButton.tsx`
- `src/features/authentication/components/ResetPasswordForm.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\ResetPasswordForm.tsx`
- `src/features/authentication/components/SignupForm.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\SignupForm.tsx`
- `src/features/authentication/components/VerifyEmailBox.tsx` — `C:\Users\dxiau\sip-main\src\features\authentication\components\VerifyEmailBox.tsx`
- `src/features/authentication/helpers/authenticationErrors.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\helpers\authenticationErrors.ts`
- `src/features/authentication/helpers/authenticationMaskEmail.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\helpers\authenticationMaskEmail.ts`
- `src/features/authentication/helpers/authenticationRedirect.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\helpers\authenticationRedirect.ts`
- `src/features/authentication/helpers/authenticationTokens.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\helpers\authenticationTokens.ts`
- `src/features/authentication/index.ts` — `C:\Users\dxiau\sip-main\src\features\authentication\index.ts`
- `src/features/dashboard/actions/teacherDashboardActions.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\actions\teacherDashboardActions.ts`
- `src/features/dashboard/components/shared/jadual/JadualCard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\jadual\JadualCard.tsx`
- `src/features/dashboard/components/shared/jadual/JadualKeseluruhan.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\jadual\JadualKeseluruhan.tsx`
- `src/features/dashboard/components/shared/jadual/JadualMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\jadual\JadualMainContainer.tsx`
- `src/features/dashboard/components/shared/kelas/CreateClassCard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassCard.tsx`
- `src/features/dashboard/components/shared/kelas/CreateClassColorPick.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassColorPick.tsx`
- `src/features/dashboard/components/shared/kelas/CreateClassJadual.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassJadual.tsx`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardCurrentWeekUtils.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardCurrentWeekUtils.ts`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardKelasStorage.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardKelasStorage.ts`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardMuatTurunExportBridge.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardMuatTurunExportBridge.ts`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardRptProgressStorage.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardRptProgressStorage.ts`
- `src/features/dashboard/components/shared/kelas/helpers/kelasCardRptResolver.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\helpers\kelasCardRptResolver.ts`
- `src/features/dashboard/components/shared/kelas/JadualSubjek.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\JadualSubjek.tsx`
- `src/features/dashboard/components/shared/kelas/KelasCard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCard.tsx`
- `src/features/dashboard/components/shared/kelas/KelasCardEdit.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardEdit.tsx`
- `src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardMuridSection.tsx`
- `src/features/dashboard/components/shared/kelas/KelasCardRpmSection.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardRpmSection.tsx`
- `src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasMainContainer.tsx`
- `src/features/dashboard/components/shared/kelas/kelasStorage.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\kelasStorage.ts`
- `src/features/dashboard/components/shared/murid/MuridCard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\murid\MuridCard.tsx`
- `src/features/dashboard/components/shared/murid/MuridMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\murid\MuridMainContainer.tsx`
- `src/features/dashboard/components/shared/murid/MuridTable.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\murid\MuridTable.tsx`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun1_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun1_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun2_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun2_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun3_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun3_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun4_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun4_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun5_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun5_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/bm/bm_tahun6_dskp.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\bm\bm_tahun6_dskp.json`
- `src/features/dashboard/components/shared/rp/dskp/DskpMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\dskp\DskpMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/element/ElementMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\element\ElementMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/element/emk-all-elements.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\element\emk-all-elements.json`
- `src/features/dashboard/components/shared/rp/element/kbat-all-methods.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\element\kbat-all-methods.json`
- `src/features/dashboard/components/shared/rp/element/pak21-all-activities.json` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\element\pak21-all-activities.json`
- `src/features/dashboard/components/shared/rp/rph/form/bot-helper/rphBotFields.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\bot-helper\rphBotFields.ts`
- `src/features/dashboard/components/shared/rp/rph/form/bot-helper/rphBotPull.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\bot-helper\rphBotPull.ts`
- `src/features/dashboard/components/shared/rp/rph/form/bot-helper/rphBotSchema.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\bot-helper\rphBotSchema.ts`
- `src/features/dashboard/components/shared/rp/rph/form/bot-helper/useRphBotTable.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\bot-helper\useRphBotTable.ts`
- `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidFields.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidFields.ts`
- `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidPull.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidPull.ts`
- `src/features/dashboard/components/shared/rp/rph/form/mid-helper/rphMidSchema.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\rphMidSchema.ts`
- `src/features/dashboard/components/shared/rp/rph/form/mid-helper/useRphMidTable.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\mid-helper\useRphMidTable.ts`
- `src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphForm.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormDelete.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormDelete.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormExport.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExport.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormExportDocx.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExportDocx.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormExportPdf.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExportPdf.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormFooter.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormFooter.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormHeader.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormHeader.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormMainContain.tsx`
- `src/features/dashboard/components/shared/rp/rph/form/rphWeekCalendar.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\rphWeekCalendar.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopFields.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopFields.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopPull.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopPull.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopSchema.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopSchema.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/rphTopSupabasePull.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\rphTopSupabasePull.ts`
- `src/features/dashboard/components/shared/rp/rph/form/top-helper/useRphTopTable.ts` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\top-helper\useRphTopTable.ts`
- `src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\RphMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/rpm/RpmMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rpm\RpmMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/RpMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\RpMainContainer.tsx`
- `src/features/dashboard/components/shared/rp/rpt/RptMainContainer.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rpt\RptMainContainer.tsx`
- `src/features/dashboard/components/teacher/TeacherDashboard.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\teacher\TeacherDashboard.tsx`
- `src/features/dashboard/components/ui/PaletteUi.tsx` — `C:\Users\dxiau\sip-main\src\features\dashboard\components\ui\PaletteUi.tsx`
- `src/lib/authz/permissions.ts` — `C:\Users\dxiau\sip-main\src\lib\authz\permissions.ts`
- `src/lib/authz/roles.ts` — `C:\Users\dxiau\sip-main\src\lib\authz\roles.ts`
- `src/lib/env.ts` — `C:\Users\dxiau\sip-main\src\lib\env.ts`
- `src/lib/mail/resend.ts` — `C:\Users\dxiau\sip-main\src\lib\mail\resend.ts`
- `src/lib/security/argonHash.ts` — `C:\Users\dxiau\sip-main\src\lib\security\argonHash.ts`
- `src/lib/security/createProtectedAction.ts` — `C:\Users\dxiau\sip-main\src\lib\security\createProtectedAction.ts`
- `src/lib/security/cryptoOtp.ts` — `C:\Users\dxiau\sip-main\src\lib\security\cryptoOtp.ts`
- `src/lib/security/errorNormalization.ts` — `C:\Users\dxiau\sip-main\src\lib\security\errorNormalization.ts`
- `src/lib/security/rateLimit.ts` — `C:\Users\dxiau\sip-main\src\lib\security\rateLimit.ts`
- `src/lib/security/secureQuery.ts` — `C:\Users\dxiau\sip-main\src\lib\security\secureQuery.ts`
- `src/lib/supabase/client.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\client.ts`
- `src/lib/supabase/jadualRepository.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\jadualRepository.ts`
- `src/lib/supabase/kelasRepository.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\kelasRepository.ts`
- `src/lib/supabase/queryLimits.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\queryLimits.ts`
- `src/lib/supabase/server.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\server.ts`
- `src/lib/supabase/types.ts` — `C:\Users\dxiau\sip-main\src\lib\supabase\types.ts`
- `src/middleware.ts` — `C:\Users\dxiau\sip-main\src\middleware.ts`
- `src/repositories/interfaces.ts` — `C:\Users\dxiau\sip-main\src\repositories\interfaces.ts`
- `src/repositories/supabaseRptRepository.ts` — `C:\Users\dxiau\sip-main\src\repositories\supabaseRptRepository.ts`
- `src/repositories/supabaseUserRepository.ts` — `C:\Users\dxiau\sip-main\src\repositories\supabaseUserRepository.ts`
- `src/types/css.d.ts` — `C:\Users\dxiau\sip-main\src\types\css.d.ts`
- `tailwind.config.js` — `C:\Users\dxiau\sip-main\tailwind.config.js`
- `tsconfig.json` — `C:\Users\dxiau\sip-main\tsconfig.json`
- `tsconfig.tsbuildinfo` — `C:\Users\dxiau\sip-main\tsconfig.tsbuildinfo`

---

## 2. Combined Files Summary: `src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx`

**Target File:** `src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx` (`C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphForm.tsx`)
**Project Root:** `C:\Users\dxiau\sip-main`
**Related Files Combined:** 11

### Included Files Index

- Target: `src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx`
- 1. `src/features/dashboard/components/shared/rp/rph/form/RphFormHeader.tsx` — Imports From (Outgoing) (via `./RphFormHeader`); Exports & Symbols (target uses `RphFormHeader`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- 2. `src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx` — Imports From (Outgoing) (via `./RphFormMainContain`); Exports & Symbols (target uses `RphFormMainContain`, `RphFormMainContainProps`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- 3. `src/features/dashboard/components/shared/rp/rph/form/RphFormFooter.tsx` — Imports From (Outgoing) (via `./RphFormFooter`); Exports & Symbols (target uses `RphFormFooter`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- 4. `src/features/dashboard/components/shared/rp/rph/form/rphWeekCalendar.ts` — Imports From (Outgoing) (via `./rphWeekCalendar`); Exports & Symbols (target uses `formatIsoDateLocal`, `resolveRphMinggu`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- 5. `src/features/dashboard/components/shared/rp/rph/form/RphFormExportDocx.tsx` — Imports From (Outgoing) (via `./RphFormExportDocx`); Exports & Symbols (target uses `RphDocxData`, `RphFormExportDocx`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- 6. `src/features/dashboard/components/shared/rp/rph/form/RphFormExportPdf.tsx` — Imports From (Outgoing) (via `./RphFormExportPdf`); Exports & Symbols (target uses `RphFormExportPdf`, `RphPdfOptions`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- 7. `src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx` — Imported By (Incoming) (via `@/features/dashboard/components/shared/rp/rph/form/RphForm`); Exports & Symbols (target imports `RphForm`, `RphFormProps`; references `RphForm`, `RphFormProps`); Path & Name References (mentions `RphForm`)
- 8. `src/features/dashboard/components/shared/rp/RpMainContainer.tsx` — Imported By (Incoming) (via `@/features/dashboard/components/shared/rp/rph/form/RphForm`); Exports & Symbols (target imports `RphForm`, `RphFormProps`; references `RphForm`, `RphFormProps`); Path & Name References (mentions `RphForm`)
- 9. `md/tree-2.md` — Exports & Symbols (references `RphForm`); Path & Name References (mentions `RphForm`)
- 10. `src/features/dashboard/components/shared/rp/rph/form/RphFormDelete.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- 11. `src/features/dashboard/components/shared/rp/rph/form/RphFormExport.tsx` — Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)

---

## 3. Target File

### `src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx`

- **Role:** Target File
- **File Name:** `RphForm.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphForm.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx
// src/features/dashboard/components/shared/rp/rph/form/RphForm.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { RphFormHeader } from "./RphFormHeader";
import {
  RphFormMainContain,
  type RphFormMainContainProps,
} from "./RphFormMainContain";
import { RphFormFooter } from "./RphFormFooter";
import { formatIsoDateLocal, resolveRphMinggu } from "./rphWeekCalendar";
import type { RphDocxData } from "./RphFormExportDocx";
import type { RphPdfOptions } from "./RphFormExportPdf";

export interface RphFormProps {
  minggu?: number | string | undefined;
  data?: RphDocxData | undefined;
  pdfOptions?: RphPdfOptions | undefined;
  selectedClassId?: string | undefined;
  midTableName?: string | undefined;
  topFetcher?: RphFormMainContainProps["topFetcher"];
  midFetcher?: RphFormMainContainProps["midFetcher"];
  onDelete?: (() => void) | undefined;
  deleteDisabled?: boolean | undefined;
  downloadDisabled?: boolean | undefined;
  className?: string | undefined;
}

export function RphForm({
  minggu,
  data,
  pdfOptions,
  selectedClassId,
  topFetcher,
  midFetcher,
  onDelete,
  deleteDisabled = false,
  downloadDisabled = false,
  className = "",
}: RphFormProps) {
  const [headerColor, setHeaderColor] = useState("#dcfce7");
  const todayIso = useMemo(() => formatIsoDateLocal(new Date()), []);

  const externalTarikh =
    typeof data?.tarikh === "string" && data.tarikh.trim().length > 0
      ? data.tarikh.trim()
      : undefined;

  const [selectedTarikh, setSelectedTarikh] = useState<string>(
    () => externalTarikh ?? todayIso,
  );

  const prevExternalTarikhRef = useRef<string | undefined>(externalTarikh);
  useEffect(() => {
    if (
      externalTarikh !== undefined &&
      externalTarikh !== prevExternalTarikhRef.current
    ) {
      prevExternalTarikhRef.current = externalTarikh;
      setSelectedTarikh(externalTarikh);
    }
  }, [externalTarikh]);

  const activeTarikh = selectedTarikh || todayIso;
  const activeMinggu = useMemo(
    () => resolveRphMinggu(minggu, activeTarikh),
    [minggu, activeTarikh],
  );

  const syncedData: RphDocxData = {
    ...data,
    tarikh: activeTarikh,
    minggu: activeMinggu,
  };

  return (
    <section
      aria-label="Halaman A4 — Borang RPH"
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope -mx-4 flex w-[calc(100%+2rem)] min-w-0 flex-col gap-2 rounded-none bg-white p-1.5 font-normal sm:mx-0 sm:min-h-[297mm] sm:w-[210mm] sm:max-w-full sm:shrink-0 sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <RphFormHeader
        minggu={activeMinggu}
        data={syncedData}
        pdfOptions={pdfOptions}
        disabled={downloadDisabled}
        tableHeaderColor={headerColor}
        onTableHeaderColorChange={setHeaderColor}
      />

      <RphFormMainContain
        className="min-w-0 flex-1"
        headerColor={headerColor}
        minggu={activeMinggu}
        tarikh={activeTarikh}
        onTarikhChange={setSelectedTarikh}
        {...(selectedClassId !== undefined ? { selectedClassId } : {})}
        {...(topFetcher !== undefined ? { topFetcher } : {})}
        {...(midFetcher !== undefined ? { midFetcher } : {})}
      />

      <RphFormFooter
        data={syncedData}
        pdfOptions={pdfOptions}
        {...(onDelete !== undefined ? { onDelete } : {})}
        deleteDisabled={deleteDisabled}
        downloadDisabled={downloadDisabled}
      />
    </section>
  );
}

export default RphForm;
```

---

## 4. Combined Related Files

### `src/features/dashboard/components/shared/rp/rph/form/RphFormHeader.tsx`

- **Role:** Imports From (Outgoing) (via `./RphFormHeader`); Exports & Symbols (target uses `RphFormHeader`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- **File Name:** `RphFormHeader.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormHeader.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormHeader.tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormHeader.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import type { RphDocxData } from "./RphFormExportDocx";
import type { RphPdfOptions } from "./RphFormExportPdf";
import { exportRphToDocx } from "./RphFormExportDocx";
import { exportRphToPdf } from "./RphFormExportPdf";
import { resolveRphMinggu } from "./rphWeekCalendar";
import { PaletteUi } from "@/features/dashboard/components/ui/PaletteUi";

export interface RphFormHeaderProps {
  minggu?: number | string | undefined;
  data?: RphDocxData | undefined;
  pdfOptions?: RphPdfOptions | undefined;
  disabled?: boolean | undefined;
  tableHeaderColor?: string | undefined;
  onTableHeaderColorChange?: ((color: string) => void) | undefined;
}

const JATA_NEGARA_SRC = "/images/jata-negara.png";

export function RphFormHeader({
  minggu,
  data,
  pdfOptions,
  disabled = false,
  tableHeaderColor = "#dcfce7",
  onTableHeaderColorChange,
}: RphFormHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const resolvedMinggu = resolveRphMinggu(minggu, data?.tarikh);

  const resolvedData: RphDocxData = {
    minggu: resolvedMinggu,
    ...data,
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleMouseDown = (event: MouseEvent): void => {
      const target = event.target as Node | null;
      if (menuRef.current && target && !menuRef.current.contains(target)) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleMouseDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown);
    };
  }, [isOpen]);

  const handleToggle = (): void => {
    if (disabled) {
      return;
    }
    setIsOpen((prev) => !prev);
  };

  const handleDocx = (): void => {
    void exportRphToDocx(resolvedData);
    setIsOpen(false);
  };

  const handlePdf = (): void => {
    void exportRphToPdf({
      data: resolvedData,
      ...pdfOptions,
    });
    setIsOpen(false);
  };

  return (
    <header
      style={{ fontFamily: "var(--neu-font-family)" }}
      className="uni-font-scope grid w-full min-w-0 grid-cols-[1fr_auto_1fr] grid-rows-[auto_auto_auto] items-stretch font-normal text-slate-900"
    >
      {/* Row 1, Col 1: Empty */}
      <div
        className="col-start-1 row-start-1 flex h-full min-w-0 items-center justify-center px-[0.375rem] py-[0.125rem] sm:px-[0.5rem] sm:py-[0.1875rem]"
        aria-hidden="true"
      />

      {/* Row 1, Col 2: Jata Negara */}
      <div className="col-start-2 row-start-1 flex h-full min-w-0 items-center justify-center px-[0.375rem] py-[0.125rem] sm:px-[0.5rem] sm:py-[0.1875rem]">
        {!imgFailed && (
          <img
            src={JATA_NEGARA_SRC}
            alt="Jata Negara"
            width={104}
            height={88}
            onError={() => setImgFailed(true)}
            className="mx-auto h-[3.049rem] w-auto shrink-0 object-contain sm:h-[5.445rem]"
          />
        )}
      </div>

      {/* Row 1, Col 3: Muat Turun button at top-right with --neu-border-radius-sm */}
      <div className="col-start-3 row-start-1 flex h-full min-w-0 items-start justify-end p-0">
        <div ref={menuRef} className="relative inline-flex flex-col items-end">
          <button
            type="button"
            onClick={handleToggle}
            disabled={disabled}
            aria-expanded={isOpen}
            aria-haspopup="menu"
            style={{
              borderRadius: "var(--neu-border-radius-sm)",
              fontFamily: "var(--neu-font-family)",
            }}
            className="neu-button neu-button-primary !h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !border-0 !px-[0.75em] !py-[0.5em] font-normal leading-none sm:!px-[1.25em] sm:!py-[0.6em]"
          >
            Muat Turun
          </button>

          {isOpen && (
            <div
              role="menu"
              className="absolute top-full right-0 z-20 mt-[0.25rem] flex w-[4.25rem] flex-col gap-[0.15rem] sm:mt-[0.375rem] sm:w-full sm:gap-[0.375rem]"
            >
              <button
                type="button"
                role="menuitem"
                onClick={handleDocx}
                disabled={disabled}
                style={{
                  borderRadius: "var(--neu-border-radius-sm)",
                  fontFamily: "var(--neu-font-family)",
                }}
                className="neu-button neu-button-secondary !h-auto !min-h-0 w-full !rounded-[var(--neu-border-radius-sm)] !border-0 !px-[0.6em] !py-[0.4em] text-center font-normal leading-none sm:!px-[1em] sm:!py-[0.5em]"
              >
                .docx
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={handlePdf}
                disabled={disabled}
                style={{
                  borderRadius: "var(--neu-border-radius-sm)",
                  fontFamily: "var(--neu-font-family)",
                }}
                className="neu-button neu-button-secondary !h-auto !min-h-0 w-full !rounded-[var(--neu-border-radius-sm)] !border-0 !px-[0.6em] !py-[0.4em] text-center font-normal leading-none sm:!px-[1em] sm:!py-[0.5em]"
              >
                .pdf
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Row 2, Col 1: Empty */}
      <div
        className="col-start-1 row-start-2 flex h-full min-w-0 items-center justify-center px-[0.5rem] py-0 sm:px-[0.75rem] sm:py-[0.0625rem]"
        aria-hidden="true"
      />

      {/* Row 2, Col 2: KEMENTERIAN PENDIDIKAN MALAYSIA */}
      <div className="col-start-2 row-start-2 flex h-full min-w-0 items-center justify-center px-[0.5rem] py-0 sm:px-[0.75rem] sm:py-[0.0625rem]">
        <p className="mb-0 w-full text-center font-normal leading-none tracking-wide text-slate-500">
          KEMENTERIAN PENDIDIKAN MALAYSIA
        </p>
      </div>

      {/* Row 2, Col 3: Empty */}
      <div
        className="col-start-3 row-start-2 flex h-full min-w-0 items-center justify-center px-[0.5rem] py-0 sm:px-[0.75rem] sm:py-[0.0625rem]"
        aria-hidden="true"
      />

      {/* Row 3, Col 1: Palet warna aligned flush left */}
      <div className="col-start-1 row-start-3 flex h-full min-w-0 items-stretch justify-start p-0">
        <PaletteUi
          value={tableHeaderColor}
          onChange={onTableHeaderColorChange}
          className="h-full w-auto justify-start"
        />
      </div>

      {/* Row 3, Col 2: RANCANGAN PENGAJARAN HARIAN (MINGGU ...) */}
      <div className="col-start-2 row-start-3 flex h-full min-w-0 items-center justify-center px-[0.5rem] py-[0.0625rem] sm:px-[0.75rem] sm:py-[0.125rem]">
        <p className="mb-0 w-full text-center font-normal leading-tight tracking-wide text-slate-900">
          RANCANGAN PENGAJARAN HARIAN (MINGGU {resolvedMinggu})
        </p>
      </div>

      {/* Row 3, Col 3: Empty */}
      <div
        className="col-start-3 row-start-3 flex h-full min-w-0 items-center justify-center px-[0.5rem] py-[0.0625rem] sm:px-[0.75rem] sm:py-[0.125rem]"
        aria-hidden="true"
      />
    </header>
  );
}

export default RphFormHeader;
```

---

### `src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx`

- **Role:** Imports From (Outgoing) (via `./RphFormMainContain`); Exports & Symbols (target uses `RphFormMainContain`, `RphFormMainContainProps`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- **File Name:** `RphFormMainContain.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormMainContain.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormMainContain.tsx
"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { formatIsoDateLocal, getMalayDayFromDate } from "./rphWeekCalendar";
import {
  RPH_TOP_FIELDS,
  type RphTopFieldKey,
  type RphTopFieldMeta,
  type RphTopValues,
} from "./top-helper/rphTopFields";
import {
  createRphTopSupabaseFetcher,
  type RphTopPullFetcher,
} from "./top-helper/rphTopPull";
import { useRphTopTable } from "./top-helper/useRphTopTable";
import {
  RPH_MID_FIELDS,
  type RphMidFieldKey,
  type RphMidFieldMeta,
  type RphMidValues,
} from "./mid-helper/rphMidFields";
import {
  createRphMidSupabaseFetcher,
  type RphMidPullFetcher,
} from "./mid-helper/rphMidPull";
import { useRphMidTable } from "./mid-helper/useRphMidTable";
import {
  RPH_BOT_FIELDS,
  type RphBotFieldKey,
  type RphBotFieldMeta,
  type RphBotValues,
} from "./bot-helper/rphBotFields";
import type { RphBotPullFetcher } from "./bot-helper/rphBotPull";
import { useRphBotTable } from "./bot-helper/useRphBotTable";

export const NO_LESSON_TODAY_MESSAGE =
  "Tiada pengajaran dijumpai pada hari ini";

export interface RphFieldInputProps<
  TField extends { key: string; label: string; placeholder: string },
> {
  field: TField;
  value?: string;
  error?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export type RphTopInputProps = RphFieldInputProps<RphTopFieldMeta>;
export type RphMidInputProps = RphFieldInputProps<RphMidFieldMeta>;
export type RphBotInputProps = RphFieldInputProps<RphBotFieldMeta>;

export interface RphTopSlotProps {
  field: RphTopFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export interface RphMidSlotProps {
  field: RphMidFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export interface RphBotSlotProps {
  field: RphBotFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export type {
  RphTopFieldKey,
  RphTopFieldMeta,
  RphTopValues,
  RphMidFieldKey,
  RphMidFieldMeta,
  RphMidValues,
  RphBotFieldKey,
  RphBotFieldMeta,
  RphBotValues,
};

export { RPH_TOP_FIELDS, RPH_MID_FIELDS, RPH_BOT_FIELDS };

export type RphTableFieldKey =
  | RphTopFieldKey
  | RphMidFieldKey
  | RphBotFieldKey;

export type RphTableFieldMeta =
  | RphTopFieldMeta
  | RphMidFieldMeta
  | RphBotFieldMeta;

export interface RphTableSlotProps {
  field: RphTableFieldMeta;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

export interface RphFormMainContainProps {
  className?: string;
  headerColor?: string;
  showErrors?: boolean;
  selectedClassId?: string;
  minggu?: number | string;
  tarikh?: string;
  onTarikhChange?: (nextTarikh: string) => void;
  midTableName?: string;
  autoPullTopOnMount?: boolean;
  autoPullMidOnMount?: boolean;
  initialTopValues?: Partial<RphTopValues>;
  initialMidValues?: Partial<RphMidValues>;
  initialBotValues?: Partial<RphBotValues>;
  topFetcher?: RphTopPullFetcher;
  midFetcher?: RphMidPullFetcher;
  botFetcher?: RphBotPullFetcher;
  renderFieldSlot?: (props: RphTableSlotProps) => React.ReactNode;
  renderTopSlot?: (props: RphTopSlotProps) => React.ReactNode;
  renderMidSlot?: (props: RphMidSlotProps) => React.ReactNode;
  renderBotSlot?: (props: RphBotSlotProps) => React.ReactNode;
}

export const RPH_TABLE_FIELDS: readonly RphTableFieldMeta[] = [
  ...RPH_TOP_FIELDS,
  ...RPH_MID_FIELDS,
  ...RPH_BOT_FIELDS,
] as const;

interface TeacherClassOption {
  id: string;
  class_name: string;
  subject: string;
}

interface JadualTimeSlot {
  masa: string;
  hingga: string;
  subjek: string;
}

function formatMinutesToHhMm(mins: unknown): string {
  if (typeof mins !== "number" || !Number.isFinite(mins) || mins < 0) {
    return "";
  }
  const total = Math.floor(mins);
  const hh = String(Math.floor(total / 60) % 24).padStart(2, "0");
  const mm = String(total % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}

function normalizeTimeValue(raw: unknown): string {
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim();
  const hhmmss = trimmed.match(/^(\d{2}:\d{2}):\d{2}$/);
  return hhmmss?.[1] ?? trimmed;
}

function parseMasaAndHingga(row: {
  masa?: unknown;
  start_minutes?: unknown;
  end_minutes?: unknown;
}): { masa: string; hingga: string } {
  const rawMasa = typeof row.masa === "string" ? row.masa.trim() : "";
  const rangeMatch = rawMasa.match(
    /(\d{1,2}:\d{2})(?::\d{2})?\s*(?:-|–|—|hingga|to|sampai)\s*(\d{1,2}:\d{2})(?::\d{2})?/i,
  );

  const fromMinutesStart = formatMinutesToHhMm(row.start_minutes);
  const fromMinutesEnd = formatMinutesToHhMm(row.end_minutes);

  const masa =
    (rangeMatch?.[1] ? normalizeTimeValue(rangeMatch[1]) : "") ||
    fromMinutesStart ||
    normalizeTimeValue(rawMasa);

  const hingga =
    (rangeMatch?.[2] ? normalizeTimeValue(rangeMatch[2]) : "") ||
    fromMinutesEnd ||
    "";

  return { masa, hingga };
}

async function fetchTeacherClassesList(): Promise<TeacherClassOption[]> {
  const supabase = getSupabaseBrowserClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return [];
  }

  const { data, error } = await supabase
    .from("teacher_classes")
    .select("id, class_name, subject")
    .eq("teacher_id", authData.user.id)
    .order("class_name", { ascending: true });

  if (error || !Array.isArray(data)) {
    return [];
  }

  return (data as Array<Record<string, unknown>>)
    .map((row) => ({
      id: String(row.id ?? ""),
      class_name: String(row.class_name ?? "").trim(),
      subject: String(row.subject ?? "").trim(),
    }))
    .filter((item) => item.id && item.class_name);
}

async function fetchKelasJadualSlotForDay(params: {
  kelasId?: string | undefined;
  subjek?: string | undefined;
  hari: string;
}): Promise<JadualTimeSlot | null> {
  if (!params.kelasId || params.kelasId.trim().length === 0) {
    return null;
  }

  const supabase = getSupabaseBrowserClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return null;
  }

  const { data, error } = await supabase
    .from("kelas_jadual")
    .select("hari, masa, start_minutes, end_minutes, subjek, sort_order")
    .eq("kelas_id", params.kelasId.trim())
    .eq("user_id", authData.user.id)
    .order("sort_order", { ascending: true });

  if (error || !Array.isArray(data)) {
    return null;
  }

  const targetDayLower = params.hari.trim().toLowerCase();
  const rows = data as Array<Record<string, unknown>>;
  const dayMatchedRows = rows.filter(
    (row) =>
      String(row.hari ?? "")
        .trim()
        .toLowerCase() === targetDayLower,
  );

  if (dayMatchedRows.length === 0) {
    return null;
  }

  const cleanSubject = params.subjek?.trim().toLowerCase() ?? "";
  const bestRow =
    (cleanSubject
      ? dayMatchedRows.find((row) =>
          String(row.subjek ?? "")
            .toLowerCase()
            .includes(cleanSubject),
        )
      : undefined) ?? dayMatchedRows[0];

  if (!bestRow) {
    return null;
  }

  const { masa, hingga } = parseMasaAndHingga(bestRow);
  const subjek = String(bestRow.subjek ?? "").trim();

  if (!masa && !hingga && !subjek) {
    return null;
  }

  return { masa, hingga, subjek };
}

function useRowSyncedTextareaHeight(
  ref: React.RefObject<HTMLTextAreaElement | null>,
  value?: string,
) {
  const syncWithRowHeight = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    el.style.height = "";
    if (el.scrollHeight > el.clientHeight) {
      el.style.height = `${el.scrollHeight}px`;
    }
  }, [ref]);

  useEffect(() => {
    syncWithRowHeight();
  }, [syncWithRowHeight, value]);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const rowEl = el.closest("tr") ?? el.parentElement;
    if (!rowEl) return;

    const observer = new ResizeObserver(() => {
      syncWithRowHeight();
    });
    observer.observe(rowEl);

    return () => {
      observer.disconnect();
    };
  }, [ref, syncWithRowHeight]);

  return syncWithRowHeight;
}

function renderFieldError(error?: string, showErrors = true): React.ReactNode {
  if (!showErrors || !error) {
    return null;
  }
  return (
    <span
      role="alert"
      className="mt-0.5 block max-w-full break-words px-[0.25rem] font-normal leading-tight text-red-600"
    >
      {error}
    </span>
  );
}

interface KelasComboboxInputProps {
  field: RphTopFieldMeta;
  value: string;
  error?: string;
  options: TeacherClassOption[];
  onChange: (value: string) => void;
  onSelectClass?: (cls: TeacherClassOption) => void;
  className?: string;
}

function KelasComboboxInput({
  field,
  value,
  error,
  options,
  onChange,
  onSelectClass,
  className = "",
}: KelasComboboxInputProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (wrapperRef.current && target && !wrapperRef.current.contains(target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  const filteredOptions = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return options;
    const matches = options.filter((opt) =>
      opt.class_name.toLowerCase().includes(q),
    );
    return matches.length > 0 ? matches : options;
  }, [options, value]);

  const borderStateClass = error
    ? "border border-red-600 focus:border-red-600"
    : "border-0 focus:outline-none";

  return (
    <div ref={wrapperRef} className="relative w-full min-w-0 max-w-full">
      <div className="flex w-full min-w-0 items-center bg-white">
        <input
          type="text"
          name={field.key}
          aria-label={field.label}
          aria-invalid={Boolean(error)}
          aria-expanded={open}
          autoComplete="off"
          placeholder={field.placeholder}
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
          }}
          style={{ fontFamily: "var(--neu-font-family)" }}
          className={`block min-h-[2em] w-full min-w-0 flex-1 overflow-hidden rounded-[0.25rem] ${borderStateClass} bg-white px-[0.25rem] py-[0.125rem] font-normal leading-tight text-slate-900 focus:outline-none sm:px-[0.5rem] sm:py-[0.1875rem] ${className}`.trim()}
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label="Senarai Kelas"
          onClick={() => setOpen((prev) => !prev)}
          className="shrink-0 px-1.5 py-0.5 text-slate-500 hover:text-slate-900 focus:outline-none"
        >
          ▾
        </button>
      </div>

      {open && filteredOptions.length > 0 && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 top-full z-30 mt-0.5 max-h-48 overflow-y-auto rounded-[0.25rem] border border-slate-300 bg-white py-1 shadow-md"
        >
          {filteredOptions.map((opt) => (
            <li key={opt.id}>
              <button
                type="button"
                role="option"
                aria-selected={opt.class_name === value}
                onMouseDown={(e) => {
                  e.preventDefault();
                  onChange(opt.class_name);
                  onSelectClass?.(opt);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between px-2.5 py-1.5 text-left text-slate-900 hover:bg-slate-100"
              >
                <span className="truncate font-normal">{opt.class_name}</span>
                {opt.subject ? (
                  <span className="ml-2 shrink-0 text-slate-500">
                    {opt.subject}
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function RphTopFieldInput({
  field,
  value,
  error,
  onChange,
  className = "",
}: RphTopInputProps) {
  const borderStateClass = error
    ? "border border-red-600 focus:border-red-600"
    : "border-0 focus:outline-none";
  const sharedClass = `block min-h-[2em] w-full min-w-0 max-w-full overflow-hidden rounded-[0.25rem] ${borderStateClass} bg-white px-[0.25rem] py-[0.125rem] font-normal leading-tight text-slate-900 focus:outline-none sm:px-[0.5rem] sm:py-[0.1875rem] ${className}`.trim();

  if (value !== undefined || onChange !== undefined) {
    return (
      <input
        type={field.inputType}
        name={field.key}
        aria-label={field.label}
        aria-invalid={Boolean(error)}
        placeholder={field.placeholder}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  return (
    <input
      type={field.inputType}
      name={field.key}
      aria-label={field.label}
      placeholder={field.placeholder}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={sharedClass}
    />
  );
}

export function RphMidFieldInput({
  field,
  value,
  error,
  onChange,
  className = "",
}: RphMidInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const syncHeight = useRowSyncedTextareaHeight(textareaRef, value);

  const borderStateClass = error
    ? "border border-red-600 focus:border-red-600"
    : "border-0 focus:outline-none";
  const sharedClass = `block min-h-[3.5em] w-full min-w-0 max-w-full resize-none overflow-hidden rounded-[0.25rem] ${borderStateClass} bg-white px-[0.35rem] py-[0.25rem] text-left align-top font-normal leading-snug text-slate-900 placeholder:text-left placeholder:align-top focus:outline-none sm:px-[0.5rem] sm:py-[0.3rem] ${className}`.trim();

  if (field.inputType === "textarea") {
    if (value !== undefined || onChange !== undefined) {
      return (
        <textarea
          ref={textareaRef}
          name={field.key}
          aria-label={field.label}
          aria-invalid={Boolean(error)}
          placeholder={field.placeholder}
          rows={1}
          value={value ?? ""}
          onChange={(e) => {
            onChange?.(e.target.value);
            requestAnimationFrame(syncHeight);
          }}
          style={{ fontFamily: "var(--neu-font-family)" }}
          className={sharedClass}
        />
      );
    }

    return (
      <textarea
        ref={textareaRef}
        name={field.key}
        aria-label={field.label}
        placeholder={field.placeholder}
        rows={1}
        onChange={() => {
          requestAnimationFrame(syncHeight);
        }}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  if (value !== undefined || onChange !== undefined) {
    return (
      <input
        type="text"
        name={field.key}
        aria-label={field.label}
        aria-invalid={Boolean(error)}
        placeholder={field.placeholder}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  return (
    <input
      type="text"
      name={field.key}
      aria-label={field.label}
      placeholder={field.placeholder}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={sharedClass}
    />
  );
}

export function RphBotFieldInput({
  field,
  value,
  error,
  onChange,
  className = "",
}: RphBotInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const syncHeight = useRowSyncedTextareaHeight(textareaRef, value);

  const defaultMinHeightClass =
    field.key === "aktivitiPdpc"
      ? "min-h-[8em]"
      : field.key === "refleksi"
        ? "min-h-[5em]"
        : "min-h-[3.5em]";

  const borderStateClass = error
    ? "border border-red-600 focus:border-red-600"
    : "border-0 focus:outline-none";
  const sharedClass = `block ${defaultMinHeightClass} w-full min-w-0 max-w-full resize-none overflow-hidden rounded-[0.25rem] ${borderStateClass} bg-white px-[0.35rem] py-[0.25rem] text-left align-top font-normal leading-snug text-slate-900 placeholder:text-left placeholder:align-top focus:outline-none sm:px-[0.5rem] sm:py-[0.3rem] ${className}`.trim();

  if (value !== undefined || onChange !== undefined) {
    return (
      <textarea
        ref={textareaRef}
        name={field.key}
        aria-label={field.label}
        aria-invalid={Boolean(error)}
        placeholder={field.placeholder}
        rows={1}
        value={value ?? ""}
        onChange={(e) => {
          onChange?.(e.target.value);
          requestAnimationFrame(syncHeight);
        }}
        style={{ fontFamily: "var(--neu-font-family)" }}
        className={sharedClass}
      />
    );
  }

  return (
    <textarea
      ref={textareaRef}
      name={field.key}
      aria-label={field.label}
      placeholder={field.placeholder}
      rows={1}
      onChange={() => {
        requestAnimationFrame(syncHeight);
      }}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={sharedClass}
    />
  );
}

export function renderTopFieldInput(
  field: RphTopFieldMeta,
  options?: {
    value?: string;
    error?: string;
    onChange?: (value: string) => void;
    renderSlot?: (props: RphTopSlotProps) => React.ReactNode;
  },
): React.ReactNode {
  const safeValue = options?.value ?? "";
  const safeOnChange = options?.onChange ?? (() => {});

  if (options?.renderSlot) {
    return options.renderSlot({
      field,
      value: safeValue,
      ...(options.error !== undefined ? { error: options.error } : {}),
      onChange: safeOnChange,
    });
  }

  return (
    <RphTopFieldInput
      field={field}
      value={safeValue}
      {...(options?.error !== undefined ? { error: options.error } : {})}
      onChange={safeOnChange}
    />
  );
}

export function renderMidFieldInput(
  field: RphMidFieldMeta,
  options?: {
    value?: string;
    error?: string;
    onChange?: (value: string) => void;
    renderSlot?: (props: RphMidSlotProps) => React.ReactNode;
  },
): React.ReactNode {
  const safeValue = options?.value ?? "";
  const safeOnChange = options?.onChange ?? (() => {});

  if (options?.renderSlot) {
    return options.renderSlot({
      field,
      value: safeValue,
      ...(options.error !== undefined ? { error: options.error } : {}),
      onChange: safeOnChange,
    });
  }

  return (
    <RphMidFieldInput
      field={field}
      value={safeValue}
      {...(options?.error !== undefined ? { error: options.error } : {})}
      onChange={safeOnChange}
    />
  );
}

export function renderBotFieldInput(
  field: RphBotFieldMeta,
  options?: {
    value?: string;
    error?: string;
    onChange?: (value: string) => void;
    renderSlot?: (props: RphBotSlotProps) => React.ReactNode;
  },
): React.ReactNode {
  const safeValue = options?.value ?? "";
  const safeOnChange = options?.onChange ?? (() => {});

  if (options?.renderSlot) {
    return options.renderSlot({
      field,
      value: safeValue,
      ...(options.error !== undefined ? { error: options.error } : {}),
      onChange: safeOnChange,
    });
  }

  return (
    <RphBotFieldInput
      field={field}
      value={safeValue}
      {...(options?.error !== undefined ? { error: options.error } : {})}
      onChange={safeOnChange}
    />
  );
}

export function RphFormMainContain({
  className = "",
  headerColor = "#dcfce7",
  showErrors = true,
  selectedClassId,
  minggu,
  tarikh,
  onTarikhChange,
  autoPullTopOnMount = true,
  autoPullMidOnMount = true,
  initialTopValues,
  initialMidValues,
  initialBotValues,
  topFetcher,
  midFetcher,
  botFetcher,
  renderFieldSlot,
  renderTopSlot,
  renderMidSlot,
  renderBotSlot,
}: RphFormMainContainProps) {
  const todayIso = useMemo(() => formatIsoDateLocal(new Date()), []);
  const [classOptions, setClassOptions] = useState<TeacherClassOption[]>([]);
  const [resolvedClassId, setResolvedClassId] = useState<string | undefined>(
    selectedClassId,
  );

  useEffect(() => {
    if (selectedClassId !== undefined) {
      setResolvedClassId(selectedClassId);
    }
  }, [selectedClassId]);

  useEffect(() => {
    let active = true;
    void fetchTeacherClassesList().then((list) => {
      if (!active) return;
      setClassOptions(list);
    });
    return () => {
      active = false;
    };
  }, []);

  const effectiveInitialTopValues = useMemo<Partial<RphTopValues>>(
    () => ({
      tarikh: tarikh ?? initialTopValues?.tarikh ?? todayIso,
      hari: getMalayDayFromDate(tarikh ?? initialTopValues?.tarikh ?? todayIso),
      ...initialTopValues,
    }),
    [tarikh, initialTopValues, todayIso],
  );

  const activeClassId = resolvedClassId ?? selectedClassId;

  const effectiveTopFetcher = useMemo<RphTopPullFetcher>(
    () =>
      topFetcher ??
      createRphTopSupabaseFetcher(
        activeClassId !== undefined ? { classId: activeClassId } : undefined,
      ),
    [topFetcher, activeClassId],
  );

  const topTable = useRphTopTable({
    initialValues: effectiveInitialTopValues,
    defaultFetcher: effectiveTopFetcher,
  });

  const activeTarikh = topTable.values.tarikh || tarikh || todayIso;
  const derivedHari = useMemo(
    () => getMalayDayFromDate(activeTarikh),
    [activeTarikh],
  );

  const handleSelectClassOption = useCallback(
    (cls: TeacherClassOption) => {
      setResolvedClassId(cls.id);
      if (cls.subject && !topTable.values.subjek.trim()) {
        topTable.setFieldValue("subjek", cls.subject);
      }
    },
    [topTable],
  );

  const handleTopFieldChange = useCallback(
    (key: RphTopFieldKey, nextVal: string) => {
      topTable.setFieldValue(key, nextVal);
      if (key === "tarikh") {
        onTarikhChange?.(nextVal);
        topTable.setFieldValue("hari", getMalayDayFromDate(nextVal));
      } else if (key === "kelas") {
        const matched = classOptions.find(
          (c) => c.class_name.toLowerCase() === nextVal.trim().toLowerCase(),
        );
        setResolvedClassId(matched ? matched.id : undefined);
      }
    },
    [topTable, onTarikhChange, classOptions],
  );

  useEffect(() => {
    if (topTable.values.hari !== derivedHari) {
      topTable.setFieldValue("hari", derivedHari);
    }
  }, [derivedHari, topTable]);

  const effectiveMidFetcher = useMemo<RphMidPullFetcher>(
    () =>
      midFetcher ??
      createRphMidSupabaseFetcher({
        ...(activeClassId !== undefined ? { classId: activeClassId } : {}),
        ...(topTable.values.subjek ? { subject: topTable.values.subjek } : {}),
        ...(minggu !== undefined ? { week: minggu } : {}),
        date: activeTarikh,
      }),
    [
      midFetcher,
      activeClassId,
      topTable.values.subjek,
      minggu,
      activeTarikh,
    ],
  );

  const midTable = useRphMidTable({
    ...(initialMidValues !== undefined ? { initialValues: initialMidValues } : {}),
    defaultFetcher: effectiveMidFetcher,
  });

  const botTable = useRphBotTable({
    ...(initialBotValues !== undefined ? { initialValues: initialBotValues } : {}),
    ...(botFetcher !== undefined ? { defaultFetcher: botFetcher } : {}),
  });

  const didAutoPullTopRef = useRef(false);
  const lastClassPullIdRef = useRef<string | undefined>(selectedClassId);
  const lastJadualSyncKeyRef = useRef<string | null>(null);
  const jadualRequestSeqRef = useRef(0);
  const lastMidSyncKeyRef = useRef<string | null>(null);
  const midRequestSeqRef = useRef(0);

  useEffect(() => {
    if (!autoPullTopOnMount || didAutoPullTopRef.current) {
      return;
    }
    didAutoPullTopRef.current = true;
    void topTable.pullTopData(effectiveTopFetcher).then(() => {
      topTable.setFieldValue("hari", getMalayDayFromDate(activeTarikh));
    });
  }, [autoPullTopOnMount, effectiveTopFetcher, topTable, activeTarikh]);

  useEffect(() => {
    if (
      activeClassId &&
      activeClassId !== lastClassPullIdRef.current &&
      didAutoPullTopRef.current
    ) {
      lastClassPullIdRef.current = activeClassId;
      void topTable.pullTopData(effectiveTopFetcher).then(() => {
        topTable.setFieldValue("hari", getMalayDayFromDate(activeTarikh));
      });
    }
  }, [activeClassId, effectiveTopFetcher, topTable, activeTarikh]);

  useEffect(() => {
    const jadualKey = `${activeClassId ?? ""}::${topTable.values.subjek}::${derivedHari}`;
    if (lastJadualSyncKeyRef.current === jadualKey) {
      return;
    }
    lastJadualSyncKeyRef.current = jadualKey;

    const seq = ++jadualRequestSeqRef.current;
    void fetchKelasJadualSlotForDay({
      kelasId: activeClassId,
      subjek: topTable.values.subjek,
      hari: derivedHari,
    }).then((slot) => {
      if (jadualRequestSeqRef.current !== seq) {
        return;
      }

      if (slot) {
        if (slot.masa) {
          topTable.setFieldValue("masa", slot.masa);
        }
        if (slot.hingga) {
          topTable.setFieldValue("hingga", slot.hingga);
        }
        if (slot.subjek && !topTable.values.subjek.trim()) {
          topTable.setFieldValue("subjek", slot.subjek);
        }
        if (midTable.values.temaBidangTajuk === NO_LESSON_TODAY_MESSAGE) {
          midTable.setFieldValue("temaBidangTajuk", "");
        }
      } else if (activeClassId) {
        midTable.setFieldValue("temaBidangTajuk", NO_LESSON_TODAY_MESSAGE);
      }
    });
  }, [
    activeClassId,
    topTable,
    topTable.values.subjek,
    derivedHari,
    midTable,
  ]);

  useEffect(() => {
    if (!autoPullMidOnMount) {
      return;
    }

    const syncKey = `${activeClassId ?? ""}::${topTable.values.subjek}::${minggu ?? ""}::${activeTarikh}::${derivedHari}`;
    if (lastMidSyncKeyRef.current === syncKey) {
      return;
    }
    lastMidSyncKeyRef.current = syncKey;

    const seq = ++midRequestSeqRef.current;
    void midTable.pullMidData(effectiveMidFetcher).then((nextVals) => {
      if (midRequestSeqRef.current !== seq || !nextVals) {
        return;
      }
      if (
        midTable.values.temaBidangTajuk === NO_LESSON_TODAY_MESSAGE &&
        nextVals.temaBidangTajuk
      ) {
        midTable.setFieldValue("temaBidangTajuk", nextVals.temaBidangTajuk);
      }
    });
  }, [
    autoPullMidOnMount,
    effectiveMidFetcher,
    midTable,
    activeClassId,
    topTable.values.subjek,
    minggu,
    activeTarikh,
    derivedHari,
  ]);

  const namaField = RPH_TOP_FIELDS[0]!;
  const subjekField = RPH_TOP_FIELDS[1]!;
  const kelasField = RPH_TOP_FIELDS[2]!;
  const hariField = RPH_TOP_FIELDS[3]!;
  const tarikhField = RPH_TOP_FIELDS[4]!;
  const masaField = RPH_TOP_FIELDS[5]!;
  const hinggaField = RPH_TOP_FIELDS[6]!;

  const temaBidangTajukField = RPH_MID_FIELDS[0]!;
  const standardKandunganField = RPH_MID_FIELDS[1]!;
  const standardPembelajaranField = RPH_MID_FIELDS[2]!;

  const objektifPembelajaranField = RPH_BOT_FIELDS[0]!;
  const aktivitiPdpcField = RPH_BOT_FIELDS[1]!;
  const refleksiField = RPH_BOT_FIELDS[2]!;

  const resolveTopSlot: ((props: RphTopSlotProps) => React.ReactNode) | undefined =
    renderTopSlot ??
    (renderFieldSlot
      ? ({ field, value, error, onChange }) =>
          renderFieldSlot({
            field,
            value,
            ...(error !== undefined ? { error } : {}),
            onChange,
          })
      : undefined);

  const resolveMidSlot: ((props: RphMidSlotProps) => React.ReactNode) | undefined =
    renderMidSlot ??
    (renderFieldSlot
      ? ({ field, value, error, onChange }) =>
          renderFieldSlot({
            field,
            value,
            ...(error !== undefined ? { error } : {}),
            onChange,
          })
      : undefined);

  const resolveBotSlot: ((props: RphBotSlotProps) => React.ReactNode) | undefined =
    renderBotSlot ??
    (renderFieldSlot
      ? ({ field, value, error, onChange }) =>
          renderFieldSlot({
            field,
            value,
            ...(error !== undefined ? { error } : {}),
            onChange,
          })
      : undefined);

  const rowClass = "h-auto";

  const buildLabelCellClass = (minHeightClass = ""): string =>
    `w-[8.1em] min-w-0 max-w-full overflow-hidden border border-slate-300 p-0 text-left align-top font-normal text-slate-900 transition-colors duration-150 ${minHeightClass}`.trim();

  const buildValueCellClass = (minHeightClass = ""): string =>
    `min-w-0 max-w-full overflow-hidden border border-slate-300 bg-white p-0 align-top font-normal text-slate-900 ${minHeightClass}`.trim();

  const topLabelClass = buildLabelCellClass("min-h-[2em]");
  const topValueClass = buildValueCellClass("min-h-[2em]");
  const midLabelClass = buildLabelCellClass("min-h-[3.5em]");
  const midValueClass = buildValueCellClass("min-h-[3.5em]");
  const objLabelClass = buildLabelCellClass("min-h-[3.5em]");
  const objValueClass = buildValueCellClass("min-h-[3.5em]");
  const aktivitiLabelClass = buildLabelCellClass("min-h-[8em]");
  const aktivitiValueClass = buildValueCellClass("min-h-[8em]");
  const refleksiLabelClass = buildLabelCellClass("min-h-[5em]");
  const refleksiValueClass = buildValueCellClass("min-h-[5em]");

  const labelInnerClass =
    "flex w-full min-w-0 max-w-full items-start justify-start whitespace-pre-line break-words px-[0.35rem] py-[0.25rem] text-left font-normal leading-snug sm:px-[0.5rem] sm:py-[0.3rem]";
  const valueInnerClass =
    "flex w-full min-w-0 max-w-full flex-col items-stretch justify-start overflow-hidden p-[0.125rem] sm:p-0 [&>*:first-child]:w-full [&>*:first-child]:min-w-0 [&>*:first-child]:max-w-full";
  const headerCellStyle: React.CSSProperties = {
    backgroundColor: headerColor,
    fontFamily: "var(--neu-font-family)",
  };

  const renderTopCell = (field: RphTopFieldMeta) => {
    const fieldValue =
      field.key === "tarikh"
        ? topTable.values.tarikh || tarikh || todayIso
        : field.key === "hari"
          ? topTable.values.hari || derivedHari
          : topTable.values[field.key];

    if (field.key === "kelas" && !resolveTopSlot) {
      return (
        <div className={valueInnerClass}>
          <KelasComboboxInput
            field={field}
            value={fieldValue}
            {...(topTable.errors[field.key] !== undefined
              ? { error: topTable.errors[field.key] }
              : {})}
            options={classOptions}
            onChange={(nextVal) => handleTopFieldChange(field.key, nextVal)}
            onSelectClass={handleSelectClassOption}
          />
          {renderFieldError(topTable.errors[field.key], showErrors)}
        </div>
      );
    }

    return (
      <div className={valueInnerClass}>
        {renderTopFieldInput(field, {
          value: fieldValue,
          ...(topTable.errors[field.key] !== undefined
            ? { error: topTable.errors[field.key] }
            : {}),
          onChange: (nextVal) => handleTopFieldChange(field.key, nextVal),
          ...(resolveTopSlot !== undefined ? { renderSlot: resolveTopSlot } : {}),
        })}
        {renderFieldError(topTable.errors[field.key], showErrors)}
      </div>
    );
  };

  const renderMidCell = (field: RphMidFieldMeta) => (
    <div className={valueInnerClass}>
      {renderMidFieldInput(field, {
        value: midTable.values[field.key],
        ...(midTable.errors[field.key] !== undefined
          ? { error: midTable.errors[field.key] }
          : {}),
        onChange: (nextVal) => midTable.setFieldValue(field.key, nextVal),
        ...(resolveMidSlot !== undefined ? { renderSlot: resolveMidSlot } : {}),
      })}
      {renderFieldError(midTable.errors[field.key], showErrors)}
    </div>
  );

  const renderBotCell = (field: RphBotFieldMeta) => (
    <div className={valueInnerClass}>
      {renderBotFieldInput(field, {
        value: botTable.values[field.key],
        ...(botTable.errors[field.key] !== undefined
          ? { error: botTable.errors[field.key] }
          : {}),
        onChange: (nextVal) => botTable.setFieldValue(field.key, nextVal),
        ...(resolveBotSlot !== undefined ? { renderSlot: resolveBotSlot } : {}),
      })}
      {renderFieldError(botTable.errors[field.key], showErrors)}
    </div>
  );

  const pullErrors = [
    topTable.pullError,
    midTable.pullError,
    botTable.pullError,
  ].filter((msg): msg is string => Boolean(msg));

  const isAnyPulling =
    topTable.isPulling || midTable.isPulling || botTable.isPulling;

  const handlePullAll = async () => {
    await Promise.all([
      topTable.pullTopData(),
      midTable.pullMidData(),
      botTable.pullBotData(),
    ]);
  };

  const handleValidateAll = () => {
    const topRes = topTable.validateTopData();
    const midRes = midTable.validateMidData();
    const botRes = botTable.validateBotData();
    return {
      ok: topRes.ok && midRes.ok && botRes.ok,
      top: topRes.data,
      mid: midRes.data,
      bot: botRes.data,
    };
  };

  const handleResetAll = () => {
    topTable.resetValues();
    midTable.resetValues();
    botTable.resetValues();
  };

  return (
    <div
      data-pulling={isAnyPulling ? "true" : "false"}
      data-pull-count={String(pullErrors.length)}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope w-full min-w-0 max-w-full overflow-hidden font-normal ${className}`.trim()}
    >
      {showErrors && pullErrors.length > 0 && (
        <div
          role="status"
          aria-live="polite"
          className="border-b border-red-300 bg-red-50 px-[0.5rem] py-[0.25rem] font-normal text-red-700"
        >
          {pullErrors.map((msg, idx) => (
            <div key={`${msg}-${idx}`}>{msg}</div>
          ))}
        </div>
      )}

      <div className="w-full min-w-0 max-w-full overflow-x-auto">
        <table
          aria-label="Jadual Rancangan Pengajaran Harian"
          data-has-pull-handler={Boolean(handlePullAll)}
          data-has-validate-handler={Boolean(handleValidateAll)}
          data-has-reset-handler={Boolean(handleResetAll)}
          className="w-full min-w-0 max-w-full table-fixed border-collapse border border-slate-300 bg-white font-normal text-slate-900"
        >
          <colgroup>
            <col className="w-[8.1em]" />
            <col className="min-w-0" />
            <col className="w-[3.75rem] sm:w-[8rem]" />
            <col className="min-w-0" />
          </colgroup>
          <tbody>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{namaField.label}</div>
              </th>
              <td colSpan={3} className={topValueClass}>
                {renderTopCell(namaField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{subjekField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(subjekField)}</td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{kelasField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(kelasField)}</td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{hariField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(hariField)}</td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{tarikhField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(tarikhField)}</td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{masaField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(masaField)}</td>
              <th scope="row" style={headerCellStyle} className={topLabelClass}>
                <div className={labelInnerClass}>{hinggaField.label}</div>
              </th>
              <td className={topValueClass}>{renderTopCell(hinggaField)}</td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={midLabelClass}>
                <div className={labelInnerClass}>
                  {temaBidangTajukField.label}
                </div>
              </th>
              <td colSpan={3} className={midValueClass}>
                {renderMidCell(temaBidangTajukField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={midLabelClass}>
                <div className={labelInnerClass}>
                  {standardKandunganField.label}
                </div>
              </th>
              <td colSpan={3} className={midValueClass}>
                {renderMidCell(standardKandunganField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={midLabelClass}>
                <div className={labelInnerClass}>
                  {standardPembelajaranField.label}
                </div>
              </th>
              <td colSpan={3} className={midValueClass}>
                {renderMidCell(standardPembelajaranField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={objLabelClass}>
                <div className={labelInnerClass}>
                  {objektifPembelajaranField.label}
                </div>
              </th>
              <td colSpan={3} className={objValueClass}>
                {renderBotCell(objektifPembelajaranField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={aktivitiLabelClass}>
                <div className={labelInnerClass}>
                  {aktivitiPdpcField.label}
                </div>
              </th>
              <td colSpan={3} className={aktivitiValueClass}>
                {renderBotCell(aktivitiPdpcField)}
              </td>
            </tr>
            <tr className={rowClass}>
              <th scope="row" style={headerCellStyle} className={refleksiLabelClass}>
                <div className={labelInnerClass}>{refleksiField.label}</div>
              </th>
              <td colSpan={3} className={refleksiValueClass}>
                {renderBotCell(refleksiField)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RphFormMainContain;
```

---

### `src/features/dashboard/components/shared/rp/rph/form/RphFormFooter.tsx`

- **Role:** Imports From (Outgoing) (via `./RphFormFooter`); Exports & Symbols (target uses `RphFormFooter`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- **File Name:** `RphFormFooter.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormFooter.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormFooter.tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormFooter.tsx
"use client";

import React from "react";
import { RphFormDelete } from "./RphFormDelete";
import { RphFormExport } from "./RphFormExport";
import type { RphDocxData } from "./RphFormExportDocx";
import type { RphPdfOptions } from "./RphFormExportPdf";

export interface RphFormFooterProps {
  data?: RphDocxData | undefined;
  pdfOptions?: RphPdfOptions | undefined;
  onDelete?: (() => void) | undefined;
  deleteDisabled?: boolean | undefined;
  downloadDisabled?: boolean | undefined;
}

const MATCHED_BUTTON_CLASSES =
  "[&_button]:!h-auto [&_button]:!min-h-0 [&_button]:w-fit [&_button]:whitespace-nowrap [&_button]:!rounded-[var(--neu-border-radius-sm)] [&_button]:!px-[0.75em] [&_button]:!py-[0.45em] [&_button]:font-normal [&_button]:leading-none sm:[&_button]:!px-[1.25em] sm:[&_button]:!py-[0.65em]";

export function RphFormFooter({
  data,
  pdfOptions,
  onDelete,
  deleteDisabled = false,
  downloadDisabled = false,
}: RphFormFooterProps) {
  return (
    <footer
      aria-label="Tindakan Borang RPH"
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope flex w-full min-w-0 items-center justify-between gap-[0.75rem] px-0 py-[0.1875rem] font-normal sm:gap-[1rem] sm:py-[0.25rem] ${MATCHED_BUTTON_CLASSES}`}
    >
      <RphFormDelete
        {...(onDelete !== undefined ? { onDelete } : {})}
        disabled={deleteDisabled}
        label="Padam"
      />

      <RphFormExport
        data={data}
        pdfOptions={pdfOptions}
        disabled={downloadDisabled}
        label="Muat Turun"
        dropDirection="up"
      />
    </footer>
  );
}

export default RphFormFooter;
```

---

### `src/features/dashboard/components/shared/rp/rph/form/rphWeekCalendar.ts`

- **Role:** Imports From (Outgoing) (via `./rphWeekCalendar`); Exports & Symbols (target uses `formatIsoDateLocal`, `resolveRphMinggu`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- **File Name:** `rphWeekCalendar.ts`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\rphWeekCalendar.ts`

```ts
// src/features/dashboard/components/shared/rp/rph/form/rphWeekCalendar.ts
// src/features/dashboard/components/shared/rp/rph/form/rphWeekCalendar.ts

export interface RphWeekRange {
  week: number;
  start: string; // YYYY-MM-DD
  end: string; // YYYY-MM-DD
}

// Add school term week ranges here when updating for the 2027 calendar
export const ACTIVE_SCHOOL_WEEKS: readonly RphWeekRange[] = [];

const MALAY_DAYS: readonly string[] = [
  "Ahad",
  "Isnin",
  "Selasa",
  "Rabu",
  "Khamis",
  "Jumaat",
  "Sabtu",
];

export function formatIsoDateLocal(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseDateInput(dateInput?: Date | string | undefined): Date {
  if (dateInput instanceof Date) {
    return Number.isNaN(dateInput.getTime()) ? new Date() : dateInput;
  }

  if (typeof dateInput === "string") {
    const trimmed = dateInput.trim();
    if (trimmed.length > 0) {
      const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if (isoMatch?.[1] && isoMatch[2] && isoMatch[3]) {
        const parsed = new Date(
          Number(isoMatch[1]),
          Number(isoMatch[2]) - 1,
          Number(isoMatch[3]),
        );
        if (!Number.isNaN(parsed.getTime())) {
          return parsed;
        }
      }

      const fallback = new Date(trimmed);
      if (!Number.isNaN(fallback.getTime())) {
        return fallback;
      }
    }
  }

  return new Date();
}

export function getMalayDayFromDate(
  dateInput?: Date | string | undefined,
): string {
  const date = parseDateInput(dateInput);
  return MALAY_DAYS[date.getDay()] ?? "Rabu";
}

export function getCalendarWeekNumber(dateInput?: Date | string | undefined): number {
  const date = parseDateInput(dateInput);
  const isoDay = formatIsoDateLocal(date);

  const matchedRange = ACTIVE_SCHOOL_WEEKS.find(
    (range) => isoDay >= range.start && isoDay <= range.end,
  );
  if (matchedRange) {
    return matchedRange.week;
  }

  const startOfYear = new Date(date.getFullYear(), 0, 1);
  const diffDays = Math.floor(
    (date.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24),
  );
  return Math.max(1, Math.floor((diffDays + startOfYear.getDay()) / 7) + 1);
}

export function resolveRphMinggu(
  minggu?: number | string | undefined,
  referenceDate?: Date | string | undefined,
): number | string {
  if (minggu !== undefined && minggu !== null) {
    const trimmed = String(minggu).trim();
    if (trimmed.length > 0 && trimmed.toUpperCase() !== "X") {
      const numeric = Number(trimmed);
      if (Number.isSafeInteger(numeric) && numeric > 0) {
        return numeric;
      }
      return trimmed;
    }
  }

  return getCalendarWeekNumber(referenceDate);
}
```

---

### `src/features/dashboard/components/shared/rp/rph/form/RphFormExportDocx.tsx`

- **Role:** Imports From (Outgoing) (via `./RphFormExportDocx`); Exports & Symbols (target uses `RphDocxData`, `RphFormExportDocx`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- **File Name:** `RphFormExportDocx.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExportDocx.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormExportDocx.tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormExportDocx.tsx
"use client";

import React, { useState } from "react";
import {
  AlignmentType,
  BorderStyle,
  Document,
  ImageRun,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from "docx";

export interface RphDocxData {
  minggu?: string | number | undefined;
  tarikh?: string | undefined;
  hari?: string | undefined;
  masa?: string | undefined;
  kelas?: string | undefined;
  subjek?: string | undefined;
  tema?: string | undefined;
  tajuk?: string | undefined;
  objektif?: string | undefined;
  aktiviti?: string | undefined;
  refleksi?: string | undefined;
  jataNegaraSrc?: string | undefined;
}

export interface RphFormExportDocxProps {
  data?: RphDocxData | undefined;
  disabled?: boolean | undefined;
  label?: string | undefined;
  className?: string | undefined;
}

// A4 = 11906 DXA width; 1080 DXA (0.75in) left/right margins => 9746 DXA content width
const TABLE_WIDTH_DXA = 9746;
const LABEL_COL_DXA = 2400;
const VALUE_COL_DXA = TABLE_WIDTH_DXA - LABEL_COL_DXA;

const TABLE_BORDERS = {
  top: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
  left: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
  right: { style: BorderStyle.SINGLE, size: 4, color: "CBD5E1" },
};

async function loadImageBytes(src: string): Promise<Uint8Array | null> {
  try {
    const response = await fetch(src);
    if (!response.ok) {
      return null;
    }
    const buffer = await response.arrayBuffer();
    return new Uint8Array(buffer);
  } catch {
    return null;
  }
}

function buildRow(label: string, value: string, labelHex = "F1F5F9"): TableRow {
  return new TableRow({
    children: [
      new TableCell({
        width: { size: LABEL_COL_DXA, type: WidthType.DXA },
        borders: TABLE_BORDERS,
        shading: { type: ShadingType.CLEAR, fill: labelHex, color: "auto" },
        margins: { top: 90, bottom: 90, left: 140, right: 140 },
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: label,
                bold: true,
                size: 20,
                color: "1E293B",
              }),
            ],
          }),
        ],
      }),
      new TableCell({
        width: { size: VALUE_COL_DXA, type: WidthType.DXA },
        borders: TABLE_BORDERS,
        shading: { type: ShadingType.CLEAR, fill: "FFFFFF", color: "auto" },
        margins: { top: 90, bottom: 90, left: 140, right: 140 },
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: value || "-",
                size: 20,
                color: "0F172A",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

export async function exportRphToDocx(data: RphDocxData = {}): Promise<void> {
  const minggu = String(data.minggu ?? "X");
  const crestSrc = data.jataNegaraSrc ?? "/images/jata-negara.png";
  const crestBytes = await loadImageBytes(crestSrc);

  const headerParagraphs: Paragraph[] = [];

  if (crestBytes && crestBytes.byteLength > 0) {
    headerParagraphs.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
        children: [
          new ImageRun({
            type: "png",
            data: crestBytes,
            transformation: { width: 72, height: 60 },
          }),
        ],
      }),
    );
  }

  headerParagraphs.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: "KEMENTERIAN PENDIDIKAN MALAYSIA",
          bold: true,
          size: 22,
          color: "0F172A",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 160 },
      children: [
        new TextRun({
          text: `RANCANGAN PENGAJARAN HARIAN (MINGGU ${minggu})`,
          bold: true,
          size: 22,
          color: "1E293B",
        }),
      ],
    }),
  );

  const table = new Table({
    width: { size: TABLE_WIDTH_DXA, type: WidthType.DXA },
    columnWidths: [LABEL_COL_DXA, VALUE_COL_DXA],
    rows: [
      buildRow(
        "Tarikh / Hari / Masa",
        `${data.tarikh ?? "-"} | ${data.hari ?? "-"} | ${data.masa ?? "-"}`,
        "F1F5F9",
      ),
      buildRow(
        "Kelas / Subjek",
        `${data.kelas ?? "-"} — ${data.subjek ?? "-"}`,
        "F1F5F9",
      ),
      buildRow(
        "Tema / Tajuk",
        `${data.tema ?? "-"} — ${data.tajuk ?? "-"}`,
        "F1F5F9",
      ),
      buildRow("Objektif", data.objektif ?? "", "E2E8F0"),
      buildRow("Aktiviti PdPc", data.aktiviti ?? "", "E2E8F0"),
      buildRow("Refleksi", data.refleksi ?? "", "E2E8F0"),
    ],
  });

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 },
            margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 },
          },
        },
        children: [...headerParagraphs, table],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `rph-minggu-${minggu}.docx`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function RphFormExportDocx({
  data,
  disabled = false,
  label = "Export DOCX",
  className = "",
}: RphFormExportDocxProps) {
  const [isExporting, setIsExporting] = useState(false);

  const handleClick = async (): Promise<void> => {
    if (isExporting || disabled) {
      return;
    }
    setIsExporting(true);
    try {
      await exportRphToDocx(data);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleClick()}
      disabled={disabled || isExporting}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope neu-button neu-button-primary font-normal ${className}`.trim()}
    >
      {isExporting ? "Menjana DOCX..." : label}
    </button>
  );
}

export default RphFormExportDocx;
```

---

### `src/features/dashboard/components/shared/rp/rph/form/RphFormExportPdf.tsx`

- **Role:** Imports From (Outgoing) (via `./RphFormExportPdf`); Exports & Symbols (target uses `RphFormExportPdf`, `RphPdfOptions`); Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- **File Name:** `RphFormExportPdf.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExportPdf.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormExportPdf.tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormExportPdf.tsx
"use client";

import React, { useState } from "react";
import {
  PDFDocument,
  PDFFont,
  PDFImage,
  PDFPage,
  StandardFonts,
  rgb,
} from "pdf-lib";
import type { RphDocxData } from "./RphFormExportDocx";

export interface RphPdfOptions {
  data?: RphDocxData | undefined;
}

export interface RphFormExportPdfProps {
  data?: RphDocxData | undefined;
  options?: RphPdfOptions | undefined;
  disabled?: boolean | undefined;
  label?: string | undefined;
  className?: string | undefined;
}

// A4 dimensions in PDF points (1 inch = 72 pt; 210mm x 297mm ≈ 595.28 x 841.89 pt)
const A4_WIDTH_PT = 595.28;
const A4_HEIGHT_PT = 841.89;
const MARGIN_X_PT = 36;
const MARGIN_TOP_PT = 36;
const MARGIN_BOTTOM_PT = 36;
const TABLE_WIDTH_PT = A4_WIDTH_PT - MARGIN_X_PT * 2;
const LABEL_COL_PT = 145;
const VALUE_COL_PT = TABLE_WIDTH_PT - LABEL_COL_PT;
const CELL_PAD_X_PT = 8;
const CELL_PAD_Y_PT = 6;
const FONT_SIZE_TITLE = 11;
const FONT_SIZE_BODY = 9.5;
const LINE_HEIGHT_BODY = 13;

interface RphRowSpec {
  label: string;
  value: string;
  labelFill: ReturnType<typeof rgb>;
}

async function fetchCrestBytes(src: string): Promise<Uint8Array | null> {
  try {
    const response = await fetch(src);
    if (!response.ok) {
      return null;
    }
    const buffer = await response.arrayBuffer();
    return new Uint8Array(buffer);
  } catch {
    return null;
  }
}

function sanitizePdfText(input: string): string {
  // StandardFonts in pdf-lib use WinAnsi; replace newlines cleanly and strip unsupported non-WinAnsi chars
  return input
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("")
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return code === 10 || (code >= 32 && code <= 126) || (code >= 160 && code <= 255);
    })
    .join("");
}

function wrapParagraphLines(
  rawText: string,
  font: PDFFont,
  fontSize: number,
  maxWidthPt: number,
): string[] {
  const safeText = sanitizePdfText(rawText);
  if (!safeText.trim()) {
    return ["-"];
  }

  const lines: string[] = [];
  const paragraphs = safeText.split("\n");

  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push("");
      continue;
    }

    let currentLine = "";
    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      const width = font.widthOfTextAtSize(candidate, fontSize);
      if (width <= maxWidthPt) {
        currentLine = candidate;
      } else {
        if (currentLine) {
          lines.push(currentLine);
        }
        // Handle single long tokens that exceed column width
        if (font.widthOfTextAtSize(word, fontSize) > maxWidthPt) {
          let chunk = "";
          for (const ch of word) {
            const nextChunk = chunk + ch;
            if (font.widthOfTextAtSize(nextChunk, fontSize) <= maxWidthPt) {
              chunk = nextChunk;
            } else {
              if (chunk) {
                lines.push(chunk);
              }
              chunk = ch;
            }
          }
          currentLine = chunk;
        } else {
          currentLine = word;
        }
      }
    }

    if (currentLine) {
      lines.push(currentLine);
    }
  }

  return lines.length > 0 ? lines : ["-"];
}

function drawCenteredText(
  page: PDFPage,
  text: string,
  yTopFromPageTop: number,
  font: PDFFont,
  fontSize: number,
  color: ReturnType<typeof rgb>,
): void {
  const safe = sanitizePdfText(text);
  const textWidth = font.widthOfTextAtSize(safe, fontSize);
  const x = (A4_WIDTH_PT - textWidth) / 2;
  const yBaseline = A4_HEIGHT_PT - yTopFromPageTop - fontSize;
  page.drawText(safe, {
    x,
    y: yBaseline,
    size: fontSize,
    font,
    color,
  });
}

export async function exportRphToPdf(options: RphPdfOptions = {}): Promise<void> {
  if (typeof window === "undefined") {
    return;
  }

  const data = options.data ?? {};
  const minggu = String(data.minggu ?? "X");
  const crestSrc = data.jataNegaraSrc ?? "/images/jata-negara.png";

  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  let embeddedCrest: PDFImage | null = null;
  const crestBytes = await fetchCrestBytes(crestSrc);
  if (crestBytes && crestBytes.byteLength > 0) {
    try {
      embeddedCrest = await pdfDoc.embedPng(crestBytes);
    } catch {
      embeddedCrest = null;
    }
  }

  const createA4Page = (): { page: PDFPage; cursorY: number } => {
    const page = pdfDoc.addPage([A4_WIDTH_PT, A4_HEIGHT_PT]);
    return { page, cursorY: MARGIN_TOP_PT };
  };

  let { page, cursorY } = createA4Page();

  if (embeddedCrest) {
    const crestWidth = 54;
    const crestHeight = 45;
    const crestX = (A4_WIDTH_PT - crestWidth) / 2;
    const crestYBaseline = A4_HEIGHT_PT - cursorY - crestHeight;
    page.drawImage(embeddedCrest, {
      x: crestX,
      y: crestYBaseline,
      width: crestWidth,
      height: crestHeight,
    });
    cursorY += crestHeight + 8;
  }

  drawCenteredText(
    page,
    "KEMENTERIAN PENDIDIKAN MALAYSIA",
    cursorY,
    fontBold,
    FONT_SIZE_TITLE,
    rgb(0.06, 0.09, 0.16),
  );
  cursorY += 16;

  drawCenteredText(
    page,
    `RANCANGAN PENGAJARAN HARIAN (MINGGU ${minggu})`,
    cursorY,
    fontBold,
    FONT_SIZE_TITLE,
    rgb(0.12, 0.16, 0.23),
  );
  cursorY += 22;

  const rows: RphRowSpec[] = [
    {
      label: "Tarikh / Hari / Masa",
      value: `${data.tarikh ?? "-"} | ${data.hari ?? "-"} | ${data.masa ?? "-"}`,
      labelFill: rgb(0.945, 0.96, 0.976),
    },
    {
      label: "Kelas / Subjek",
      value: `${data.kelas ?? "-"} — ${data.subjek ?? "-"}`,
      labelFill: rgb(0.945, 0.96, 0.976),
    },
    {
      label: "Tema / Tajuk",
      value: `${data.tema ?? "-"} — ${data.tajuk ?? "-"}`,
      labelFill: rgb(0.945, 0.96, 0.976),
    },
    {
      label: "Objektif",
      value: data.objektif ?? "",
      labelFill: rgb(0.886, 0.91, 0.941),
    },
    {
      label: "Aktiviti PdPc",
      value: data.aktiviti ?? "",
      labelFill: rgb(0.886, 0.91, 0.941),
    },
    {
      label: "Refleksi",
      value: data.refleksi ?? "",
      labelFill: rgb(0.886, 0.91, 0.941),
    },
  ];

  const borderColor = rgb(0.796, 0.835, 0.882);
  const labelTextColor = rgb(0.118, 0.161, 0.231);
  const valueTextColor = rgb(0.059, 0.09, 0.165);
  const whiteFill = rgb(1, 1, 1);

  for (const row of rows) {
    const labelLines = wrapParagraphLines(
      row.label,
      fontBold,
      FONT_SIZE_BODY,
      LABEL_COL_PT - CELL_PAD_X_PT * 2,
    );
    const valueLines = wrapParagraphLines(
      row.value,
      fontRegular,
      FONT_SIZE_BODY,
      VALUE_COL_PT - CELL_PAD_X_PT * 2,
    );

    const maxLines = Math.max(labelLines.length, valueLines.length, 1);
    const rowHeight = maxLines * LINE_HEIGHT_BODY + CELL_PAD_Y_PT * 2;

    if (cursorY + rowHeight > A4_HEIGHT_PT - MARGIN_BOTTOM_PT) {
      ({ page, cursorY } = createA4Page());
    }

    const rectYBottom = A4_HEIGHT_PT - cursorY - rowHeight;

    // Label cell fill & border
    page.drawRectangle({
      x: MARGIN_X_PT,
      y: rectYBottom,
      width: LABEL_COL_PT,
      height: rowHeight,
      color: row.labelFill,
      borderColor,
      borderWidth: 0.75,
    });

    // Value cell fill & border
    page.drawRectangle({
      x: MARGIN_X_PT + LABEL_COL_PT,
      y: rectYBottom,
      width: VALUE_COL_PT,
      height: rowHeight,
      color: whiteFill,
      borderColor,
      borderWidth: 0.75,
    });

    // Draw label lines
    labelLines.forEach((line, idx) => {
      if (!line) {
        return;
      }
      const lineY =
        A4_HEIGHT_PT -
        (cursorY + CELL_PAD_Y_PT + idx * LINE_HEIGHT_BODY + FONT_SIZE_BODY);
      page.drawText(line, {
        x: MARGIN_X_PT + CELL_PAD_X_PT,
        y: lineY,
        size: FONT_SIZE_BODY,
        font: fontBold,
        color: labelTextColor,
      });
    });

    // Draw value lines
    valueLines.forEach((line, idx) => {
      if (!line) {
        return;
      }
      const lineY =
        A4_HEIGHT_PT -
        (cursorY + CELL_PAD_Y_PT + idx * LINE_HEIGHT_BODY + FONT_SIZE_BODY);
      page.drawText(line, {
        x: MARGIN_X_PT + LABEL_COL_PT + CELL_PAD_X_PT,
        y: lineY,
        size: FONT_SIZE_BODY,
        font: fontRegular,
        color: valueTextColor,
      });
    });

    cursorY += rowHeight;
  }

  const pdfBytes = await pdfDoc.save();
  const arrayBuffer = new ArrayBuffer(pdfBytes.byteLength);
  new Uint8Array(arrayBuffer).set(pdfBytes);
  const blob = new Blob([arrayBuffer], { type: "application/pdf" });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `rph-minggu-${minggu}.pdf`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function RphFormExportPdf({
  data,
  options,
  disabled = false,
  label = "Export PDF",
  className = "",
}: RphFormExportPdfProps) {
  const [isExporting, setIsExporting] = useState(false);

  const handleClick = async (): Promise<void> => {
    if (isExporting || disabled) {
      return;
    }
    setIsExporting(true);
    try {
      const mergedOptions: RphPdfOptions = {
        data: data ?? options?.data,
      };
      await exportRphToPdf(mergedOptions);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleClick()}
      disabled={disabled || isExporting}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope neu-button neu-button-secondary font-normal ${className}`.trim()}
    >
      {isExporting ? "Menjana PDF..." : label}
    </button>
  );
}

export default RphFormExportPdf;
```

---

### `src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx`

- **Role:** Imported By (Incoming) (via `@/features/dashboard/components/shared/rp/rph/form/RphForm`); Exports & Symbols (target imports `RphForm`, `RphFormProps`; references `RphForm`, `RphFormProps`); Path & Name References (mentions `RphForm`)
- **File Name:** `RphMainContainer.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\RphMainContainer.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx
// src/features/dashboard/components/shared/rp/rph/RphMainContainer.tsx
'use client';

import React from 'react';
import {
  RphForm,
  type RphFormProps,
} from '@/features/dashboard/components/shared/rp/rph/form/RphForm';

export interface RphMainContainerProps {
  className?: string | undefined;
  minggu?: RphFormProps['minggu'];
  data?: RphFormProps['data'];
  pdfOptions?: RphFormProps['pdfOptions'];
  onDelete?: RphFormProps['onDelete'];
  deleteDisabled?: RphFormProps['deleteDisabled'];
  downloadDisabled?: RphFormProps['downloadDisabled'];
}

export function RphMainContainer({
  className = '',
  minggu,
  data,
  pdfOptions,
  onDelete,
  deleteDisabled,
  downloadDisabled,
}: RphMainContainerProps) {
  return (
    <div
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope m-0 w-full min-w-0 p-0 font-normal sm:flex sm:min-w-full sm:justify-center ${className}`.trim()}
    >
      <RphForm
        {...(minggu !== undefined ? { minggu } : {})}
        {...(data !== undefined ? { data } : {})}
        {...(pdfOptions !== undefined ? { pdfOptions } : {})}
        {...(onDelete !== undefined ? { onDelete } : {})}
        {...(deleteDisabled !== undefined ? { deleteDisabled } : {})}
        {...(downloadDisabled !== undefined ? { downloadDisabled } : {})}
      />
    </div>
  );
}

export default RphMainContainer;
```

---

### `src/features/dashboard/components/shared/rp/RpMainContainer.tsx`

- **Role:** Imported By (Incoming) (via `@/features/dashboard/components/shared/rp/rph/form/RphForm`); Exports & Symbols (target imports `RphForm`, `RphFormProps`; references `RphForm`, `RphFormProps`); Path & Name References (mentions `RphForm`)
- **File Name:** `RpMainContainer.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\RpMainContainer.tsx`

```tsx
// src/features/dashboard/components/shared/rp/RpMainContainer.tsx
// src/features/dashboard/components/shared/rp/RpMainContainer.tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  RphForm,
  type RphFormProps,
} from '@/features/dashboard/components/shared/rp/rph/form/RphForm';
import { RphMainContainer } from '@/features/dashboard/components/shared/rp/rph/RphMainContainer';
import { RpmMainContainer } from '@/features/dashboard/components/shared/rp/rpm/RpmMainContainer';
import { RptMainContainer } from '@/features/dashboard/components/shared/rp/rpt/RptMainContainer';
import { DskpMainContainer } from '@/features/dashboard/components/shared/rp/dskp/DskpMainContainer';
import { ElementMainContainer } from '@/features/dashboard/components/shared/rp/element/ElementMainContainer';

export const RP_MAIN_MAINTAINER = 'RpMainContainer';

export type RpCategoryKey = 'harian' | 'mingguan' | 'tahunan' | 'dskp' | 'element';

export interface RpCategoryOption {
  key: RpCategoryKey;
  label: string;
}

export const RP_CATEGORY_OPTIONS: readonly RpCategoryOption[] = [
  { key: 'harian', label: 'Harian' },
  { key: 'mingguan', label: 'Mingguan' },
  { key: 'tahunan', label: 'Tahunan' },
  { key: 'dskp', label: 'DSKP' },
  { key: 'element', label: 'Element' },
] as const;

const FALLBACK_CATEGORY_OPTION: RpCategoryOption = {
  key: 'harian',
  label: 'Harian',
};

export interface RpMainContainerProps {
  className?: string | undefined;
  defaultCategory?: RpCategoryKey | undefined;
  category?: RpCategoryKey | undefined;
  onCategoryChange?: ((category: RpCategoryKey) => void) | undefined;
  minggu?: RphFormProps['minggu'];
  data?: RphFormProps['data'];
  pdfOptions?: RphFormProps['pdfOptions'];
  onDelete?: RphFormProps['onDelete'];
  deleteDisabled?: RphFormProps['deleteDisabled'];
  downloadDisabled?: RphFormProps['downloadDisabled'];
}

function renderResolvedComponent(
  Component: unknown,
  componentName: string,
  props?: Record<string, unknown>,
): React.ReactNode {
  if (typeof Component !== 'function' && typeof Component !== 'object') {
    return (
      <div
        role="alert"
        className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 font-normal text-amber-900"
      >
        Komponen <code className="font-mono font-normal">{componentName}</code>{' '}
        tidak ditemui atau gagal dimuatkan. Semak eksport bernama{' '}
        <code className="font-mono font-normal">{componentName}</code> dan import
        berkaitan.
      </div>
    );
  }

  const ValidComponent = Component as React.ComponentType<Record<string, unknown>>;
  return <ValidComponent {...(props ?? {})} />;
}

export function RpMainContainer({
  className = '',
  defaultCategory = 'harian',
  category,
  onCategoryChange,
  minggu,
  data,
  pdfOptions,
  onDelete,
  deleteDisabled,
  downloadDisabled,
}: RpMainContainerProps) {
  const [internalCategory, setInternalCategory] =
    useState<RpCategoryKey>(defaultCategory);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const activeCategory = category ?? internalCategory;
  const activeOption =
    RP_CATEGORY_OPTIONS.find((item) => item.key === activeCategory) ??
    RP_CATEGORY_OPTIONS[0] ??
    FALLBACK_CATEGORY_OPTION;

  const handleSelectCategory = (nextCategory: RpCategoryKey): void => {
    if (category === undefined) {
      setInternalCategory(nextCategory);
    }
    onCategoryChange?.(nextCategory);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    if (!isDropdownOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
      }
    };

    const handleMouseDown = (event: MouseEvent): void => {
      const target = event.target as Node | null;
      if (dropdownRef.current && target && !dropdownRef.current.contains(target)) {
        setIsDropdownOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleMouseDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, [isDropdownOpen]);

  const hasRphFormProps =
    minggu !== undefined ||
    data !== undefined ||
    pdfOptions !== undefined ||
    onDelete !== undefined ||
    deleteDisabled !== undefined ||
    downloadDisabled !== undefined;

  const renderBody = (): React.ReactNode => {
    switch (activeCategory) {
      case 'harian':
        if (hasRphFormProps) {
          return (
            <div className="flex min-w-full justify-center">
              {renderResolvedComponent(RphForm, 'RphForm', {
                ...(minggu !== undefined ? { minggu } : {}),
                ...(data !== undefined ? { data } : {}),
                ...(pdfOptions !== undefined ? { pdfOptions } : {}),
                ...(onDelete !== undefined ? { onDelete } : {}),
                ...(deleteDisabled !== undefined ? { deleteDisabled } : {}),
                ...(downloadDisabled !== undefined ? { downloadDisabled } : {}),
              })}
            </div>
          );
        }
        return renderResolvedComponent(RphMainContainer, 'RphMainContainer');
      case 'mingguan':
        return renderResolvedComponent(RpmMainContainer, 'RpmMainContainer');
      case 'tahunan':
        return renderResolvedComponent(RptMainContainer, 'RptMainContainer');
      case 'dskp':
        return renderResolvedComponent(DskpMainContainer, 'DskpMainContainer');
      case 'element':
        return renderResolvedComponent(
          ElementMainContainer,
          'ElementMainContainer',
        );
    }
  };

  return (
    <section
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card !ml-0 !mr-0 w-full overflow-x-auto !px-0 font-normal ${className}`.trim()}
    >
      <div className="mb-4 flex w-full flex-row flex-wrap items-center justify-center gap-2 px-[1.5rem] text-center">
        <h2 className="m-0 whitespace-nowrap text-center font-normal text-slate-900">
          Rancangan Pengajaran
        </h2>

        <div ref={dropdownRef} className="relative inline-flex justify-center">
          <button
            type="button"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            aria-expanded={isDropdownOpen}
            aria-haspopup="listbox"
            aria-label="Pilih jenis Rancangan Pengajaran"
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-1 font-normal text-slate-900 shadow-2xs transition hover:bg-slate-50"
          >
            <span>{activeOption.label}</span>
            <span
              aria-hidden="true"
              className={`text-slate-600 transition-transform duration-150 ${
                isDropdownOpen ? 'rotate-180' : ''
              }`}
            >
              ▼
            </span>
          </button>

          {isDropdownOpen && (
            <div
              role="listbox"
              aria-label="Senarai jenis Rancangan Pengajaran"
              className="absolute top-full left-1/2 z-30 mt-1.5 min-w-44 -translate-x-1/2 rounded-lg border border-slate-300 bg-white py-1 shadow-lg"
            >
              {RP_CATEGORY_OPTIONS.map((option) => {
                const isSelected = option.key === activeCategory;
                return (
                  <button
                    key={option.key}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectCategory(option.key)}
                    className={`flex w-full items-center justify-between px-3.5 py-2 text-left font-normal transition ${
                      isSelected
                        ? 'bg-slate-100 text-slate-900'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{option.label}</span>
                    {isSelected && (
                      <span aria-hidden="true" className="text-slate-900">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="min-w-full px-[1.5rem]">{renderBody()}</div>
    </section>
  );
}

export default RpMainContainer;
```

---

### `md/tree-2.md`

- **Role:** Exports & Symbols (references `RphForm`); Path & Name References (mentions `RphForm`)
- **File Name:** `tree-2.md`
- **Full Path:** `C:\Users\dxiau\sip-main\md\tree-2.md`

```markdown
<!-- md/tree-2.md -->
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
```

---

### `src/features/dashboard/components/shared/rp/rph/form/RphFormDelete.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- **File Name:** `RphFormDelete.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormDelete.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormDelete.tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormDelete.tsx
"use client";

import React from "react";

export interface RphFormDeleteProps {
  onDelete?: (() => void) | undefined;
  disabled?: boolean | undefined;
  label?: string | undefined;
  className?: string | undefined;
}

export function RphFormDelete({
  onDelete,
  disabled = false,
  label = "Padam",
  className = "",
}: RphFormDeleteProps) {
  return (
    <button
      type="button"
      onClick={onDelete}
      disabled={disabled}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope neu-button neu-button-danger font-normal ${className}`.trim()}
    >
      {label}
    </button>
  );
}

export default RphFormDelete;
```

---

### `src/features/dashboard/components/shared/rp/rph/form/RphFormExport.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/rp/rph/form`)
- **File Name:** `RphFormExport.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\rp\rph\form\RphFormExport.tsx`

```tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormExport.tsx
// src/features/dashboard/components/shared/rp/rph/form/RphFormExport.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { exportRphToDocx, type RphDocxData } from "./RphFormExportDocx";
import { exportRphToPdf, type RphPdfOptions } from "./RphFormExportPdf";

export interface RphFormExportProps {
  data?: RphDocxData | undefined;
  pdfOptions?: RphPdfOptions | undefined;
  disabled?: boolean | undefined;
  label?: string | undefined;
  dropDirection?: "up" | "down" | undefined;
  className?: string | undefined;
}

export function RphFormExport({
  data,
  pdfOptions,
  disabled = false,
  label = "Muat Turun",
  dropDirection = "down",
  className = "",
}: RphFormExportProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleMouseDown = (event: MouseEvent): void => {
      const target = event.target as Node | null;
      if (menuRef.current && target && !menuRef.current.contains(target)) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleMouseDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown);
    };
  }, [isOpen]);

  const handleToggle = (): void => {
    if (disabled) {
      return;
    }
    setIsOpen((prev) => !prev);
  };

  const handleDocxClick = (): void => {
    void exportRphToDocx(data);
    setIsOpen(false);
  };

  const handlePdfClick = (): void => {
    void exportRphToPdf({
      data: data ?? pdfOptions?.data,
      ...pdfOptions,
    });
    setIsOpen(false);
  };

  const mobilePositionClass =
    dropDirection === "up"
      ? "bottom-full right-0 mb-[0.375rem]"
      : "top-full right-0 mt-[0.375rem]";

  const desktopPositionClass =
    dropDirection === "up"
      ? "sm:bottom-full sm:left-0 sm:right-auto sm:mb-[0.375rem] sm:mt-0"
      : "sm:top-full sm:left-0 sm:right-auto sm:mt-[0.375rem] sm:mb-0";

  return (
    <div
      ref={menuRef}
      style={{ fontFamily: "var(--neu-font-family)" }}
      className={`uni-font-scope relative inline-flex min-w-0 flex-col font-normal ${className}`.trim()}
    >
      <button
        type="button"
        onClick={handleToggle}
        disabled={disabled}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="neu-button neu-button-primary w-full whitespace-nowrap rounded-[0.75rem] px-[0.95em] py-[0.55em] font-normal leading-none sm:rounded-[0.75rem] sm:px-[1.25em] sm:py-[0.65em]"
      >
        {label}
      </button>

      {isOpen && (
        <div
          role="menu"
          className={`absolute z-20 flex w-full min-w-[6rem] flex-col gap-[0.25rem] sm:w-full sm:min-w-0 sm:gap-[0.375rem] ${mobilePositionClass} ${desktopPositionClass}`}
        >
          <button
            type="button"
            role="menuitem"
            onClick={handleDocxClick}
            disabled={disabled}
            className="neu-button neu-button-secondary w-full rounded-[0.625rem] px-[0.8em] py-[0.45em] text-center font-normal leading-none sm:rounded-[0.625rem] sm:px-[1em] sm:py-[0.5em]"
          >
            .docx
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={handlePdfClick}
            disabled={disabled}
            className="neu-button neu-button-secondary w-full rounded-[0.625rem] px-[0.8em] py-[0.45em] text-center font-normal leading-none sm:rounded-[0.625rem] sm:px-[1em] sm:py-[0.5em]"
          >
            .pdf
          </button>
        </div>
      )}
    </div>
  );
}

export default RphFormExport;
```

---
```

---

### `md/tree-2.md`

- **Role:** Exports & Symbols (references `KelasCardRpmSection`); Path & Name References (mentions `KelasCardRpmSection`)
- **File Name:** `tree-2.md`
- **Full Path:** `C:\Users\dxiau\sip-main\md\tree-2.md`

```markdown
<!-- md/tree-2.md -->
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
```

---

### `src/features/dashboard/components/shared/kelas/CreateClassCard.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `CreateClassCard.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassCard.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/CreateClassCard.tsx
// src/features/dashboard/components/shared/kelas/CreateClassCard.tsx
'use client';

import React, { useMemo, useState } from 'react';
import { type KelasCardData, type KelasMuridEntry } from './KelasCard';
import { type JADUAL_HARI_LIST } from './JadualSubjek';
import {
  buildJadualSlotsFromSelection,
  buildOccupiedSlotMap,
  CREATE_CLASS_PERIOD_SLOTS,
  CreateClassJadual,
} from './CreateClassJadual';
import {
  type ColorToneSet,
  CreateClassColorPick,
  DEFAULT_GREEN_COLOR_INDEX,
  resolveColorToneSet,
} from './CreateClassColorPick';

export interface CreateClassCardProps {
  className?: string | undefined;
  existingKelas?: readonly KelasCardData[] | undefined;
  onCreateKelas: (newKelas: KelasCardData) => void;
  onCancel?: (() => void) | undefined;
}

const TAHUN_OPTIONS = [
  'Tahun 1',
  'Tahun 2',
  'Tahun 3',
  'Tahun 4',
  'Tahun 5',
  'Tahun 6',
] as const;

const SUBJECT_OPTIONS = [
  'Bahasa Melayu',
  'Bahasa Inggeris',
  'Matematik',
  'Sejarah',
  'Sains',
] as const;

const KUMPULAN_DEFAULT = 'Kumpulan 2';
const KUMPULAN_ALT = 'Kumpulan 1';

const FOOTER_MATCHED_BASE_BUTTON =
  '!h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.75em] !py-[0.45em] font-normal leading-none sm:!px-[1.25em] sm:!py-[0.65em]';

function getSubjectCode(subjek: string): string {
  switch (subjek) {
    case 'Bahasa Melayu':
      return 'BM';
    case 'Bahasa Inggeris':
      return 'BI';
    case 'Matematik':
      return 'MT';
    case 'Sejarah':
      return 'SJ';
    case 'Sains':
      return 'SN';
    default:
      return subjek.slice(0, 2).toUpperCase() || 'SUB';
  }
}

export function CreateClassCard({
  className = '',
  existingKelas = [],
  onCreateKelas,
  onCancel,
}: CreateClassCardProps) {
  const [tahun, setTahun] = useState<string>('');
  const [namaKelas, setNamaKelas] = useState<string>('');
  const [subjek, setSubjek] = useState<string>('');
  const [jumlahMurid, setJumlahMurid] = useState<string>('');
  const [kumpulan, setKumpulan] = useState<string>(KUMPULAN_DEFAULT);
  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(
    DEFAULT_GREEN_COLOR_INDEX,
  );
  const [customHex, setCustomHex] = useState<string>('#22c55e');
  const [isCustomColor, setIsCustomColor] = useState<boolean>(false);
  const [hasPickedColor, setHasPickedColor] = useState<boolean>(false);
  const [selectedPeriods, setSelectedPeriods] = useState<Record<string, boolean>>(
    {},
  );
  const [formError, setFormError] = useState<string>('');

  const occupiedSlotsByKey = useMemo(
    () => buildOccupiedSlotMap(existingKelas),
    [existingKelas],
  );

  const toneSet: ColorToneSet = useMemo(
    () => resolveColorToneSet(isCustomColor, customHex, selectedColorIndex),
    [isCustomColor, customHex, selectedColorIndex],
  );

  const subjectBadgeCode = useMemo(
    () => getSubjectCode(subjek),
    [subjek],
  );

  const handleToggleKumpulan = (): void => {
    setKumpulan((prev) =>
      prev === KUMPULAN_DEFAULT ? KUMPULAN_ALT : KUMPULAN_DEFAULT,
    );
    if (formError) {
      setFormError('');
    }
  };

  const handleTogglePeriod = (
    hari: (typeof JADUAL_HARI_LIST)[number],
    periodId: string,
  ): void => {
    const key = `${hari}__${periodId}`;
    const occupiedSlot = occupiedSlotsByKey[key];
    if (occupiedSlot) {
      setFormError(
        `Slot ${hari} (${periodId}) sudah digunakan oleh kelas ${occupiedSlot.namaKelas}.`,
      );
      return;
    }
    setSelectedPeriods((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    if (formError) {
      setFormError('');
    }
  };

  const handleToggleMergedSegment = (
    hari: (typeof JADUAL_HARI_LIST)[number],
    startIndex: number,
    endIndex: number,
  ): void => {
    setSelectedPeriods((prev) => {
      const next = { ...prev };
      for (let i = startIndex; i <= endIndex; i += 1) {
        const slot = CREATE_CLASS_PERIOD_SLOTS[i];
        if (slot) {
          next[`${hari}__${slot.id}`] = false;
        }
      }
      return next;
    });
    if (formError) {
      setFormError('');
    }
  };

  const resetForm = (): void => {
    setTahun('');
    setNamaKelas('');
    setSubjek('');
    setJumlahMurid('');
    setKumpulan(KUMPULAN_DEFAULT);
    setSelectedColorIndex(DEFAULT_GREEN_COLOR_INDEX);
    setCustomHex('#22c55e');
    setIsCustomColor(false);
    setHasPickedColor(false);
    setSelectedPeriods({});
    setFormError('');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (!tahun.trim()) {
      setFormError('Sila pilih Tahun.');
      return;
    }

    const trimmedNamaKelas = namaKelas.trim();
    if (!trimmedNamaKelas) {
      setFormError('Sila isi Nama Kelas.');
      return;
    }

    if (!subjek.trim()) {
      setFormError('Sila pilih Subjek.');
      return;
    }

    if (!hasPickedColor) {
      setFormError('Sila pilih Warna kelas pada palet.');
      return;
    }

    const parsedCount = Number.parseInt(jumlahMurid, 10);
    if (!Number.isFinite(parsedCount) || parsedCount < 1) {
      setFormError('Sila isi Jumlah Murid (sekurang-kurangnya 1).');
      return;
    }

    const hasClash = Object.entries(selectedPeriods).some(
      ([key, isPicked]) => isPicked && Boolean(occupiedSlotsByKey[key]),
    );
    if (hasClash) {
      setFormError(
        'Terdapat pertindihan masa dengan kelas sedia ada. Sila pilih slot kosong.',
      );
      return;
    }

    const resolvedKumpulan = kumpulan.trim() || KUMPULAN_DEFAULT;

    const jadualSlots = buildJadualSlotsFromSelection(
      selectedPeriods,
      subjek,
      resolvedKumpulan,
      occupiedSlotsByKey,
    );
    if (jadualSlots.length === 0) {
      setFormError('Sila pilih sekurang-kurangnya satu slot masa pada jadual.');
      return;
    }

    const studentCount = Math.min(parsedCount, 200);
    const muridList: KelasMuridEntry[] = Array.from(
      { length: studentCount },
      (_, idx) => ({
        id: `murid-${Date.now()}-${idx + 1}`,
        nama: `Murid ${idx + 1}`,
        tahapPenguasaan: resolvedKumpulan,
      }),
    );

    const newKelas: KelasCardData = {
      id: `kelas-${Date.now()}`,
      namaKelas: trimmedNamaKelas,
      tahun,
      subjek,
      jadual: jadualSlots,
      muridList,
      rpmList: [],
      theme: toneSet.cardTheme,
    };

    setFormError('');
    onCreateKelas(newKelas);
    resetForm();
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      style={{
        fontFamily: 'var(--neu-font-family)',
        backgroundColor: toneSet.cardLightHex,
      }}
      className={`uni-font-scope neu-card -ml-4 -mr-4 flex w-[calc(100%+2rem)] min-w-0 flex-col justify-between gap-2 overflow-visible rounded-[var(--neu-border-radius-md)] border border-slate-300 p-1.5 font-normal text-slate-900 sm:mx-0 sm:w-full sm:max-w-full sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <style>{`
        .no-spinner::-webkit-outer-spin-button,
        .no-spinner::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        .no-spinner {
          -moz-appearance: textfield;
        }
      `}</style>

      <div className="grid w-full min-w-0 grid-cols-[minmax(0,0.8fr)_minmax(0,1.15fr)_minmax(0,1.1fr)_auto_minmax(0,0.7fr)_minmax(0,1.05fr)] items-end gap-1 sm:grid-cols-[minmax(3.6rem,0.65fr)_minmax(5.5rem,1.25fr)_minmax(5.5rem,1.1fr)_auto_minmax(3.8rem,0.7fr)_minmax(4.8rem,0.9fr)] sm:gap-2">
        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Tahun*</span>
          <select
            value={tahun}
            onChange={(e) => {
              setTahun(e.target.value);
              if (formError) setFormError('');
            }}
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            <option value="">Pilih</option>
            {TAHUN_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">
            Nama Kelas*
          </span>
          <input
            type="text"
            value={namaKelas}
            onChange={(e) => {
              setNamaKelas(e.target.value);
              if (formError) setFormError('');
            }}
            placeholder="Bestari"
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-1 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2.5 sm:py-1.5"
          />
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Subjek*</span>
          <select
            value={subjek}
            onChange={(e) => {
              setSubjek(e.target.value);
              if (formError) setFormError('');
            }}
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            <option value="">Pilih</option>
            {SUBJECT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <CreateClassColorPick
          selectedColorIndex={selectedColorIndex}
          customHex={customHex}
          isCustomColor={isCustomColor}
          pickedExactHex={toneSet.pickedExactHex}
          onSelectPresetColor={(idx) => {
            setIsCustomColor(false);
            setSelectedColorIndex(idx);
            setHasPickedColor(true);
            if (formError) setFormError('');
          }}
          onSelectCustomColor={(hex) => {
            setCustomHex(hex);
            setIsCustomColor(true);
            setHasPickedColor(true);
            if (formError) setFormError('');
          }}
        />

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">
            Jumlah Murid*
          </span>
          <input
            type="number"
            min={1}
            max={200}
            value={jumlahMurid}
            onChange={(e) => {
              setJumlahMurid(e.target.value);
              if (formError) setFormError('');
            }}
            className="no-spinner h-7 w-full min-w-0 appearance-none rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 tabular-nums focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          />
        </label>

        <div className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Kumpulan</span>
          <button
            type="button"
            onClick={handleToggleKumpulan}
            aria-label="Tukar Kumpulan"
            className="h-7 w-full min-w-0 truncate rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white/90 px-0.5 py-0.5 text-center font-normal text-slate-900 hover:bg-white focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            {kumpulan}
          </button>
        </div>
      </div>

      <CreateClassJadual
        selectedPeriods={selectedPeriods}
        occupiedSlotsByKey={occupiedSlotsByKey}
        onTogglePeriod={handleTogglePeriod}
        onToggleMergedSegment={handleToggleMergedSegment}
        subjectBadgeCode={subjectBadgeCode}
        dayHeaderDarkHex={toneSet.dayHeaderDarkHex}
        emptyCellLightHex={toneSet.emptyCellLightHex}
        pickedExactHex={toneSet.pickedExactHex}
      />

      {formError ? (
        <p className="m-0 font-normal text-red-600">{formError}</p>
      ) : null}

      <div className="flex items-center justify-end gap-[0.75rem] pt-1 sm:gap-[1rem]">
        {onCancel ? (
          <button
            type="button"
            onClick={() => {
              resetForm();
              onCancel();
            }}
            className={`neu-button neu-button-secondary ${FOOTER_MATCHED_BASE_BUTTON}`}
          >
            Batal
          </button>
        ) : null}
        <button
          type="submit"
          className={`neu-button neu-button-primary ${FOOTER_MATCHED_BASE_BUTTON}`}
        >
          Simpan
        </button>
      </div>
    </form>
  );
}

export default CreateClassCard;
```

---

### `src/features/dashboard/components/shared/kelas/CreateClassColorPick.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `CreateClassColorPick.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassColorPick.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/CreateClassColorPick.tsx
// src/features/dashboard/components/shared/kelas/CreateClassColorPick.tsx
'use client';

import React, { useRef, useState } from 'react';
import {
  KELAS_CARD_THEMES,
  type KelasCardTheme,
} from './KelasCard';

export interface ColorToneSet {
  cardLightHex: string;
  emptyCellLightHex: string;
  dayHeaderDarkHex: string;
  pickedExactHex: string;
  cardTheme: KelasCardTheme;
}

export interface CreateClassColorPickProps {
  className?: string | undefined;
  selectedColorIndex: number;
  customHex: string;
  isCustomColor: boolean;
  pickedExactHex: string;
  onSelectPresetColor: (index: number) => void;
  onSelectCustomColor: (hex: string) => void;
}

export const PRESET_TONE_HEXES: readonly string[] = [
  '#3b82f6',
  '#22c55e',
  '#f59e0b',
  '#ec4899',
  '#8b5cf6',
  '#06b6d4',
] as const;

export const DEFAULT_GREEN_COLOR_INDEX = 1;

const RAINBOW_GRADIENT =
  'conic-gradient(from 0deg, #ef4444, #f59e0b, #eab308, #22c55e, #06b6d4, #3b82f6, #8b5cf6, #ec4899, #ef4444)';

function normalizeHex(hex: string): string {
  const clean = hex.trim().replace('#', '');
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return `#${clean.toLowerCase()}`;
  }
  return '#22c55e';
}

function parseRgb(hex: string): { r: number; g: number; b: number } {
  const clean = normalizeHex(hex).slice(1);
  return {
    r: Number.parseInt(clean.slice(0, 2), 16),
    g: Number.parseInt(clean.slice(2, 4), 16),
    b: Number.parseInt(clean.slice(4, 6), 16),
  };
}

function toHexChannel(val: number): string {
  return Math.round(Math.min(Math.max(val, 0), 255))
    .toString(16)
    .padStart(2, '0');
}

function mixHexWithWhite(hex: string, whiteRatio: number): string {
  const { r, g, b } = parseRgb(hex);
  const clamped = Math.min(Math.max(whiteRatio, 0), 1);
  return `#${toHexChannel(r + (255 - r) * clamped)}${toHexChannel(g + (255 - g) * clamped)}${toHexChannel(b + (255 - b) * clamped)}`;
}

function mixHexWithBlack(hex: string, blackRatio: number): string {
  const { r, g, b } = parseRgb(hex);
  const clamped = Math.min(Math.max(blackRatio, 0), 1);
  return `#${toHexChannel(r * (1 - clamped))}${toHexChannel(g * (1 - clamped))}${toHexChannel(b * (1 - clamped))}`;
}

export function buildColorToneSet(
  rawHex: string,
  fallbackTheme?: KelasCardTheme,
): ColorToneSet {
  const pickedExactHex = normalizeHex(rawHex);
  const cardLightHex = mixHexWithWhite(pickedExactHex, 0.9);
  const emptyCellLightHex = mixHexWithWhite(pickedExactHex, 0.94);
  const dayHeaderDarkHex = mixHexWithBlack(pickedExactHex, 0.28);

  return {
    cardLightHex,
    emptyCellLightHex,
    dayHeaderDarkHex,
    pickedExactHex,
    cardTheme: {
      surfaceHex: cardLightHex,
      headerHex: pickedExactHex,
      badgeClass:
        fallbackTheme?.badgeClass ?? 'border-slate-300 bg-white/85 text-slate-900',
    },
  };
}

export function resolveColorToneSet(
  isCustomColor: boolean,
  customHex: string,
  selectedColorIndex: number,
): ColorToneSet {
  if (isCustomColor) {
    return buildColorToneSet(customHex);
  }
  const safeIdx = Math.abs(selectedColorIndex) % PRESET_TONE_HEXES.length;
  const presetHex =
    PRESET_TONE_HEXES[safeIdx] ??
    PRESET_TONE_HEXES[DEFAULT_GREEN_COLOR_INDEX]!;
  const fallbackTheme =
    KELAS_CARD_THEMES[safeIdx % KELAS_CARD_THEMES.length] ??
    KELAS_CARD_THEMES[DEFAULT_GREEN_COLOR_INDEX]!;
  return buildColorToneSet(presetHex, fallbackTheme);
}

export function CreateClassColorPick({
  className = '',
  selectedColorIndex,
  customHex,
  isCustomColor,
  pickedExactHex,
  onSelectPresetColor,
  onSelectCustomColor,
}: CreateClassColorPickProps) {
  const [isPaletteOpen, setIsPaletteOpen] = useState<boolean>(false);
  const customColorInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className={`relative flex shrink-0 flex-col ${className}`.trim()}>
      <div className="flex h-7 items-center rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white/90 px-1 sm:h-[34px] sm:px-2">
        <button
          type="button"
          onClick={() => setIsPaletteOpen((prev) => !prev)}
          aria-expanded={isPaletteOpen}
          aria-label="Pilih warna kelas"
          style={
            isCustomColor
              ? {
                  backgroundImage: RAINBOW_GRADIENT,
                  borderColor: '#0f172a',
                }
              : {
                  backgroundColor: pickedExactHex,
                  borderColor: '#0f172a',
                }
          }
          className="h-3.5 w-3.5 shrink-0 cursor-pointer rounded-full border border-slate-700 sm:h-4 sm:w-4"
        />
      </div>

      {isPaletteOpen ? (
        <div
          role="radiogroup"
          aria-label="Pilihan warna kelas"
          className="absolute top-full right-0 z-20 mt-1 flex w-max items-center gap-1.5 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white p-1.5 shadow-md"
        >
          {PRESET_TONE_HEXES.map((presetHex, idx) => {
            const isSelected = !isCustomColor && idx === selectedColorIndex;
            return (
              <button
                key={presetHex}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`Warna ${idx + 1}`}
                onClick={() => {
                  onSelectPresetColor(idx);
                  setIsPaletteOpen(false);
                }}
                style={{
                  backgroundColor: presetHex,
                  borderColor: isSelected ? '#0f172a' : '#94a3b8',
                }}
                className={`h-4 w-4 shrink-0 cursor-pointer rounded-full border transition-transform ${
                  isSelected
                    ? 'scale-110 ring-1 ring-slate-900/30'
                    : 'opacity-85 hover:opacity-100'
                }`}
              />
            );
          })}

          <button
            type="button"
            role="radio"
            aria-checked={isCustomColor}
            aria-label="Warna kustom pelangi"
            onClick={() => {
              onSelectCustomColor(customHex);
              customColorInputRef.current?.click();
            }}
            style={{
              backgroundImage: RAINBOW_GRADIENT,
              borderColor: isCustomColor ? '#0f172a' : '#94a3b8',
            }}
            className={`h-4 w-4 shrink-0 cursor-pointer rounded-full border transition-transform ${
              isCustomColor
                ? 'scale-110 ring-1 ring-slate-900/30'
                : 'opacity-90 hover:opacity-100'
            }`}
          />

          <input
            ref={customColorInputRef}
            type="color"
            value={customHex}
            aria-label="Pilih warna kustom"
            onChange={(e) => {
              onSelectCustomColor(e.target.value);
            }}
            className="sr-only"
          />
        </div>
      ) : null}
    </div>
  );
}

export default CreateClassColorPick;
```

---

### `src/features/dashboard/components/shared/kelas/CreateClassJadual.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `CreateClassJadual.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\CreateClassJadual.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/CreateClassJadual.tsx
// src/features/dashboard/components/shared/kelas/CreateClassJadual.tsx
'use client';

import React from 'react';
import {
  formatSubjekShort,
  JADUAL_HARI_LIST,
  type JadualSubjekSlot,
} from './JadualSubjek';
import {
  KELAS_CARD_THEMES,
  type KelasCardTheme,
} from './KelasCard';

export interface OccupiedSlotInfo {
  kelasId: string;
  namaKelas: string;
  tahunLabel: string;
  subjek: string;
  masa: string;
  colorHex: string;
  surfaceHex: string;
}

export interface CreateClassJadualProps {
  className?: string | undefined;
  selectedPeriods: Record<string, boolean>;
  occupiedSlotsByKey?: Record<string, OccupiedSlotInfo> | undefined;
  onTogglePeriod: (
    hari: (typeof JADUAL_HARI_LIST)[number],
    periodId: string,
  ) => void;
  onToggleMergedSegment: (
    hari: (typeof JADUAL_HARI_LIST)[number],
    startIndex: number,
    endIndex: number,
  ) => void;
  subjectBadgeCode: string;
  dayHeaderDarkHex: string;
  emptyCellLightHex: string;
  pickedExactHex: string;
}

interface PeriodSlotDef {
  id: string;
  startLabel: string;
  endLabel: string;
  formattedRange: string;
}

export interface MergedPeriodSegment {
  key: string;
  startIndex: number;
  endIndex: number;
  span: number;
  startLabel: string;
  endLabel: string;
  formattedMasa: string;
}

interface OccupiedMergedSegment {
  key: string;
  startIndex: number;
  endIndex: number;
  span: number;
  info: OccupiedSlotInfo;
}

export const CREATE_CLASS_PERIOD_SLOTS: readonly PeriodSlotDef[] = [
  { id: '0730-0800', startLabel: '0730', endLabel: '0800', formattedRange: '07:30 - 08:00' },
  { id: '0800-0830', startLabel: '0800', endLabel: '0830', formattedRange: '08:00 - 08:30' },
  { id: '0830-0900', startLabel: '0830', endLabel: '0900', formattedRange: '08:30 - 09:00' },
  { id: '0900-0930', startLabel: '0900', endLabel: '0930', formattedRange: '09:00 - 09:30' },
  { id: '0930-1000', startLabel: '0930', endLabel: '1000', formattedRange: '09:30 - 10:00' },
  { id: '1000-1030', startLabel: '1000', endLabel: '1030', formattedRange: '10:00 - 10:30' },
  { id: '1030-1100', startLabel: '1030', endLabel: '1100', formattedRange: '10:30 - 11:00' },
  { id: '1100-1130', startLabel: '1100', endLabel: '1130', formattedRange: '11:00 - 11:30' },
  { id: '1130-1200', startLabel: '1130', endLabel: '1200', formattedRange: '11:30 - 12:00' },
  { id: '1200-1230', startLabel: '1200', endLabel: '1230', formattedRange: '12:00 - 12:30' },
  { id: '1230-1300', startLabel: '1230', endLabel: '1300', formattedRange: '12:30 - 13:00' },
  { id: '1300-1330', startLabel: '1300', endLabel: '1330', formattedRange: '13:00 - 13:30' },
] as const;

function compactTime(value: string): string {
  return value.replace(/\s+/g, '').replace(/[–—]/g, '-').replace(/:/g, '');
}

function parseMinutes(hhmm: string): number | null {
  const padded = hhmm.padStart(4, '0');
  if (!/^\d{4}$/.test(padded)) {
    return null;
  }
  const h = Number.parseInt(padded.slice(0, 2), 10);
  const m = Number.parseInt(padded.slice(2, 4), 10);
  if (Number.isNaN(h) || Number.isNaN(m)) {
    return null;
  }
  return h * 60 + m;
}

function formatTahunShort(tahun: string | number): string {
  const raw = String(tahun).trim();
  if (!raw) {
    return '';
  }
  const match = raw.match(/\d+/);
  return match ? match[0] : raw;
}

function splitClassNameLines(namaKelas: string): string[] {
  const words = namaKelas.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) {
    return words;
  }
  const [firstWord, ...restWords] = words;
  return [firstWord!, restWords.join(' ')];
}

export function buildOccupiedSlotMap(
  classes: readonly {
    id: string;
    namaKelas: string;
    tahun?: string | number | undefined;
    subjek: string;
    jadual?: readonly JadualSubjekSlot[] | undefined;
    theme?: KelasCardTheme | undefined;
  }[],
): Record<string, OccupiedSlotInfo> {
  const occupied: Record<string, OccupiedSlotInfo> = {};

  classes.forEach((kelas, classIdx) => {
    const fallbackTheme =
      KELAS_CARD_THEMES[classIdx % KELAS_CARD_THEMES.length] ??
      KELAS_CARD_THEMES[0]!;
    const colorHex = kelas.theme?.headerHex || fallbackTheme.headerHex;
    const surfaceHex = kelas.theme?.surfaceHex || fallbackTheme.surfaceHex;
    const tahunLabel = formatTahunShort(kelas.tahun ?? '');

    for (const slot of kelas.jadual ?? []) {
      const matchingHari = JADUAL_HARI_LIST.find(
        (h) => h.toLowerCase() === slot.hari.trim().toLowerCase(),
      );
      if (!matchingHari) {
        continue;
      }

      const normalizedMasa = compactTime(slot.masa);
      const [rawStart, rawEnd] = normalizedMasa.split('-');
      const slotStart = rawStart ? parseMinutes(rawStart) : null;
      const slotEnd = rawEnd ? parseMinutes(rawEnd) : null;

      for (const period of CREATE_CLASS_PERIOD_SLOTS) {
        const [pStartStr, pEndStr] = period.id.split('-');
        const pStart = pStartStr ? parseMinutes(pStartStr) : null;
        const pEnd = pEndStr ? parseMinutes(pEndStr) : null;

        const isMatch =
          normalizedMasa === period.id ||
          (slotStart !== null &&
            slotEnd !== null &&
            pStart !== null &&
            pEnd !== null &&
            slotStart <= pStart &&
            slotEnd >= pEnd);

        if (isMatch) {
          occupied[`${matchingHari}__${period.id}`] = {
            kelasId: kelas.id,
            namaKelas: kelas.namaKelas,
            tahunLabel,
            subjek: slot.subjek || kelas.subjek,
            masa: slot.masa,
            colorHex,
            surfaceHex,
          };
        }
      }
    }
  });

  return occupied;
}

export function buildOccupiedMergedSegments(
  hari: (typeof JADUAL_HARI_LIST)[number],
  occupiedMap: Record<string, OccupiedSlotInfo>,
): OccupiedMergedSegment[] {
  const segments: OccupiedMergedSegment[] = [];
  let runStartIndex: number | null = null;
  let runEndIndex: number | null = null;
  let activeInfo: OccupiedSlotInfo | null = null;

  const flushRun = () => {
    if (runStartIndex === null || runEndIndex === null || !activeInfo) {
      return;
    }
    const startSlot = CREATE_CLASS_PERIOD_SLOTS[runStartIndex]!;
    const endSlot = CREATE_CLASS_PERIOD_SLOTS[runEndIndex]!;
    segments.push({
      key: `occ__${hari}__${startSlot.id}__${endSlot.id}`,
      startIndex: runStartIndex,
      endIndex: runEndIndex,
      span: runEndIndex - runStartIndex + 1,
      info: activeInfo,
    });
    runStartIndex = null;
    runEndIndex = null;
    activeInfo = null;
  };

  CREATE_CLASS_PERIOD_SLOTS.forEach((slot, idx) => {
    const info = occupiedMap[`${hari}__${slot.id}`] ?? null;
    if (
      info &&
      activeInfo &&
      info.kelasId === activeInfo.kelasId &&
      runEndIndex === idx - 1
    ) {
      runEndIndex = idx;
    } else {
      flushRun();
      if (info) {
        runStartIndex = idx;
        runEndIndex = idx;
        activeInfo = info;
      }
    }
  });

  flushRun();
  return segments;
}

export function buildDayMergedSegments(
  hari: (typeof JADUAL_HARI_LIST)[number],
  selectedMap: Record<string, boolean>,
  occupiedMap: Record<string, OccupiedSlotInfo> = {},
): MergedPeriodSegment[] {
  const segments: MergedPeriodSegment[] = [];
  let runStartIndex: number | null = null;
  let runEndIndex: number | null = null;

  const flushRun = () => {
    if (runStartIndex === null || runEndIndex === null) {
      return;
    }
    const startSlot = CREATE_CLASS_PERIOD_SLOTS[runStartIndex]!;
    const endSlot = CREATE_CLASS_PERIOD_SLOTS[runEndIndex]!;
    const startFormatted = `${startSlot.startLabel.slice(0, 2)}:${startSlot.startLabel.slice(2)}`;
    const endFormatted = `${endSlot.endLabel.slice(0, 2)}:${endSlot.endLabel.slice(2)}`;

    segments.push({
      key: `${hari}__${startSlot.id}__${endSlot.id}`,
      startIndex: runStartIndex,
      endIndex: runEndIndex,
      span: runEndIndex - runStartIndex + 1,
      startLabel: startSlot.startLabel,
      endLabel: endSlot.endLabel,
      formattedMasa: `${startFormatted} - ${endFormatted}`,
    });

    runStartIndex = null;
    runEndIndex = null;
  };

  CREATE_CLASS_PERIOD_SLOTS.forEach((slot, idx) => {
    const key = `${hari}__${slot.id}`;
    const isSelected = Boolean(selectedMap[key]) && !occupiedMap[key];
    if (isSelected) {
      if (runStartIndex === null) {
        runStartIndex = idx;
      }
      runEndIndex = idx;
    } else if (runStartIndex !== null) {
      flushRun();
    }
  });

  if (runStartIndex !== null) {
    flushRun();
  }

  return segments;
}

export function buildJadualSlotsFromSelection(
  selectedMap: Record<string, boolean>,
  subjek: string,
  kumpulan: string,
  occupiedMap: Record<string, OccupiedSlotInfo> = {},
): JadualSubjekSlot[] {
  const slots: JadualSubjekSlot[] = [];

  for (const hari of JADUAL_HARI_LIST) {
    const mergedSegments = buildDayMergedSegments(
      hari,
      selectedMap,
      occupiedMap,
    );
    mergedSegments.forEach((seg, segIdx) => {
      slots.push({
        id: `slot-${hari.toLowerCase()}-${segIdx}-${Date.now()}`,
        hari,
        masa: seg.formattedMasa,
        subjek,
        ...(kumpulan ? { catatan: kumpulan } : {}),
      });
    });
  }

  return slots;
}

export function CreateClassJadual({
  className = '',
  selectedPeriods,
  occupiedSlotsByKey = {},
  onTogglePeriod,
  onToggleMergedSegment,
  subjectBadgeCode,
  dayHeaderDarkHex,
  emptyCellLightHex,
  pickedExactHex,
}: CreateClassJadualProps) {
  return (
    <div
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope w-full min-w-0 overflow-hidden rounded-[var(--neu-border-radius-md)] border border-slate-300 bg-white font-normal ${className}`.trim()}
    >
      <table
        aria-label="Jadual Slot Kelas Baru"
        className="max-sm:uni-font-tiny w-full table-fixed border-collapse bg-white text-center font-normal leading-tight text-slate-900"
      >
        <colgroup>
          <col className="w-12 sm:w-14" />
          {CREATE_CLASS_PERIOD_SLOTS.map((slot) => (
            <col key={slot.id} />
          ))}
        </colgroup>
        <thead>
          <tr
            style={{ backgroundColor: dayHeaderDarkHex }}
            className="text-white"
          >
            <th className="max-sm:h-8 max-sm:py-0.5 whitespace-nowrap border border-slate-300 px-0.5 py-1 font-normal leading-tight sm:px-0.5 sm:py-1.5">
              <span className="block">Hari/</span>
              <span className="block">Masa</span>
            </th>
            {CREATE_CLASS_PERIOD_SLOTS.map((slot) => (
              <th
                key={slot.id}
                className="max-sm:h-8 max-sm:py-0.5 break-words border border-slate-300 px-0.5 py-1 font-normal leading-tight tabular-nums sm:py-1.5"
              >
                <div>{slot.startLabel}</div>
                <div>{slot.endLabel}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {JADUAL_HARI_LIST.map((hari) => {
            const mergedSegments = buildDayMergedSegments(
              hari,
              selectedPeriods,
              occupiedSlotsByKey,
            );
            const occupiedSegments = buildOccupiedMergedSegments(
              hari,
              occupiedSlotsByKey,
            );
            const cells: React.ReactNode[] = [];
            let cursor = 0;

            while (cursor < CREATE_CLASS_PERIOD_SLOTS.length) {
              const matchingSelected = mergedSegments.find(
                (seg) => seg.startIndex === cursor,
              );
              const matchingOccupied = occupiedSegments.find(
                (seg) => seg.startIndex === cursor,
              );

              if (matchingOccupied) {
                const shortCode =
                  formatSubjekShort(matchingOccupied.info.subjek) || 'TERISI';
                const classNameLines = splitClassNameLines(
                  matchingOccupied.info.namaKelas,
                );
                cells.push(
                  <td
                    key={matchingOccupied.key}
                    colSpan={matchingOccupied.span}
                    aria-disabled="true"
                    title={`Slot telah diambil oleh ${matchingOccupied.info.namaKelas}${
                      matchingOccupied.info.tahunLabel
                        ? ` (Tahun ${matchingOccupied.info.tahunLabel})`
                        : ''
                    } · ${matchingOccupied.info.subjek} · ${matchingOccupied.info.masa}`}
                    style={{ backgroundColor: matchingOccupied.info.colorHex }}
                    className="max-sm:h-11 min-w-0 cursor-not-allowed select-none break-words border border-slate-300 p-0 text-center align-middle text-slate-950 sm:h-16 sm:p-0.5"
                  >
                    <div className="flex h-full w-full flex-col items-center justify-center overflow-hidden text-center leading-[1.15]">
                      <span className="max-w-full truncate font-normal">
                        {shortCode}
                      </span>
                      {matchingOccupied.info.tahunLabel ? (
                        <span className="max-sm:uni-font-tiny mt-0.5 max-w-full truncate font-normal tabular-nums text-slate-900 sm:text-[0.6rem]">
                          {matchingOccupied.info.tahunLabel}
                        </span>
                      ) : null}
                      {classNameLines.map((line, lineIdx) => (
                        <span
                          key={`${matchingOccupied.key}-line-${lineIdx}`}
                          className="max-sm:uni-font-tiny mt-0.5 max-w-full truncate font-normal text-slate-900/90 sm:text-[0.6rem]"
                        >
                          {line}
                        </span>
                      ))}
                    </div>
                  </td>,
                );
                cursor = matchingOccupied.endIndex + 1;
              } else if (matchingSelected) {
                cells.push(
                  <td
                    key={matchingSelected.key}
                    colSpan={matchingSelected.span}
                    onClick={() =>
                      onToggleMergedSegment(
                        hari,
                        matchingSelected.startIndex,
                        matchingSelected.endIndex,
                      )
                    }
                    role="button"
                    tabIndex={0}
                    aria-pressed={true}
                    aria-label={`${hari} ${matchingSelected.startLabel}-${matchingSelected.endLabel}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onToggleMergedSegment(
                          hari,
                          matchingSelected.startIndex,
                          matchingSelected.endIndex,
                        );
                      }
                    }}
                    style={{ backgroundColor: pickedExactHex }}
                    className="max-sm:h-11 min-w-0 cursor-pointer break-words border border-slate-300 p-0 text-center align-middle hover:brightness-95 focus:outline-none sm:h-16 sm:p-0.5"
                  >
                    <div className="flex h-full w-full items-center justify-center text-center leading-tight text-slate-950">
                      <span className="font-normal">{subjectBadgeCode}</span>
                    </div>
                  </td>,
                );
                cursor = matchingSelected.endIndex + 1;
              } else {
                const slot = CREATE_CLASS_PERIOD_SLOTS[cursor]!;
                const cellKey = `${hari}__${slot.id}`;
                cells.push(
                  <td
                    key={cellKey}
                    onClick={() => onTogglePeriod(hari, slot.id)}
                    role="button"
                    tabIndex={0}
                    aria-pressed={false}
                    aria-label={`${hari} ${slot.startLabel}-${slot.endLabel}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onTogglePeriod(hari, slot.id);
                      }
                    }}
                    style={{ backgroundColor: emptyCellLightHex }}
                    className="max-sm:h-11 min-w-0 cursor-pointer break-words border border-slate-300 p-0 text-center align-middle hover:brightness-95 focus:outline-none sm:h-16 sm:p-0.5"
                  >
                    <div className="h-full w-full" />
                  </td>,
                );
                cursor += 1;
              }
            }

            return (
              <tr key={hari}>
                <td
                  style={{ backgroundColor: dayHeaderDarkHex }}
                  className="max-sm:h-11 max-sm:py-0.5 whitespace-nowrap border border-slate-300 px-1 py-2 text-left font-normal leading-tight text-white sm:h-16 sm:px-1.5 sm:py-2.5"
                >
                  {hari}
                </td>
                {cells}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default CreateClassJadual;
```

---

### `src/features/dashboard/components/shared/kelas/JadualSubjek.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `JadualSubjek.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\JadualSubjek.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/JadualSubjek.tsx
// src/features/dashboard/components/shared/kelas/JadualSubjek.tsx
'use client';

import React, { useMemo } from 'react';

export interface JadualSubjekSlot {
  id: string;
  hari: string;
  masa: string;
  subjek: string;
  catatan?: string | undefined;
}

export interface JadualSubjekProps {
  className?: string | undefined;
  slots?: readonly JadualSubjekSlot[] | undefined;
  timeBlocks?: readonly string[] | undefined;
  headerBgColor?: string | undefined;
  slotBgColor?: string | undefined;
  emptySlotBgColor?: string | undefined;
  emptyText?: string | undefined;
}

export const JADUAL_HARI_LIST = [
  'Ahad',
  'Isnin',
  'Selasa',
  'Rabu',
  'Khamis',
] as const;

/**
 * 30-minute school timetable blocks from 0730-0800 up to 1300-1330 (0130).
 */
export const DEFAULT_30MIN_TIME_BLOCKS = [
  '0730-0800',
  '0800-0830',
  '0830-0900',
  '0900-0930',
  '0930-1000',
  '1000-1030',
  '1030-1100',
  '1100-1130',
  '1130-1200',
  '1200-1230',
  '1230-1300',
  '1300-1330',
] as const;

const SUBJEK_SHORT_MAP: Record<string, string> = {
  'bahasa melayu': 'BM',
  bm: 'BM',
  'bahasa inggeris': 'BI',
  bi: 'BI',
  matematik: 'MAT',
  mat: 'MAT',
  sejarah: 'SEJ',
  sej: 'SEJ',
  sains: 'SN',
  sn: 'SN',
};

export function formatSubjekShort(subjek: string): string {
  const trimmed = subjek.trim();
  if (!trimmed) {
    return '';
  }
  const mapped = SUBJEK_SHORT_MAP[trimmed.toLowerCase()];
  return mapped ?? trimmed;
}

function normalizeTimeRange(value: string): string {
  const cleaned = value
    .replace(/\s+/g, '')
    .replace(/[–—]/g, '-')
    .replace(/:/g, '');

  const match = cleaned.match(/^(\d{3,4})-(\d{3,4})$/);
  if (!match) {
    return cleaned;
  }

  const start = match[1]!.padStart(4, '0');
  const end = match[2]!.padStart(4, '0');
  return `${start}-${end}`;
}

function splitTimeBlock(block: string): [string, string] {
  const normalized = normalizeTimeRange(block);
  const parts = normalized.split('-');
  if (parts.length === 2 && parts[0] && parts[1]) {
    return [parts[0], parts[1]];
  }
  return [block, ''];
}

function parseStartMinutes(block: string): number | null {
  const normalized = normalizeTimeRange(block);
  const startPart = normalized.split('-')[0];
  if (!startPart || !/^\d{4}$/.test(startPart)) {
    return null;
  }

  const hours = Number.parseInt(startPart.slice(0, 2), 10);
  const minutes = Number.parseInt(startPart.slice(2, 4), 10);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return null;
  }

  return hours * 60 + minutes;
}

function parseEndMinutes(block: string): number | null {
  const normalized = normalizeTimeRange(block);
  const endPart = normalized.split('-')[1];
  if (!endPart || !/^\d{4}$/.test(endPart)) {
    return null;
  }

  const hours = Number.parseInt(endPart.slice(0, 2), 10);
  const minutes = Number.parseInt(endPart.slice(2, 4), 10);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return null;
  }

  return hours * 60 + minutes;
}

function slotMatchesBlock(slotMasa: string, block: string): boolean {
  const normalizedSlot = normalizeTimeRange(slotMasa);
  const normalizedBlock = normalizeTimeRange(block);

  if (normalizedSlot === normalizedBlock) {
    return true;
  }

  const blockStart = parseStartMinutes(normalizedBlock);
  const blockEnd = parseEndMinutes(normalizedBlock);
  const slotStart = parseStartMinutes(normalizedSlot);
  const slotEnd = parseEndMinutes(normalizedSlot);

  if (
    blockStart !== null &&
    blockEnd !== null &&
    slotStart !== null &&
    slotEnd !== null
  ) {
    return slotStart <= blockStart && slotEnd >= blockEnd;
  }

  return false;
}

interface RawBlockCell {
  block: string;
  matchedSlots: JadualSubjekSlot[];
  mergeKey: string;
}

interface MergedBlockCell {
  key: string;
  colSpan: number;
  matchedSlots: JadualSubjekSlot[];
}

function buildMergeKey(matchedSlots: readonly JadualSubjekSlot[]): string {
  if (matchedSlots.length === 0) {
    return '';
  }
  return matchedSlots
    .map((slot) => {
      const shortCode = formatSubjekShort(slot.subjek).toLowerCase();
      return shortCode || slot.subjek.trim().toLowerCase();
    })
    .filter(Boolean)
    .sort()
    .join('|');
}

function mergeAdjacentCells(cells: readonly RawBlockCell[]): MergedBlockCell[] {
  const merged: MergedBlockCell[] = [];
  let i = 0;

  while (i < cells.length) {
    const current = cells[i]!;
    if (current.matchedSlots.length === 0) {
      merged.push({
        key: current.block,
        colSpan: 1,
        matchedSlots: [],
      });
      i += 1;
      continue;
    }

    let span = 1;
    while (
      i + span < cells.length &&
      cells[i + span]!.matchedSlots.length > 0 &&
      cells[i + span]!.mergeKey === current.mergeKey
    ) {
      span += 1;
    }

    const dedupedSlots: JadualSubjekSlot[] = [];
    const seenKeys = new Set<string>();
    for (let offset = 0; offset < span; offset += 1) {
      for (const slot of cells[i + offset]!.matchedSlots) {
        const key = `${formatSubjekShort(slot.subjek).toLowerCase()}::${slot.catatan ?? ''}`;
        if (!seenKeys.has(key)) {
          seenKeys.add(key);
          dedupedSlots.push(slot);
        }
      }
    }

    merged.push({
      key: `${current.block}-span-${span}`,
      colSpan: span,
      matchedSlots: dedupedSlots.length > 0 ? dedupedSlots : current.matchedSlots,
    });

    i += span;
  }

  return merged;
}

export function JadualSubjek({
  className = '',
  slots = [],
  timeBlocks = DEFAULT_30MIN_TIME_BLOCKS,
  headerBgColor = '#f1f5f9',
  slotBgColor,
  emptySlotBgColor = '#ffffff',
}: JadualSubjekProps) {
  const blocks = useMemo(
    () => (timeBlocks.length > 0 ? timeBlocks : DEFAULT_30MIN_TIME_BLOCKS),
    [timeBlocks],
  );

  const activeSlotBg = slotBgColor ?? headerBgColor;

  return (
    <div
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope w-full min-w-0 overflow-hidden rounded-[var(--neu-border-radius-md)] border border-slate-300 bg-white font-normal ${className}`.trim()}
    >
      <table
        aria-label="Jadual Subjek Kelas"
        className="max-sm:uni-font-tiny w-full table-fixed border-collapse bg-white text-center font-normal leading-tight text-slate-900"
      >
        <colgroup>
          <col className="w-12 sm:w-14" />
          {blocks.map((block) => (
            <col key={block} />
          ))}
        </colgroup>
        <thead>
          <tr style={{ backgroundColor: headerBgColor }}>
            <th className="max-sm:h-8 max-sm:py-0.5 whitespace-nowrap border border-slate-300 px-0.5 py-1 font-normal leading-tight sm:px-0.5 sm:py-1.5">
              <span className="block">Hari/</span>
              <span className="block">Masa</span>
            </th>
            {blocks.map((block) => {
              const [startTime, endTime] = splitTimeBlock(block);
              return (
                <th
                  key={block}
                  className="max-sm:h-8 max-sm:py-0.5 break-words border border-slate-300 px-0.5 py-1 font-normal leading-tight tabular-nums sm:py-1.5"
                >
                  <span className="block">{startTime}</span>
                  {endTime ? <span className="block">{endTime}</span> : null}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {JADUAL_HARI_LIST.map((hari) => {
            const daySlots = slots.filter(
              (slot) => slot.hari.trim().toLowerCase() === hari.toLowerCase(),
            );

            const rawCells: RawBlockCell[] = blocks.map((block) => {
              const matchedSlots = daySlots.filter((slot) =>
                slotMatchesBlock(slot.masa, block),
              );
              return {
                block,
                matchedSlots,
                mergeKey: buildMergeKey(matchedSlots),
              };
            });

            const mergedCells = mergeAdjacentCells(rawCells);

            return (
              <tr key={hari}>
                <td
                  style={{ backgroundColor: emptySlotBgColor }}
                  className="max-sm:h-11 max-sm:py-0.5 whitespace-nowrap border border-slate-300 px-1 py-2 text-left font-normal leading-tight text-slate-900 sm:h-16 sm:px-1.5 sm:py-2.5"
                >
                  {hari}
                </td>
                {mergedCells.map((cell) => {
                  const hasMatchedSlot = cell.matchedSlots.length > 0;

                  return (
                    <td
                      key={`${hari}-${cell.key}`}
                      colSpan={cell.colSpan}
                      style={{
                        backgroundColor: hasMatchedSlot
                          ? activeSlotBg
                          : emptySlotBgColor,
                      }}
                      className="max-sm:h-11 min-w-0 break-words border border-slate-300 p-0 text-center align-middle sm:h-16 sm:p-0.5"
                    >
                      {hasMatchedSlot ? (
                        <div className="flex h-full w-full min-w-0 flex-col items-center justify-center gap-0.5 px-0.5 py-0.5">
                          {cell.matchedSlots.map((slot) => {
                            const shortSubjek = formatSubjekShort(slot.subjek);
                            const tooltipText = slot.catatan
                              ? `${slot.subjek} (${shortSubjek}) — ${slot.catatan}`
                              : `${slot.subjek} (${shortSubjek})`;

                            return (
                              <div
                                key={slot.id}
                                title={tooltipText}
                                className="w-full min-w-0 text-center leading-tight text-slate-950"
                              >
                                <div className="truncate font-normal">
                                  {shortSubjek}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : null}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default JadualSubjek;
```

---

### `src/features/dashboard/components/shared/kelas/KelasCardEdit.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `KelasCardEdit.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardEdit.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/KelasCardEdit.tsx
// src/features/dashboard/components/shared/kelas/KelasCardEdit.tsx
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  mergeAdjacentSameSubjekSlots,
  type KelasCardData,
  type KelasMuridEntry,
} from './KelasCard';
import type { JADUAL_HARI_LIST, JadualSubjekSlot } from './JadualSubjek';
import {
  buildJadualSlotsFromSelection,
  buildOccupiedSlotMap,
  CREATE_CLASS_PERIOD_SLOTS,
  CreateClassJadual,
} from './CreateClassJadual';
import {
  type ColorToneSet,
  CreateClassColorPick,
  DEFAULT_GREEN_COLOR_INDEX,
  resolveColorToneSet,
} from './CreateClassColorPick';

export interface KelasCardTheme {
  surfaceHex: string;
  headerHex: string;
  badgeClass: string;
}

export const KELAS_CARD_THEMES: readonly KelasCardTheme[] = [
  {
    surfaceHex: '#eff6ff',
    headerHex: '#dbeafe',
    badgeClass: 'border-blue-300 bg-blue-100/80 text-blue-900',
  },
  {
    surfaceHex: '#ecfdf5',
    headerHex: '#d1fae5',
    badgeClass: 'border-emerald-300 bg-emerald-100/80 text-emerald-900',
  },
  {
    surfaceHex: '#fffbeb',
    headerHex: '#fef3c7',
    badgeClass: 'border-amber-300 bg-amber-100/80 text-amber-900',
  },
  {
    surfaceHex: '#fdf2f8',
    headerHex: '#fce7f3',
    badgeClass: 'border-pink-300 bg-pink-100/80 text-pink-900',
  },
  {
    surfaceHex: '#f5f3ff',
    headerHex: '#ede9fe',
    badgeClass: 'border-violet-300 bg-violet-100/80 text-violet-900',
  },
  {
    surfaceHex: '#ecfeff',
    headerHex: '#cffafe',
    badgeClass: 'border-cyan-300 bg-cyan-100/80 text-cyan-900',
  },
] as const;

export interface KelasCardEditProps {
  className?: string | undefined;
  kelas: KelasCardData;
  siblingKelas?: readonly KelasCardData[] | undefined;
  initialTheme: KelasCardTheme;
  onCancel: () => void;
  onSave: (updated: KelasCardData) => void;
}

const TAHUN_OPTIONS = [
  'Tahun 1',
  'Tahun 2',
  'Tahun 3',
  'Tahun 4',
  'Tahun 5',
  'Tahun 6',
] as const;

const SUBJECT_OPTIONS = [
  'Bahasa Melayu',
  'Bahasa Inggeris',
  'Matematik',
  'Sejarah',
  'Sains',
] as const;

const KUMPULAN_DEFAULT = 'Kumpulan 2';
const KUMPULAN_ALT = 'Kumpulan 1';

const FOOTER_MATCHED_BASE_BUTTON =
  '!h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.75em] !py-[0.45em] font-normal leading-none sm:!px-[1.25em] sm:!py-[0.65em]';

function getSubjectCode(subjek: string): string {
  switch (subjek) {
    case 'Bahasa Melayu':
      return 'BM';
    case 'Bahasa Inggeris':
      return 'BI';
    case 'Matematik':
      return 'MT';
    case 'Sejarah':
      return 'SJ';
    case 'Sains':
      return 'SN';
    default:
      return subjek.slice(0, 2).toUpperCase() || 'SUB';
  }
}

function asUnknownRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

export function parseMinutesFromTime(value: unknown): number {
  if (typeof value !== 'string') {
    return -1;
  }
  const trimmed = value.trim();
  if (!trimmed) {
    return -1;
  }

  const colonMatch = trimmed.match(/^(\d{1,2})[:.](\d{2})$/);
  if (colonMatch?.[1] && colonMatch?.[2]) {
    const hours = Number.parseInt(colonMatch[1], 10);
    const mins = Number.parseInt(colonMatch[2], 10);
    if (Number.isFinite(hours) && Number.isFinite(mins) && mins < 60) {
      return hours * 60 + mins;
    }
  }

  const compactMatch = trimmed.match(/^(\d{3,4})$/);
  if (compactMatch?.[1]) {
    const padded = compactMatch[1].padStart(4, '0');
    const hours = Number.parseInt(padded.slice(0, 2), 10);
    const mins = Number.parseInt(padded.slice(2, 4), 10);
    if (Number.isFinite(hours) && Number.isFinite(mins) && mins < 60) {
      return hours * 60 + mins;
    }
  }

  return -1;
}

function parseTimeRangeString(value: unknown): {
  startMinutes: number;
  endMinutes: number;
} {
  if (typeof value !== 'string') {
    return { startMinutes: -1, endMinutes: -1 };
  }

  const rangeMatch = value
    .trim()
    .match(
      /(\d{1,2}[:.]?\d{2})\s*(?:-|–|—|\s+|to|hingga|sampai)\s*(\d{1,2}[:.]?\d{2})/i,
    );
  if (rangeMatch?.[1] && rangeMatch?.[2]) {
    const startMinutes = parseMinutesFromTime(rangeMatch[1]);
    const endMinutes = parseMinutesFromTime(rangeMatch[2]);
    if (startMinutes >= 0 && endMinutes > startMinutes) {
      return { startMinutes, endMinutes };
    }
  }

  return { startMinutes: -1, endMinutes: -1 };
}

function extractPeriodTimeRange(period: unknown): {
  startMinutes: number;
  endMinutes: number;
} {
  if (typeof period === 'string') {
    const parsedStr = parseTimeRangeString(period);
    if (
      parsedStr.startMinutes >= 0 &&
      parsedStr.endMinutes > parsedStr.startMinutes
    ) {
      return parsedStr;
    }
    const single = parseMinutesFromTime(period);
    if (single >= 0) {
      return { startMinutes: single, endMinutes: single + 30 };
    }
    return { startMinutes: -1, endMinutes: -1 };
  }

  const record = asUnknownRecord(period);
  if (Object.keys(record).length === 0) {
    return { startMinutes: -1, endMinutes: -1 };
  }

  const directStart =
    record.start ??
    record.mula ??
    record.dari ??
    record.jamMula ??
    record.startMinutes;
  const directEnd =
    record.end ??
    record.tamat ??
    record.hingga ??
    record.jamTamat ??
    record.endMinutes;

  const sMin =
    typeof directStart === 'number'
      ? directStart
      : parseMinutesFromTime(directStart);
  const eMin =
    typeof directEnd === 'number'
      ? directEnd
      : parseMinutesFromTime(directEnd);

  if (sMin >= 0 && eMin > sMin) {
    return { startMinutes: sMin, endMinutes: eMin };
  }

  for (const candidate of [
    record.masa,
    record.label,
    record.time,
    record.range,
    record.slot,
    record.id,
  ]) {
    const parsed = parseTimeRangeString(candidate);
    if (parsed.startMinutes >= 0 && parsed.endMinutes > parsed.startMinutes) {
      return parsed;
    }
  }

  for (const candidate of [record.label, record.id]) {
    const singleStart = parseMinutesFromTime(candidate);
    if (singleStart >= 0) {
      return { startMinutes: singleStart, endMinutes: singleStart + 30 };
    }
  }

  return { startMinutes: -1, endMinutes: -1 };
}

function extractSlotTimeRange(slot: JadualSubjekSlot): {
  startMinutes: number;
  endMinutes: number;
} {
  const record = asUnknownRecord(slot);
  const directStart = parseMinutesFromTime(
    record.mula ?? record.start ?? record.dari ?? record.jamMula,
  );
  const directEnd = parseMinutesFromTime(
    record.tamat ?? record.end ?? record.hingga ?? record.jamTamat,
  );

  if (directStart >= 0 && directEnd > directStart) {
    return { startMinutes: directStart, endMinutes: directEnd };
  }

  for (const candidate of [
    slot.masa,
    record.time,
    record.range,
    record.slot,
    record.id,
  ]) {
    const parsed = parseTimeRangeString(candidate);
    if (parsed.startMinutes >= 0 && parsed.endMinutes > parsed.startMinutes) {
      return parsed;
    }
  }

  if (directStart >= 0) {
    return { startMinutes: directStart, endMinutes: directStart + 30 };
  }

  return { startMinutes: -1, endMinutes: -1 };
}

export function buildInitialSelectedPeriods(
  jadual: readonly JadualSubjekSlot[] | undefined,
): Record<string, boolean> {
  const selected: Record<string, boolean> = {};
  if (!Array.isArray(jadual) || jadual.length === 0) {
    return selected;
  }

  const rawPeriods: readonly unknown[] = Array.isArray(CREATE_CLASS_PERIOD_SLOTS)
    ? CREATE_CLASS_PERIOD_SLOTS
    : [];

  const periodRanges = rawPeriods.map((period, idx) => {
    const rec = asUnknownRecord(period);
    const rawId = typeof rec.id === 'string' ? rec.id.trim() : '';
    const rawLabel = typeof rec.label === 'string' ? rec.label.trim() : '';
    const periodId = rawId || rawLabel || `period-${String(idx)}`;
    return {
      id: periodId,
      idx,
      ...extractPeriodTimeRange(period),
    };
  });

  for (const slot of jadual) {
    const slotRec = asUnknownRecord(slot);
    const rawHari = typeof slotRec.hari === 'string' ? slotRec.hari.trim() : '';
    if (!rawHari) {
      continue;
    }

    const typedSlot: JadualSubjekSlot = {
      ...(slot as JadualSubjekSlot),
      hari: rawHari,
      masa: typeof slotRec.masa === 'string' ? slotRec.masa : '',
    };

    const { startMinutes: slotStart, endMinutes: slotEnd } =
      extractSlotTimeRange(typedSlot);

    let matchedAny = false;

    if (slotStart >= 0 && slotEnd > slotStart) {
      for (const period of periodRanges) {
        if (
          period.startMinutes >= 0 &&
          period.endMinutes > period.startMinutes &&
          period.startMinutes >= slotStart &&
          period.endMinutes <= slotEnd
        ) {
          selected[`${rawHari}__${period.id}`] = true;
          matchedAny = true;
        }
      }

      if (!matchedAny) {
        for (const period of periodRanges) {
          if (
            period.startMinutes >= 0 &&
            period.endMinutes > period.startMinutes &&
            Math.max(slotStart, period.startMinutes) <
              Math.min(slotEnd, period.endMinutes)
          ) {
            selected[`${rawHari}__${period.id}`] = true;
            matchedAny = true;
          }
        }
      }
    }

    if (!matchedAny) {
      const explicitPeriodId =
        typeof slotRec.periodId === 'string' && slotRec.periodId.trim()
          ? slotRec.periodId.trim()
          : typeof slotRec.slotId === 'string' && slotRec.slotId.trim()
            ? slotRec.slotId.trim()
            : '';
      if (explicitPeriodId) {
        const idMatch = periodRanges.find(
          (p) => p.id === explicitPeriodId || String(p.idx) === explicitPeriodId,
        );
        if (idMatch) {
          selected[`${rawHari}__${idMatch.id}`] = true;
          matchedAny = true;
        }
      }
    }

    if (!matchedAny && slotStart < 0 && periodRanges[0]) {
      selected[`${rawHari}__${periodRanges[0].id}`] = true;
    }
  }

  return selected;
}

export function KelasCardEdit({
  className = '',
  kelas,
  siblingKelas = [],
  initialTheme,
  onCancel,
  onSave,
}: KelasCardEditProps) {
  const initialKumpulan =
    kelas.muridList?.[0]?.tahapPenguasaan || KUMPULAN_DEFAULT;

  const initialTahun = String(kelas.tahun ?? '');
  const initialNamaKelas = kelas.namaKelas ?? '';
  const initialSubjek = kelas.subjek ?? '';
  const initialJumlahMurid = String(kelas.muridList?.length ?? 0);

  const [tahun, setTahun] = useState<string>(initialTahun);
  const [namaKelas, setNamaKelas] = useState<string>(initialNamaKelas);
  const [subjek, setSubjek] = useState<string>(initialSubjek);
  const [jumlahMurid, setJumlahMurid] = useState<string>(initialJumlahMurid);
  const [kumpulan, setKumpulan] = useState<string>(initialKumpulan);

  const [selectedColorIndex, setSelectedColorIndex] = useState<number>(() => {
    const matchedIdx = KELAS_CARD_THEMES.findIndex(
      (t) =>
        t.surfaceHex.toLowerCase() === initialTheme.surfaceHex.toLowerCase(),
    );
    return matchedIdx >= 0 ? matchedIdx : DEFAULT_GREEN_COLOR_INDEX;
  });
  const [customHex, setCustomHex] = useState<string>(initialTheme.surfaceHex);
  const [isCustomColor, setIsCustomColor] = useState<boolean>(() => {
    return !KELAS_CARD_THEMES.some(
      (t) =>
        t.surfaceHex.toLowerCase() === initialTheme.surfaceHex.toLowerCase(),
    );
  });
  const [hasChangedColor, setHasChangedColor] = useState<boolean>(false);

  const [selectedPeriods, setSelectedPeriods] = useState<Record<string, boolean>>(
    () => buildInitialSelectedPeriods(kelas.jadual),
  );
  const [hasChangedSchedule, setHasChangedSchedule] = useState<boolean>(false);
  const [formError, setFormError] = useState<string>('');

  useEffect(() => {
    setTahun(String(kelas.tahun ?? ''));
    setNamaKelas(kelas.namaKelas ?? '');
    setSubjek(kelas.subjek ?? '');
    setJumlahMurid(String(kelas.muridList?.length ?? 0));
    setKumpulan(kelas.muridList?.[0]?.tahapPenguasaan || KUMPULAN_DEFAULT);
    setSelectedPeriods(buildInitialSelectedPeriods(kelas.jadual));
    setHasChangedSchedule(false);
    setHasChangedColor(false);
    setCustomHex(initialTheme.surfaceHex);
    const matchedIdx = KELAS_CARD_THEMES.findIndex(
      (t) =>
        t.surfaceHex.toLowerCase() === initialTheme.surfaceHex.toLowerCase(),
    );
    setSelectedColorIndex(matchedIdx >= 0 ? matchedIdx : DEFAULT_GREEN_COLOR_INDEX);
    setIsCustomColor(matchedIdx < 0);
    setFormError('');
  }, [kelas, initialTheme]);

  const occupiedSlotsByKey = useMemo(() => {
    const others = siblingKelas.filter((item) => item.id !== kelas.id);
    return buildOccupiedSlotMap(others);
  }, [siblingKelas, kelas.id]);

  const resolvedToneSet: ColorToneSet = useMemo(
    () => resolveColorToneSet(isCustomColor, customHex, selectedColorIndex),
    [isCustomColor, customHex, selectedColorIndex],
  );

  const activeBackgroundHex = hasChangedColor
    ? resolvedToneSet.cardLightHex
    : initialTheme.surfaceHex;
  const activeDayHeaderHex = hasChangedColor
    ? resolvedToneSet.dayHeaderDarkHex
    : initialTheme.headerHex;
  const activeEmptyCellHex = hasChangedColor
    ? resolvedToneSet.emptyCellLightHex
    : initialTheme.surfaceHex;

  const subjectBadgeCode = useMemo(() => getSubjectCode(subjek), [subjek]);

  const handleToggleKumpulan = (): void => {
    setKumpulan((prev) =>
      prev === KUMPULAN_DEFAULT ? KUMPULAN_ALT : KUMPULAN_DEFAULT,
    );
    if (formError) {
      setFormError('');
    }
  };

  const handleTogglePeriod = (
    hari: (typeof JADUAL_HARI_LIST)[number],
    periodId: string,
  ): void => {
    const key = `${hari}__${periodId}`;
    const clashEntry = occupiedSlotsByKey[key];
    if (clashEntry) {
      setFormError(
        `Slot ${hari} (${periodId}) sudah digunakan oleh kelas ${clashEntry.namaKelas}.`,
      );
      return;
    }
    setHasChangedSchedule(true);
    setSelectedPeriods((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    if (formError) {
      setFormError('');
    }
  };

  const handleToggleMergedSegment = (
    hari: (typeof JADUAL_HARI_LIST)[number],
    startIndex: number,
    endIndex: number,
  ): void => {
    setHasChangedSchedule(true);
    setSelectedPeriods((prev) => {
      const next = { ...prev };
      for (let i = startIndex; i <= endIndex; i += 1) {
        const slot = CREATE_CLASS_PERIOD_SLOTS[i];
        if (slot) {
          next[`${hari}__${slot.id}`] = false;
        }
      }
      return next;
    });
    if (formError) {
      setFormError('');
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    const resolvedTahunRaw = tahun.trim() || String(kelas.tahun ?? '').trim();
    if (!resolvedTahunRaw) {
      setFormError('Sila pilih Tahun.');
      return;
    }

    const trimmedNamaKelas = namaKelas.trim() || kelas.namaKelas.trim();
    if (!trimmedNamaKelas) {
      setFormError('Sila isi Nama Kelas.');
      return;
    }

    const trimmedSubjek = subjek.trim() || kelas.subjek.trim();
    if (!trimmedSubjek) {
      setFormError('Sila pilih Subjek.');
      return;
    }

    const parsedCount = Number.parseInt(jumlahMurid, 10);
    const existingMurid = [...(kelas.muridList ?? [])];
    const targetCount =
      Number.isFinite(parsedCount) && parsedCount >= 0
        ? Math.min(parsedCount, 200)
        : existingMurid.length;

    const hasClash = Object.entries(selectedPeriods).some(
      ([key, isPicked]) => isPicked && Boolean(occupiedSlotsByKey[key]),
    );
    if (hasClash) {
      setFormError(
        'Terdapat pertindihan masa dengan kelas sedia ada. Sila pilih slot kosong.',
      );
      return;
    }

    const resolvedKumpulan = kumpulan.trim() || initialKumpulan;

    let nextJadual: readonly JadualSubjekSlot[] = kelas.jadual ?? [];
    if (hasChangedSchedule) {
      const rebuiltSlots = buildJadualSlotsFromSelection(
        selectedPeriods,
        trimmedSubjek,
        resolvedKumpulan,
        occupiedSlotsByKey,
      );
      nextJadual = mergeAdjacentSameSubjekSlots(rebuiltSlots, trimmedSubjek);
    } else if (
      (kelas.jadual?.length ?? 0) > 0 &&
      trimmedSubjek !== kelas.subjek.trim()
    ) {
      const updatedSubjectSlots = (kelas.jadual ?? []).map((slot) => ({
        ...slot,
        subjek: trimmedSubjek,
      }));
      nextJadual = mergeAdjacentSameSubjekSlots(
        updatedSubjectSlots,
        trimmedSubjek,
      );
    } else {
      nextJadual = mergeAdjacentSameSubjekSlots(nextJadual, trimmedSubjek);
    }

    let nextMuridList: KelasMuridEntry[] = existingMurid;
    if (targetCount < existingMurid.length) {
      nextMuridList = existingMurid.slice(0, targetCount);
    } else if (targetCount > existingMurid.length) {
      const additions: KelasMuridEntry[] = [];
      for (let idx = existingMurid.length; idx < targetCount; idx += 1) {
        additions.push({
          id: `murid-${kelas.id}-${Date.now()}-${idx + 1}`,
          nama: `Murid ${idx + 1}`,
          tahapPenguasaan: resolvedKumpulan,
        });
      }
      nextMuridList = [...existingMurid, ...additions];
    }

    const numericTahun = Number(resolvedTahunRaw);
    const resolvedTahun: number | string =
      /^\d+$/.test(resolvedTahunRaw) && Number.isFinite(numericTahun)
        ? numericTahun
        : resolvedTahunRaw;

    const nextTheme: KelasCardTheme = hasChangedColor
      ? resolvedToneSet.cardTheme
      : (kelas.theme ?? initialTheme);

    onSave({
      ...kelas,
      tahun: resolvedTahun,
      namaKelas: trimmedNamaKelas,
      subjek: trimmedSubjek,
      jadual: nextJadual,
      muridList: nextMuridList,
      rpmList: kelas.rpmList ?? [],
      theme: nextTheme,
    });
  };

  const isPresetTahun = TAHUN_OPTIONS.includes(
    tahun as (typeof TAHUN_OPTIONS)[number],
  );
  const isPresetSubject = SUBJECT_OPTIONS.includes(
    subjek as (typeof SUBJECT_OPTIONS)[number],
  );

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      style={{
        fontFamily: 'var(--neu-font-family)',
        backgroundColor: activeBackgroundHex,
      }}
      className={`uni-font-scope neu-card -ml-4 -mr-4 flex w-[calc(100%+2rem)] min-w-0 flex-col justify-between gap-2 overflow-visible rounded-[var(--neu-border-radius-md)] border border-slate-300 p-1.5 font-normal text-slate-900 sm:mx-0 sm:w-full sm:max-w-full sm:gap-4 sm:p-[1.5rem] ${className}`.trim()}
    >
      <style>{`
        .no-spinner::-webkit-outer-spin-button,
        .no-spinner::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        .no-spinner {
          -moz-appearance: textfield;
        }
      `}</style>

      <div className="grid w-full min-w-0 grid-cols-[minmax(0,0.8fr)_minmax(0,1.15fr)_minmax(0,1.1fr)_auto_minmax(0,0.7fr)_minmax(0,1.05fr)] items-end gap-1 sm:grid-cols-[minmax(3.6rem,0.65fr)_minmax(5.5rem,1.25fr)_minmax(5.5rem,1.1fr)_auto_minmax(3.8rem,0.7fr)_minmax(4.8rem,0.9fr)] sm:gap-2">
        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Tahun*</span>
          <select
            value={isPresetTahun ? tahun : ''}
            onChange={(e) => {
              setTahun(e.target.value);
              if (formError) setFormError('');
            }}
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            <option value="">
              {!isPresetTahun && tahun.trim() ? tahun : 'Pilih'}
            </option>
            {TAHUN_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">
            Nama Kelas*
          </span>
          <input
            type="text"
            value={namaKelas}
            onChange={(e) => {
              setNamaKelas(e.target.value);
              if (formError) setFormError('');
            }}
            placeholder="Bestari"
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-1 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2.5 sm:py-1.5"
          />
        </label>

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Subjek*</span>
          <select
            value={isPresetSubject ? subjek : ''}
            onChange={(e) => {
              setSubjek(e.target.value);
              if (formError) setFormError('');
            }}
            className="h-7 w-full min-w-0 rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            <option value="">
              {!isPresetSubject && subjek.trim() ? subjek : 'Pilih'}
            </option>
            {SUBJECT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <CreateClassColorPick
          selectedColorIndex={selectedColorIndex}
          customHex={customHex}
          isCustomColor={isCustomColor}
          pickedExactHex={
            hasChangedColor
              ? resolvedToneSet.pickedExactHex
              : initialTheme.headerHex
          }
          onSelectPresetColor={(idx) => {
            setIsCustomColor(false);
            setSelectedColorIndex(idx);
            setHasChangedColor(true);
            if (formError) setFormError('');
          }}
          onSelectCustomColor={(hex) => {
            setCustomHex(hex);
            setIsCustomColor(true);
            setHasChangedColor(true);
            if (formError) setFormError('');
          }}
        />

        <label className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">
            Jumlah Murid*
          </span>
          <input
            type="number"
            min={0}
            max={200}
            value={jumlahMurid}
            onChange={(e) => {
              setJumlahMurid(e.target.value);
              if (formError) setFormError('');
            }}
            className="no-spinner h-7 w-full min-w-0 appearance-none rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white px-0.5 py-0.5 font-normal text-slate-900 tabular-nums focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          />
        </label>

        <div className="flex min-w-0 flex-col gap-1">
          <span className="truncate font-normal text-slate-800">Kumpulan</span>
          <button
            type="button"
            onClick={handleToggleKumpulan}
            aria-label="Tukar Kumpulan"
            className="h-7 w-full min-w-0 truncate rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-white/90 px-0.5 py-0.5 text-center font-normal text-slate-900 hover:bg-white focus:border-slate-500 focus:outline-none sm:h-auto sm:px-2 sm:py-1.5"
          >
            {kumpulan}
          </button>
        </div>
      </div>

      <CreateClassJadual
        selectedPeriods={selectedPeriods}
        occupiedSlotsByKey={occupiedSlotsByKey}
        onTogglePeriod={handleTogglePeriod}
        onToggleMergedSegment={handleToggleMergedSegment}
        subjectBadgeCode={subjectBadgeCode}
        dayHeaderDarkHex={activeDayHeaderHex}
        emptyCellLightHex={activeEmptyCellHex}
        pickedExactHex={activeDayHeaderHex}
      />

      {formError ? (
        <p className="m-0 font-normal text-red-600">{formError}</p>
      ) : null}

      <div className="flex items-center justify-end gap-[0.75rem] pt-1 sm:gap-[1rem]">
        <button
          type="button"
          onClick={onCancel}
          className={`neu-button neu-button-secondary ${FOOTER_MATCHED_BASE_BUTTON}`}
        >
          Batal
        </button>
        <button
          type="submit"
          className={`neu-button neu-button-primary ${FOOTER_MATCHED_BASE_BUTTON}`}
        >
          Simpan
        </button>
      </div>
    </form>
  );
}

export default KelasCardEdit;
```

---

### `src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `KelasCardMuridSection.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasCardMuridSection.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx
// src/features/dashboard/components/shared/kelas/KelasCardMuridSection.tsx
'use client';

import React, { useState } from 'react';
import type { KelasMuridEntry } from './KelasCard';

export interface KelasCardMuridSectionProps {
  namaKelas: string;
  muridEntries: readonly KelasMuridEntry[];
  defaultExpanded?: boolean | undefined;
}

function ShowIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M2.25 10C3.95 6.65 6.75 4.75 10 4.75C13.25 4.75 16.05 6.65 17.75 10C16.05 13.35 13.25 15.25 10 15.25C6.75 15.25 3.95 13.35 2.25 10Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="2.25" />
    </svg>
  );
}

function HideIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M3 3L17 17M8.4 8.5A2.25 2.25 0 0 0 11.5 11.6M6.3 6.4C4.65 7.4 3.3 8.8 2.25 10C3.95 13.35 6.75 15.25 10 15.25C11.6 15.25 13.05 14.78 14.25 13.95M11.6 5.05C15.1 5.65 16.95 8.15 17.75 10C17.2 11.1 16.5 12.05 15.65 12.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KelasCardMuridSection({
  namaKelas,
  muridEntries,
  defaultExpanded = false,
}: KelasCardMuridSectionProps) {
  const [showMurid, setShowMurid] = useState<boolean>(defaultExpanded);

  return (
    <div className="min-w-0 space-y-2 border-t border-slate-300/70 pt-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <p className="m-0 truncate font-normal text-slate-800">Murid</p>
          <span className="shrink-0 font-normal text-slate-500">
            ({muridEntries.length})
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowMurid((prev) => !prev)}
          aria-expanded={showMurid}
          aria-pressed={showMurid}
          aria-label={`Togol Senarai Murid ${namaKelas}`}
          title={showMurid ? 'Hide' : 'Show'}
          className={`inline-flex h-7 w-7 items-center justify-center rounded-md border transition focus:outline-none ${
            showMurid
              ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {showMurid ? <ShowIcon /> : <HideIcon />}
        </button>
      </div>

      {showMurid && (
        <>
          {muridEntries.length > 0 ? (
            <div className="divide-y divide-slate-200 rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/90 font-normal text-slate-900">
              {muridEntries.map((murid, index) => (
                <div
                  key={murid.id}
                  className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
                >
                  <div className="min-w-0">
                    <span className="mr-2 font-normal text-slate-500">
                      {index + 1}.
                    </span>
                    <span className="font-normal text-slate-900">
                      {murid.nama}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-normal text-slate-600">
                    {murid.markah !== undefined ? (
                      <span className="tabular-nums">
                        Markah: {murid.markah}
                      </span>
                    ) : null}
                    {murid.tahapPenguasaan ? (
                      <span className="rounded-[var(--neu-border-radius-sm)] border border-slate-300 bg-slate-100 px-2 py-0.5 font-normal text-slate-700">
                        {murid.tahapPenguasaan}
                      </span>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300/80 bg-white/80 px-3 py-3 text-center font-normal text-slate-500">
              Tiada rekod murid untuk kelas ini.
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default KelasCardMuridSection;
```

---

### `src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `KelasMainContainer.tsx`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\KelasMainContainer.tsx`

```tsx
// src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx
// src/features/dashboard/components/shared/kelas/KelasMainContainer.tsx
'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import {
  createUserKelas,
  deleteUserKelas,
  fetchUserKelasList,
  type KelasRecordView,
} from '@/lib/supabase/kelasRepository';
import { CreateClassCard } from './CreateClassCard';
import { KelasCard, type KelasCardData } from './KelasCard';

export interface KelasMainContainerProps {
  className?: string | undefined;
  kelasList?: readonly KelasCardData[] | undefined;
  onSelectKelas?: ((kelas: KelasCardData) => void) | undefined;
  onClassCreated?: ((createdKelas: KelasCardData) => Promise<void> | void) | undefined;
  onClassDeleted?: ((kelasId: string) => Promise<void> | void) | undefined;
  userId?: string | null | undefined;
}

const EMPTY_KELAS_LIST: readonly KelasCardData[] = [];

const FOOTER_MATCHED_PRIMARY_BUTTON =
  'neu-button neu-button-primary shrink-0 !h-auto !min-h-0 w-fit whitespace-nowrap !rounded-[var(--neu-border-radius-sm)] !px-[0.75em] !py-[0.45em] font-normal leading-none sm:!px-[1.25em] sm:!py-[0.65em]';

function mapRecordToCardData(record: KelasRecordView): KelasCardData {
  return {
    id: record.id,
    namaKelas: record.namaKelas,
    tahun: record.tahun,
    subjek: record.subjek,
    jadual: record.jadual.map((slot, idx) => ({
      id: slot.id ?? `${record.id}-jadual-${String(idx)}`,
      hari: slot.hari,
      masa: slot.masa,
      subjek: slot.subjek,
      ...(slot.catatan !== undefined ? { catatan: slot.catatan } : {}),
    })),
    muridList: record.muridList.map((student, idx) => ({
      id: student.id ?? `${record.id}-murid-${String(idx)}`,
      nama: student.nama,
      ...(typeof student.markah === 'number'
        ? { markah: student.markah }
        : {}),
      ...(student.tahapPenguasaan !== undefined
        ? { tahapPenguasaan: student.tahapPenguasaan }
        : {}),
    })),
    rpmList: [],
    theme: record.theme,
  };
}

export function KelasMainContainer({
  className = '',
  kelasList = EMPTY_KELAS_LIST,
  onSelectKelas,
  onClassCreated,
  onClassDeleted,
  userId,
}: KelasMainContainerProps) {
  const [items, setItems] = useState<KelasCardData[]>(() => [...kelasList]);
  const [resolvedUserId, setResolvedUserId] = useState<string | null>(
    userId ?? null,
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function resolveSessionAndLoad(): Promise<void> {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        let activeUserId = userId ?? null;
        if (!activeUserId) {
          const supabase = getSupabaseBrowserClient();
          const { data, error } = await supabase.auth.getUser();
          if (error) {
            throw new Error(error.message);
          }
          activeUserId = data.user?.id ?? null;
        }

        if (!active) {
          return;
        }

        setResolvedUserId(activeUserId);

        if (!activeUserId) {
          setItems([...kelasList]);
          return;
        }

        const records = await fetchUserKelasList(activeUserId);
        if (!active) {
          return;
        }

        setItems(records.map(mapRecordToCardData));
      } catch (err) {
        if (!active) {
          return;
        }
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal memuatkan senarai kelas.',
        );
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void resolveSessionAndLoad();

    return () => {
      active = false;
    };
  }, [kelasList, userId]);

  const handleCreateKelas = useCallback(
    async (newKelas: KelasCardData): Promise<void> => {
      setErrorMessage(null);

      if (!resolvedUserId) {
        setItems((prev) => [...prev, newKelas]);
        setIsFormOpen(false);
        if (onClassCreated) {
          await onClassCreated(newKelas);
        }
        return;
      }

      try {
        const created = await createUserKelas({
          userId: resolvedUserId,
          namaKelas: newKelas.namaKelas,
          tahun: newKelas.tahun,
          subjek: newKelas.subjek,
          jadual: (newKelas.jadual ?? []).map((slot) => ({
            hari: slot.hari,
            masa: slot.masa,
            subjek: slot.subjek,
            ...(slot.catatan !== undefined ? { catatan: slot.catatan } : {}),
          })),
          muridList: (newKelas.muridList ?? []).map((student) => ({
            nama: student.nama,
            ...(student.markah !== undefined ? { markah: student.markah } : {}),
            ...(student.tahapPenguasaan !== undefined
              ? { tahapPenguasaan: student.tahapPenguasaan }
              : {}),
          })),
          ...(newKelas.theme !== undefined ? { theme: newKelas.theme } : {}),
        });

        const mapped = mapRecordToCardData(created);
        setItems((prev) => [...prev, mapped]);
        setIsFormOpen(false);
        if (onClassCreated) {
          await onClassCreated(mapped);
        }
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal menyimpan kelas baharu.',
        );
      }
    },
    [resolvedUserId, onClassCreated],
  );

  const handleDeleteKelas = useCallback(
    async (kelasId: string): Promise<void> => {
      setErrorMessage(null);

      try {
        await deleteUserKelas(kelasId);
        setItems((prev) => prev.filter((item) => item.id !== kelasId));
        if (onClassDeleted) {
          await onClassDeleted(kelasId);
        }
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : 'Gagal memadam kelas.',
        );
      }
    },
    [onClassDeleted],
  );

  return (
    <section
      aria-label="Senarai Kelas"
      style={{ fontFamily: 'var(--neu-font-family)' }}
      className={`uni-font-scope neu-card w-full min-w-0 overflow-x-clip font-normal !ml-0 !mr-0 !px-0 ${className}`.trim()}
    >
      <div className="mb-4 flex min-w-0 items-center justify-between gap-3 px-[1.5rem]">
        <h2 className="m-0 font-normal">Kelas</h2>

        <button
          type="button"
          onClick={() => setIsFormOpen((prev) => !prev)}
          className={FOOTER_MATCHED_PRIMARY_BUTTON}
        >
          + Kelas
        </button>
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="mb-4 px-[1.5rem] text-sm font-normal text-rose-700"
        >
          {errorMessage}
        </div>
      ) : null}

      {isFormOpen ? (
        <div className="mb-4 grid min-w-0 grid-cols-1 px-[1.5rem]">
          <CreateClassCard
            existingKelas={items}
            onCreateKelas={(newKelas) => {
              void handleCreateKelas(newKelas);
            }}
            onCancel={() => setIsFormOpen(false)}
          />
        </div>
      ) : null}

      <div className="grid min-w-0 grid-cols-1 gap-4 px-[1.5rem]">
        {isLoading ? (
          <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300 bg-white px-4 py-8 text-center font-normal text-slate-500">
            Memuatkan senarai kelas...
          </div>
        ) : items.length > 0 ? (
          items.map((kelas, index) => (
            <KelasCard
              key={kelas.id}
              kelas={kelas}
              colorIndex={index}
              onDeleteKelas={(kelasId) => {
                void handleDeleteKelas(kelasId);
              }}
              {...(onSelectKelas !== undefined ? { onSelectKelas } : {})}
            />
          ))
        ) : (
          <div className="rounded-[var(--neu-border-radius-md)] border border-slate-300 bg-white px-4 py-8 text-center font-normal text-slate-500">
            Tiada kelas direkodkan.
          </div>
        )}
      </div>
    </section>
  );
}

export default KelasMainContainer;
```

---

### `src/features/dashboard/components/shared/kelas/kelasStorage.ts`

- **Role:** Same Folder (Siblings) (in `src/features/dashboard/components/shared/kelas`)
- **File Name:** `kelasStorage.ts`
- **Full Path:** `C:\Users\dxiau\sip-main\src\features\dashboard\components\shared\kelas\kelasStorage.ts`

```ts
// src/features/dashboard/components/shared/kelas/kelasStorage.ts
// src/features/dashboard/components/shared/kelas/kelasStorage.ts
import type { KelasCardData } from './KelasCard';

export const KELAS_STORAGE_KEY = 'erph:kelas:v1';

interface StoredKelasPayload {
  version: 1;
  updatedAt: string;
  items: KelasCardData[];
}

function isValidKelasCardData(item: unknown): item is KelasCardData {
  if (!item || typeof item !== 'object') {
    return false;
  }
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.namaKelas === 'string' &&
    (typeof candidate.tahun === 'string' || typeof candidate.tahun === 'number') &&
    typeof candidate.subjek === 'string'
  );
}

export function loadKelasFromStorage(
  fallbackItems: readonly KelasCardData[],
): KelasCardData[] {
  if (typeof window === 'undefined') {
    return [...fallbackItems];
  }

  try {
    const raw = window.localStorage.getItem(KELAS_STORAGE_KEY);
    if (!raw) {
      return [...fallbackItems];
    }

    const parsed: unknown = JSON.parse(raw);

    // Support either versioned payload or raw array
    if (Array.isArray(parsed)) {
      const valid = parsed.filter(isValidKelasCardData);
      return valid;
    }

    if (parsed && typeof parsed === 'object') {
      const payload = parsed as Partial<StoredKelasPayload>;
      if (Array.isArray(payload.items)) {
        return payload.items.filter(isValidKelasCardData);
      }
    }

    return [...fallbackItems];
  } catch {
    return [...fallbackItems];
  }
}

export function saveKelasToStorage(items: readonly KelasCardData[]): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    const payload: StoredKelasPayload = {
      version: 1,
      updatedAt: new Date().toISOString(),
      items: [...items],
    };
    window.localStorage.setItem(KELAS_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota or private-browsing storage errors
  }
}

export function deleteKelasFromList(
  items: readonly KelasCardData[],
  kelasId: string,
): KelasCardData[] {
  return items.filter((item) => item.id !== kelasId);
}
```

---
