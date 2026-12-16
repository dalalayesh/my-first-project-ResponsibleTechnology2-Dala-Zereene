# DMZ Mini Functional Test Plan

**Project:** DMZ Fashion e-commerce frontend prototype  
**Purpose:** Check the main browser shopping journeys and the contributor-owned privacy data controls.  
**Test level:** End-to-end functional tests in a real browser using a standalone Python runner and Playwright.

## Objectives

- Verify the privacy page accurately summarizes DMZ data stored in the current browser and clears only the documented DMZ keys after confirmation.
- Verify product variant selection, cart updates, promotion feedback and order totals.
- Verify a saved product can be moved from the wishlist into the cart.
- Verify checkout blocks incomplete customer details and clearly completes as a non-payment demo.
- Smoke-test every application page for successful loading, expected page heading, main landmark, failed local assets, and uncaught browser JavaScript errors.
- Verify a first-time visitor can select a country/city and that the browser-persisted location prefills and updates the checkout address.
- Verify the location dialog has an accessible name, moves and contains keyboard focus, closes with Escape, restores focus, and announces a missing checkout location.

## Scope

Included: all nine application pages; first-visit location choice, location persistence and checkout prefill/change; privacy-data summary/clear/cancel; product variant validation; cart quantity and `DMZ10` promotion; wishlist-to-cart movement; checkout required fields, demo disclosure and generated confirmation.

Excluded: backend/API behavior, real payments, account creation, fulfillment, delivery carriers, order persistence, formal accessibility conformance, security penetration testing, performance/load testing, full cross-browser/device coverage, and GCC/Arabic localization.

## Test environment

- Python 3.13 in the recorded run; Python 3.10+ recommended.
- Playwright Python 1.66.0, pinned in `requirements-test.txt`; Chromium headless browser.
- Local static HTTP server created by the test file on an available loopback port.
- Fresh isolated browser context per scenario, with controlled `localStorage` seed data.
- No payment provider or external application API is called.

## Approach

The suite is implemented in `test_code.py` as a standalone browser functional-test runner using Playwright. It drives actual browser pages and user-facing controls, including a smoke check for every application route. Each scenario seeds only the browser state it needs, then checks rendered feedback and persisted state. The local server serves files from the repository root and is closed after the run.

## Entry criteria

- Create and activate a virtual environment, then install dependencies with `python -m pip install -r requirements-test.txt`.
- Install the matching browser once using `python -m playwright install chromium`.
- Run tests from the repository root using `python tests/test_code.py`.

## Exit criteria

- All mandatory test cases pass with no uncaught test failures.
- The functional runner exits with status 0.
- Any discovered defect is fixed or documented as a limitation; results are not described as proof of production readiness.

## Risks and assumptions

- Tests depend on Playwright's Chromium download being available during initial setup.
- Test fixtures assume the current product ID `rib-knit-sweater`, $45 base price and current DOM labels/selectors.
- Fixed prototype pricing and shipping logic may change; update expected results and test-case documentation with application changes.
- Browser tests do not establish accessibility conformance; a separate manual assistive-technology review is needed.
