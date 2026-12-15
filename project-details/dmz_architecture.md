# DMZ — Proposed Application Architecture

**Assignment:** Master assignment / literature review and user research  
**Application:** DMZ luxury women's fashion e-commerce web application  
**Research region:** Gulf Cooperation Council (GCC)  
**Date:** 14 December 2026

## 1. Architectural purpose

This document defines the proposed architecture for DMZ before implementation decisions are finalised. It describes the recommended structure, information flow, accessibility approach and GCC adaptations derived from the literature review and user research.

The architecture is intentionally platform-independent. It provides a conceptual baseline that can later be implemented with HTML, CSS, JavaScript or a full application framework.

## 2. Proposed system layers

```text
┌─────────────────────────────────────────────────────────┐
│             Presentation / User Interface               │
│  Homepage • Catalog • Product • Bag • Wishlist •        │
│  Checkout • Orders • Returns • Support • Arabic/RTL     │
├─────────────────────────────────────────────────────────┤
│              Application / Interaction Logic             │
│  Search • Filters • State • Validation • Localization   │
│  Cart totals • Delivery • Payment selection • Sessions  │
├─────────────────────────────────────────────────────────┤
│                  Data / Content Services                │
│  Products • Categories • Inventory • Reviews • Policies │
│  Countries • Addresses • Delivery • Payment • Orders   │
├─────────────────────────────────────────────────────────┤
│                External Service Integrations             │
│  Payment gateway • Logistics • SMS/email • Authentication│
│  Analytics • Support platform • Storage / CMS            │
└─────────────────────────────────────────────────────────┘
```

## 3. Frontend architecture

### 3.1 Proposed page structure

| Page or module | Responsibility |
|---|---|
| Home | Editorial discovery, categories, promotions and recently viewed items |
| Catalog | Search, filtering, sorting and result presentation |
| Product | Gallery, colour/size selection, measurements, stock, reviews and policy summaries |
| Shopping bag | Quantity editing, discounts, delivery charges and final subtotal |
| Wishlist | Persistent saved items and movement to bag |
| Checkout | Customer, address, delivery, payment, review and confirmation stages |
| Orders | Order status, delivery updates, refund state and cancellation/return actions |
| Support | Order-linked help, issue selection and support reference |
| Account | Profile, addresses, preferences and language settings |

### 3.2 Component structure

The proposed interface should use reusable components rather than duplicating interaction patterns:

- Global header and footer;
- Language and regional selector;
- Search field and autocomplete;
- Category and filter controls;
- Product card and product gallery;
- Size guide and garment measurement display;
- Wishlist control;
- Shopping-bag drawer and bag summary;
- Delivery-option selector;
- Payment-option selector;
- Form field and validation component;
- Checkout progress indicator;
- Order-status timeline;
- Return-request form;
- Support request form;
- Notification, alert and confirmation components.

## 4. Application state

### 4.1 Proposed state areas

| State | Storage approach |
|---|---|
| Wishlist | Persistent browser or authenticated account storage |
| Shopping bag | Persistent browser storage and account synchronisation when signed in |
| Checkout draft | Temporary browser storage and server-side draft when authentication is available |
| Language and region | User preference plus country/currency selection |
| Recently viewed | Browser or account profile storage |
| Delivery selection | Checkout session and order draft |
| Payment selection | Checkout session only; sensitive details must not be stored unnecessarily |
| Order status | Server-side order service |

### 4.2 State consistency rules

- The bag total must be recalculated consistently after quantity, discount or delivery changes.
- The selected currency and country must remain consistent across catalog, bag and checkout.
- Returning to an earlier checkout stage must preserve entered information.
- Changing the language must not reset the bag or checkout draft.
- A payment method and its total must be shown in the final review before confirmation.
- Sensitive card information must not be stored in browser storage or logs.

## 5. Data model

### 5.1 Core entities

```text
Product
├── id
├── name
├── category
├── description
├── price and sale price
├── currency
├── stock by location
├── colours
├── sizes
├── garment measurements
├── fit and model information
├── images
├── reviews
└── delivery/return eligibility

ShoppingBag
├── bag items
├── quantities
├── selected colour
├── selected size
├── subtotal
├── discount
├── delivery cost
└── final total

Customer
├── name
├── email
├── phone
├── preferred language
├── addresses
└── payment preferences

Address
├── country
├── emirate/governorate/region
├── city
├── district
├── street
├── building/address details
└── postcode/P.O. box when applicable

Checkout
├── customer details
├── address
├── delivery method
├── payment method
├── review state
└── confirmation reference

Order
├── order reference
├── items
├── destination
├── payment status
├── fulfilment status
├── delivery status
├── refund status
└── support references

ReturnRequest
├── order reference
├── item reference
├── reason
├── eligibility
├── collection details
├── evidence
└── refund status
```

### 5.2 Localisation fields

Every product and interface template should support:

- English and Arabic content;
- RTL and LTR presentation;
- Local currency and number formatting;
- Local address structure;
- Local dates and delivery windows;
- Market-specific delivery and return policy text;
- Policy and support language;
- Accessible alternative text in both languages.

## 6. GCC localisation architecture

### 6.1 Region selection

A region selector should collect or infer:

- Country;
- Language;
- Currency;
- Delivery region;
- Address format;
- Applicable payment methods;
- Applicable delivery and return policy.

Region selection must be explicit for checkout, and the chosen values must be visible in the cart and order summary.

### 6.2 Supported address model

Address fields should adapt to the selected GCC country rather than force every customer to use US or UK fields. Examples include:

- United Arab Emirates: emirate, city, area and optional building details;
- Saudi Arabia: region, city, district and postal code;
- Kuwait: governorate, area, block and street/building details;
- Qatar: municipality, zone, street and building information;
- Bahrain: governorate, block and road/building details;
- Oman: governorate, wilayat and postal code.

### 6.3 Payment architecture

Payment selection should remain separate from payment execution. The interface should support:

- Card payment;
- Digital wallet;
- Cash on delivery;
- Approved buy-now-pay-later provider;
- Bank or regional payment method where merchant agreements permit.

All fees, eligibility rules and deferred-payment terms must be shown before confirmation. In a prototype, payment is a simulated selection and must not collect or process real credentials.

## 7. Search and catalogue architecture

The catalogue should support:

- Keyword search;
- Category search;
- Price range;
- Size;
- Colour;
- Availability;
- Fit or occasion;
- Popularity;
- Newest or discounted items;
- Sorting and pagination or continuous loading.

For a small prototype, filtering may operate in JavaScript. At production scale, search and filtering should use a server-side catalogue index. The interface contract should remain consistent regardless of the implementation.

## 8. Delivery and fulfilment architecture

### 8.1 Required information

- Product location;
- Stock availability;
- Customer country and region;
- Delivery service;
- Cutoff time;
- Estimated date range;
- Delivery cost;
- Delivery status;
- Cancellation and exception process.

### 8.2 Status model

A proposed order status should distinguish:

- Payment pending;
- Payment confirmed;
- Processing;
- Packed;
- Dispatched;
- In transit;
- Delivered;
- Delivery exception;
- Cancelled;
- Return requested;
- Returned;
- Refund pending;
- Refund completed.

Status changes should provide a text explanation and not rely on colour or icon alone.

## 9. Accessibility architecture

### 9.1 Semantic structure

- Use meaningful page headings and section labels.
- Use native controls where possible.
- Label every form field.
- Provide named regions for navigation, filtering and main content.
- Use live regions for cart updates, validation messages and order status.

### 9.2 Keyboard and focus

- Maintain a logical focus order in both LTR and RTL layouts.
- Provide visible focus for every interactive element.
- Ensure drawers and modal dialogs manage focus and return focus after closing.
- Avoid keyboard traps.
- Make carousel controls, filter chips and quantity controls operable by keyboard.

### 9.3 Screen reader and visual output

- Provide meaningful alternative text for informative product images.
- Mark decorative content appropriately.
- Identify validation errors in text and through the relevant field.
- Present status changes in text.
- Never communicate an active filter, price or delivery state by colour alone.

### 9.4 RTL and Arabic

- Apply RTL at the document or application-root level.
- Mirror layout and interaction direction where appropriate.
- Preserve the direction of mixed Arabic/English numbers and product names.
- Reverse horizontal carousels and navigation indicators intentionally.
- Test both translated and untranslated states for overflow and label truncation.

### 9.5 Motion and zoom

- Respect `prefers-reduced-motion`.
- Allow users to pause or stop promotional carousels.
- Keep essential content visible without animation.
- Support 200% zoom and narrow mobile layouts.
- Avoid animations that move content unexpectedly for assistive-technology users.

## 10. Security and privacy architecture

- Use HTTPS for all application communication.
- Do not store passwords or card details in browser storage.
- Use approved payment gateways and hosted payment fields where available.
- Mask or avoid unnecessary display of payment credentials.
- Apply the principle of least data collection.
- Provide privacy, consent and cookie controls appropriate to each market.
- Keep audit records for order, payment and refund state changes.
- Protect account and order access with authentication and authorised server-side requests.

## 11. Error handling and feedback

The application should provide:

- Field-level form errors;
- Order and payment confirmation states;
- Clear delivery exceptions;
- Empty and loading states;
- Inventory or stock-change warnings;
- Network failure recovery;
- Language-preserving error messages;
- Accessible notifications for cart, wishlist and status updates.

## 12. Analytics and usability measurement

Recommended events include:

- Category and filter usage;
- Search terms and zero-result searches;
- Product detail views;
- Size-guide use;
- Add-to-bag and remove-from-bag actions;
- Wishlist actions;
- Checkout stage completion;
- Address validation failures;
- Delivery selection;
- Payment selection;
- Checkout abandonment;
- Language switching;
- Accessibility support and error usage;
- Return or support initiation.

Analytics must be privacy-aware, anonymised where appropriate and disclosed to users.

## 13. Proposed technology decision

A static responsive frontend is suitable for the initial prototype. It should use semantic HTML, CSS and modular JavaScript. If the application becomes production-ready, the architecture may later add:

- An application framework;
- Server-side APIs;
- Product and catalogue database;
- Account and order services;
- Search indexing;
- Inventory and fulfilment integration;
- Approved payment gateway;
- CMS for bilingual content;
- Logging and monitoring;
- Automated accessibility testing in the build pipeline.

## 14. Architecture validation checklist

- Can all users complete catalog-to-order tasks by keyboard?
- Does the interface remain usable at 200% zoom?
- Are Arabic and English content and direction equivalent?
- Is the order state consistent between frontend and backend services?
- Are currency, delivery and policy values consistent?
- Is COD, wallet or BNPL terminology only shown if merchant support exists?
- Are address fields appropriate to the selected GCC country?
- Are payment details never stored unnecessarily?
- Are delivery and refund changes communicated accessibly?
- Can users find order-linked support without repeating information?
