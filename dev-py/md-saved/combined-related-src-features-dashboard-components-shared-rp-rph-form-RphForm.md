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
