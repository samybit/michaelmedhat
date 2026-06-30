# Design Rules: Organic Elegance & Japandi Style

This document outlines the strict UI/UX design language and styling rules enforced across this portfolio application. Use these guidelines when creating new layouts, components, or content blocks.

---

## 1. Color Palette
Maintain a soft, warm, and highly breathable palette that feels grounded in nature. Avoid flat, high-contrast, or overly saturated artificial colors.

- **Backgrounds**: Warm off-whites that simulate plaster or alabaster:
  - Alabaster base: `#faf8f5` (Tailwind: `bg-alabaster`)
  - Warm cream contrast: `#f4efea` (Tailwind: `bg-cream`)
- **Foregrounds / Typography**: Soft dark tones that avoid pure black:
  - Deep Espresso: `#241f1e` (Tailwind: `text-espresso`)
  - Soft Charcoal: `#35302f` (Tailwind: `text-charcoal`)
- **Accents**: Muted, earthy tones representing nature:
  - Soft Sage: `#828f7c` (Tailwind: `text-sage`, `bg-sage`)
  - Dusty Rose: `#bca39e` (Tailwind: `text-rose`, `bg-rose`)
  - Pale Terracotta: `#cca496` (Tailwind: `text-terracotta`, `bg-terracotta`)

---

## 2. Shapes & Borders
Strictly avoid sharp 90-degree corners or harsh grid dividing lines. Elements should flow organically.

- **Border Radii**: Rely on rounded, curved elements:
  - Standard containers: `rounded-2xl` or `rounded-3xl`
  - Control elements / buttons: `rounded-full` (pill-shaped)
- **Dividing Lines**: Do not use solid dark borders. Instead, use soft, low-opacity borders (e.g., `border-rose/10` or `border-rose/5`).
- **Organic Image Masks**: Use asymmetrical, fluid border-radii for key images to mimic organic shapes like pebbles or leaves.
  - Custom utility classes: `.organic-mask-1`, `.organic-mask-2`, `.organic-mask-3`

---

## 3. Depth & Lighting
Design layers should float softly rather than sit flat against the screen.

- **Shadow System**: Low-opacity, highly diffused shadows to simulate gentle afternoon sunlight:
  - `shadow-diffused`: `0 10px 40px -10px rgba(36, 31, 30, 0.05)`
  - `shadow-diffused-lg`: `0 20px 50px -15px rgba(36, 31, 30, 0.08)`
- **Glassmorphism**: Utilize backdrop blurs for floating control bars and overlays:
  - Floating Nav / Modals: `.glass-panel` (backdrop blur `16px` combined with low-opacity white-cream background and subtle borders).

---

## 4. Typography
Create high-contrast, airy typographic hierarchy.

- **Headings**: Massive, breathable titles set in an elegant Serif font (e.g., `Playfair Display` mapped to `font-serif`). Make generous use of italic weights for artistic emphasis.
- **Body Text**: Clean, light, humanist Sans-serif (e.g., `Outfit` mapped to `font-sans`).
- **Formatting**:
  - Keep letters readable: avoid tight character tracking.
  - Maintain generous line heights (`leading-relaxed`) and letter spacing (`tracking-wide` or `tracking-widest` for uppercase labels).
  - Avoid aggressive, tightly-tracked uppercase block letters.

---

## 5. Animations & Transitions
Transitions must feel fluid, slow, and natural, mimicking slow breathing. Never snappy, mechanical, or abrupt.

- **Viewport Reveals**: Use the client-side `ScrollReveal` component to softly fade elements and slide them up slightly on scroll.
- **Easing Curve**: Use custom bezier values for motion curves:
  - Easing: `[0.22, 1, 0.36, 1]` or `[0.16, 1, 0.3, 1]`
- **Interactive States**: Hover transitions for scales and colors should utilize long durations (e.g., `duration-500` or `duration-[1500ms]` for image scales).

---

## 6. Layout Rhythm
Maintain a strict mobile-first approach. For desktop viewports, avoid rigid symmetric grids.

- **Asymmetry**: Offset grid items vertically (e.g., using translating offsets like `md:translate-y-12` on alternating columns) to create a rhythmic, editorial feel.
- **Negative Space**: Embrace high amounts of whitespace (margins/paddings like `py-24` or `gap-36`) to allow architectural images to breathe.
