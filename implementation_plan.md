# Implementation Plan - Phase 5: Polish & SEO

**Goal:** Address user feedback by implementing professional routing, SEO optimization, and a richer UI.

## User Review Required
> [!IMPORTANT]
> **Architecture Change:** I will switch from simple state-based navigation to **React Router**. This means the URL will change (e.g., `website.com/app`).

## Proposed Changes

### 1. Routing & Architecture
#### [NEW] [Dependencies]
- `react-router-dom`: For standard routing.
- `react-helmet-async`: For managing `<head>` (SEO title, description).

#### [MODIFY] [App.jsx](file:///c:/Users/HAGA/Desktop/test/New%20folder%20%282%29/src/App.jsx)
- Wrap in `BrowserRouter`.
- Define routes:
    - `/` -> `LandingPage`
    - `/app` -> `CalculatorApp` (Refactored from current App.jsx)
    - `/privacy` -> `PrivacyPolicy` (New placeholder)

### 2. SEO Optimization
#### [MODIFY] [index.html](file:///c:/Users/HAGA/Desktop/test/New%20folder%20%282%29/index.html)
- Add base meta tags.

#### [MODIFY] [LandingPage.jsx](file:///c:/Users/HAGA/Desktop/test/New%20folder%20%282%29/src/components/LandingPage.jsx)
- Use `<Helmet>` to set unique title/description.
- Add OpenGraph tags (for sharing on LinkedIn/Twitter).

### 3. UI Polish
#### [MODIFY] [LandingPage.jsx](file:///c:/Users/HAGA/Desktop/test/New%20folder%20%282%29/src/components/LandingPage.jsx)
- Expand Footer with real links (even if placeholders).
- Improve "Primitive" design with more whitespace and better typography.

## Verification Plan
1.  **Routing:** Verify clicking "Launch App" changes URL to `/app` and back button works.
2.  **SEO:** Inspect Page Source to verify `<title>` and `<meta name="description">` are present.
