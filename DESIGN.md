---
version: alpha
name: Jobmetry
description: A clean, lightweight productivity system for job tracking and application management with a calm green accent.
colors:
  primary: "#006552"
  secondary: "#F5F5F5"
  tertiary: "#0B0B0B"
  neutral: "#FCFCFC"
  surface: "#FFFFFF"
  on-surface: "#0B0B0B"
  muted: "#1111110F"
  border-subtle: "#00000008"
  success: "#16A34A"
  warning: "#F59E0B"
  info: "#A855F7"
  error: "#FF4D4F"
  success-soft: "#DCFCE7"
  warning-soft: "#FEF3C7"
  info-soft: "#EDE9FE"
  error-soft: "#FEE2E2"
colors-dark:
  primary: "#2DD4BF"
  primary-hover: "#14B8A6"
  on-primary: "#07090B"
  matrix: "#2DD4BF"
  matrix-soft: "#2DD4BF24"
  secondary: "#171A1F"
  tertiary: "#F8FAFC"
  neutral: "#07090B"
  surface: "#101317"
  on-surface: "#F5F7FA"
  on-surface-secondary: "#94A3B8"
  muted: "#FFFFFF14"
  border-subtle: "#FFFFFF0D"
  success: "#4ADE80"
  warning: "#FBBF24"
  info: "#C084FC"
  error: "#F87171"
  success-soft: "#4ADE8024"
  warning-soft: "#FBBF2424"
  info-soft: "#C084FC24"
  error-soft: "#F8717124"
typography:
  headline-display:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: 600
    lineHeight: 60px
    letterSpacing: -1.2px
  headline-lg:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: 600
    lineHeight: 43px
    letterSpacing: -0.6px
  headline-md:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.45px
  headline-sm:
    fontFamily: Inter
    fontSize: 21px
    fontWeight: 600
    lineHeight: 25px
    letterSpacing: 0px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
  mono-sm:
    fontFamily: Geist Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 14px
  xl: 24px
  full: 9999px
spacing:
  xs: 6px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 80px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "16px 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "#005545"
    textColor: "{colors.neutral}"
    rounded: "{rounded.full}"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "16px 20px"
    height: "48px"
  button-tertiary:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "0px"
  card:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "24px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.full}"
    padding: "14px 16px"
    height: "48px"
  chip-default:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  chip-success:
    backgroundColor: "{colors.success-soft}"
    textColor: "{colors.success}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  chip-warning:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.warning}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  chip-info:
    backgroundColor: "{colors.info-soft}"
    textColor: "{colors.info}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  chip-error:
    backgroundColor: "{colors.error-soft}"
    textColor: "{colors.error}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
---

# Jobmetry

## Overview

Jobmetry feels calm, efficient, and task-oriented, with a friendly startup polish rather than a heavy enterprise tone. The page is airy and spacious, letting a single strong headline, clear calls to action, and a structured data table do the work. The overall mood is modern and practical, aimed at users who want to stay organized while moving quickly through job applications.

## Colors

- **Primary (#006552):** A deep teal-green used for the main brand actions, the primary CTA, active accents, and status emphasis. It communicates progress, reliability, and calm confidence.
- **Secondary (#F5F5F5):** A soft neutral gray used for secondary buttons, cards, and gentle surfaces. It keeps the interface light without feeling stark.
- **Tertiary (#0B0B0B):** The near-black text tone used for headlines, body copy, and navigation. It provides strong contrast and a crisp editorial feel.
- **Neutral (#FCFCFC):** The overall page background, slightly off-white for a softer reading experience than pure white.
- **Surface (#FFFFFF):** Reserved for clean layered surfaces when a stronger separation from the background is needed.
- **On-surface (#0B0B0B):** The default readable foreground color across the UI.
- **Muted (#1111110F):** A very light border tone used for subtle outlines and separators.
- **Border-subtle (#00000008):** An even lighter divider tone for cards and table structure where the design should remain flat and quiet.
- **Success (#16A34A) / Success-soft (#DCFCE7):** Used for positive statuses like Offer and approved outcomes, with a pale green badge background.
- **Warning (#F59E0B) / Warning-soft (#FEF3C7):** Used for in-progress or attention states such as Interviewing.
- **Info (#A855F7) / Info-soft (#EDE9FE):** Used for screening or informational statuses.
- **Error (#FF4D4F) / Error-soft (#FEE2E2):** Used for rejected or failed states with clear but non-aggressive signaling.

### Dark Mode Colors

In Dark Mode, the calm light surfaces shift to a deep black canvas, and the green primary/matrix accent (`#006552`) transforms into **biru tosca (`#2DD4BF`)** to keep contrast crisp and legible without harsh neon glare:

- **Neutral (#07090B):** Deep black primary background across screens.
- **Surface (#101317):** Layered dark container surface for cards, tables, and sheets.
- **Secondary (#171A1F):** Elevated dark neutral for secondary buttons, inputs, and subtle highlights.
- **Primary & Matrix (#2DD4BF) / Matrix-soft (#2DD4BF24):** Biru tosca replacing the light-mode green (`#006552`) for primary actions, active tabs, and matrix/data accents. Uses dark text (`#07090B`) on filled primary buttons (`on-primary`) and deepens to `#14B8A6` on hover/press.
- **On-surface (#F5F7FA) & Secondary text (#94A3B8):** High-contrast readable foregrounds on dark surfaces.
- **Muted (#FFFFFF14) / Border-subtle (#FFFFFF0D):** Hairline borders and quiet dividers that preserve the flat, low-noise depth model without heavy shadows.
- **Semantic Chips (Dark):** Translucent soft fills paired with bright readable foregrounds (Success `#4ADE80` / `#4ADE8024`, Warning `#FBBF24` / `#FBBF2424`, Info `#C084FC` / `#C084FC24`, and Error `#FCA5A5` / `#F8717124`).

### Signature Visual Motif: Dithered Dot-Matrix

A Bayer-dithered halftone pixel matrix acts as the product's visual identity motif, echoing structured spreadsheet cells dissolving into a calm interface:

- **Color adaptation:** Uses calm teal-green (`#006552`) in Light Mode and shifts to biru tosca (`#2DD4BF`) in Dark Mode.
- **Placement & restraint:** Positioned strictly at screen corners (mobile headers) or flanking the primary application table (web hero), fading smoothly to zero opacity before reaching dense body text so text contrast stays >= 4.5:1. Always static (no looping animation).

## Typography

The system is built on Inter, which gives the interface a clean, highly legible, product-first voice. Headlines use 600 weight with tight negative letter spacing, creating a bold but efficient landing-page presence. Body text stays regular-weight and comfortable for scanning dense application data, while labels and controls shift to 500 weight for clarity and hierarchy.

Use the larger headline levels for hero messaging and section intros:

- `headline-display` for the main hero statement
- `headline-lg` and `headline-md` for supporting editorial hierarchy
- `headline-sm` for smaller section headers or card titles

Body and label roles are intentionally restrained:

- `body-lg` for lead paragraphs
- `body-md` for standard page copy
- `body-sm` for compact table or metadata text
- `label-lg`, `label-md`, and `label-sm` for buttons, chips, and navigation

Monospace is not prominent in the screenshot, but `mono-sm` can support timestamps, IDs, or code-like metadata if needed. Uppercase styling is not a defining pattern here; the system relies on weight and spacing rather than all-caps labels.

## Layout & Spacing

The layout is wide and centered, with a strong hero block above a large content table and generous negative space around both. The structure favors a fixed content column inside a roomy viewport, rather than a dense edge-to-edge dashboard. Spacing follows a simple rhythm: `xs` for compact internal gaps, `sm` for control padding and small separations, `md` for section relationships, `lg` for major vertical breaks, and `xl` for generous page breathing room.

Cards and panels use restrained internal padding, typically around 24px, with rounded corners and subtle borders. Controls are horizontally aligned with consistent button heights, and the table uses comfortable row spacing for readability. The result is light, uncluttered, and easy to scan quickly.

## Elevation & Depth

Depth is minimal and mostly conveyed through layering, borders, and contrast rather than shadow. Cards and tables sit on pale surfaces with thin outlines, so hierarchy feels clean and non-intrusive. This flat treatment fits the productivity theme well: information should be easy to read, not visually dramatic.

When emphasis is needed, use color and surface separation instead of large shadows. The strongest visual anchors are the primary button, status chips, and the structured table container.

## Shapes

The shape language is soft and friendly, with a strong preference for pill geometry on buttons and chips. `rounded.full` is the signature radius for interactive controls, giving the brand a polished and approachable feel. Cards use a gentler `rounded.lg` radius to stay modern without becoming overly playful.

This creates a contrast between:

- pill-shaped actions and statuses
- softly rounded content containers
- minimal or no sharp corners in interactive areas

## Components

**Buttons:** The primary action should use `button-primary` with a teal fill, white text, 48px height, and generous horizontal padding. The secondary action uses `button-secondary`, a light gray fill, dark text, and the same rounded pill shape. Hover states should deepen the primary green slightly (`button-primary-hover`) while keeping motion subtle. Tertiary/link-like actions should remain visually quiet with no filled background, matching `button-tertiary`.

**Cards:** Use `card` for content blocks, tables, and feature panels. Keep the background light, border subtle, and corner radius at `rounded.lg`. Avoid heavy shadow treatment; the card should feel like a calm container rather than a floating object.

**Inputs:** Form fields should be broad, clean, and pill-shaped with `input`. Use 48px height, light background, clear text contrast, and modest padding. Keep borders understated so fields blend into the overall interface until focused.

**Chips / Status badges:** Status labels should use the chip variants:

- `chip-success` for positive outcomes like Offer
- `chip-warning` for active/in-progress states like Interviewing
- `chip-info` for screening or neutral processing states
- `chip-error` for rejected/failed outcomes
- `chip-default` for waiting or neutral statuses

Keep chips compact, rounded, and low-noise. Their job is to communicate state instantly without overpowering the row.

**Navigation:** Top-level links should remain understated, using body-sized or label-sized text and minimal chrome. The brand wordmark can be stronger than the nav links, but the overall header should stay light.

**Tables / Lists:** Use a clear column structure, thin row dividers, and consistent alignment. Checkbox controls, row labels, and date fields should remain small and disciplined. The table container should feel spacious enough for scanning but compact enough to support dense data.

## Do's and Don'ts

- Do keep the interface airy, with generous whitespace around the hero and primary content blocks.
- Do use Inter for most UI text and reserve heavier weights for headings and key actions.
- Do prefer pill-shaped buttons and chips, especially for primary actions and status indicators.
- Do rely on subtle borders and surface contrast instead of pronounced shadows.
- Do keep accent usage centered on the teal primary color; let the rest of the UI stay neutral.
- Don't introduce large, dramatic shadows or glossy effects.
- Don't use harsh or saturated colors for general UI chrome; reserve semantic colors for status chips and alerts.
- Don't make cards or buttons angular when the system clearly favors soft rounding.
