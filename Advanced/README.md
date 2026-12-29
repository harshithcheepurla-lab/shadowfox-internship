# FlowGrid

A client-style landing page built for FlowGrid, a fictional team productivity and project tracking tool.

**Live Site:** https://harshithcheepurla-lab.github.io/advanced-frontend-project/

## About the Project
The goal of this task was to approach a frontend build like a real client assignment—planning the layout, keeping the design consistent, and making sure the page guides visitors toward a clear action (booking a demo) instead of just putting random sections together.

## How I Structured the Page
- **Sticky Navbar:** Keeps the main links and "Book a Demo" button visible while scrolling, and switches to a hamburger menu on smaller screens.
- **Hero Section:** Leads with the main headline, a short explanation of what the product does, two clear CTA buttons, and a quick UI preview card.
- **Features & Workflow:** Breaks down the main benefits and a 3-step onboarding flow using simple 3-column grids so it's easy to scan.
- **Pricing Section:** Includes a working Monthly/Yearly toggle (20% off) and highlights the main "Pro Team" plan.
- **FAQ Accordion:** Keeps common questions tucked away until clicked so the page doesn't feel cluttered.
- **Demo Request Form:** Validates the name, email format, and team size on the client side and shows an inline confirmation or error message.

## Responsiveness & Code Setup
- Used CSS variables in `style.css` to keep colors, spacing, and border radius consistent across the site.
- Added media queries for tablet (`900px`) and mobile (`768px`) so the grids stack cleanly into a single column and the mobile menu works without horizontal overflow.
- Kept the structure simple with plain HTML, CSS, and JavaScript (`index.html`, `style.css`, `script.js`).

## Tech Stack
- HTML5
- CSS3 (Flexbox & Grid)
- JavaScript

## Running Locally
Clone the repo and open `index.html` in any browser.