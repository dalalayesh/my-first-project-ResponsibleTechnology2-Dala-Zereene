# DMZ Fashion E-Commerce — Literature Review and GCC User Research

**Assignment type:** Master assignment / literature review and user research  
**Application:** DMZ luxury women's fashion e-commerce web application  
**Research region:** Gulf Cooperation Council (GCC): UAE, Saudi Arabia, Kuwait, Qatar, Bahrain and Oman  
**Date:** 14 December 2026

## 1. Executive Summary

DMZ is proposed as a mobile-first, responsive fashion e-commerce application for women in the GCC. The proposed concept combines editorial fashion discovery, a searchable catalogue, persistent shopping and wishlist features, and a staged checkout.

The desk research and public App Store/Google Play complaint review indicate four recurring GCC shopping problems:

1. **Delivery promises are more important than fast marketing claims.** Users complain when delivery dates change without clear explanations or when a driver arrives outside the promised availability window.
2. **Payment and order state must remain consistent.** Deducted payments, missing confirmations or unclear refund status reduce trust.
3. **Size, fit and product appearance need stronger decision support.** Fashion users must be able to assess fit, accurate product representation and return risk before buying.
4. **Customer support must be available inside the shopping journey.** Users should not leave the app and submit unnecessary personal information across multiple channels to obtain help.

The highest-priority improvements are GCC currency and address support, Arabic/RTL capability, accurate delivery estimates, bilingual size guidance, cash-on-delivery and local wallet/BNPL options, free/clear returns, and accessible order tracking and support.

---

## 2. Proposed Application and Accessibility Analysis

DMZ is proposed as a mobile-first fashion e-commerce application for the GCC. Its design will be based on the literature, public customer complaints and the usability requirements identified in this study. The application concept combines editorial discovery, a searchable catalogue, persistent shopping features, localised checkout and accessible post-purchase support.

### 2.1 Proposed application features

| Planned area | Design decision for DMZ | Research rationale |
|---|---|---|
| Architecture | Create a responsive, multi-page e-commerce application | A mobile-first structure supports shopping across smartphones and tablets |
| Storefront | Use an editorial homepage with a hero, categories and new arrivals | Help users discover styles while maintaining a clear route to products |
| Catalog | Include category, keyword, price, size, colour and sorting controls | Reversible facets reduce the effort required to find suitable items |
| Product detail | Provide an image gallery, colour and size selection, quantity and stock | Product evidence should support confident size and appearance decisions |
| Shopping bag | Provide a persistent bag with item editing, discounts and delivery totals | Transparent costs reduce abandonment and surprise charges |
| Wishlist | Provide a persistent wishlist with live item status | Saved products help users compare items before returning |
| Search | Provide global and inline search with relevant result feedback | Users need both exploratory and direct search routes |
| Checkout | Plan a concise checkout with bag, customer, address, delivery, payment, review and confirmation stages | Visible progress and consistent validation can reduce uncertainty |
| Personalisation | Include recently viewed and relevant recommendation sections | Rediscovery and personal relevance can improve product exploration |
| Trust and post-purchase support | Provide reviews, transparent policy summaries, order status and support | Trust should continue after payment, not only on the product page |

**Architecture reference:** The proposed technical architecture, data model, localisation structure and accessibility architecture are documented in [dmz_architecture.md](dmz_architecture.md). This is a proposed architecture; its future services and integrations are not evidence that they exist in the current frontend.

**Product-design reference:** The available product design document is [dmz_product_design.pdf](dmz_product_design.pdf). The repository does not contain the previously referenced `DMZ_WIREFRAMES_AND_PROTOTYPE.md` or a Figma prototype, so this report does not claim either as a delivered artifact.

### 2.3 Accessibility requirements

A GCC-facing fashion application should be designed in accordance with WCAG 2.2:

1. **Keyboard operation:** Every navigation link, filter, product control, cart action and checkout field must work without a pointer.
2. **Visible focus:** Focus indicators must remain visible in light, dark, carousel and form contexts.
3. **Meaningful labels:** Images, icons and controls require accurate alternative text or accessible names.
4. **Form accessibility:** Required fields, instructions and errors must be associated with their inputs and communicated through text and appropriate live regions.
5. **Readable presentation:** Text must meet contrast requirements and remain usable when zoomed or displayed at narrow mobile widths.
6. **Touch targets:** Interactive elements must provide sufficient target size and spacing for mobile use.
7. **Predictable movement:** Carousels and animations must pause or stop under user motion preferences and must not prevent access to content.
8. **Bilingual and RTL access:** Arabic and English versions must be equivalent in content and functionality, with correct visual, reading and keyboard order.
9. **Post-purchase accessibility:** Order tracking, payment information, return processes and support must be available through the same keyboard and assistive-technology methods as the rest of the application.

### 2.4 Research requirements

The application concept is supported by comparative evidence, but public app-store reviews and marketing descriptions do not verify complete system behaviour. No claim is made that DMZ has tested fulfilment, payment security or real inventory. The design requirements will therefore need implementation and validation during the prototype and usability-testing stages.

### 2.5 Proposed application-to-research design matrix

| Proposed DMZ feature | Research finding | Design requirement | Intended validation |
|---|---|---|---|
| Mobile-first homepage and responsive catalog | GCC shopping users are mobile-oriented and need quick discovery | Create clear navigation, large targets and concise product grids | Test with GCC Android and iPhone users |
| Category, keyword, price, size and colour filtering | Users need clear, reversible filters and accurate counts | Provide visible applied filters and straightforward reset controls | Measure task completion and filter reversals |
| Product image, colour and size selection | Product appearance and fit are major purchase concerns | Add measurements, model dimensions, fit information and accurate colour representation | Test users' ability to select a suitable size |
| Persistent shopping bag and wishlist | Users benefit from pausing and resuming shopping | Preserve selected items across pages and sessions | Test recovery after refresh and navigation |
| GCC address and delivery planning | Delivery estimates and address changes are common complaint themes | Add country, city, emirate/governorate and location-specific delivery estimates | Measure address-entry errors and confidence |
| Staged checkout | Visible progress and cost review can reduce abandonment | Create bag, contact, address, delivery, payment, review and confirmation stages | Compare time and error counts with a single-form prototype |
| Regional payment and COD choices | GCC users use cards, wallets, COD and approved BNPL services | Offer clearly labelled, context-appropriate payment choices | Test choice understanding and payment preference |
| Post-purchase order and support states | Users need confidence after a payment or delivery change | Plan order tracking, cancellation, refund and support routes | Test whether users can locate and understand status |
| Arabic/English and RTL support | Bilingual design is important for regional inclusivity | Add a true RTL and LTR UI with equivalent content | Test both languages with keyboard and screen-reader users |
| WCAG 2.2 controls and content | Accessibility is essential for a diverse mobile audience | Include semantic structure, labels, focus, contrast and reduced motion | Conduct automated and moderated accessibility testing |

### 2.6 Proposed evidence needs

Before implementation is finalised, evidence should be collected for:

1. GCC users' preferred language and shopping device.
2. Preferred payment method for fashion purchases, including COD, wallet, card and BNPL.
3. Clothing size, fit and measurement conventions that users understand.
4. Address formats and delivery times for different GCC locations.
5. Common fears regarding payment, refunds and returns.
6. Accessibility requirements among users who rely on keyboard, zoom, screen-reader or reduced-motion features.
7. The point at which delivery, policy or cost information must be shown to avoid cart abandonment.

### 2.7 Derived user stories and acceptance criteria

The following user stories translate the GCC complaint themes and accessibility requirements into testable product requirements. They are prioritised as **Must**, **Should** or **Could** requirements.

#### US-01: Discover fashion through mobile categories

**As** a GCC mobile shopper,  
**I want** to browse fashion collections and categories quickly,  
**so that** I can find relevant items without navigating through long or confusing pages.

**Acceptance criteria:**

- The homepage provides visible category and new-arrival navigation on a mobile viewport.
- Category links lead to a catalogue containing only matching products.
- Navigation and category controls are usable by keyboard and touch.
- Category images have meaningful alternative text or are hidden only when adjacent text is equivalent.
- The layout remains readable when zoomed to 200% and in Arabic RTL mode.

**Priority:** Must

#### US-02: Search and filter a fashion catalogue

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

#### US-03: Assess size, fit and garment appearance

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

#### US-04: Review product trust information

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

#### US-05: Save items for comparison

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

#### US-06: Manage the shopping bag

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

#### US-07: Enter a GCC delivery address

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

#### US-08: Choose a reliable delivery option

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

#### US-09: Select an appropriate GCC payment method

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

#### US-10: Complete and review checkout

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

#### US-11: Track and manage an order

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

#### US-12: Return or exchange an unsuitable item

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

#### US-13: Use Arabic and English accessibly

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

#### US-14: Use DMZ accessibly on mobile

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

#### US-15: Find support for an unresolved order issue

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

### 2.8 Acceptance-criteria model

Each user story is complete only when:

1. The functional requirement passes in the selected supported browser and mobile viewport.
2. The same task passes in English and Arabic where language is applicable.
3. Keyboard, screen-reader and zoom checks show no blocker-level issue.
4. Validation and error feedback are clear and available through text and assistive technologies.
5. Currency, delivery, payment and policy information remain consistent across screens.
6. The implementation does not collect real payment credentials or process a real transaction unless a legally and technically approved payment integration exists.

---
