# Frontend Take-Home Bundle Builder

> A responsive React prototype for building a customizable home security bundle with a live review panel, variant-aware quantities, pricing calculations, and client-side persistence.

---

## Overview

This project implements a **multi-step Bundle Builder** for a home security system.

The shopper can configure their bundle by moving through four accordion steps:

1. **Choose your cameras**
2. **Choose your plan**
3. **Choose your sensors**
4. **Add extra protection**

The UI has two main areas:

* **Builder Panel**: product selection, variants, and quantities.
* **Review Panel**: live summary, synced quantities, totals, savings, and save-for-later.

---

## How to Run

```bash
pnpm install
pnpm run dev
```

Build:

```bash
pnpm run build
pnpm run preview
```

Lint:

```bash
pnpm run lint
```

---

## Project Architecture

```txt
src/
  assets/
  components/
    builder/
    review/
    ui/
  data/
    bundle-data.json
  features/
    bundle/
      bundle.types.ts
      bundle.reducer.ts
      bundle.actions.ts
      bundle.selectors.ts
      bundle.initial-state.ts
      useBundleBuilder.ts
  repositories/
    bundle-storage.repository.ts
    local-storage-bundle.repository.ts
    indexeddb-bundle.repository.ts
  services/
    bundle-persistence.service.ts
  utils/
    format-money.ts
    pricing.ts
  styles/
    globals.css
    tokens.css
  App.tsx
  main.tsx
```

---

## Core Patterns

### Data-Driven UI

All steps, products, prices, variants, badges, and seeded quantities are rendered from JSON.

### Reducer Pattern

`useReducer` manages:

* active step
* active variant
* increment/decrement quantity
* restore saved state
* reset state

### Selector Pattern

Selectors calculate:

* selected items
* grouped review items
* selected count per step
* subtotal
* compare-at total
* savings
* financing value

### Repository Pattern

Persistence is abstracted behind a storage contract so the project can support both LocalStorage and IndexedDB.

```txt
UI
  ↓
Persistence Service
  ↓
Bundle Storage Repository
  ↓
LocalStorage / IndexedDB
```

### Single Source of Truth

The builder and review panel read from the same bundle state.
Any quantity update from either side updates the same state object.

---

## State Model

```ts
type BundleState = {
  activeStepId: string;
  activeVariants: Record<ProductId, VariantId>;
  quantities: Record<CartLineId, number>;
  selectedPlanId: string | null;
  savedAt: string | null;
};
```

Cart line identity:

```txt
productId + variantId
```

Example:

```txt
wyze-cam-v4:white
wyze-cam-v4:black
doorbell:default
```

This is required because every variant has its own quantity.

---

## Persistence Strategy

Initial implementation uses LocalStorage.

IndexedDB is prepared as a future adapter for larger or more advanced saved configurations.

```ts
export interface BundleStorageRepository {
  getSavedBundle(): Promise<BundleState | null>;
  saveBundle(state: BundleState): Promise<void>;
  clearSavedBundle(): Promise<void>;
}
```

---

## Design System

The UI uses semantic design tokens for:

* colors
* typography
* spacing
* borders
* radius
* shadows
* component states
* breakpoints

Reusable UI components:

```txt
Button
Badge
Price
IconButton
QuantityStepper
ProductCard
ReviewLineItem
```

---

## User Flow

```txt
User opens app
  ↓
Saved state loads or default seeded state loads
  ↓
Step 1 opens by default
  ↓
User selects products and variants
  ↓
Review panel updates live
  ↓
User moves between steps
  ↓
Totals and savings update
  ↓
User clicks Save my system for later
  ↓
Configuration is saved
  ↓
Reload restores the saved bundle
```

---

## Implementation Tasks

* [ ] Setup React + Vite + TypeScript
* [ ] Configure Tailwind
* [ ] Configure `@` alias
* [ ] Create JSON data
* [ ] Build reducer
* [ ] Build selectors
* [ ] Build accordion
* [ ] Build product cards
* [ ] Build variant selector
* [ ] Build synced quantity stepper
* [ ] Build review panel
* [ ] Build totals and savings
* [ ] Add LocalStorage persistence
* [ ] Prepare IndexedDB repository
* [ ] Make layout responsive
* [ ] Test clean clone
* [ ] Final README cleanup

---

## Quality Checklist

* [ ] Repo is public
* [ ] App runs from clean clone
* [ ] Desktop matches Figma closely
* [ ] Mobile is usable
* [ ] Step 1 opens by default
* [ ] Accordion works
* [ ] Variant quantities work independently
* [ ] Review panel syncs with builder
* [ ] Totals recalculate correctly
* [ ] Save for later works
* [ ] Reload restores saved state
* [ ] No console errors
* [ ] No TypeScript errors
* [ ] No duplicated product markup
* [ ] No unnecessary backend complexity

---

## Decisions & Tradeoffs

### Why React + Vite?

The task is a frontend React prototype. Vite is fast and simple.
Next.js would add unnecessary complexity because the task does not need SSR, routing, SEO, auth, or API routes.

### Why useReducer?

The bundle has multiple connected actions and synced UI areas.
`useReducer` keeps state transitions predictable without adding Redux.

### Why Repository Pattern?

The app starts with LocalStorage but can later switch to IndexedDB without changing UI components.

### Why JSON?

The assignment requires data-driven rendering and reusable product cards.

### Why productId + variantId?

Because every variant has its own quantity. Switching color must not reset or overwrite another variant quantity.
