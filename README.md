# VERDANT — Botanical Skincare Storefront

A responsive frontend e-commerce storefront built for **VERDANT**, a botanical skincare brand focused on daily barrier-repair formulations. The project covers the core customer journey from landing on the homepage to filtering products, inspecting ingredients and usage instructions, and managing items in a persistent shopping bag.

Live Website

  https://harshithcheepurla-lab.github.io/verdant-skincare-store/](https://harshithcheepurla-lab.github.io/verdant-skincare-store/)

## Features

- **Brand Homepage (`index.html`):** Includes an announcement bar, sticky navigation, hero section, featured bestsellers grid, and a brand philosophy section.
- **Product Listing & Filtering (`shop.html`):** Displays the full product catalog with live category filtering (`All`, `Cleansers`, `Serums`, `Moisturizers`).
- **Dynamic Product Detail Page (`product.html`):** Loads individual product information dynamically using URL query parameters (`?id=<product-id>`), complete with quantity controls, key ingredients, and usage directions.
- **Slide-Out Shopping Bag:** Accessible from every page with real-time quantity updates, item removal, subtotal calculation, and `localStorage` persistence so cart items remain saved across page reloads.
- **Responsive Layout:** Adapts cleanly across desktop and mobile screen sizes using CSS Grid and Flexbox.

## Design System

- **Color Palette:** Warm alabaster (`#FAF8F5`) and soft cream (`#F2EDE4`) surfaces paired with deep charcoal (`#1F2421`) text and botanical sage (`#3F5E4D`) accents.
- **Typography:** *Cormorant Garamond* for editorial headings paired with *Plus Jakarta Sans* for body text, navigation, and UI elements.

## Project Structure

```text
skincare-store/
├── index.html      # Landing page with hero banner, featured products, and brand pillars
├── shop.html       # Full product catalog with category filter buttons
├── product.html    # Dynamic single-product view with quantity selector
├── style.css       # Shared layout, typography, responsive rules, and cart drawer styles
├── app.js          # Mock product catalog, dynamic page rendering, and localStorage cart logic
└── README.md       # Project documentation



How to Run Locally

1. Clone or download this repository to your machine.


2.Open the skincare-store folder in VS Code.

3. Open index. html directly in any web browser (or launch it using the VS Code Live Server extension).
