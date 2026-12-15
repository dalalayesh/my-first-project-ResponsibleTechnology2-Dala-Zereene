# DMZ — User Stories and Acceptance Criteria

**Assignment:** Master assignment / literature review and user research  
**Application:** DMZ luxury women's fashion e-commerce web application  
**Research region:** Gulf Cooperation Council (GCC)  
**Date:** 14 December 2026

## Priority key

- **Must:** Required for the proposed DMZ core experience.
- **Should:** Important for a complete and competitive GCC experience.
- **Could:** Valuable enhancement for a later implementation stage.

## US-01: Discover fashion through mobile categories

**As** a GCC mobile shopper,  
**I want** to browse fashion collections and categories quickly,  
**so that** I can find relevant items without navigating through long or confusing pages.

**Acceptance criteria:**
- The homepage provides visible category and new-arrival navigation on a mobile viewport.
- Category links lead to a catalogue containing only matching products.
- Navigation and category controls are usable by keyboard and touch.
- Category images have meaningful alternative text or are hidden only when adjacent text is equivalent.
- The layout remains readable at 200% zoom and in Arabic RTL mode.

**Priority:** Must

## US-02: Search and filter a fashion catalogue

**As** an informed shopper,  
**I want** to search and combine category, size, colour and price filters,  
**so that** I can reduce a large catalogue to items that meet my needs.

**Acceptance criteria:**
- Search accepts English and Arabic terms relevant to the catalogue.
- Size, colour, category and price filters can be combined and removed independently.
- The result count updates to show the number of matching items.
- A clear reset action restores the complete catalogue.
- Empty or unmatched searches display a helpful message.
- Filter controls expose their state to assistive technologies and maintain visible keyboard focus.

**Priority:** Must

## US-03: Assess size, fit and garment appearance

**As** a shopper buying clothing online,  
**I want** measurements, size guidance and model/fit details,  
**so that** I can select the correct size and reduce the risk of an exchange or return.

**Acceptance criteria:**
- Every applicable product provides a visible size guide.
- The size guide states measurement units and explains how to measure.
- Garment measurements or fit labels are available, such as regular, slim or relaxed fit.
- Model height, model size and garment size are shown when model photography is used.
- Colour names match the displayed image and do not communicate colour alone.
- Product information is understandable in English and Arabic.

**Priority:** Must

## US-04: Review product trust information

**As** a cautious fashion shopper,  
**I want** stock, reviews and delivery and return summaries,  
**so that** I can decide whether to purchase without hidden risk.

**Acceptance criteria:**
- The product page displays availability for the selected colour and size.
- Reviews identify the rating and written information clearly.
- A concise return summary is visible before the Add to Bag action.
- The full return policy can be opened from the product or bag screen.
- Delivery and return status does not rely on colour or icon-only communication.
- Missing, unavailable or out-of-stock information is clearly stated.

**Priority:** Must

## US-05: Save items for comparison

**As** a shopper comparing several products,  
**I want** to add items to a persistent wishlist,  
**so that** I can return to them without repeating my search.

**Acceptance criteria:**
- The user can add or remove a product using a labelled control.
- The wishlist state persists across page navigation and a browser refresh.
- The wishlist counter updates immediately and is available to assistive technologies.
- The user can move a saved item to the bag from the wishlist page or drawer.
- Selected colour and size are preserved where available.
- Unavailable or removed products are identified clearly.

**Priority:** Should

## US-06: Manage the shopping bag

**As** a shopper,  
**I want** to review, edit and remove bag items,  
**so that** I know the final order contents before checkout.

**Acceptance criteria:**
- Quantity can be increased or decreased within available stock limits.
- Removing an item uses a clear action and provides immediate feedback.
- Subtotal, discount, delivery and total are recalculated consistently.
- Currency and the regional delivery threshold are shown before checkout.
- No hidden charge is added after the user reaches the final review stage.
- Bag controls remain operable by keyboard and announce updated values.

**Priority:** Must

## US-07: Enter a GCC delivery address

**As** a GCC customer,  
**I want** address fields that match my country and region,  
**so that** my order can be delivered to the correct location.

**Acceptance criteria:**
- The user can select a GCC country or another supported market.
- Address fields adapt to the selected country, including emirate/governorate/region and postcode where applicable.
- Required fields are labelled and marked through text, not colour alone.
- Validation identifies the field with the error and provides an understandable correction.
- Address and form data are preserved when navigating backward in checkout.
- A final address review is available before payment.

**Priority:** Must

## US-08: Choose a reliable delivery option

**As** a customer arranging a fashion purchase,  
**I want** a location-specific delivery estimate and available time window,  
**so that** I can select a method that reaches me when needed.

**Acceptance criteria:**
- Delivery options show a date range or estimated arrival time for the selected address.
- Each method shows its total cost, including any additional charge.
- Delivery availability is not presented as guaranteed unless the provider confirms it.
- The selected delivery method is shown in the final order review.
- A delivery-date change is communicated through a clear status and support route.
- Delivery choices have large, labelled targets and keyboard-operable controls.

**Priority:** Must

## US-09: Select an appropriate GCC payment method

**As** a GCC shopper,  
**I want** to choose a relevant payment method and review its terms,  
**so that** I can complete checkout confidently.

**Acceptance criteria:**
- Available choices include applicable card, digital-wallet, COD or approved BNPL options.
- The final amount and any fee or eligibility condition are shown before confirmation.
- Payment information is not stored or collected unless required for an approved transaction flow.
- BNPL eligibility or deferred-payment terms are understandable and not misleading.
- The selected method is summarised before placing the order.
- No real payment is processed in prototype or demonstration mode, and this is clearly stated.

**Priority:** Must

## US-10: Complete and review checkout

**As** a shopper,  
**I want** a short staged checkout with a final review,  
**so that** I can verify my order before confirmation.

**Acceptance criteria:**
- Checkout presents progress through bag, customer, address, delivery, payment and review stages.
- The user can return to an earlier stage without losing entered information.
- Every stage identifies its purpose and validation state.
- The final review shows items, delivery, destination, payment method and total.
- Confirmation provides an order reference and clear next-step information.
- Confirmation and final costs remain available in an accessible text format.

**Priority:** Must

## US-11: Track and manage an order

**As** a customer after purchase,  
**I want** to view my payment and delivery status,  
**so that** I know whether the order is processed and how to resolve a problem.

**Acceptance criteria:**
- The order page identifies payment, fulfilment and delivery status separately.
- Delivery changes include a clear explanation and updated expected date.
- Cancellation or return eligibility is available based on order and policy rules.
- Refund destination and estimated refund status are provided where applicable.
- Order support actions include the order reference so the user does not repeat details.
- Status updates are announced accessibly and remain visible in text.

**Priority:** Should

## US-12: Return or exchange an unsuitable item

**As** a shopper who receives an incorrect or poor-fitting item,  
**I want** to initiate a return or exchange,  
**so that** I can resolve the issue with clear steps and no uncertainty.

**Acceptance criteria:**
- The user can select the incorrect item and a reason for return or exchange.
- Eligibility, exclusions and potential pickup or delivery charges are shown before submission.
- The system provides confirmation and a reference for the return request.
- The user can track return collection and refund status.
- Supporting evidence can be uploaded through an accessible control.
- The complete flow works by keyboard and screen reader in both English and Arabic.

**Priority:** Must

## US-13: Use Arabic and English accessibly

**As** an Arabic- or English-speaking GCC user,  
**I want** to switch languages without losing shopping context,  
**so that** I can use an accessible interface in my preferred language.

**Acceptance criteria:**
- A language selector is visible, labelled and available throughout the application.
- Arabic mode applies the correct document direction and RTL layout.
- Equivalent text, controls and error messages are available in both languages.
- Icons, progress indicators and navigation maintain an appropriate direction.
- Switching language does not reset the bag or checkout draft.
- Currency, date and number formatting are appropriate to the selected region and language.

**Priority:** Must

## US-14: Use DMZ accessibly on mobile

**As** a shopper using a keyboard, screen reader, zoom or reduced-motion setting,  
**I want** all essential shopping functions to remain accessible,  
**so that** I can complete a purchase independently.

**Acceptance criteria:**
- All interactive elements are reachable and operable by keyboard.
- Visible focus indicators are present on every interactive element.
- Text and essential controls meet WCAG 2.2 contrast and text-resizing requirements.
- Form errors identify the relevant field and can be announced to assistive technologies.
- Motion content supports reduced motion and no automatic change prevents interaction.
- Core discovery, bag and checkout tasks remain usable at 200% zoom on a small screen.

**Priority:** Must

## US-15: Find support for an unresolved order issue

**As** a customer with an unresolved delivery or payment issue,  
**I want** to contact support from my order context,  
**so that** I do not have to repeat my details through multiple channels.

**Acceptance criteria:**
- A help action is available from order, payment and delivery screens.
- The support request includes the order reference and relevant issue type.
- The user can select the issue, describe it and receive a reference number.
- The current status or next response step is visible in the application.
- Support is available in the supported languages and through an accessible interface.
- No sensitive payment details are requested through an ordinary support message.

**Priority:** Should

## Acceptance-criteria model

Each user story is complete only when:

1. The functional requirement passes in the selected supported browser and mobile viewport.
2. The same task passes in English and Arabic where language is applicable.
3. Keyboard, screen-reader and zoom checks show no blocker-level issue.
4. Validation and error feedback are clear and available through text and assistive technologies.
5. Currency, delivery, payment and policy information remain consistent across screens.
6. The implementation does not collect real payment credentials or process a real transaction unless a legally and technically approved payment integration exists.
