# Neu Theme Specification — Flat, Emboss & Deboss Tokens & Classes

## Scope
Define a unified neumorphic (neu) design system using CSS custom properties and utility classes for **flat**, **embossed**, and **debossed** surface treatments. These tokens live in `src/app/globals.css` and are referenced by components throughout the app.

---

## 1. Core Design Philosophy
- **Neumorphic (Neu)**: Soft-shaded 3D surfaces using light/drop shadows on a neutral background
- **Flat**: Pure, unembellished colors without shadow treatment
- **Emboss** (raised): Light source from top-left, creating raised surfaces
- **Deboss** (pressed): Opposite shadows for pressed/caved-in appearance
## 2. CSS Custom Properties (Variables)

### 2.1 Base Colors & Surfaces
```css
/* Core palette */
--neu-bg-base: #e0e5ec;           /* Primary background surface */
--neu-text-primary: #4a4a4a;      /* Main text color */
--neu-text-secondary: #7a7a7a;    /* Muted secondary text */
--neu-text-inverse: #ffffff;      /* Inverse text for dark surfaces */

/* Surface tones */
--neu-surface-flat: #e0e5ec;      /* Flat background - no shadows */
--neu-surface-emboss: #e0e5ec;    /* Raised surface base */
--neu-surface-deboss: #d1d6dc;    /* Pressed surface base (slightly darker) */
```

### 2.2 Light & Shadow Values
```css
/* Light source direction: top-left at 135deg */
--neu-light-color: rgba(255, 255, 255, 0.7);
--neu-shadow-color: rgba(40, 48, 60, 0.12);

/* Shadow amounts */
--neu-shadow-light: 2px 2px 4px var(--neu-shadow-color);   /* Light highlight */
--neu-shadow-dark: -2px -2px 4px var(--neu-light-color);   /* Dark recess */
--neu-shadow-soft: 0px 1px 2px var(--neu-shadow-color), 
                    0px 2px 4px var(--neu-shadow-color);    /* Softer, subtle depth */
```

### 2.3 Border & Radius Tokens
```css
/* Borders - subtle for neumorphism */
--neu-border-radius-sm: 6px;
--neu-border-radius-md: 10px;
--neu-border-radius-lg: 16px;
--neu-border-radius-xl: 24px;

/* Border width - minimal */
--neu-border-width: 0.5px;
## 3. Neumorphic Utility Classes

### 3.1 Flat Surfaces (`.neu-flat-*`)
Pure color surfaces without shadow treatment. Use for active states, alerts, or high-contrast elements.

```css
/* Examples */
.neu-flat-primary    { background: var(--neu-surface-flat); }
.neu-flat-secondary  { background: #a0b0c0; }
.neu-flat-on-primary { color: var(--neu-text-inverse); }
```

### 3.2 Embossed Surfaces (`.neu-emboss-*`)
Raised surfaces with light top-left and dark bottom-right shadows.

```css
/* Base emboss */
.neu-emboss-base {
  background: var(--neu-surface-emboss);
  box-shadow: 
    calc(var(--neu-shadow-light) * -1) calc(var(--neu-shadow-dark) * -1) var(--neu-shadow-color),
    var(--neu-shadow-light) calc(var(--neu-shadow-dark) * -1) rgba(255,255,255,0.3);
}

/* Variant with light source */
.neu-emboss-raised {
  background: var(--neu-surface-emboss);
  box-shadow: 
    2px 2px 4px var(--neu-shadow-color),      /* Bottom-right shadow */
    -2px -2px 4px rgba(255,255,255,0.8);    /* Top-left highlight */
}
## 4. Component-Specific Tokens

### 4.1 Button Variants
```css
/* Primary button */
--neu-button-primary-bg: linear-gradient(
  135deg,
  #6b7280 0%,
  #4a5568 50%,
  #3b4252 100%
);

/* Secondary button */
--neu-button-secondary-bg: #e0e5ec;
--neu-button-secondary-shadow: 2px 2px 4px rgba(0,0,0,0.1);

/* Danger button */
--neu-button-danger-bg: linear-gradient(
  135deg,
  #dc2626 0%,
  #b91c1c 50%,
  #991b1b 100%
);
```

### 4.2 Input Fields
```css
/* Focused input */
--neu-input-focus-ring: 0 0 0 3px rgba(99, 102, 241, 0.3);

/* Disabled input */
--neu-input-disabled-bg: #d0d5dd;
--neu-input-disabled-text: #999;
```

### 4.3 Cards & Containers
```css
/* Card with subtle shadow */
--neu-card-shadow: 
  0px 1px 2px rgba(0,0,0,0.05),
  0px 2px 4px rgba(0,0,0,0.08);

/* Section divider */
--neu-section-divider: 1px solid rgba(0,0,0,0.06);
```

---

## 5. Responsive Considerations (see RESPONSIVE_VIEW_SPEC.md)
Apply neu tokens consistently across mobile (<768px), tablet (768-1023px), and desktop (>=1024px) viewports. Use CSS custom properties so responsive adjustments can be made without duplicating shadow values.

---

## 6. Usage Guidelines
1. **Import `globals.css`**: Include this file in your Next.js app layout or page via `<style>` tag or CSS module import.
2. **Use utility classes**: Apply `.neu-flat-*`, `.neu-emboss-*`, `.neu-deboss-*` directly to HTML elements or extend React components.
3. **Extend with custom properties**: Override `--neu-shadow-light`, `--neu-bg-base`, etc., via Tailwind-like `className="bg-[var(--neu-surface-emboss)]"` or CSS modules if needed.
4. **Maintain consistency**: All surfaces should respect the light source direction (top-left at 135deg).

---

## 7. References
- `.clinerules/strict-security.md` - Never use `any`, `@ts-ignore`, etc.
- `md/RESPONSIVE_VIEW_SPEC.md` - Breakpoint rules for mobile/tablet/desktop
- `md/styleguide_reference_page_guide.md` - Styleguide page structure
```

### 3.3 Debossed Surfaces (`.neu-deboss-*`)
Pressed/caved-in surfaces with reversed shadows.

```css
/* Base deboss */
.neu-deboss-base {
  background: var(--neu-surface-deboss);
  box-shadow: 
    calc(var(--neu-shadow-light) * -1) calc(var(--neu-shadow-dark) * -1) rgba(0,0,0,0.15),
    calc(var(--neu-shadow-light) * -1) calc(var(--neu-shadow-dark) * -1) var(--neu-shadow-color);
}

/* Variant with deeper impression */
.neu-deboss-pressed {
  background: #d8dde4;
  box-shadow: 
    -2px -2px 5px rgba(0,0,0,0.15),          /* Bottom-right highlight */
    2px 2px 5px var(--neu-shadow-color);      /* Top-left shadow (reversed) */
}
```

### 3.4 Combined Classes
```css
/* All-in-one utility classes */
.neu-flat        { /* flat style */ }
.neu-emboss      { /* embossed/raised style */ }
.neu-deboss      { /* debossed/pressed style */ }
```
```

### 2.4 Typography
```css
/* Font stack */
--neu-font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Heading sizes */
--neu-text-xs: 0.75rem;   /* 12px */
--neu-text-sm: 0.875rem;  /* 14px */
--neu-text-base: 1rem;    /* 16px */
--neu-text-lg: 1.25rem;   /* 20px */
--neu-text-xl: 1.5rem;    /* 24px */
--neu-text-2xl: 2rem;     /* 32px */

/* Font weights */
--neu-font-weight-normal: 400;
--neu-font-weight-medium: 500;
--neu-font-weight-bold: 600;
```

### 2.5 Spacing & Sizing
```css
/* Spacing scale */
--neu-space-1: 0.25rem;   /* 4px */
--neu-space-2: 0.5rem;    /* 8px */
--neu-space-3: 0.75rem;   /* 12px */
--neu-space-4: 1rem;      /* 16px */
--neu-space-5: 1.25rem;   /* 20px */
--neu-space-6: 1.5rem;    /* 24px */

/* Container widths */
--neu-container-sm: 30ch;
--neu-container-md: 45ch;
--neu-container-lg: 70ch;
```
