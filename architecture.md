# Karma Bumi — Architecture Guide

## 1. Purpose

This document defines the technical architecture and implementation rules for Karma Bumi.

The purpose is to ensure that the project remains:

* Consistent
* Maintainable
* Modular
* Easy to extend
* Type-safe
* Animation-friendly
* Compatible with the existing PRD
* Resistant to unnecessary architectural changes

**This document is the technical source of truth.**

When implementing features, follow this document together with:

* `PRD.md` → product requirements and behavior
* `design.md` → visual and UX rules
* `architecture.md` → technical implementation rules

Do not invent alternative architecture unless explicitly requested.

---

# 2. Technology Stack

Karma Bumi uses the following stack:

### Core

* React 19
* TypeScript
* Vite

### Styling

* Tailwind CSS
* CSS variables for design tokens and theme values

### Animation / Interaction

* Lenis for smooth scrolling
* ReactBits components where appropriate
* 21st.dev components where appropriate
* CSS transitions / keyframes for lightweight interactions

### State / Data

The current application is a frontend/static application.

Use:

* React state
* Context only when genuinely necessary
* LocalStorage
* Static/mock data

Do not introduce a backend, database, or external API unless explicitly requested.

---

# 3. Architecture Principles

## 3.1 Component-Based Architecture

Build the application using reusable React components.

Avoid creating large page components containing all UI logic.

Pages should primarily compose reusable components.

Example:

```text
HomePage
 ├── HomeHero
 ├── KarmaScale
 ├── ConfessionSection
 ├── KarmaAddedModal
 ├── InteractiveEnvironment
 ├── ConfessionWall
 └── Footer
```

---

# 4. Recommended Project Structure

Use a feature-oriented structure while keeping shared components centralized.

```text
src/
├── assets/
│   ├── images/
│   ├── illustrations/
│   ├── mascot/
│   └── icons/
│
├── components/
│   ├── ui/
│   ├── layout/
│   ├── navigation/
│   ├── animation/
│   └── feedback/
│
├── features/
│   ├── auth/
│   ├── karma/
│   ├── confession/
│   ├── redeem/
│   ├── quest/
│   ├── tree/
│   ├── achievement/
│   ├── mascot/
│   └── profile/
│
├── pages/
│   ├── Landing/
│   ├── Login/
│   ├── Register/
│   ├── Home/
│   ├── Redeem/
│   ├── Tree/
│   ├── Profile/
│   └── Settings/
│
├── hooks/
├── context/
├── data/
├── types/
├── utils/
├── lib/
├── styles/
│
├── App.tsx
├── main.tsx
└── index.css
```

The exact structure may evolve when implementation requires it, but avoid unnecessary restructuring.

---

# 5. Separation of Responsibilities

Keep responsibilities separated.

### Pages

Responsible for:

* Page composition
* Layout
* Connecting feature components

Pages should not contain large amounts of business logic.

### Features

Responsible for:

* Feature-specific UI
* Feature-specific state
* Feature-specific behavior

Example:

```text
features/karma/
 ├── KarmaScale.tsx
 ├── KarmaMeter.tsx
 ├── karmaState.ts
 └── karmaUtils.ts
```

### Components

Reusable UI that can be shared across multiple features.

Examples:

```text
Button
Modal
Input
Badge
Card
SectionHeading
ProgressIndicator
```

### Hooks

Reusable behavior.

Examples:

```text
useKarma
useConfession
useQuest
useTreeProgress
useTheme
useLenis
```

### Data

Static/mock content.

Examples:

```text
confessions.ts
quests.ts
categories.ts
trees.ts
achievements.ts
```

---

# 6. Routing

The application currently uses a frontend routing approach.

Preferred routing structure:

```text
/
 /login
 /register
 /home
 /redeem
 /tree
 /profile
 /settings
```

Do not create unnecessary routes for interactions that can be handled through:

* Modal
* Drawer
* Inline state
* Section interaction

For example:

```text
Confession
→ Modal
```

rather than:

```text
/confession
```

---

# 7. Authentication

Authentication already has an existing base implementation.

Preserve existing authentication functionality when available.

Do not replace or redesign authentication architecture unless explicitly requested.

Expected flow:

```text
Landing
 ↓
Login / Register
 ↓
Authentication Success
 ↓
Home
```

---

# 8. Karma State

Karma represents the accumulated environmental consequence of user confessions.

Core state:

```text
karma
```

should represent the current accumulated Karma state.

The scale is bounded:

```text
0% → 100%
```

When Karma reaches 100%:

```text
No additional confession
 ↓
Redemption required
```

Do not allow the UI to visually imply that Karma can exceed the defined maximum.

---

# 9. Confession Flow

The confession flow must follow the PRD.

```text
Home
 ↓
Select Category
 ↓
Enter Confession
 ↓
Submit
 ↓
Calculate Karma
 ↓
Add Karma
 ↓
Show Karma Added Modal
```

Modal actions:

```text
Redeem Now
Later
```

### Redeem Now

```text
Karma Added
 ↓
Redeem
```

### Later

```text
Karma Added
 ↓
Home
 ↓
New Confession
```

The flow can repeat until Karma reaches 100%.

---

# 10. Redemption Architecture

Redemption can be accessed from:

* Home
* Navigation

It does not require a new confession immediately before redemption.

Flow:

```text
Redeem
 ↓
Select Sin
 ↓
Spin
 ↓
Quest Generated
 ↓
Quest Modal
 ↓
Complete Quest
 ↓
Tree Progress +1
```

---

# 11. Quest Architecture

Quest data should be separated from presentation.

Example data model:

```ts
type Quest = {
  id: string
  title: string
  description: string
  category: string
  difficulty?: string
  reward: number
}
```

The UI should consume quest data rather than hardcoding quest content inside components.

---

# 12. Tree Progression

Tree progression is based on completed quests/redemptions.

Every completed quest:

```text
Tree Progress +1
```

Every 5 completed quests:

```text
Tree Growth
```

At 20 completed quests:

```text
Tree Complete
 ↓
Achievement
 ↓
New Tree
 ↓
Progress resets
```

Tree progression should be derived from state instead of manually modifying multiple unrelated values.

---

# 13. Achievement Architecture

Completed trees become achievements.

Example:

```ts
type Achievement = {
  id: string
  treeId: string
  name: string
  completedAt?: string
  completed: boolean
}
```

The Achievement Collection should represent completed trees.

Current Tree and Achievement Collection must remain conceptually separate.

```text
Current Tree
= tree currently being developed

Achievement
= completed tree collection
```

---

# 14. LocalStorage

Use LocalStorage for persistent client-side state.

Possible stored state:

```text
karma
confessions
selected categories
completed quests
tree progress
achievements
theme
profile preferences
```

Do not store unnecessary UI state permanently.

For example:

```text
modalOpen
isSpinning
hoveredCard
```

should normally remain temporary React state.

Create a centralized persistence utility rather than scattering raw:

```ts
localStorage.setItem(...)
```

throughout the application.

---

# 15. State Management

Prefer the simplest solution that works.

Use:

```text
useState
useReducer
Context
```

only where appropriate.

Do not introduce Redux, Zustand, MobX, or another global state library unless the project complexity genuinely requires it or the user explicitly requests it.

Avoid global state for local UI interactions.

---

# 16. Theme Architecture

Karma Bumi supports:

```text
Light
Dark
System
```

Theme values must use CSS variables/design tokens.

Components should not hardcode theme-specific colors repeatedly.

Example concept:

```css
--background
--surface
--surface-secondary
--foreground
--foreground-muted
--primary
--karma
--critical
--border
```

Light and Dark themes must share the same semantic tokens.

The components should consume semantic values rather than directly depending on a specific hex value.

---

# 17. Animation Architecture

Animation is a core part of Karma Bumi.

Use three layers:

### Layer 1 — CSS

Use for:

* Hover
* Focus
* Simple transitions
* Small state changes
* Basic keyframes

### Layer 2 — ReactBits / 21st.dev

Use for:

* Complex visual components
* Text effects
* Interactive effects
* Scroll-driven experiences
* Advanced visual treatments

### Layer 3 — Lenis

Use for:

* Smooth page scrolling
* Scroll-based storytelling
* Parallax synchronization

Do not use heavy animation libraries for simple transitions.

---

# 18. Lenis

Lenis should be initialized at the application level.

The application should have one consistent smooth-scroll system.

Avoid creating multiple Lenis instances.

Scroll-based components should react to the existing scroll system.

---

# 19. Animation Rules

Animations must communicate one of:

```text
Story
Feedback
Interaction
Progression
```

If an animation does not serve one of these purposes, question whether it is necessary.

Avoid animation overload.

Do not animate every card individually just because animation is available.

---

# 20. Performance

Karma Bumi is highly visual, but performance remains important.

Rules:

* Avoid unnecessary re-renders
* Lazy-load heavy assets where appropriate
* Optimize large images
* Avoid excessive particle counts
* Avoid unnecessary animation loops
* Prefer transform/opacity for animations
* Avoid expensive layout calculations
* Respect reduced-motion preferences where possible

---

# 21. Accessibility

Maintain basic accessibility.

Requirements:

* Semantic HTML
* Keyboard navigation
* Visible focus states
* Accessible buttons
* Accessible form labels
* Sufficient text contrast
* Meaningful alt text
* Reduced motion support where practical

Do not sacrifice usability for visual effects.

---

# 22. Responsive Design

Support:

```text
Mobile
Tablet
Desktop
```

The existing mobile navigation behavior should be preserved unless explicitly redesigned.

Desktop may have enhanced interactions.

Do not assume desktop layout can simply be scaled down to mobile.

Mobile should have its own intentional layout decisions.

---

# 23. Error Prevention

Before implementing a feature:

1. Check `PRD.md`
2. Check `architecture.md`
3. Check `design.md`
4. Inspect existing code
5. Reuse existing components when appropriate
6. Implement the smallest correct change
7. Verify TypeScript
8. Verify responsive behavior
9. Verify theme behavior
10. Verify animation behavior

Never rewrite unrelated parts of the application.

---

# 24. AI Coding Rules

When working with AI coding agents:

### DO

* Read project files before modifying them
* Reuse existing components
* Follow existing naming conventions
* Keep components focused
* Keep TypeScript strict
* Prefer readable code
* Keep business logic separated
* Keep animation logic isolated when possible
* Validate changes after implementation

### DO NOT

* Rewrite the entire project for a small feature
* Introduce unnecessary dependencies
* Replace the chosen framework
* Replace the styling system
* Remove existing functionality without instruction
* Create duplicate components
* Hardcode repeated data
* Hardcode theme colors throughout components
* Add random animation libraries
* Change architecture without reason

---

# 25. Implementation Priority

When rebuilding Karma Bumi from zero, implement in this order:

```text
1. Project foundation
2. Design tokens
3. Theme system
4. Global layout
5. Navigation
6. Landing Page
7. Authentication
8. Home
9. Karma / Confession system
10. Redeem
11. Quest
12. Tree
13. Achievement
14. Profile
15. Settings
16. Advanced animation
17. Polish
```

Do not start with advanced animations before the basic UX works.

---

# 26. Definition of Done

A feature is not complete merely because it looks correct.

Verify:

* UI works
* State works
* Theme works
* Responsive layout works
* Animation works
* Keyboard interaction works where applicable
* TypeScript passes
* No unrelated functionality is broken
* No unnecessary dependency was introduced
* PRD behavior is respected

---

# 27. Source of Truth

When conflicts occur:

```text
PRD.md
   ↓
Product behavior

design.md
   ↓
Visual / UX behavior

architecture.md
   ↓
Technical implementation
```

If a requirement is unclear, inspect the existing implementation and related documentation before inventing behavior.

**Do not guess product behavior.**
**Do not invent new features.**
**Do not redesign existing functionality unless explicitly requested.**
