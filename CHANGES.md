# Sunshine Social Redesign - Change Summary

## Summary

This work converts the frontend into a polished Sunshine Social agency site while preserving the original posting experience at `/platform` for backend-connected environments.

## Architecture Changes

- Added `react-router-dom` routing.
- Split the marketing experience into a `LandingPage` page composed of dedicated section components.
- Preserved the original post feed/form interface in `src/pages/Platform.js`.
- Added tests for the landing page smoke path and platform fallback behavior.

## New Landing Page Components

- `Navigation.jsx` - Fixed responsive site navigation.
- `Hero.jsx` - Animated first viewport with calls to action.
- `Services.jsx` - Service offering cards.
- `Process.jsx` - Client workflow section.
- `About.jsx` - Brand story and value props.
- `Team.jsx` - Team profiles.
- `Testimonials.jsx` - Client proof section.
- `Portfolio.jsx` - Featured and supporting case studies.
- `FAQ.jsx` - Buyer objections and answers.
- `Pricing.jsx` - Service package options.
- `Contact.jsx` - Lead capture form.
- `Footer.jsx` - Footer navigation and social links.
- `Button.jsx` - Shared button primitive.

## Styling and Design System

- Added `src/styles/design-tokens.css` with CSS custom properties.
- Extended Tailwind theme values in `tailwind.config.js`.
- Updated global styles in `src/index.css`.
- Added component-scoped CSS modules for landing page sections.
- Added typography utilities in `src/utils/typography.js`.

## Legacy Platform Hardening

- Added a no-backend fallback message when `REACT_APP_POSTS_API_URL` is unset.
- Avoided wiring post form callbacks when the post list is not rendered.
- Added a captcha readiness guard before calling `window.grecaptcha.render`.
- Added tests covering missing backend configuration and missing captcha globals.

## Build and Test Updates

- Added `framer-motion` for animations.
- Added `react-router-dom` for routing.
- Updated build/start scripts to use `NODE_OPTIONS=--openssl-legacy-provider` for compatibility with this Node runtime.
- Verified focused platform tests after adding guards.
- Verified the full test suite and production build before attempting to push the local redesign commits.

## Known Environment Limitation

Remote push to `origin/main` is blocked because the authenticated GitHub account (`UPB-FLL`) has read-only permission on `lawyiu/sunshine-social-platform-frontend`. The commits are local on `main` until a GitHub account with write permission pushes them.

Browser visual QA is blocked in this environment because Chromium cannot launch without `libasound.so.2`, and installing Playwright system dependencies requires sudo authentication.
