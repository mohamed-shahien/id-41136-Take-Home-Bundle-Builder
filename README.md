# Wyze Bundle Builder - Frontend Take-Home Project

Hi there! 👋 Welcome to my implementation of the Bundle Builder take-home assignment. 

This project is a responsive, data-driven React application that allows users to configure a custom home security bundle. I built this with scalability, maintainability, and user experience in mind. Below, you'll find a deep dive into my thought process, architectural decisions, and why I chose certain patterns over others.

## 🎯 The Goal & Requirements
The core objective was to build a multi-step "Bundle Builder" where shoppers can:
1. Navigate through sequential steps (Cameras, Plans, Sensors, Protection).
2. Configure products, select variants (e.g., White vs. Black), and adjust quantities.
3. See a live-updating "Review Panel" that stays perfectly in sync with the builder.
4. View dynamic pricing calculations, including "Compare At" savings and financing options.
5. Save their progress locally so they don't lose their bundle if they refresh or return later.
6. Have a flawless, responsive experience across all devices (down to 360px mobile screens).

## 🏗️ Architecture & Tech Stack

When approaching this, I wanted a stack that was fast, lightweight, and modern. 

- **React 19 + Vite**: I chose Vite over Next.js because this is a highly interactive, client-side heavy Single Page Application (SPA). We don't need Server-Side Rendering (SSR) or file-based routing for a standalone builder widget. Vite provides an incredibly fast feedback loop and minimal overhead.
- **Tailwind CSS v4**: Used for styling. Tailwind allows for rapid UI development while keeping the CSS bundle tiny. I heavily relied on CSS variables and Tailwind's `@theme inline` feature to build a semantic design token system (colors, spacing, layout widths) that makes the theme easily customizable.
- **TypeScript**: Absolutely essential. With complex data structures like `BundleData`, `ResolvedLines`, and dynamic pricing, strict typing ensures we don't run into runtime errors when calculating totals or accessing deeply nested product variants.

## 🔄 Data Flow & State Management

I intentionally **avoided** heavy state management libraries like Redux or Zustand. For a feature of this scope, it's often overkill and adds unnecessary bundle size. Instead, I used a robust native approach:

### 1. The Reducer Pattern (`useReducer`)
The core state (active step, active variants, selected quantities) is managed via a single `useReducer`. This gives us the predictability of Redux (dispatching explicit actions like `SET_LINE_QUANTITY` or `CHANGE_STEP`) without the boilerplate. 

### 2. The Selector Pattern
I strictly separated "Raw State" from "Derived State". 
- **Raw State**: Only stores exactly what the user selected (e.g., `quantities: { "prod-001:white": 2 }`).
- **Derived State (Selectors)**: Totals, savings, and the formatted grouped lines for the Review Panel are computed on the fly using selector functions. This prevents "out of sync" bugs where the cart total doesn't match the selected items.

### 3. Single Source of Truth
Both the **Builder Panel** (left side) and **Review Panel** (right side) read from the exact same state and use the exact same update functions. If you increase a quantity in the builder, the review panel instantly reflects it.

## 🧠 Key Design Decisions & Trade-offs

During development, I had to make several architectural choices. Here is why I went the direction I did:

### 1. Variant-Aware Cart Lines
**The Problem**: A user might want 2 White cameras and 1 Black camera. If I just stored `{ "prod-001": 3 }`, we'd lose the variant context.
**The Solution**: I designed the cart line identity as a composite key: `productId:variantId`. This ensures variants are treated as unique line items, matching how modern e-commerce backends handle SKUs.

### 2. Data-Driven UI (JSON Schema)
Instead of hardcoding the steps, products, and pricing rules into React components, I moved everything into a centralized `bundle-data.json`.
**Why?** In the real world, marketing and product teams update bundles constantly. By making the UI entirely data-driven, non-engineers can add a new step, swap a product, or change a discount simply by updating a JSON response from an API—zero frontend code changes required.

### 3. The Repository Pattern for Persistence
The assignment requires saving the bundle state. I implemented a `BundleStorageRepository` interface to handle this.
**Why?** Currently, it uses `LocalStorage` because it's synchronous and easy for this prototype. However, by abstracting it behind an interface, we can seamlessly swap it to `IndexedDB` or a REST API backend in the future without touching a single React component. 

### 4. Flawless Responsive Grid (No Blowouts!)
Responsive design isn't just about media queries; it's about handling edge cases. I encountered a classic "CSS Grid Blowout" where long text or flex items would force the mobile layout to overflow horizontally. 
**The Fix**: I explicitly engineered the layout using `minmax(0, 1fr)` and `min-w-0` on flex children. This guarantees the layout gracefully shrinks and truncates text rather than breaking the container, ensuring perfect rendering even on ultra-narrow 360px screens.

## 🚀 How to Run

1. **Install dependencies:**
   ```bash
   pnpm install
   ```
2. **Start the development server:**
   ```bash
   pnpm run dev
   ```
3. **Build for production:**
   ```bash
   pnpm run build
   pnpm run preview
   ```

---
*Thank you for reviewing my submission! I really enjoyed tackling the edge cases of this builder and would love to discuss the architecture and code further.*
