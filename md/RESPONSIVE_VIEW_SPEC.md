# Responsive View Specification — Desktop, Tablet & Mobile

## Scope
Apply this responsive layout and viewport specification across the entire Next.js application so every route, navigation shell, card grid, form, and interactive control adapts cleanly across **Mobile**, **Tablet**, and **Desktop** viewports without horizontal overflow or broken touch targets.

## Breakpoints & Viewport Roles
Use consistent viewport tiers aligned with your global styles:
1. **Mobile View (`< 768px`, e.g., `375px`–`767px`):**
   - Single-column layout by default (`grid-cols-1` / vertical stack).
   - Collapsible navigation drawer, bottom bar, or compact header so primary actions stay accessible without crowding narrow screens.
   - Full-width or comfortable touch-friendly controls (`min-h-11` / at least `44px` tap targets where practical) and generous vertical spacing.
2. **Tablet View (`768px`–`1023px` / `md` breakpoint):**
   - Two-column or adaptive split layouts where appropriate without cramming dense multi-pane tables or sidebars.
   - Clean transition between compact mobile navigation and expanded desktop navigation/side panels.
   - Maintain readable line lengths and clear breathing room around Neumorphic (`nue-*`) surfaces.
3. **Desktop View (`>= 1024px`, e.g., `1024px`, `1280px`, `1440px+`):**
   - Multi-column layouts, persistent sidebars or split workspaces where defined in the feature specs, and constrained max-width containers (`max-w-*` centered cleanly) so wide monitors do not stretch text into hard-to-read lines.
   - Hover, `:focus-visible`, and keyboard navigation states clearly visible.

## Core Layout Rules
1. **No Horizontal Overflow:** Never allow unintended horizontal scrolling (`overflow-x: hidden` at the root shell only as a safety guard, and fix any child element wider than its container rather than hiding clipped content blindly).
2. **Fluid Media & Tables:** Images, charts, code blocks, and data tables must stay contained inside their parent containers (`max-w-full`, responsive wrapping, or controlled horizontal scroll wrappers on wide tables/code blocks).
3. **Typography & Spacing Scaling:** Scale headings, padding, and gaps smoothly from mobile to desktop so content remains scannable at every screen size while respecting `md/NEU_THEME_SPEC.md` contrast and focus-ring rules.
4. **Strict Code Compliance:** Follow `.clinerules/strict-security.md` strictly—no `any`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, `eslint-disable`, or unvalidated shortcuts when writing responsive components.

## Cline Implementation Instruction
When creating or updating pages, layouts, or components, verify layout behavior across mobile, tablet, and desktop viewports and keep reusable layout/breakpoint patterns consistent rather than hardcoding brittle pixel widths inside leaf components.