# Convoa Onboarding Wizard

A multi-step onboarding wizard for Convoa — a phone AI service for small businesses. Guides new users through business setup (name, type, team size, goals, coverage hours, call transfer, spam filtering, and team invites), then lands on a summary review and a post-onboarding dashboard.

## Tech Stack

- **React 18** — functional components and hooks
- **Vite** — dev server and build tool
- **GSAP 3** — brush stroke reveal, step transitions, and copy animations
- **Fonts** — Montserrat (headings + UI), DM Serif Display (left panel quotes)

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Folder Structure

```
src/
  components/
    onboarding/
      OnboardingWizard.jsx      # Root wizard — state, navigation, animation wiring
      OnboardingLeft.jsx        # Left panel: brush SVG, illustration, logo, quote
      constants/
        onboardingData.js       # Categories, goals, labels, copy, brush path data
      hooks/
        useOnboardingAnimation.js  # All GSAP animations (first load, transitions, left copy)
      steps/
        StepLayout.jsx          # Shared layout: pinned header + scrollable body + pinned nav
        StepHeader.jsx          # Animated headline words
        Step0_BusinessName.jsx
        Step1_BusinessType.jsx
        Step2_Specialty.jsx
        Step3_TeamSize.jsx
        Step4_Goals.jsx
        Step5_Coverage.jsx
        Step6_Transfer.jsx
        Step7_Spam.jsx
        Step8_Team.jsx
        StepFinal_Review.jsx
        StepComplete.jsx
      styles/
        onboarding.css
    dashboard/
      Dashboard.jsx             # Post-onboarding dashboard populated from wizard state
      dashboard.css
  assets/
    images/                     # Step illustrations + ConvoaLogo.png
```

## Illustrations

Step illustration images live in `src/assets/images/` and are named `OnboardingStep1.png` through `OnboardingStep11.png` (with variants `Step2a–2d` for specialty sub-steps). Replace any of these files to update the illustration shown at that step. The mapping is defined in `STEP_IMAGES` inside `OnboardingWizard.jsx`.
