# Waterfall SDLC Documentation — FreshBoks

## 1. Analysis (Requirement Gathering & System Analysis)
- **Business Goal:** Reduce household food waste and meal prep time through pre-portioned meal kits and farm-to-table produce delivery.
- **Functional Requirements:**
  - Product & meal kit browsing with category filtering and real-time search.
  - Interactive recipe cards showing weighed ingredients and step-by-step cooking instructions.
  - Slide-over shopping cart with quantity controls, promo code support (`FRESHBOKS20`), and delivery slot scheduling.
  - Live order tracking simulation.
- **Non-Functional Requirements:** Mobile-first responsiveness, fast client-side rendering, persistent cart state via `localStorage`.

## 2. Design (System Architecture & UI/UX Design)
- **Visual Identity:** Agricultural Green (`#16A34A`) and Warm Cream (`#FAFAF5`) paired with Plus Jakarta Sans typography.
- **Folder Architecture:**
  - `index.html`: Semantic layout, modals, and cart drawer structure.
  - `css/styles.css`: Custom typography and card elevation styles.
  - `js/data.js`: Structured product and recipe catalog dataset.
  - `js/app.js`: State management, filtering, cart calculations, and order tracking logic.

## 3. Implementation (Development & Coding)
- Built modularly using HTML5, Tailwind CSS (CDN), and Vanilla JavaScript (ES6+) so it runs immediately on any static host or GitHub Pages without build dependencies.

## 4. Testing (Quality Assurance & Verification)
- Verified category tabs, live search input, price sorting, promo discount calculation (`20%`), free shipping threshold (`>= Rp100.000`), and responsive grid behavior across mobile and desktop viewports.

## 5. Maintenance (Deployment & Continuous Support)
- Hosted via GitHub Pages.
- Future updates: Connect to backend REST API, payment gateway (Midtrans/Xendit), and live rider GPS tracking.
