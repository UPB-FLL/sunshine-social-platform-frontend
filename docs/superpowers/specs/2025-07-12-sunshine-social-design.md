# Sunshine Social Website Design Specification

**Date:** 2025-07-12
**Type:** Agency Website Design
**Status:** Approved

---

## Project Overview

**Client:** Sunshine Social - A full-service social media design and marketing agency

**Purpose:** Lead generation website to attract potential clients and encourage contact/quote requests

**Target Audience:** All client types (small businesses, startups, e-commerce, B2B)

**Services:** Social media management, content creation, paid advertising, influencer marketing, analytics/reporting, brand strategy

**Structure:** Hybrid - Key sections on homepage with deeper pages for services/portfolio (future expansion)

**Brand Personality:** Bold and energetic - Vibrant colors, dynamic animations, confident messaging (inspired by Stripe, Notion)

---

## Design System

### Color Palette

```
Primary Gradient: Sunrise Orange → Radiant Pink
Sunrise Orange:   #FF6B35
Golden Yellow:    #FFB800
Sky Blue:         #00B4D8
Deep Ocean:       #072F4F
Radiant Pink:     #FF4D8B
Cream:            #FAF7F2
```

**Usage:**
- Primary gradient: Hero backgrounds, CTAs
- Accent: Highlights, icons
- Text: Deep Ocean (primary), lighter shades for body
- Background: Cream (sections), with gradient overlays

### Typography

**Display face:** `Space Grotesk` or `Syne` - Bold, geometric, confident
**Body face:** `Inter` or `Plus Jakarta Sans` - Highly readable, modern
**Accent face:** `Space Mono` - For captions, data, small labels

**Type Scale:**
- Hero: 4-6rem (Display, 700-800 weight)
- Section titles: 2.5-3.5rem (Display, 600-700)
- Body: 1rem (Body, 400-500)
- Captions: 0.875rem (Mono, 400)

### Layout Principles

- **Container:** Max 1280px, centered
- **Grid:** 12-column, flexible
- **Spacing:** Generous - 8px base unit, 4rem+ section padding
- **Border radius:** 16px for cards, 8px for buttons (friendly but not playful)

### Signature Element

**Animated gradient hero** that shifts through sunrise colors (orange → pink → yellow) with a subtle grain texture overlay. The gradient shifts position on scroll, creating a "sunshine moving across the sky" effect.

---

## Page Sections

### 1. Hero Section

**Purpose:** Immediate impact + conversion path

**Content:**
- Primary headline: "Your Brand, Radiating"
- Subheadline: "Social media marketing that makes your business shine. We craft strategies, content, and campaigns that turn followers into customers."
- Primary CTA: "Get Your Free Social Media Audit" → Contact form
- Secondary CTA: "See Our Work" → Portfolio section
- Social proof bar: "Trusted by growth-focused brands" with client logos

**Visual Treatment:**
- Background: Animated gradient (Sunrise Orange → Radiant Pink → Golden Yellow)
- Grain texture overlay
- Floating abstract "sun ray" shapes that animate on scroll
- Typography: Hero headline in Display at 5rem, Deep Ocean text
- CTAs: Solid Deep Ocean button + outline version

**Behavior:**
- Gradient shifts colors on idle, shifts position on scroll
- Sun ray shapes follow scroll position subtly
- CTA buttons: hover lift + shadow bloom

---

### 2. Services Section

**Purpose:** Showcase comprehensive service offerings

**Content:**
- Section title: "Everything You Need to Shine"
- Intro: "From strategy to execution, we handle every aspect of your social presence."
- 6 Service cards in 2x3 grid:
  1. Social Strategy
  2. Content Creation
  3. Paid Advertising
  4. Community Management
  5. Influencer Partnerships
  6. Analytics & Reporting
- Section CTA: "Ready to Glow? → Contact Us"

**Visual Treatment:**
- White cards on Cream background, 16px border radius
- Hover: Card lifts, shadow expands, orange glow at bottom edge
- Icons: Simple, bold line icons in Sunrise Orange
- Typography: Service titles in Display Semi-Bold (1.5rem)

**Behavior:**
- Staggered fade-in animation on scroll
- Hover: lift + glow + scale (1.02x)
- Cards link to dedicated service pages (future)

---

### 3. Portfolio/Case Studies Section

**Purpose:** Build credibility through proven results

**Content:**
- Section title: "Work That Speaks for Itself"
- Intro: "Real campaigns. Real results."
- Featured case study (large card): Full-width with metrics + CTA
- Secondary case studies (2x2 grid): 4 additional cases
- Section CTA: "Want Results Like These? → Let's Talk"

**Visual Treatment:**
- Featured card: Deep Ocean background, white text, metrics in Sunrise Orange
- Secondary cards: White with gradient border on hover
- Metrics: Display Bold, large sizes for numbers

**Behavior:**
- Featured card: parallax effect on scroll
- Secondary cards: flip on hover
- Metric numbers: count-up animation when in view
- Images: subtle zoom on hover

---

### 4. About/Why Us Section

**Purpose:** Build trust and differentiate from competitors

**Content:**
- Section title: "Why Sunshine?"
- Intro: "We're not just another agency. We're your growth partners."
- Left column: Value props (Data-Driven Creativity, Platform Agnostic, Transparent Reporting, Responsive Partnership)
- Right column: Brand story + team preview (2-3 members)

**Visual Treatment:**
- Background: Subtle gradient (light orange tint)
- Checkmarks: Sunrise Orange
- Team cards: Circular avatars with colored borders
- Layout: Split 50/50 on desktop

**Behavior:**
- Checkmarks: bounce-in animation
- Team cards: subtle rotation on hover

---

### 5. Contact/Conversion Section

**Purpose:** Convert visitors into leads

**Content:**
- Section title: "Ready to Shine?"
- Intro: "Get a free social media audit and custom proposal."
- Form fields: Name, Email, Company, Service needed (dropdown), Message
- CTA: "Get My Free Audit"
- Value column: "What happens next" (4-step process)

**Visual Treatment:**
- Background: White/Cream with gradient at top
- Form: Clean inputs, Deep Ocean text
- Focus state: Sunrise Orange border
- CTA: Large, prominent with hover lift

**Behavior:**
- Form validation with inline feedback
- Success state with confirmation message
- Value props: sequential animation

---

### 6. Navigation & Footer

**Navigation Bar:**
- Fixed at top, transparent → solid Deep Ocean on scroll
- Logo: "Sunshine Social" wordmark
- Links: Services, Work, About
- CTA: "Get Free Audit" button
- Mobile: Hamburger menu with slide-out drawer

**Footer:**
- Background: Deep Ocean
- 4 columns: Brand, Services, Resources, Contact
- Social icons (Instagram, LinkedIn, TikTok)
- Hover effects on all interactive elements

---

## Technical Implementation Notes

### Stack
- React 17 (existing)
- Tailwind CSS 2.2 (existing)
- Craco (existing build tool)

### Dependencies to Add
- `framer-motion` for animations
- New fonts via Google Fonts or Adobe Fonts

### Component Structure
- App.js → Hero, Services, Portfolio, About, Contact sections
- Shared components: Button, Card, SectionWrapper
- Navigation and Footer as persistent components

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Accessibility
- Semantic HTML throughout
- ARIA labels for interactive elements
- Keyboard navigation support
- Reduced motion support for animations

---

## Success Criteria

1. **Visual Impact:** Hero section creates immediate "wow" factor with animated gradient
2. **Clear Value Proposition:** Services and portfolio communicate expertise within 5 seconds
3. **Conversion Path:** Multiple CTAs leading to contact form with clear value exchange
4. **Mobile Experience:** Fully responsive with touch-friendly interactions
5. **Performance:** Animations smooth, load time under 3 seconds

---

## Future Expansion

- Individual service pages (expanded from cards)
- Full portfolio with case study details
- Blog/resources section
- Client login portal
- Team page with full bios

---

*Designed with Apple-grade precision and Stripe-inspired energy.*
