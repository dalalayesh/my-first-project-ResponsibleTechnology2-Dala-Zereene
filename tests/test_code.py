"""End-to-end browser functional tests for the DMZ storefront.

Run from the repository root with: python tests/test_code.py
"""

from __future__ import annotations

import json
import re
import threading
import traceback
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Callable

from playwright.sync_api import Browser, BrowserContext, Page, sync_playwright

PROJECT_ROOT = Path(__file__).resolve().parents[1]


class QuietStaticHandler(SimpleHTTPRequestHandler):
    """Serve the project for functional testing without request-log noise."""

    def log_message(self, _format: str, *args: object) -> None:
        pass


def new_context(browser: Browser, storage: dict[str, str] | None = None) -> tuple[BrowserContext, Page]:
    context = browser.new_context()
    seed = {"dmz_location_v1": json.dumps({"country": "United States", "city": "New York"})}
    seed.update(storage or {})
    serialized = json.dumps(seed)
    context.add_init_script(
        script=f"""(() => {{
            for (const [key, value] of Object.entries({serialized})) {{
                localStorage.setItem(key, value);
            }}
        }})();"""
    )
    return context, context.new_page()


def check_privacy_controls(browser: Browser, base_url: str) -> None:
    """TC-01: preview/cancel preserves state; confirm clears only DMZ keys."""
    seed = {
        "dmz_cart_v1": json.dumps(
            [
                {"id": "rib-knit-sweater", "qty": 2},
                {"id": "wool-beret", "qty": 1},
            ]
        ),
        "dmz_promo_v1": "DMZ10",
        "dmz_wishlist_v1": json.dumps(["rib-knit-sweater", "wool-beret"]),
        "dmz_recent_v1": json.dumps(
            ["rib-knit-sweater", "wool-beret", "classic-trench-coat"]
        ),
        "dmz_location_v1": json.dumps({"country": "United Arab Emirates", "city": "Dubai"}),
        "unrelated_preference": "keep-this",
    }
    context, page = new_context(browser, seed)
    try:
        page.goto(f"{base_url}/pages/privacy.html", wait_until="domcontentloaded")
        assert page.locator('[data-local-data="cart"]').inner_text() == "3 items"
        assert page.locator('[data-local-data="wishlist"]').inner_text() == "2 items"
        assert page.locator('[data-local-data="recently-viewed"]').inner_text() == "3 items"
        assert page.locator('[data-local-data="promo"]').inner_text() == "DMZ10"
        assert page.locator('[data-local-data="location"]').inner_text() == "Dubai, UAE"

        page.get_by_role("button", name="Clear saved shopping data").click()
        assert page.locator("#confirm-clear-local-data").is_visible()
        page.get_by_role("button", name="Keep my data").click()
        assert page.evaluate("localStorage.getItem('dmz_promo_v1')") == "DMZ10"
        assert re.search("was kept", page.locator("#local-data-message").inner_text(), re.I)

        page.get_by_role("button", name="Clear saved shopping data").click()
        page.get_by_role("button", name="Confirm and clear").click()
        assert re.search("has been cleared", page.locator("#local-data-message").inner_text(), re.I)
        assert page.locator('[data-local-data="cart"]').inner_text() == "0 items"
        assert page.locator('[data-local-data="wishlist"]').inner_text() == "0 items"
        assert page.locator('[data-local-data="recently-viewed"]').inner_text() == "0 items"
        assert page.locator('[data-local-data="promo"]').inner_text() == "None"
        assert page.locator('[data-local-data="location"]').inner_text() == "Not selected"
        assert page.evaluate(
            "['dmz_cart_v1', 'dmz_promo_v1', 'dmz_wishlist_v1', 'dmz_recent_v1', 'dmz_location_v1']"
            ".map((key) => localStorage.getItem(key))"
        ) == [None, None, None, None, None]
        assert page.evaluate("localStorage.getItem('unrelated_preference')") == "keep-this"
    finally:
        context.close()


def check_product_cart_and_promotions(browser: Browser, base_url: str) -> None:
    """TC-02: enforce product variants and verify cart/promo/shipping behavior."""
    context, page = new_context(browser)
    try:
        page.goto(f"{base_url}/pages/product.html?id=rib-knit-sweater", wait_until="domcontentloaded")
        page.get_by_role("button", name="Add to Shopping Bag").click()
        assert re.search(
            "select both a color and a size", page.locator("#pdp-error-msg").inner_text(), re.I
        )

        page.locator('[data-pdp-color="Burnt Orange"]').click()
        page.locator('[data-pdp-size="S"]').click()
        page.get_by_role("button", name="Add to Shopping Bag").click()
        cart = page.evaluate("JSON.parse(localStorage.getItem('dmz_cart_v1'))")
        assert len(cart) == 1
        assert cart[0]["size"] == "S"
        assert cart[0]["color"] == "Burnt Orange"
        assert cart[0]["qty"] == 1

        page.goto(f"{base_url}/pages/cart.html", wait_until="domcontentloaded")
        page.get_by_role("button", name="Increase quantity").click()
        assert re.search(r"Qty|2", page.locator(".cart-item").first.inner_text())

        page.locator("#cart-promo-input").fill("dmz10")
        page.locator('#cart-promo-form button[type="submit"]').click()
        assert re.search("10% Welcome Offer applied", page.locator("#cart-promo-msg").inner_text(), re.I)
        assert page.evaluate("localStorage.getItem('dmz_promo_v1')") == "DMZ10"
        assert page.get_by_text("Total $81.00", exact=True).count() == 1
        assert re.search(r"Shipping\s+FREE", page.locator(".cart-page-grid").inner_text())

        page.locator("#cart-promo-input").fill("NOT-A-CODE")
        page.locator('#cart-promo-form button[type="submit"]').click()
        assert re.search("Invalid code", page.locator("#cart-promo-msg").inner_text(), re.I)
        assert page.evaluate("localStorage.getItem('dmz_promo_v1')") == "DMZ10"
        assert page.get_by_text("Total $81.00", exact=True).count() == 1
    finally:
        context.close()


def check_wishlist_to_cart(browser: Browser, base_url: str) -> None:
    """TC-03: save a product and move it from wishlist into the cart."""
    context, page = new_context(browser)
    try:
        page.goto(f"{base_url}/pages/product.html?id=rib-knit-sweater", wait_until="domcontentloaded")
        page.get_by_role("button", name="Save to wishlist").click()
        assert page.evaluate("JSON.parse(localStorage.getItem('dmz_wishlist_v1'))") == [
            "rib-knit-sweater"
        ]
        assert page.locator("[data-wishlist-count]").inner_text() == "1"

        page.goto(f"{base_url}/pages/wishlist.html", wait_until="domcontentloaded")
        page.locator('[data-wishlist-move="rib-knit-sweater"]').click()
        assert page.evaluate("JSON.parse(localStorage.getItem('dmz_wishlist_v1'))") == []
        cart = page.evaluate("JSON.parse(localStorage.getItem('dmz_cart_v1'))")
        assert len(cart) == 1
        assert cart[0]["id"] == "rib-knit-sweater"
    finally:
        context.close()


def check_demo_checkout(browser: Browser, base_url: str) -> None:
    """TC-04: validate checkout and complete the non-persistent demo order."""
    cart = [
        {
            "id": "rib-knit-sweater",
            "name": "Rib Knit Sweater",
            "price": 45,
            "originalPrice": 45,
            "size": "S",
            "color": "Burnt Orange",
            "image": "assets/products/prod-orange-sweater.jpg",
            "qty": 2,
        }
    ]
    context, page = new_context(
        browser, {"dmz_cart_v1": json.dumps(cart), "dmz_promo_v1": "DMZ10"}
    )
    try:
        page.goto(f"{base_url}/pages/checkout.html", wait_until="domcontentloaded")
        page.get_by_role("button", name=re.compile("Continue to Customer Info")).click()
        page.get_by_role("button", name=re.compile("Continue to Shipping")).click()
        assert re.search("required", page.locator('[data-err="firstName"]').inner_text(), re.I)

        page.locator("#co-fname").fill("Mary")
        page.locator("#co-lname").fill("Tester")
        page.locator("#co-email").fill("mary@example.test")
        page.locator("#co-phone").fill("+1 555 0100")
        page.get_by_role("button", name=re.compile("Continue to Shipping")).click()

        page.locator("#co-address").fill("10 Test Street")
        page.locator("#co-city").fill("New York")
        page.locator("#co-zip").fill("10001")
        page.get_by_role("button", name=re.compile("Continue to Delivery")).click()
        page.get_by_role("button", name=re.compile("Continue to Payment")).click()
        assert re.search(
            "No real payment is processed", page.locator(".demo-notice").first.inner_text(), re.I
        )
        page.get_by_role("button", name=re.compile("Review Order")).click()
        page.get_by_role("button", name=re.compile("Place Demo Order")).click()

        assert page.get_by_text("DEMO ORDER CONFIRMED", exact=True).inner_text() == "DEMO ORDER CONFIRMED"
        reference = page.locator("strong").filter(
            has_text=re.compile(r"^DMZ-2026-\d{6}$")
        ).inner_text()
        assert re.fullmatch(r"DMZ-2026-\d{6}", reference)
        assert page.evaluate("localStorage.getItem('dmz_cart_v1')") == "[]"
        assert page.evaluate("localStorage.getItem('dmz_promo_v1')") is None
    finally:
        context.close()


def check_all_site_pages(browser: Browser, base_url: str) -> None:
    """TC-05: smoke-test every production page for load and JavaScript errors."""
    pages = [
        ("index.html", "DMZ Autumn Collection"),
        ("pages/about.html", "The House of DMZ"),
        ("pages/cart.html", "Your Shopping Bag"),
        ("pages/checkout.html", "Boutique Checkout"),
        ("pages/privacy.html", "Privacy Policy"),
        ("pages/product.html?id=rib-knit-sweater", "Rib Knit Sweater"),
        ("pages/shop.html", "Autumn Collection 2026"),
        ("pages/terms.html", "Terms & Conditions"),
        ("pages/wishlist.html", "Saved Autumn Edit"),
    ]

    for path, expected_heading in pages:
        context, page = new_context(browser)
        page_errors: list[str] = []
        local_http_errors: list[str] = []
        page.on("pageerror", lambda error: page_errors.append(str(error)))
        page.on(
            "response",
            lambda response: local_http_errors.append(f"{response.status} {response.url}")
            if response.url.startswith(base_url) and response.status >= 400
            else None,
        )
        try:
            response = page.goto(f"{base_url}/{path}", wait_until="domcontentloaded")
            assert response is not None and response.status == 200, (
                f"{path} returned {response.status if response else 'no response'}"
            )
            assert "DMZ" in page.title(), f"{path} has unexpected page title: {page.title()}"
            heading = page.locator("main h1").first
            assert heading.is_visible(), f"{path} main heading is not visible"
            assert expected_heading in heading.inner_text(), (
                f"{path} expected heading containing {expected_heading!r}, "
                f"got {heading.inner_text()!r}"
            )
            assert page.locator("#main-content").count() == 1, f"{path} missing main landmark"
            assert page.locator("#location-modal").get_attribute("aria-hidden") == "true", (
                f"{path} unexpectedly blocks page content with the location dialog"
            )
            assert not page.locator("#global-backdrop").evaluate(
                "element => element.classList.contains('is-open')"
            ), f"{path} has an unexpected blocking backdrop"
            assert not local_http_errors, f"{path} has failed local requests: {local_http_errors}"
            assert not page_errors, f"{path} raised browser errors: {page_errors}"
        finally:
            context.close()


def check_location_selection_persists_into_checkout(browser: Browser, base_url: str) -> None:
    """TC-06: choose a first-visit location, persist it, and prefill checkout."""
    context = browser.new_context()
    page = context.new_page()
    cart = [{
        "id": "rib-knit-sweater",
        "name": "Rib Knit Sweater",
        "price": 45,
        "originalPrice": 45,
        "size": "S",
        "color": "Burnt Orange",
        "image": "assets/products/prod-orange-sweater.jpg",
        "qty": 1,
    }]
    try:
        page.goto(f"{base_url}/index.html", wait_until="domcontentloaded")
        assert page.locator("#location-modal").get_attribute("aria-hidden") == "true"
        hero_image = page.locator("main img").first
        hero_image.wait_for(state="visible")
        page.wait_for_function("img => img.complete && img.naturalWidth > 0", arg=hero_image.element_handle())
        assert hero_image.evaluate("image => image.naturalWidth > 0"), "The hero image should remain visible to first-time visitors"
        assert not page.locator("#global-backdrop").evaluate(
            "element => element.classList.contains('is-open')"
        ), "The location preference must not place a backdrop over site imagery"
        page.get_by_role("button", name="Choose delivery location").click()
        page.locator("#location-modal").wait_for(state="visible")
        dialog = page.get_by_role("dialog", name="Where should we deliver?")
        assert dialog.get_attribute("aria-modal") == "true"
        assert page.locator("#location-country").get_attribute("aria-describedby") == "location-dialog-copy location-message"
        assert page.locator("#location-city").get_attribute("aria-describedby") == "location-dialog-copy location-message"
        page.wait_for_function("document.activeElement.id === 'location-country'")

        page.locator("[data-close-location]").focus()
        page.keyboard.press("Shift+Tab")
        assert page.get_by_role("button", name="Save delivery location").evaluate("element => element === document.activeElement")
        page.keyboard.press("Tab")
        assert page.locator("[data-close-location]").evaluate("element => element === document.activeElement")
        page.keyboard.press("Escape")
        assert page.locator("#location-modal").get_attribute("aria-hidden") == "true"
        assert page.locator("#open-location-btn").evaluate("element => element === document.activeElement")

        page.evaluate("(value) => localStorage.setItem('dmz_cart_v1', value)", json.dumps(cart))
        page.goto(f"{base_url}/pages/checkout.html", wait_until="domcontentloaded")
        page.get_by_role("button", name=re.compile("Continue to Customer Info")).click()
        page.locator("#co-fname").fill("Mary")
        page.locator("#co-lname").fill("Tester")
        page.locator("#co-email").fill("mary@example.test")
        page.locator("#co-phone").fill("+971 50 000 0000")
        page.get_by_role("button", name=re.compile("Continue to Shipping")).click()
        page.locator("#co-address").fill("10 Test Street")
        page.locator("#co-city").fill("Temporary City")
        page.locator("#co-zip").fill("10000")
        page.locator('#checkout-step-form button[type="submit"]').click()
        assert page.locator("#checkout-location-error").inner_text() == "Choose your delivery location before continuing."
        page.locator("#location-modal").wait_for(state="visible")
        page.locator("#location-country").select_option(label="United Arab Emirates")
        page.locator("#location-city").select_option(label="Dubai")
        page.get_by_role("button", name="Save delivery location").click()
        assert page.locator("#checkout-location-error").inner_text() == ""
        assert page.locator("#location-modal").get_attribute("aria-hidden") == "true"
        assert page.locator("#selected-location-label").inner_text() == "Deliver to Dubai, UAE"
        assert page.evaluate("JSON.parse(localStorage.getItem('dmz_location_v1'))") == {
            "country": "United Arab Emirates",
            "city": "Dubai",
        }
        assert page.locator('#checkout-step-form button[type="submit"]').evaluate("element => element === document.activeElement")

        assert page.locator("#co-country").input_value() == "United Arab Emirates"
        assert page.locator("#co-city").input_value() == "Dubai"
        assert page.locator("#checkout-location-label").inner_text() == "Dubai, UAE"

        page.get_by_role("button", name="Change location", exact=True).click()
        page.locator("#location-country").select_option(label="Saudi Arabia")
        page.locator("#location-city").select_option(label="Riyadh")
        page.get_by_role("button", name="Save delivery location").click()
        assert page.locator("#co-country").input_value() == "Saudi Arabia"
        assert page.locator("#co-city").input_value() == "Riyadh"
        assert page.locator("#checkout-location-label").inner_text() == "Riyadh, Saudi Arabia"
        assert page.evaluate("JSON.parse(localStorage.getItem('dmz_location_v1'))") == {
            "country": "Saudi Arabia",
            "city": "Riyadh",
        }
    finally:
        context.close()


def main() -> int:
    handler = partial(QuietStaticHandler, directory=str(PROJECT_ROOT))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    server_thread = threading.Thread(target=server.serve_forever, daemon=True)
    server_thread.start()
    base_url = f"http://127.0.0.1:{server.server_address[1]}"
    cases: list[tuple[str, Callable[[Browser, str], None]]] = [
        ("TC-01 privacy summary, cancel and selective clear", check_privacy_controls),
        ("TC-02 product variants, cart, promotions and shipping", check_product_cart_and_promotions),
        ("TC-03 wishlist save and move to cart", check_wishlist_to_cart),
        ("TC-04 checkout validation and demo confirmation", check_demo_checkout),
        ("TC-05 all nine site pages load without browser errors", check_all_site_pages),
        ("TC-06 location selection persists into checkout", check_location_selection_persists_into_checkout),
    ]
    results: list[tuple[str, bool, str | None]] = []

    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(headless=True)
            try:
                for name, run_case in cases:
                    try:
                        run_case(browser, base_url)
                    except Exception:
                        results.append((name, False, traceback.format_exc()))
                        print(f"FAIL {name}")
                    else:
                        results.append((name, True, None))
                        print(f"PASS {name}")
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()
        server_thread.join(timeout=5)

    passed = sum(1 for _, success, _ in results if success)
    failed = len(results) - passed
    print(f"\nFunctional test summary: {passed} passed, {failed} failed, {len(results)} total")
    for name, success, details in results:
        if not success:
            print(f"\n--- Failure details: {name} ---\n{details}")
    return 0 if failed == 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
