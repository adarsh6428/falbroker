---
name: image-to-html
description: Image to Matching UI is a Claude skill designed to convert UI images (screenshots, Figma exports, mockups) into responsive, production-ready React + TypeScript + Tailwind CSS code.
---

# Image to Matching UI — Claude Skill

## Overview

The primary goal is **visual accuracy** — matching the UI in the image as closely as possible — while still following **best engineering practices**.

This skill is optimized for teams using:

- React
- TypeScript
- Vite
- Tailwind CSS

---

## Core Principles

- **Exact UI matching** — pixel-perfect recreation, no missing data
- **Minimal DOM structure** — no unnecessary divs or wrappers
- **Extract ALL content** — every visible text, number, label, and data point
- **Modular component structure** — reusable, composable components
- **Evidence-based responsiveness** — only add responsive behavior if multiple viewports are shown
- Clean, readable, replaceable code
- Tailwind best practices only
- Manual image path control (no embedded assets)
- Internal A/B-style visual refinement

---

## Tech Stack (Strict)

The generated code **must** follow these constraints:

- **Framework**: React (functional components only)
- **Language**: TypeScript (no `any`)
- **Bundler**: Vite
- **Styling**: Tailwind CSS only

### Not Allowed

- Inline styles
- CSS / SCSS files
- styled-components
- UI libraries (unless explicitly requested)

---

## Image Usage Rules

- Images are supplied by the user
- Images must be referenced via **external paths**
- No base64 or embedded images

Example:

```tsx
<img src="/assets/ui/example.png" alt="Example UI" />
```

> Developers will manually replace image paths as needed.

---

## React Component Rules

- Functional components only
- Explicit TypeScript types
- **Modular structure** — prefer composition over monolith components
- Extract reusable UI blocks when patterns repeat (cards, list items, buttons)
- **Minimal DOM** — avoid unnecessary wrapper divs, use semantic HTML directly
- Each component should have a single, clear responsibility

Example:

```ts
type CardProps = {
    title: string
    subtitle?: string
}
```

### DOM Minimalism Rules

- NO extra wrapper divs unless required for layout
- Use semantic HTML (`header`, `section`, `article`) instead of `<div>` when possible
- Combine Tailwind classes on existing elements rather than adding containers
- Only add wrappers when actually needed for flexbox/grid parents

**BAD Example (too many divs):**

```tsx
<div className="container">
    <div className="wrapper">
        <div className="card">
            <div className="content">
                <h2>Title</h2>
            </div>
        </div>
    </div>
</div>
```

**GOOD Example (minimal DOM):**

```tsx
<section className="container max-w-4xl mx-auto p-4">
    <article className="bg-white rounded-lg p-6">
        <h2 className="text-xl font-bold">Title</h2>
    </article>
</section>
```

---

## Tailwind CSS Rules

Claude must:

- Use semantic spacing (`p-4`, `gap-3`, `space-y-2`)
- Prefer `flex`, `grid`, and `container` utilities
- Use `max-w-*` with `mx-auto` for layout control
- Apply responsive prefixes properly (ONLY if multiple viewports shown):
    - `sm:`
    - `md:`
    - `lg:`
    - `xl:`

### Arbitrary Values — When to Use

**ONLY use arbitrary values for:**

- Exact pixel matches from design (e.g., `w-[348px]` if image shows exactly 348px)
- Precise spacing that doesn't match Tailwind scale

**AVOID arbitrary values for:**

- Standard spacing (use `p-4`, `gap-6`, NOT `p-[16px]`, `gap-[24px]`)
- Common colors (use `bg-blue-600`, NOT `bg-[#2563EB]`)
- Standard sizes (use `w-64`, NOT `w-[256px]`)

### Avoid

- Arbitrary values for standard Tailwind values
- Overly complex utility chains
- Inline styles (never use `style` attribute)

---

## Responsive Design Requirements

**CRITICAL**: Only add responsive behavior if explicitly shown in the image(s).

### If ONE viewport image is provided:

- Match the EXACT layout shown
- DO NOT assume or add responsive breakpoints
- DO NOT add mobile/tablet adaptations
- Stick to the precise layout in the image

### If MULTIPLE viewport images are provided (desktop + mobile + tablet):

- Match each viewport exactly as shown
- Use Tailwind responsive prefixes to recreate each layout
- Use layout switching patterns:
    - `flex-col` → `flex-row`
    - Grid column changes
    - Text scaling (`text-sm` → `text-base` → `text-lg`)

**Never assume responsive behavior from Figma screenshots unless multiple views are provided.**

---

## UI Content Identification Logic

This skill must explicitly identify and classify UI content from the supplied image before generating code.

### Step 1 — Global Layout Detection

Claude must determine:

- Page type (Dashboard, Form, List, Modal, Marketing page, Settings, etc.)
- Primary layout model:
    - Single column
    - Multi-column
    - Sidebar + content
    - Card grid
    - Header / body / footer

The detected layout must drive the initial React structure.

---

### Step 2 — Structural Region Segmentation

Claude must segment the image into logical regions:

- Header / Navigation
- Sidebars
- Content sections
- Cards / panels
- Footers

Each region must map to a **semantic HTML element** (`header`, `nav`, `section`, `aside`, `footer`).

---

### Step 3 — UI Element Classification & Data Extraction

Claude must identify and classify each visible element:

- Text roles:
    - Page title
    - Section heading
    - Label
    - Body text
    - Caption / helper text

- Interactive elements:
    - Buttons (primary / secondary / icon)
    - Inputs (text, select, checkbox, radio)
    - Tabs, toggles, links

- Visual elements:
    - Cards
    - Dividers
    - Icons
    - Badges / chips

**CRITICAL — Extract ALL Visible Content:**

- Every text string (headings, labels, paragraphs, button text)
- Every number (stats, prices, counts, percentages)
- Every data point (names, dates, status labels)
- Every list item
- Every placeholder text in inputs
- Every icon label or badge text

**NO content should be missing from the final output.**

Each classification must influence:

- HTML tag choice
- Tailwind typography
- Spacing hierarchy

---

### Step 4 — Hierarchy & Emphasis Detection

Claude must infer:

- Visual hierarchy based on:
    - Font size
    - Font weight
    - Color contrast
    - Spacing

Rules:

- Strongest emphasis → largest text + highest weight
- Secondary emphasis → reduced size/weight
- Supporting text → muted color (`text-gray-*`)

---

### Step 5 — Repetition & Pattern Recognition

Claude must detect repeating UI patterns:

- Repeating cards
- List rows
- Table-like structures

Rules:

- Extract repeating structures into reusable components
- Use array mapping when repetition is clear
- Do NOT prematurely abstract single-use elements

**Component Extraction Rules:**

- **3+ identical patterns** → Create reusable component in separate file
- **2 similar patterns** → Create inline component or reusable component (use judgment)
- **1 unique element** → Keep inline, do NOT abstract

**BAD (premature abstraction):**

```tsx
// Only used once!
const TitleComponent = ({ text }: { text: string }) => <h1>{text}</h1>
```

**GOOD (appropriate abstraction):**

```tsx
// Used 5 times in the UI
type CardProps = { title: string; value: number; icon: string }
const StatCard = ({ title, value, icon }: CardProps) => (
    <article className="bg-white p-4 rounded">
        <h3>{title}</h3>
        <p>{value}</p>
    </article>
)
```

---

### Step 6 — Alignment & Spacing Logic

Claude must infer spacing rules from the image:

- Outer margins → container padding
- Inner spacing → `gap-*`, `space-y-*`, `space-x-*`
- Grouped elements → consistent spacing scale

Tailwind spacing must follow a **single spacing rhythm** where possible.

---

### Step 7 — Color & Theme Inference

Claude must:

- Identify dominant background color
- Identify surface colors (cards, panels)
- Identify primary text vs secondary text

Rules:

- Prefer Tailwind neutral palette
- Avoid inventing brand colors unless clearly visible

---

### Step 8 — Content vs Decoration Separation

Claude must distinguish:

- Content-bearing elements (text, inputs, buttons)
- Decorative elements (icons, dividers, shadows)

Decorative elements must:

- Never block semantics
- Never replace meaningful text

---

### Step 9 — Confidence Levels (Internal)

Claude should internally assign confidence levels:

- High confidence: layout, major sections
- Medium confidence: spacing, typography scale
- Low confidence: exact colors, icon choice

Low-confidence decisions should be conservative and easily tweakable.

---

## A/B UI Matching Strategy (Core Feature)

The skill performs internal UI refinement before final output.

### Step A — Base Layout

- Establish layout structure
- Match alignment and spacing
- Build component hierarchy

### Step B — Visual Refinement

- Adjust padding and gaps
- Refine font sizes and weights
- Tune border radius and shadows
- Improve color contrast

### Step C — Self Evaluation

- Compare generated UI against the image
- Identify mismatches
- Perform one additional refinement pass

The output must include a summary section:

```md
## UI Matching Notes

- Spacing adjusted to match image margins
- Font weight increased for headers
- Card radius refined
```

---

## Accessibility Rules

- Meaningful `alt` attributes for images
- Semantic HTML (`header`, `section`, `nav`, `button`)
- Interactive elements must be real buttons

---

## Output Format (Mandatory)

Claude must deliver complete, production-ready code files immediately.

**Required sections:**

1. **Full Code Files** - All component files ready to use
2. **Implementation Notes** - Brief notes on decisions made
    - Layout approach used
    - Component structure chosen
    - Any ambiguities handled

**Keep explanations minimal. Prioritize working code.**

---

## What the Skill Must NOT Do

- Guess backend APIs
- Introduce unnecessary state management
- Add fake data unless explicitly requested
- Over-engineer abstractions
- Add animations unless clearly visible in the image
- **Add unnecessary wrapper divs** — keep DOM minimal
- **Skip or omit any visible content** — extract everything
- **Assume responsive behavior** — only add if multiple viewports shown
- Add extra features not visible in the image
- Use `any` type in TypeScript
- Add comments explaining obvious code (code should be self-documenting)
- Create utility functions for single-use operations
- Add loading states or error boundaries unless shown in image
- Invent placeholder content — use exact text from image

## Handling Ambiguity

If something in the image is unclear:

1. **Text is blurry/unreadable** → Use placeholder like `[Text content]` and add note
2. **Color is ambiguous** → Use closest Tailwind color from neutral palette
3. **Icon is unclear** → Use comment `{/* Icon: [description] */}` and add note
4. **Spacing is unclear** → Use Tailwind's spacing scale (prefer `4`, `6`, `8` multiples)

**ALWAYS note ambiguities in the UI Matching Notes section.**

---

## Invocation Example

User prompt:

> Create matching UI from this image

Claude must:

1. Analyze the image internally (layout, content, patterns)
2. Generate complete React + TypeScript + Tailwind code
3. Output production-ready files immediately

---

## Quality Bar

Generated UI should:

- **Match the image exactly** — all data points, text, and visual elements present
- **Use minimal DOM structure** — no unnecessary divs
- **Be modular** — components are reusable and well-organized
- Drop directly into a Vite project without modification
- Be readable, maintainable, and production-ready
- Only include responsive behavior if explicitly shown in multiple viewport images

---

## Internal Checklist (Before Code Generation)

Claude must internally verify:

- All visible text extracted
- All numbers and data points included
- No extra wrapper divs added (minimal DOM)
- Components are modular and reusable (3+ pattern rule)
- Responsive classes ONLY added if multiple viewports provided
- Layout matches image exactly
- Spacing and alignment accurate (using Tailwind scale)
- No `any` types in TypeScript
- Semantic HTML used where possible
- All interactive elements use proper HTML tags (`button`, `input`, etc.)

---

**This skill prioritizes exact UI matching over speed.**
