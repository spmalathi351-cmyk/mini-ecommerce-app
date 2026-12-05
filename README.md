# ShopEase — Mini E-Commerce Web Application

A modern, responsive, front-end Mini E-Commerce Web Application built for **InternCircle Project 05** using semantic **HTML5**, modular **CSS3**, **Vanilla JavaScript**, and browser **`localStorage`**.

---

## Project Overview

**ShopEase** simulates a clean commercial online store across four core departments (**Electronics**, **Fashion**, **Accessories**, and **Home & Living**). Customers can browse dynamically rendered products, search and sort the catalog, manage items in a slide-over shopping cart with live INR totals and coupon discounts, and complete a demonstration checkout preview without any backend or real payment processing.

---

## Objectives

- Build a structured, semantic single-page storefront without front-end frameworks.
- Render product cards dynamically from structured JavaScript objects.
- Implement full shopping cart state management (add, increment, decrement, remove, deduplicate by product ID).
- Calculate subtotal, conditional delivery fee, optional coupon discount, and grand total using `Array.prototype.reduce()` and `Intl.NumberFormat('en-IN')`.
- Persist cart and coupon state across reloads using `localStorage` with corruption-safe error handling.
- Deliver a responsive, accessible UI across desktop, tablet, and mobile viewports.

---

## Features

- **Navigation Bar**: Brand logo, section links (`Home`, `Shop`, `Categories`, `About`, `Contact`), quick search scroll trigger, live cart badge count, and responsive mobile drawer menu.
- **Hero Section**: Promotional banner, dual calls-to-action, store highlights, and curated hero artwork.
- **Interactive Categories**: Four department cards (`Electronics`, `Fashion`, `Accessories`, `Home & Living`) that filter the catalog on click.
- **Dynamic Catalog (12 Products)**: Includes image (with local fallback SVG handling), title, category, rating, current INR price, original price, discount percentage badge, and Add to Cart action.
- **Search, Filter & Sort**: Live keyword search, category pills, sorting (`Featured`, `Price: Low to High`, `Price: High to Low`, `Rating: High to Low`), and one-click filter reset.
- **Slide-Over Shopping Cart**:
  - Prevents duplicate entries by incrementing existing item quantities.
  - Inline `+` / `-` quantity buttons and `Remove` action.
  - Line-item totals, total item count, and empty-cart state.
  - Free-delivery progress indicator (`₹500` threshold).
- **INR Pricing & Delivery Rules**:
  - Formatted with `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })`.
  - Free delivery (`₹0.00`) for orders of `₹500` or more; `₹40.00` delivery fee below `₹500`; `₹0.00` when the cart is empty.
- **Demo Coupon System**:
  - Accepts `SAVE10` for a 10% discount on the subtotal.
  - Rejects invalid codes and prevents duplicate discount stacking.
- **Checkout Preview Modal (Demo Only)**:
  - Clearly labeled **Demo Checkout – No Real Payment** (no card inputs or payment gateways).
  - Displays itemized order summary, customer name/email/address validation, generates a demo order ID (`SE-2026-XXXX`), and clears the cart upon confirmation.
- **About & Contact Sections**: Brand overview pillars plus a validated demo contact form with instant feedback.
- **Toast Notifications & Keyboard Accessibility**: Live status toasts and `Escape` key dismissal for cart drawer, modal, and mobile menu.

---

## Technologies Used

- **HTML5** — Semantic landmarks, accessible ARIA labels, forms
- **CSS3** — CSS custom properties, Flexbox, CSS Grid, responsive media queries, keyframe animations
- **Vanilla JavaScript (ES6+)** — `const`/`let`, arrays & objects, `map()`, `filter()`, `find()`, `reduce()`, event delegation, template literals, `Intl.NumberFormat`
- **Browser `localStorage`** — Cart and coupon persistence (`try/catch` guarded)
- **Google Fonts** — `Plus Jakarta Sans` and `Inter`
- **Local Studio Assets & Inline SVGs** — Product photography, bespoke vector illustrations, and crisp inline SVG icons

---

## Project Folder Structure

```text
Mini E-Commerce App/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── icons/
    │   └── shopease-logo.svg
    └── images/
        ├── fallback-product.svg
        ├── hero-shopping.svg
        ├── product-backpack.svg
        ├── product-cable.svg
        ├── product-diffuser.jpg
        ├── product-headphones.jpg
        ├── product-jacket.svg
        ├── product-lamp.svg
        ├── product-mug.svg
        ├── product-smartwatch.jpg
        ├── product-sneakers.jpg
        ├── product-sunglasses.jpg
        ├── product-tshirt.svg
        └── product-wallet.jpg
```

---

## Installation & How to Run Locally

No build tools or package installations are required.

1. **Clone or download** the project folder (`Mini E-Commerce App`).
2. **Option A — VS Code Live Server**:
   - Open the folder in VS Code.
   - Right-click `index.html` and select **Open with Live Server**.
3. **Option B — Python Static Server**:
   ```bash
   cd "Mini E-Commerce App"
   python -m http.server 8080
   ```
   Then open `http://localhost:8080` in your browser.
4. **Option C — Node Static Server**:
   ```bash
   npx serve .
   ```

---

## Application Functionality

- **Modular JavaScript Functions**: `renderProducts()`, `renderCart()`, `addToCart()`, `changeQuantity()`, `removeItem()`, `calculateTotals()`, `updateCartCount()`, `filterProducts()`, `searchProducts()`, `sortProducts()`, `applyCoupon()`, `openCheckout()`, `closeCheckout()`, `validateCheckout()`, `confirmOrder()`, `saveCart()`, and `loadCart()`.
- **Safe Storage Recovery**: `loadCart()` validates parsed JSON against the catalog product IDs and positive integer quantities, resetting corrupted entries gracefully instead of crashing.

---

## Testing Details

The storefront is verified in a live headless/DevTools Chrome browser session against a local HTTP server across desktop and mobile viewports covering:
- Initial rendering of all 12 products and images
- Live search, category filtering, sorting, and clearing filters
- Cart deduplication, quantity increment/decrement, removal, and empty state
- Subtotal, delivery fee (`< ₹500` vs `>= ₹500` vs empty), and `SAVE10` coupon math
- `localStorage` persistence across page reloads
- Checkout modal validation, demo order confirmation, and cart clearing
- Contact form validation, navigation links, responsive mobile layout, and zero console errors

*(Refer to the delivery summary for the exact verified test outcomes from the final run.)*

---

## Future Enhancements

- Product quick-view modal with size/color variant selectors
- Wishlist / Save for Later persisted in `localStorage`
- Order history log stored locally for reviewing past demo orders
- Dark/Light theme toggle

---

## Author

Built for **InternCircle — Project 05 (Mini E-Commerce Web Application)** using HTML5, CSS3, Vanilla JavaScript, and `localStorage`.
