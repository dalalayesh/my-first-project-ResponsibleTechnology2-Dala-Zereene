# DMZ — Luxury Autumn Fashion E-Commerce
# my-first-project-ResponsibleTechnology2-Dala-Zereene
it is an assignment for the postgraduate student , form university of Hertfordshire . it is online Clothing store
it is an assignment for the postgraduate student , form university of Hertfordshire . it is online shopping store
Hii all let’s start coding Here and build the project

Testing how this works. This works fine
A responsive, multi-page editorial women's fashion e-commerce application built exclusively with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)** with zero frontend frameworks.

## Features

- **Editorial Storefront (`index.html`)**: Burnt-orange promotional announcement bar, sticky dark navigation with hover mega-menus, full-width Hero Carousel, 8-category Shop by Category showcase, dual editorial promo banners, 6-column *Our Autumn Favourites* & *Fresh Pieces for Brighter Days* grids, interactive *Complete the Look* outfit builder, Trending & Recently Viewed strips, Customer Reviews, Style Journal gallery, and validated Newsletter signup.
- **Full Catalog (`pages/shop.html`)**: Multi-facet filtering (category, price range slider, size chips, color palette, keyword filter), sorting (Featured, Popularity, Newest, Price Low–High / High–Low), and loading skeletons.
- **Product Details (`pages/product.html`)**: Thumbnail image gallery, color & size validation before adding to bag, live stock indicators, quantity stepper, wishlist toggle, and related pieces.
- **Shopping Bag (`pages/cart.html` & Slide-Out Drawer)**: Persistent `localStorage` cart, automatic subtotal/shipping/discount totals, free-shipping progress bar ($75 threshold), and promo codes (`DMZ10`, `AUTUMN15`).
- **Wishlist (`pages/wishlist.html` & Slide-Out Drawer)**: Persistent `localStorage` saved items with instant Move-to-Bag support and live header counters.
- **Multi-Step Demo Checkout (`pages/checkout.html`)**: 7-step validated checkout flow (Cart -> Customer Info -> Address -> Delivery -> Payment Demo UI -> Review -> Confirmation with generated `DMZ-2026-XXXXXX` order reference).

## Project Structure

```text
DMZ/
├── index.html
├── pages/
│   ├── shop.html
│   ├── product.html
│   ├── wishlist.html
│   ├── cart.html
│   ├── checkout.html
│   └── about.html
├── css/
│   ├── style.css
│   ├── components.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── products.js
│   ├── cart.js
│   ├── wishlist.js
│   ├── search.js
│   ├── filters.js
│   ├── checkout.js
│   ├── animations.js
│   └── app.js
└── assets/
    ├── icons/      (DMZ logo + favicon SVG)
    ├── images/
    └── products/
```
## Quick Start

1. Open the folder in **VS Code** and launch **Live Server** on `index.html`, or run any static server:
   ```bash
   python -m http.server 8080
   ```
2. Visit `http://localhost:8080` in your browser.
