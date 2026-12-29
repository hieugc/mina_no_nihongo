---
name: "Minna Studio"
description: "A warm, focused Japanese language learning design system balancing washi-paper light surfaces, deep sumi-ink navigation, and vermilion torii accents."
---

## Overview

Minna Studio is a Vietnamese-language Japanese learning platform (Minna no Nihongo N5 & N4, JLPT practice, Kanji, Kaiwa video, and SRS review). The interface blends **editorial calm** with **structured gamified clarity**: warm washi-ivory backgrounds reduce eye fatigue during long study sessions, while crisp white content cards, deep sumi-ink navigation rails, and vermilion torii-red accents establish clear visual hierarchy.

- **Brand Personality:** Encouraging, disciplined, culturally grounded, and clutter-free.
- **Target Audience:** Vietnamese learners preparing for JLPT N5–N4 who need dense bilingual (Vietnamese + Japanese with Furigana) study tools without visual noise.
- **Design Style:** Modern Editorial Utility — flat tonal layering, 1px hairline borders, high-legibility bilingual typography, and purposeful micro-gamification (streaks, XP, mastery states).

## Colors

The palette pairs a **Torii Vermilion** primary for active study states and primary CTAs with a **Sumi Ink** dark rail and secondary action tone, grounded on warm **Washi Ivory** surfaces. Semantic emerald green marks mastered lessons and correct quiz answers, while warm amber highlights daily streaks and XP rewards.

- **Primary (Torii Vermilion):** Used for active navigation pills, primary action buttons ("Kiểm tra", "Nộp bài"), audio play controls, and progress indicators.
- **Secondary / Rail Ink (Sumi Navy):** Used for the persistent left icon rail, sticky bottom audio player bar, primary dark progression buttons ("Câu tiếp theo"), and high-contrast Japanese/Vietnamese headings.
- **Success & Streak:** Emerald green communicates mastery and correct answers (always paired with a checkmark icon or label); warm amber highlights study streaks and XP.

```yaml
colors:
  rail-ink: "#131C2B"
  on-rail-ink: "#F5F0E7"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#ECFDF5"
  on-success-container: "#14532D"
  streak-container: "#FEF3C7"
  on-streak-container: "#78350F"
  light:
    primary: "#AD0A25"
    on-primary: "#FFFFFF"
    primary-container: "#D12C3A"
    on-primary-container: "#FFEFED"
    secondary: "#565F71"
    on-secondary: "#FFFFFF"
    secondary-container: "#D7E0F6"
    on-secondary-container: "#1E293B"
    tertiary: "#844600"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#A85A00"
    on-tertiary-container: "#FFEFE6"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FEF9F0"
    on-background: "#1D1C16"
    surface: "#FEF9F0"
    surface-dim: "#DED9D1"
    surface-bright: "#FEF9F0"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8F3EA"
    surface-container: "#F2EDE5"
    surface-container-high: "#EDE8DF"
    surface-container-highest: "#E7E2D9"
    on-surface: "#1D1C16"
    surface-variant: "#FFDAD8"
    on-surface-variant: "#5B403F"
    outline: "#7A7770"
    outline-variant: "#E3DFD7"
    inverse-surface: "#32302B"
    inverse-on-surface: "#F5F0E7"
    inverse-primary: "#FFB3B1"
  dark:
    primary: "#FFB3B1"
    on-primary: "#680011"
    primary-container: "#D12C3A"
    on-primary-container: "#FFEFED"
    secondary: "#BEC7DC"
    on-secondary: "#283141"
    secondary-container: "#40495B"
    on-secondary-container: "#E2E8F0"
    tertiary: "#FFB77D"
    on-tertiary: "#4D2600"
    tertiary-container: "#A85A00"
    on-tertiary-container: "#FFEFE6"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#15130F"
    on-background: "#E7E2D9"
    surface: "#15130F"
    surface-dim: "#15130F"
    surface-bright: "#3B3933"
    surface-container-lowest: "#0F0E0A"
    surface-container-low: "#1D1C16"
    surface-container: "#21201A"
    surface-container-high: "#2C2A24"
    surface-container-highest: "#36352F"
    on-surface: "#E7E2D9"
    surface-variant: "#5B403F"
    on-surface-variant: "#E3BEBC"
    outline: "#AA8987"
    outline-variant: "#5B403F"
    inverse-surface: "#E7E2D9"
    inverse-on-surface: "#32302B"
    inverse-primary: "#BA182C"
```

## Typography

Minna Studio uses a three-role Google Fonts strategy tuned for Vietnamese diacritics and Japanese Kana/Kanji legibility:

- **Headline (`Plus Jakarta Sans`):** Geometric sans-serif for lesson titles, dashboard hero greetings, and large Japanese prompt headings.
- **Body (`Be Vietnam Pro`):** Neo-grotesque sans-serif engineered for crisp Vietnamese diacritics and balanced UI labels at small sizes.
- **Mono (`Spline Sans Mono`):** Tabular monospace for countdown timers (`28:45`), audio timestamps (`01:42 / 03:25`), playback speeds (`1.0x`), and XP counters.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Be Vietnam Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The desktop workspace uses an **Asymmetric Two-Column Workspace** anchored by a fixed left navigation rail (`64px` icon rail on study views; `220px` sidebar on the Dashboard), a `64px` top utility bar with breadcrumbs and global search, and a `64px` sticky bottom audio player bar when media is active.

- **Main Canvas (~65%–70%):** Houses the primary lesson, reading passage, video player, or quiz card.
- **Sticky Utility Panel (`340px`–`380px`):** Houses secondary reference tools (vocabulary list, Kanji stroke order, question navigator grid, or SRS breakdown).
- **Responsive Reflow:** Below `1024px`, the sticky utility panel stacks below the main canvas; below `768px`, the left rail collapses into a bottom navigation bar or slide-over drawer.
- **Spacing Rhythm:** Built on an 8px base scale with a 4px half-step for tight icon-to-label pairing and Furigana ruby spacing.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 24px
```

## Elevation & Depth

Minna Studio relies on **tonal surface layering** and **crisp 1px hairline borders** rather than heavy drop shadows:

- **Base Canvas (`surface`):** Warm ivory `#FEF9F0` provides a calm reading ground.
- **Primary Cards (`surface-container-lowest`):** Pure `#FFFFFF` cards sit cleanly on the ivory canvas with a `1px solid` hairline border (`outline-variant`).
- **Nested Content (`surface-container-low` / `surface-container`):** Grammar formulas, example boxes, and inactive filter pills use subtle warm-gray fills without borders or shadows.
- **Floating Popovers:** Vocabulary quick-save tooltips (`+ Lưu sổ từ`) and dropdowns use a soft ambient shadow (`0 8px 24px rgba(19, 28, 43, 0.08)`) paired with a `1px` border.

## Shapes

Corner radii are soft, approachable, and consistent across cards, controls, and pills:

- **Cards & Containers:** `16px` (`lg`) for main lesson/quiz cards and `12px` (`md`) for nested example blocks and secondary panels.
- **Buttons & Inputs:** `8px` (`DEFAULT`) for rectangular action buttons, search inputs, and quiz option rows.
- **Pills & Badges:** `9999px` (`full`) for filter tabs, streak/XP badges, status chips, and circular audio play buttons.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, responsive, and never distracts from reading or listening comprehension. All transitions respect `prefers-reduced-motion` and animate only `transform` and `opacity`.

- **Interactive Feedback:** Button hovers, quiz option selection, and tab switches settle in `120ms`.
- **Popovers & Drawers:** Vocabulary lookup popovers and SRS result banners decelerate smoothly in `200ms`.
- **Audio & Progress Bars:** Progress fills and waveform scrubbers transition linearly to match real-time playback.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Minna Studio speaks in a **clear, encouraging, and structured** Vietnamese voice paired with authentic Japanese examples:

- **Tone of Voice:** Supportive tutor — concise, direct, and motivating ("Chính xác!", "Hãy thử lại nhé", "Ôn 18 từ ngay"). Avoids overly casual slang or robotic system jargon.
- **Capitalisation:** Sentence case for all Vietnamese headings, buttons, navigation items, and helper copy (`Học tiếp Bài 26`, `Lưu vào sổ từ`, `Hiện Furigana`).
- **Terminology:** Consistent study terms across all screens: *Bài học* (Lesson), *Từ vựng* (Vocabulary), *Ngữ pháp* (Grammar), *Nghe hiểu* (Listening), *Đọc hiểu* (Reading), *Chuỗi* (Streak), *Ôn tập SRS* (Spaced Repetition).
- **Action Labels:** Verb-first outcome phrases (`Kiểm tra`, `Câu tiếp theo`, `Nghe lại`, `Nộp bài`, `Gửi link cứu chuỗi`).
- **Numbers & Timestamps:** Monospace tabular numerals for timers (`28:45`), audio progress (`01:42 / 03:25`), and completion ratios (`32 / 50 bài`, `11 / 30 đã trả lời`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
