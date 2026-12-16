# DMZ Functional Test Cases

Run these cases together with `python tests/test_code.py`. The executable browser functional test runner is [test_code.py](test_code.py); test IDs in its output match the cases below.

## TC-01 — Review, cancel and clear local DMZ data

**Priority:** High  
**Requirement:** A visitor can inspect and selectively remove DMZ shopping state without clearing unrelated site data.

**Preconditions / test data:** Open a fresh browser context containing a cart with quantities 2 and 1, two wishlist IDs, three recently viewed IDs, promo `DMZ10`, and an unrelated key `unrelated_preference=keep-this`.

**Steps and expected results:**

1. Open `pages/privacy.html`. The page shows cart `3 items`, wishlist `2 items`, recently viewed `3 items`, and promo `DMZ10`.
2. Select **Clear saved shopping data**. A confirmation prompt appears; no data is removed yet.
3. Select **Keep my data**. The prompt closes, a keep-confirmation message appears, and `DMZ10` remains saved.
4. Open the confirmation again and select **Confirm and clear**. A success message appears and all four displayed counts/values reset to `0 items` / `None`.
5. Inspect browser storage. `dmz_cart_v1`, `dmz_promo_v1`, `dmz_wishlist_v1`, and `dmz_recent_v1` are absent; `unrelated_preference` still equals `keep-this`.

**Executable coverage:** `test_tc_01_privacy_summary_cancel_and_selective_clear` in `test_code.py`.

## TC-02 — Select product variants and validate cart totals/promotions

**Priority:** High  
**Requirement:** A product needs a colour and size before adding; cart changes and promotion feedback produce correct displayed totals.

**Preconditions / test data:** Fresh browser context; product `rib-knit-sweater` (base price $45), colour `Burnt Orange`, size `S`.

**Steps and expected results:**

1. Open the product detail page and select **Add to Shopping Bag** without choosing options. An inline message asks for both colour and size; cart stays empty.
2. Select `Burnt Orange` and size `S`, then add to bag. Exactly one cart line is stored with those variants and quantity 1.
3. Open the cart and increase quantity once. Quantity becomes 2.
4. Apply lowercase `dmz10`. Feedback reports the 10% offer applied and storage contains normalized code `DMZ10`.
5. The $90 subtotal receives a $9 discount; discounted subtotal and total are $81, with standard shipping free at the $75 threshold.
6. Apply `NOT-A-CODE`. An invalid-code message appears; the applied `DMZ10` remains active and the total remains $81.

**Executable coverage:** `test_tc_02_product_variants_cart_promotion_and_shipping` in `test_code.py`.

## TC-03 — Save wishlist product and move it to the bag

**Priority:** High  
**Requirement:** A visitor can persist a favorite and transfer it into the shopping cart.

**Preconditions / test data:** Fresh browser context; product `rib-knit-sweater`.

**Steps and expected results:**

1. Open the product detail page and select **Save to wishlist**. The product ID is saved and the wishlist counter becomes 1.
2. Open the wishlist page and select **Move to Bag** for that product.
3. The wishlist becomes empty and one matching item appears in `dmz_cart_v1`.

**Executable coverage:** `test_tc_03_wishlist_save_and_move_to_bag` in `test_code.py`.

## TC-04 — Validate checkout and complete demo order

**Priority:** High  
**Requirement:** Checkout validates required customer fields, clearly discloses demo payment, and does not persist a real order.

**Preconditions / test data:** Cart seeded with two $45 sweaters and promotion `DMZ10`.

**Steps and expected results:**

1. Open checkout, proceed to Customer, then submit the empty form. Required-field feedback appears and progression is blocked.
2. Enter valid customer name, email and phone. Continue to Address; provide the required address, city and postcode.
3. Choose the default standard delivery and proceed to Payment. The page states that no real payment is processed.
4. Use the demo payment fields, review the order, then place the demo order.
5. Confirmation displays a generated reference matching `DMZ-2026-` plus six digits and identifies the state as a demo confirmation.
6. Cart storage is reset and the promotion key is removed. No server-side order or payment is created.

**Executable coverage:** `test_tc_04_checkout_validation_and_demo_confirmation` in `test_code.py`.

## TC-05 — Smoke-test all application pages

**Priority:** High  
**Requirement:** Every delivered site page loads, exposes its expected main heading, and has no missing local assets or uncaught JavaScript errors.

**Pages covered:**

1. `index.html` — heading contains “DMZ Autumn Collection”.
2. `pages/about.html` — “The House of DMZ”.
3. `pages/cart.html` — “Your Shopping Bag”.
4. `pages/checkout.html` — “Boutique Checkout”.
5. `pages/privacy.html` — “Privacy Policy”.
6. `pages/product.html?id=rib-knit-sweater` — “Rib Knit Sweater”.
7. `pages/shop.html` — “Autumn Collection 2026”.
8. `pages/terms.html` — “Terms & Conditions”.
9. `pages/wishlist.html` — “Saved Autumn Edit”.

**Steps and expected results:** For each route, open it in a fresh browser context; expect HTTP 200, a DMZ page title, the expected visible `main h1`, exactly one main-content landmark, no failed local HTTP requests, and no uncaught page JavaScript errors.

**Executable coverage:** `check_all_site_pages` in `test_code.py`.

## TC-06 — Select a location and carry it into checkout

**Priority:** High  
**Requirement:** A first-time visitor can choose a delivery country and city, retain that selection in the browser, and have it reflected in the checkout address.

**Preconditions / test data:** Fresh browser context with no `dmz_location_v1` value; a demo product is placed in the cart before opening checkout.

**Steps and expected results:**

1. Open the storefront. The hero image loads visibly, and no location dialog/backdrop obscures it; activate **Choose delivery location** in the announcement bar to open the selector. The location dialog is labelled for assistive technology, exposes its modal state, moves focus into the country selector, and keeps Tab navigation inside the dialog.
2. Press Escape. The dialog closes and focus returns to its opener. Reopen it and select a country and corresponding city.
3. Select `United Arab Emirates` and `Dubai`, then save. The dialog closes, focus returns to the location trigger, the header shows `Deliver to Dubai, UAE`, and `dmz_location_v1` stores the country/city pair.
4. Navigate to checkout and advance to the address step. Country is preselected as `United Arab Emirates`, city is prefilled as `Dubai`, and the destination summary displays `Dubai, UAE`.
5. Continue without a saved location. An accessible live error is announced and the location dialog opens; selecting and saving a location clears the error and returns focus to the checkout control.
6. Choose **Change location**, select `Saudi Arabia` and `Riyadh`, and save. Header and checkout address fields update, and the new pair persists in local storage.

**Prototype limits:** This is a manually selected preference, not GPS. It does not change currency, prices, delivery availability, or validate country-specific address formats.

**Executable coverage:** `check_location_selection_persists_into_checkout` in `test_code.py`.

## Result interpretation

These browser cases cover the listed paths only. A passing result does not verify every catalog item, browser, viewport, accessibility criterion, privacy-law requirement, real payment flow, backend behavior, or live fulfillment service.
