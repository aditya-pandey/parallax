---
name: Editorial Intelligence
colors:
  surface: '#fcf8f7'
  surface-dim: '#ddd9d8'
  surface-bright: '#fcf8f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3f2'
  surface-container: '#f1edec'
  surface-container-high: '#ebe7e6'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#454843'
  inverse-surface: '#313030'
  inverse-on-surface: '#f4f0ef'
  outline: '#757873'
  outline-variant: '#c5c7c1'
  surface-tint: '#5e5f5c'
  primary: '#5e5f5c'
  on-primary: '#ffffff'
  primary-container: '#fdfcf8'
  on-primary-container: '#747471'
  inverse-primary: '#c7c7c3'
  secondary: '#5f5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e4e2e1'
  on-secondary-container: '#656464'
  tertiary: '#4e5f7e'
  on-tertiary: '#ffffff'
  tertiary-container: '#fdfbff'
  on-tertiary-container: '#647495'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e3e2df'
  primary-fixed-dim: '#c7c7c3'
  on-primary-fixed: '#1b1c1a'
  on-primary-fixed-variant: '#464744'
  secondary-fixed: '#e4e2e1'
  secondary-fixed-dim: '#c8c6c6'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#474747'
  tertiary-fixed: '#d7e2ff'
  tertiary-fixed-dim: '#b6c7eb'
  on-tertiary-fixed: '#081b38'
  on-tertiary-fixed-variant: '#374765'
  background: '#fcf8f7'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Manrope
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.03em
  headline-xl:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.1em
  caption:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: '0'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  margin-mobile: 24px
  margin-desktop: 64px
  gutter: 32px
  section-gap: 128px
  max-width: 1440px
---

## Brand & Style

The design system is anchored in the "Modern Swiss" aesthetic—a philosophy that prioritizes content through mathematical precision, rigorous alignment, and intentional whitespace. The target audience is the global intellectual elite: researchers, analysts, and decision-makers who require high-density information without the cognitive load of a typical "dashboard."

The UI evokes an atmosphere of **quiet authority**. By mixing the functional clarity of Apple’s interface design with the timeless, physical presence of a high-end publication like *Monocle*, the design system establishes a sense of permanence and reliability. It rejects transient trends like heavy gradients or neon accents in favor of tactile surfaces, sharp edges, and a sophisticated, warm color palette.

**Key Stylistic Pillars:**
- **Asymmetric Balance:** Utilizing whitespace as a structural element, not just "empty space."
- **Restrained Ornamentation:** Decorative elements are limited to hairline strokes and subtle material shifts.
- **Typographic Dominance:** Information hierarchy is established through weight, scale, and rhythm rather than color or shadows.

## Colors

The palette is rooted in the physical world, mimicking premium paper stocks and archival inks.

- **Primary (Surface):** `#FDFCF8` (Warm Ivory). This is the foundation of the interface, providing a softer, more readable background than stark white, reducing eye strain during long editorial sessions.
- **Secondary (Content):** `#2D2D2D` (Soft Graphite). Used for primary body text and core structural elements. It provides high contrast without the "vibration" of true black.
- **Tertiary (Strategic):** `#1A2B48` (Muted Navy). Reserved for navigational anchors, secondary actions, and data-heavy visualizations where "intelligence" needs to be signaled.
- **Quaternary (Emphasis):** `#A67C52` (Restrained Bronze). Used sparingly for high-level insights, AI-generated highlights, or "premium" features.
- **Neutral (Dividers/Borders):** `#EAE7DF`. A slightly deeper version of the ivory base used for hairline borders and subtle structural separations.

## Typography

The typographic system is a dialogue between **Manrope** (modern, geometric headlines) and **Inter** (clinical, readable body text). To reinforce the "AI-native" intelligence aspect, **JetBrains Mono** is introduced for small labels and metadata, suggesting a layer of data-driven precision beneath the editorial surface.

**Usage Guidelines:**
- **Hierarchy:** Use extreme scale differences. A large display headline should often sit next to a very small, monospaced label.
- **Line Length:** Body text should never exceed 700px in width to maintain optimal editorial readability.
- **Rhythm:** Stick to a strict baseline grid. All vertical spacing should be a multiple of 4px or 8px.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid** model. While the content container has a maximum width of 1440px to ensure readability, the background and peripheral navigation elements may scale to fill the viewport.

**The Grid:**
- **Desktop:** 12-column grid with a wide 32px gutter. This generous guttering creates the "breatheable" luxury feel of a print magazine.
- **Breakpoints:** 
  - Mobile (<768px): 4 columns, 24px margins.
  - Tablet (768px - 1024px): 8 columns, 40px margins.
  - Desktop (>1024px): 12 columns, 64px margins.

**Vertical Rhythm:** Spacing between sections should be aggressive (128px+) to signal transitions in topic or focus, reinforcing the "calm" aesthetic by preventing content overcrowding.

## Elevation & Depth

This design system avoids traditional drop shadows. Instead, depth is conveyed through **Tonal Layering** and **Hairline Outlines**.

- **Level 0 (Base):** The primary Ivory surface (`#FDFCF8`).
- **Level 1 (Subtle Inset):** A slight darkening (`#F5F3ED`) used for sidebar backgrounds or search fields to suggest they are "cut into" the paper.
- **Level 2 (Floating/Active):** Elements that appear to sit on top of the base layer use a 1px solid border (`#EAE7DF`). 
- **AI Layers:** Only AI-driven insights or "active" analysis states may use a very soft, diffused shadow—tinted with the Tertiary Navy (`#1A2B48` at 4% opacity) to provide a "glow" of intelligence rather than a physical shadow.

## Shapes

The shape language is primarily **rectilinear and sharp**. 

- **Primary Elements:** Buttons, cards, and input fields use a `0.25rem` (4px) radius. This provides just enough softness to feel modern and accessible while maintaining the "Swiss" grid-like structure.
- **Interactive Elements:** Small chips or tags use the same `0.25rem` radius. 
- **Exceptions:** No pill shapes or circles should be used, except for profile avatars or specific status indicators. The goal is to feel like a structured document, not a playful mobile app.

## Components

**Buttons:**
- **Primary:** Solid `#2D2D2D` with `#FDFCF8` text. Sharp 4px corners. No gradients.
- **Secondary:** Hairline border (`1px solid #2D2D2D`) with no background.
- **Accent (AI):** Solid `#1A2B48` with a subtle `JetBrains Mono` label for "Run Intelligence" actions.

**Input Fields:**
- Understated. A single bottom border (`1px solid #EAE7DF`) is preferred for a "form-like" editorial feel, or a full 4px rounded box with a `#F5F3ED` background for search.

**Editorial Cards:**
- No shadows. Use a `1px solid #EAE7DF` border. Headers within cards should use `Manrope` and metadata should use `JetBrains Mono` at `12px`.

**The Intelligence Rail:**
- A unique component to the design system: a slim vertical or horizontal bar that houses AI-insights. It uses the `#1A2B48` (Navy) as a subtle background tint or accent line to distinguish "machine" thoughts from "human" editorial content.

**Lists:**
- High-contrast typography. Use the `label-caps` style for category headers and ensure generous vertical padding (24px+) between list items.