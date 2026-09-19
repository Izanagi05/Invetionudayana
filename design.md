# Karma Bumi — Design System & UX Guide

## 1. Purpose

This document defines the visual identity, UX principles, interaction language, color system, typography, motion direction, and component behavior of Karma Bumi.

**This document is the visual source of truth.**

The design must remain consistent across:

* Landing
* Authentication
* Home
* Redeem
* Tree
* Profile
* Settings
* Modals
* Interactive states
* Light Mode
* Dark Mode

---

# 2. Core Design Concept

Karma Bumi is:

> **The Eco-Confession Engine**

The experience combines:

**Environmental storytelling + gamification + self-reflection + interactive web design.**

The core emotional journey:

```text
Curiosity
   ↓
Reflection
   ↓
Playfulness
   ↓
Action
   ↓
Growth
```

The interface must communicate:

> **We Don't Judge.**

The user should never feel attacked for making a confession.

---

# 3. Design Personality

Karma Bumi should feel:

* Organic
* Atmospheric
* Playful
* Mature
* Interactive
* Mysterious
* Warm
* Human
* Premium
* Environmental

It should NOT feel:

* Corporate
* Generic SaaS
* Cyberpunk
* Children's educational software
* AI-generated
* Overly futuristic
* Overly minimal
* Visually noisy

---

# 4. Anti-AI-Slop Rules

This project must avoid generic AI-generated design patterns.

### DO NOT use:

* Excessive glassmorphism
* Excessive gradients
* Giant glowing circles
* Random blobs
* Random 3D objects
* Generic AI illustrations
* Stock environmental photography
* Excessive floating cards
* Every section inside a card
* Repetitive card grids
* Excessive rounded rectangles
* Excessive pills
* Random badges
* Excessive neon
* Generic SaaS hero sections
* Huge meaningless headlines
* Decorative elements without purpose
* Excessive shadows
* Excessive blur
* Animation everywhere

Do not make the interface visually impressive by adding more effects.

Make it impressive through:

**composition, typography, hierarchy, interaction, and atmosphere.**

---

# 5. Visual Philosophy

Karma Bumi should feel like a:

> **Digital Forest**

The UI is the interface layer.

The environment is the world.

The mascot is the companion.

The Karma Scale is the core mechanic.

The Tree is the progression system.

---

# 6. Color Psychology

Color must communicate meaning.

## Green — Life

Primary colors:

```text
#1DFF8C
#00C961
#0DBF68
```

Psychological meaning:

* Life
* Growth
* Renewal
* Recovery
* Positive action
* Environmental health

Use green for:

* Primary CTA
* Growth
* Quest completion
* Tree progress
* Success
* Active interaction
* Positive feedback

Green should be an accent.

Do not flood the entire UI with green.

---

# 7. Amber — Karma Awareness

Primary Karma color:

```text
#F4B942
```

Meaning:

* Awareness
* Caution
* Consequence
* Accumulation
* Attention

Use amber for:

* Karma increases
* Medium Karma
* Scale tension
* Environmental warning
* Karma indicators

Amber should remain secondary to the brand green.

---

# 8. Red — Critical State

Critical color:

```text
#E45B5B
```

Use only for:

* Karma 100%
* Critical warnings
* Destructive actions
* Required redemption

Red is not a brand color.

---

# 9. Light Theme

Light mode represents:

> **A healthy digital forest during daylight.**

Suggested tokens:

```text
Background
#F4F8F5

Surface
#FFFFFF

Secondary Surface
#EAF2EC

Text
#102019

Muted Text
#617168

Border
#D7E3DA

Primary
#00A957

Accent
#0DBF68
```

The light theme should feel:

* Fresh
* Clear
* Calm
* Natural
* Optimistic

Do not simply invert the dark theme.

Use subtle shadows and natural contrast.

---

# 10. Dark Theme

Dark mode represents:

> **A digital forest at night.**

Suggested tokens:

```text
Background
#07110C

Surface
#0D1913

Secondary Surface
#12231A

Elevated Surface
#17271E

Text
#F1F7F3

Muted Text
#91A69A

Border
#20372A

Primary
#1DFF8C

Secondary
#00C961
```

The dark theme should feel:

* Deep
* Immersive
* Mysterious
* Reflective
* Atmospheric

Do not make it neon.

---

# 11. Theme Relationship

Light and Dark Mode are two atmospheres of the same world.

### Light

```text
Fresh
Natural
Open
Optimistic
```

### Dark

```text
Deep
Immersive
Mysterious
Reflective
```

Typography, spacing, layout, components, and interaction patterns remain consistent.

Only the atmosphere changes.

---

# 12. Typography

Typography should create personality without becoming decorative.

Use:

* One strong display typeface
* One highly readable body typeface

Avoid using too many fonts.

Hierarchy should come from:

```text
Size
Weight
Spacing
Contrast
Position
```

not from excessive font styles.

Large headlines should be used intentionally.

Do not turn every section heading into oversized typography.

---

# 13. Layout Philosophy

Avoid predictable:

```text
Card
Card
Card
Card
```

Instead use:

* Large negative space
* Asymmetrical composition
* Layered elements
* Strong focal points
* Environmental backgrounds
* Overlapping elements when meaningful
* Varied section rhythm

The page should have visual pacing.

Some sections can breathe.

Some sections can become dense during gameplay.

---

# 14. Landing Page

Landing should feel like entering Karma Bumi.

Structure:

```text
Hero
 ↓
Environmental Story
 ↓
We Don't Judge
 ↓
Karma Mechanism
 ↓
Karma → Action → Impact
 ↓
Tutorial
 ↓
CTA
```

Avoid:

```text
Headline
Subtitle
Button
Huge Illustration
```

as the only hero composition.

Use storytelling through:

* Typography
* Scroll
* Environmental layers
* Motion
* Visual transitions

---

# 15. Home Experience

Home is the primary gameplay environment.

Primary focal point:

> **Karma Scale**

The scale must feel physical.

It should visually communicate:

```text
Low Karma
 ↓
Balanced
 ↓
Heavy
 ↓
Critical
```

The user should understand Karma without reading a large amount of text.

---

# 16. Confession UX

Flow:

```text
Choose Category
 ↓
Write Confession
 ↓
Submit
 ↓
Karma Added
```

Category selection should be clear and lightweight.

Confession input should feel safe.

Avoid judgmental language.

Prefer playful feedback.

Example tone:

```text
"Oops. The Earth noticed."
```

instead of:

```text
"You harmed the environment."
```

---

# 17. Karma Added Modal

The modal should communicate:

```text
Confession Added
+
Karma Increase
+
Scale Reaction
```

Actions:

```text
Redeem Now
Later
```

The user should immediately understand the consequence of their action.

---

# 18. Redemption UX

Redemption is the transition:

> **Reflection → Action**

Flow:

```text
Choose Sin
 ↓
Spin
 ↓
Quest
 ↓
Complete
```

The visual energy can increase compared to Home.

---

# 19. Spin Interaction

Spin should feel like a game mechanic.

It should have:

* Clear anticipation
* Motion
* Result reveal
* Reward feeling

Do not make it look like a generic loading spinner.

---

# 20. Quest Design

Quest should feel actionable.

Focus on:

```text
What do I need to do?
Why does it matter?
What happens when I complete it?
```

Avoid dashboard-like progress overload.

The completion state should feel rewarding.

---

# 21. Tree Design

The Tree is the visual representation of impact.

Do not rely primarily on numbers.

The visual tree must change.

```text
Quest Complete
 ↓
+1 Progress
 ↓
Every 5
 ↓
New Leaves
```

Tree progression should be visible.

---

# 22. Achievement Design

Achievement is a collection of completed trees.

The visual metaphor should feel like:

**building a personal forest collection.**

Current Tree:

> Tree being developed.

Achievement:

> Tree that has already been completed.

Keep these concepts visually distinct.

---

# 23. Mascot

The mascot is a UX companion.

It reacts to:

* Typing
* Confession
* Karma increase
* Redemption
* Spin
* Quest completion
* Tree growth

Mascot reactions should communicate state.

Do not use the mascot as random decoration.

---

# 24. Motion Design

Motion is part of the identity.

Use motion for:

```text
Story
Feedback
Interaction
Progression
```

Not decoration.

---

# 25. Motion Characteristics

Motion should feel:

* Organic
* Smooth
* Slightly imperfect
* Fluid
* Calm when browsing
* Energetic during gameplay
* Rewarding during completion

Avoid mechanical movement everywhere.

Nature does not move like a UI prototype.

Use subtle:

* Floating
* Breathing
* Swaying
* Parallax
* Scale
* Rotation
* Morphing

---

# 26. Scroll Experience

The project uses **Lenis**.

Scrolling should feel smooth and intentional.

Potential scroll behaviors:

* Parallax
* Text reveal
* Environmental transitions
* Scale transformation
* Layer movement
* Section expansion
* Mascot movement

Do not make every section scroll-jacky.

The scroll should feel continuous.

---

# 27. ReactBits / 21st.dev

Use ReactBits and 21st.dev as a component source for interaction and visual effects.

Use them selectively.

Good use cases:

* Text effects
* Scroll effects
* Cursor interactions
* Magnetic buttons
* Interactive cards
* Background effects
* Advanced transitions

Do not add a component simply because it looks impressive.

Every advanced component must have a UX reason.

---

# 28. Interaction Hierarchy

Users should always know:

```text
What can I interact with?
What just happened?
What should I do next?
What changed because of my action?
```

Primary actions should be visually obvious.

Secondary actions should remain available but quieter.

---

# 29. Buttons

Primary CTA:

* Green
* High contrast
* Clear label
* Strong hover state

Secondary CTA:

* Neutral surface
* Outline or subtle contrast

Avoid using multiple primary buttons competing for attention.

---

# 30. Cards

Cards should be used when grouping information improves comprehension.

Do not place every element inside a card.

Use cards for:

* Quest
* Achievement
* Confession
* Important grouped information

Allow major visual elements such as:

* Tree
* Karma Scale
* Environment

to exist directly within the page composition.

---

# 31. Responsive UX

Desktop and mobile should both feel intentional.

Do not simply shrink desktop layouts.

Mobile should prioritize:

```text
Primary interaction
 ↓
Feedback
 ↓
Secondary content
```

Complex desktop compositions may simplify on mobile.

---

# 32. Accessibility

Maintain:

* Strong contrast
* Clear focus states
* Keyboard support
* Readable typography
* Semantic hierarchy
* Reduced motion support

Visual style must never make the product unusable.

---

# 33. Design Consistency Rules

Do not randomly introduce:

* New colors
* New border styles
* New radius systems
* New typography styles
* New button styles
* New card styles

If a new component is required, make it consistent with the existing design system.

---

# 34. Design Decision Rule

When choosing between:

**More visual effects**

and

**Better hierarchy**

choose better hierarchy.

When choosing between:

**More animation**

and

**Clearer interaction**

choose clearer interaction.

When choosing between:

**More decoration**

and

**Better storytelling**

choose better storytelling.

---

# 35. Final Design Goal

Karma Bumi should feel like:

> **A living digital ecosystem.**

Not a dashboard.

Not a template.

Not an AI-generated website.

Not a collection of animated components.

Every visual decision should support the central loop:

```text
CONFESS
   ↓
KARMA
   ↓
REDEEM
   ↓
QUEST
   ↓
ACTION
   ↓
TREE
   ↓
GROWTH
```

The interface should make the user feel that their actions have visible consequences and visible positive impact.
