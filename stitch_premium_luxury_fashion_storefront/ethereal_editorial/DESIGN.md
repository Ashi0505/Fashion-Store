---
name: Ethereal Editorial
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#444748'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#755a2a'
  on-secondary: '#ffffff'
  secondary-container: '#fcd89c'
  on-secondary-container: '#775d2d'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#131b2e'
  on-tertiary-container: '#7c839b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#ffdea9'
  secondary-fixed-dim: '#e5c188'
  on-secondary-fixed: '#271900'
  on-secondary-fixed-variant: '#5b4315'
  tertiary-fixed: '#dae2fd'
  tertiary-fixed-dim: '#bec6e0'
  on-tertiary-fixed: '#131b2e'
  on-tertiary-fixed-variant: '#3f465c'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
  border-subtle: '#E5E7EB'
  text-muted: '#6B7280'
  surface-white: '#FFFFFF'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.1em
  label-md:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  max-width: 1400px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style

This design system embodies the intersection of high-fashion editorial aesthetics and modern digital precision. It is crafted for a discerning audience that values curated experiences over mass-market saturation. The brand personality is poised, sophisticated, and intentionally quiet, allowing imagery and product craftsmanship to take center stage.

The design style is **Minimalist / Editorial**. It utilizes high-contrast typography, expansive whitespace (macro-spacing), and a structured layout reminiscent of physical fashion lookbooks. By stripping away unnecessary UI ornamentation, the system directs all focus toward the tactile quality of the photography and the elegance of the typographic hierarchy.

## Colors

The palette is rooted in a monochromatic foundation to ensure timelessness, with strategic use of "Matte Gold" to signify luxury and "Deep Navy" for depth in interactive elements.

- **Primary:** The core text and structural color, used for high-impact headers and primary CTAs.
- **Secondary (Matte Gold):** Reserved for accents, price points, or premium membership indicators. It should be used sparingly to maintain its "precious" feel.
- **Neutral / Secondary Background:** A soft off-white (`#FAFAFA`) used to distinguish sections or card backgrounds from the pure white (`#FFFFFF`) page canvas.
- **Borders:** Extremely subtle gray (`#E5E7EB`) lines are used to provide structure without breaking the visual flow of the whitespace.

## Typography

The typographic strategy relies on the tension between the classical elegance of **Playfair Display** (Serif) and the geometric modernism of **Montserrat** (Sans-Serif).

- **Headlines:** Use Playfair Display for all major headings. Large display sizes should use tighter letter-spacing to mimic high-end magazine mastheads.
- **Body:** Montserrat provides high legibility for product descriptions and editorial copy. Maintain a generous line-height (1.6) to enhance the airy, premium feel.
- **Labels:** Small labels, category tags, and "Overlines" should use Montserrat in uppercase with increased letter-spacing to create a sense of architectural balance.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy on desktop, centered within a 1400px container to ensure images maintain their intended composition.

- **Desktop (1200px+):** 12-column grid with 24px gutters. Use asymmetrical compositions (e.g., a product taking 7 columns while text takes 4) to create editorial interest.
- **Tablet (768px - 1199px):** 8-column grid with 40px side margins. Content reflows into simpler stacks.
- **Mobile (< 768px):** 4-column grid with 20px margins. Headlines should scale down significantly to avoid awkward line breaks.
- **Whitespace:** Use "Section Gaps" of 120px+ between major content blocks to give the brand room to breathe.

## Elevation & Depth

This design system avoids heavy shadows to maintain its minimalist aesthetic. Depth is communicated through **Tonal Layering** and **Soft Ambient Occlusion**.

- **Surface Strategy:** Use `#FAFAFA` surfaces on top of `#FFFFFF` backgrounds to create a subtle hierarchy of information.
- **Shadows:** When necessary (e.g., floating cards or menus), use ultra-diffused shadows: `0px 10px 30px rgba(0, 0, 0, 0.04)`. The shadow should feel like a soft glow of depth rather than a hard drop shadow.
- **Glassmorphism:** The sticky navigation bar uses a subtle backdrop-blur (12px) with a 90% opaque white background to maintain legibility while hinting at the content passing beneath it.

## Shapes

The shape language is refined and "Softly Tailored." While a strictly brutalist luxury brand might use sharp corners, this system uses a consistent 8px to 12px radius to evoke a more approachable, modern sense of luxury.

- **Standard Elements:** Buttons, input fields, and small UI components use the base 8px (`0.5rem`) radius.
- **Product Cards:** Use a larger 12px or 16px radius to frame photography elegantly.
- **Buttons:** Primary buttons can optionally use a full-pill shape (3) when the brand needs to appear more contemporary or "lifestyle" focused.

## Components

- **Buttons:** Primary buttons are solid `#111111` with white Montserrat labels. Hover states involve a subtle shift to Matte Gold or a slight lift with a soft shadow. Secondary buttons use a fine 1px border.
- **Product Cards:** Large-format cards with minimal metadata. Prices are displayed in Matte Gold. Images should have a subtle "zoom-in" effect on hover.
- **Input Fields:** Utilize "Floating Labels" that sit within the border-box. When focused, the border transitions from `#E5E7EB` to `#111111`.
- **Chips:** Small, pill-shaped tags used for sizes or categories. Use a neutral background (`#F5F5F5`) with a 12px uppercase Montserrat font.
- **Navigation:** A sticky top-bar with a blur effect. Navigation links should have a simple underline animation that grows from the center on hover.
- **Modals:** Centered overlays with significant padding (48px+) and a soft, large-scale entrance animation (fade and slight scale up).