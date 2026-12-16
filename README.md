# DMZ — Luxury Autumn Fashion

DMZ is a responsive, multi-page fashion e-commerce **frontend prototype** developed for the University of Hertfordshire's Responsible Technology 2 project. It uses HTML, CSS and vanilla JavaScript, with a local product catalog and browser-based shopping interactions.

**GitHub repository:** [dalalayesh/my-first-project-ResponsibleTechnology2-Dala-Zereene](https://github.com/dalalayesh/my-first-project-ResponsibleTechnology2-Dala-Zereene)

## What is implemented

- Editorial storefront, product catalog, search, filters, sorting and product details.
- Shopping cart and wishlist drawers/pages backed by browser `localStorage`.
- Promotion codes `DMZ10` and `AUTUMN15`; standard shipping is $8.95 and becomes free at a post-discount subtotal of $75. Checkout also displays express ($18) and overnight ($32) options.
- Seven-stage checkout demonstration: cart, customer, address, delivery, payment, review and confirmation.
- Persistent header location selector for country/city, including all six GCC countries. It opens on request without blocking page imagery, supports keyboard focus management, requires a saved choice before checkout continues, and prefills the checkout address.
- About/client-care, privacy and terms pages.

## Privacy-page controls

Visitors can review and clear DMZ cart, promo, wishlist, recently viewed and saved delivery-location data stored in the current browser.

## Prototype boundaries

This repository contains a frontend demonstration, not a production store. The saved location is a browser preference only: no GPS, live delivery availability, currency conversion, regional pricing, backend persistence or automatic country-specific address validation is connected. It has no real payment processing, customer accounts, persistent order history, order tracking or return-request workflow. Checkout creates a temporary demo confirmation and does not charge a payment method. The interface is English-only, uses USD, and does not implement Arabic/RTL. Do not enter real payment credentials.

The About page includes sustainability, delivery and returns statements that have not been independently substantiated by this codebase. They should be verified or clearly identified as concept copy before public use.

## Run locally

Serve the repository root with a local static server, for example:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in a browser. Alternatively, open `index.html` with the VS Code Live Server extension. Google Fonts are loaded from the network; other site assets are stored in the repository.

## Python functional browser tests

The Python Playwright suite covers all nine application pages, first-visit location selection and checkout persistence, local-data privacy controls, variant validation and cart totals/promotions, wishlist-to-bag behavior, and checkout validation/demo confirmation.

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-test.txt
python -m playwright install chromium
python tests/test_code.py
```

Tests run against a temporary local static server and use isolated browser contexts; they do not contact a payment service or change the running website's browser data.

- [Mini functional test plan](tests/test_plan.md)
- [Functional test cases and expected results](tests/test_case.md)
- [Latest test execution report](tests/test_report.md)
- [Functional Test Report (HTML)](tests/functional_test_report.html)
- [Executable Python test code](tests/test_code.py)

## Project and assignment documents

- [Individual project report (Word)](report/Mary_DMZ_Report.docx)
- [Report source (HTML)](report/Mary_DMZ_Report.html)
- [Literature review and GCC user research](project-details/dmz_literature_review_and_user_research.md)
- [Proposed application architecture](project-details/dmz_architecture.md)
- [User stories and acceptance criteria](project-details/dmz_user_stories_and_acceptance_criteria.md)
- [Product design document](project-details/dmz_product_design.pdf)

The assignment documents describe research-led target requirements; they are not claims that every proposed feature is already implemented. The report distinguishes delivered behavior from partial or future work.

## Main folders

- `pages/` — catalog, product, cart, wishlist, checkout and information pages.
- `css/` — design system, components, responsive rules and animations.
- `js/` — product data, catalog interactions, cart, wishlist, checkout, location selection, privacy controls and shared UI.
- `assets/` — product/editorial images and icons.
- `project-details/` — assignment research, architecture and requirements.
- `report/` — individual report and its editable source.
- `tests/` — standalone Python/Playwright browser functional tests and documentation.
