# Functional Test Report

**Execution date:** 16 December 2026  
**Build under test:** Current `marybranch` working tree; privacy-data controls and Playwright suite  
**Command:** `python tests/test_code.py`  
**Environment:** macOS, Python 3.13.2, Playwright Python 1.66.0, headless Chromium; temporary loopback HTTP server.

## Summary

| Result | Count |
|---|---:|
| Passed | 6 |
| Failed | 0 |
| Skipped | 0 |
| Total | 6 |

**Overall result: PASS.** All six documented browser functional scenarios passed in the recorded run. TC-05 smoke-tested all nine application pages; TC-06 verified location selection and checkout persistence.

## Case results

| ID | Scenario | Result | Observed outcome |
|---|---|---|---|
| TC-01 | Privacy summary, cancel and selective clear | PASS | Correct counts displayed; cancel preserved data; confirmation removed only the five DMZ keys including location; unrelated storage remained. |
| TC-02 | Product variants, cart, promotions and shipping | PASS | Missing variants blocked add; valid selection persisted; quantity reached 2; `DMZ10` yielded $81 total and free shipping; invalid code did not replace the valid promotion or alter the total. |
| TC-03 | Wishlist to cart | PASS | Saved product incremented the wishlist count; Move to Bag removed it from the wishlist and added it to the cart. |
| TC-04 | Checkout validation and demo confirmation | PASS | Empty required fields blocked progress; valid fields completed the flow; demo-only payment disclosure appeared; confirmation reference matched the expected pattern; cart/promo state cleared. |
| TC-05 | All application pages | PASS | All nine pages returned HTTP 200, displayed the expected heading and main landmark, and had no failed local requests, uncaught JavaScript errors, or visible blocking location overlay. |
| TC-06 | Location selection to checkout and keyboard access | PASS | First-visit hero image loaded visibly without a blocking overlay; the accessible header selector opened on request, saved UAE/Dubai, prefilled checkout, and changed to Saudi Arabia/Riyadh. TC-01 verified location clearing. |

## Defects found during test development

The promotion feedback element was captured before applying a code, but applying a code rerenders the cart and replaces that element. The feedback was therefore lost. The cart handler was updated to look up the message element after the rerender. The valid-code feedback assertion passes in the Python suite.

## Limitations

- This is a small functional suite for the current prototype, not full regression coverage.
- Tests use one Chromium version and a desktop browser context; other browsers, mobile devices, assistive technologies and real users were not tested.
- The local static server and browser storage simulate frontend use. No real payment, backend, fulfillment, account or persisted order system is exercised.
- A passing functional suite does not establish WCAG conformance, privacy-law compliance or production security.

## Reproduction

Create and activate a virtual environment, install dependencies with `python -m pip install -r requirements-test.txt`, install Chromium with `python -m playwright install chromium`, then run `python tests/test_code.py` from the repository root. Case steps and expected results are in [test_case.md](test_case.md); scope and environment are in [test_plan.md](test_plan.md). The standalone HTML version is [Functional Test Report](functional_test_report.html).
