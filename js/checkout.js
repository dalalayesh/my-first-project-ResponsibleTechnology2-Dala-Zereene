/**
 * DMZ — Multi-Step Demo Checkout Controller
 * Implements Steps 1-7:
 * 1. Shopping Cart Review -> 2. Customer Info -> 3. Shipping Address ->
 * 4. Delivery Method -> 5. Payment Selection (Demo UI) -> 6. Order Review ->
 * 7. Order Confirmation with unique generated DMZ order ID.
 */

window.DMZ_CHECKOUT = (() => {
  const STEPS = [
    '1. Cart',
    '2. Customer',
    '3. Address',
    '4. Delivery',
    '5. Payment',
    '6. Review',
    '7. Confirmed'
  ];

  function init() {
    const root = document.getElementById('checkout-root');
    if (!root) return;

    let currentStep = 0; // index 0..6
    const savedLocation = window.DMZ_LOCATION?.getSelection();
    const formState = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      apartment: '',
      city: savedLocation?.city || '',
      postalCode: '',
      country: savedLocation?.country || 'United States',
      deliveryMethod: 'standard',
      paymentMethod: 'card',
      cardName: '',
      cardLast4: '4242',
      orderNumber: ''
    };

    function getShippingCost(subtotalAfterDiscount) {
      if (formState.deliveryMethod === 'express') return 18.0;
      if (formState.deliveryMethod === 'overnight') return 32.0;
      return subtotalAfterDiscount >= window.DMZ_CART.FREE_SHIPPING_THRESHOLD ? 0 : window.DMZ_CART.STANDARD_SHIPPING;
    }

    function render() {
      const { assetUrl, pageUrl, formatPrice, FALLBACK_SVG } = window.DMZ_DATA;
      const baseTotals = window.DMZ_CART.getTotals(0);
      const afterDiscount = Math.max(0, baseTotals.subtotal - baseTotals.discount);
      const shippingCost = baseTotals.items.length === 0 ? 0 : getShippingCost(afterDiscount);
      const finalTotal = afterDiscount + shippingCost;

      if (baseTotals.items.length === 0 && currentStep < 6) {
        root.innerHTML = `
          <div class="empty-state" style="grid-column:1 / -1;background:var(--bg-soft);padding:64px 20px;">
            <h4>Your Bag is Empty</h4>
            <p style="margin-bottom:20px;">Add items to your shopping bag before starting checkout.</p>
            <a href="${pageUrl('pages/shop.html')}" class="btn btn-primary">Shop Autumn Collection</a>
          </div>
        `;
        return;
      }

      const stepPills = `
        <div class="checkout-steps" style="grid-column:1 / -1;">
          ${STEPS.map((label, idx) => {
            const cls = idx === currentStep ? 'is-active' : idx < currentStep ? 'is-done' : '';
            return `<span class="checkout-step-pill ${cls}">${label}</span>`;
          }).join('')}
        </div>
      `;

      let stepBody = '';

      if (currentStep === 0) {
        stepBody = `
          <h2 style="font-family:var(--font-serif);font-size:1.65rem;margin-bottom:16px;">Step 1: Review Your Shopping Bag</h2>
          ${baseTotals.items
            .map(
              (item) => `
            <div class="cart-item">
              <img class="cart-item-img" src="${assetUrl(item.image)}" alt="${item.name}" onerror="this.src='${FALLBACK_SVG}'">
              <div>
                <div style="display:flex;justify-content:space-between;">
                  <strong>${item.name}</strong>
                  <strong>${formatPrice(item.price * item.qty)}</strong>
                </div>
                <div class="cart-item-meta">${item.color} · Size ${item.size} · Qty ${item.qty}</div>
              </div>
            </div>`
            )
            .join('')}
          <div style="display:flex;justify-content:space-between;margin-top:24px;gap:12px;">
            <a href="${pageUrl('pages/cart.html')}" class="btn btn-outline-dark">Edit Bag</a>
            <button type="button" class="btn btn-primary" data-checkout-next>Continue to Customer Info →</button>
          </div>
        `;
      } else if (currentStep === 1) {
        stepBody = `
          <h2 style="font-family:var(--font-serif);font-size:1.65rem;margin-bottom:16px;">Step 2: Customer Information</h2>
          <form id="checkout-step-form" novalidate>
            <div class="form-grid-2">
              <div class="form-field">
                <label for="co-fname">First Name *</label>
                <input id="co-fname" name="firstName" required value="${formState.firstName}" placeholder="Elena">
                <span class="field-error" data-err="firstName"></span>
              </div>
              <div class="form-field">
                <label for="co-lname">Last Name *</label>
                <input id="co-lname" name="lastName" required value="${formState.lastName}" placeholder="Vance">
                <span class="field-error" data-err="lastName"></span>
              </div>
            </div>
            <div class="form-field">
              <label for="co-email">Email Address *</label>
              <input id="co-email" name="email" type="email" required value="${formState.email}" placeholder="elena@example.com">
              <span class="field-error" data-err="email"></span>
            </div>
            <div class="form-field">
              <label for="co-phone">Phone Number *</label>
              <input id="co-phone" name="phone" type="tel" required value="${formState.phone}" placeholder="+1 (555) 234-5678">
              <span class="field-error" data-err="phone"></span>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:22px;gap:12px;">
              <button type="button" class="btn btn-outline-dark" data-checkout-prev>← Back</button>
              <button type="submit" class="btn btn-primary">Continue to Shipping →</button>
            </div>
          </form>
        `;
      } else if (currentStep === 2) {
        const currentLocation = formState.city ? { country: formState.country, city: formState.city } : null;
        const locationLabel = currentLocation && window.DMZ_LOCATION
          ? window.DMZ_LOCATION.format(currentLocation)
          : 'No saved location';
        const countryOptions = window.DMZ_LOCATION?.getCountries() || ['United States', 'United Kingdom', 'Canada', 'France', 'Germany', 'Australia'];
        stepBody = `
          <h2 style="font-family:var(--font-serif);font-size:1.65rem;margin-bottom:16px;">Step 3: Shipping Address</h2>
          <div class="checkout-location-summary">
            <div><span class="section-eyebrow">DELIVERING TO</span><strong id="checkout-location-label">${locationLabel}</strong></div>
            <button type="button" class="btn btn-outline-dark btn-sm" data-change-location>Change location</button>
          </div>
          <p class="field-error checkout-location-error" id="checkout-location-error" role="status" aria-live="polite" aria-atomic="true"></p>
          <form id="checkout-step-form" novalidate>
            <div class="form-field">
              <label for="co-address">Street Address *</label>
              <input id="co-address" name="address" required value="${formState.address}" placeholder="420 Mercer Street">
              <span class="field-error" data-err="address"></span>
            </div>
            <div class="form-field">
              <label for="co-apt">Apartment, Suite, etc. (Optional)</label>
              <input id="co-apt" name="apartment" value="${formState.apartment}" placeholder="Suite 4B">
            </div>
            <div class="form-grid-2">
              <div class="form-field">
                <label for="co-city">City *</label>
                <input id="co-city" name="city" required value="${formState.city}" placeholder="City">
                <span class="field-error" data-err="city"></span>
              </div>
              <div class="form-field">
                <label for="co-zip">Postal / ZIP Code *</label>
                <input id="co-zip" name="postalCode" required value="${formState.postalCode}" placeholder="10013">
                <span class="field-error" data-err="postalCode"></span>
              </div>
            </div>
            <div class="form-field">
              <label for="co-country">Country / Region *</label>
              <select id="co-country" name="country">
                ${countryOptions
                  .map((c) => `<option value="${c}" ${formState.country === c ? 'selected' : ''}>${c}</option>`)
                  .join('')}
              </select>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:22px;gap:12px;">
              <button type="button" class="btn btn-outline-dark" data-checkout-prev>← Back</button>
              <button type="submit" class="btn btn-primary">Continue to Delivery →</button>
            </div>
          </form>
        `;
      } else if (currentStep === 3) {
        const stdLabel = afterDiscount >= window.DMZ_CART.FREE_SHIPPING_THRESHOLD ? 'FREE' : formatPrice(window.DMZ_CART.STANDARD_SHIPPING);
        stepBody = `
          <h2 style="font-family:var(--font-serif);font-size:1.65rem;margin-bottom:16px;">Step 4: Delivery Method</h2>
          <form id="checkout-step-form">
            <div style="display:flex;flex-direction:column;gap:12px;">
              <label style="border:1px solid var(--border-medium);padding:16px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
                <span style="display:flex;gap:12px;align-items:center;">
                  <input type="radio" name="deliveryMethod" value="standard" ${formState.deliveryMethod === 'standard' ? 'checked' : ''}>
                  <span><strong>Standard Courier (3–5 Business Days)</strong><br><small style="color:var(--text-secondary);">Complimentary on orders over $75</small></span>
                </span>
                <strong>${stdLabel}</strong>
              </label>
              <label style="border:1px solid var(--border-medium);padding:16px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
                <span style="display:flex;gap:12px;align-items:center;">
                  <input type="radio" name="deliveryMethod" value="express" ${formState.deliveryMethod === 'express' ? 'checked' : ''}>
                  <span><strong>Express Air (1–2 Business Days)</strong><br><small style="color:var(--text-secondary);">Tracked priority dispatch</small></span>
                </span>
                <strong>$18.00</strong>
              </label>
              <label style="border:1px solid var(--border-medium);padding:16px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
                <span style="display:flex;gap:12px;align-items:center;">
                  <input type="radio" name="deliveryMethod" value="overnight" ${formState.deliveryMethod === 'overnight' ? 'checked' : ''}>
                  <span><strong>Boutique Next-Day Courier</strong><br><small style="color:var(--text-secondary);">Signature gift-wrapped arrival</small></span>
                </span>
                <strong>$32.00</strong>
              </label>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:22px;gap:12px;">
              <button type="button" class="btn btn-outline-dark" data-checkout-prev>← Back</button>
              <button type="submit" class="btn btn-primary">Continue to Payment →</button>
            </div>
          </form>
        `;
      } else if (currentStep === 4) {
        stepBody = `
          <h2 style="font-family:var(--font-serif);font-size:1.65rem;margin-bottom:14px;">Step 5: Payment Selection (Demo UI)</h2>
          <div class="demo-notice">
            <strong>Demo Checkout Mode:</strong> No real payment is processed and no card is charged. Enter sample details to preview the order confirmation flow.
          </div>
          <form id="checkout-step-form" novalidate>
            <div style="display:flex;gap:12px;margin-bottom:18px;flex-wrap:wrap;">
              <label style="flex:1;border:1px solid var(--border-medium);padding:12px;cursor:pointer;display:flex;gap:8px;align-items:center;">
                <input type="radio" name="paymentMethod" value="card" ${formState.paymentMethod === 'card' ? 'checked' : ''}> Credit / Debit Card (Demo)
              </label>
              <label style="flex:1;border:1px solid var(--border-medium);padding:12px;cursor:pointer;display:flex;gap:8px;align-items:center;">
                <input type="radio" name="paymentMethod" value="paypal" ${formState.paymentMethod === 'paypal' ? 'checked' : ''}> Express Wallet (Demo)
              </label>
            </div>
            <div class="form-field">
              <label for="co-cardname">Name on Card *</label>
              <input id="co-cardname" name="cardName" required value="${formState.cardName || `${formState.firstName} ${formState.lastName}`.trim()}" placeholder="Elena Vance">
              <span class="field-error" data-err="cardName"></span>
            </div>
            <div class="form-field">
              <label for="co-cardnum">Demo Card Number *</label>
              <input id="co-cardnum" name="cardNumber" required value="4532 •••• •••• ${formState.cardLast4}" placeholder="4532 0000 0000 4242">
              <span class="field-error" data-err="cardNumber"></span>
            </div>
            <div class="form-grid-2">
              <div class="form-field">
                <label for="co-exp">Expiry (MM/YY) *</label>
                <input id="co-exp" name="expiry" required value="09/29" placeholder="09/29">
                <span class="field-error" data-err="expiry"></span>
              </div>
              <div class="form-field">
                <label for="co-cvv">Security Code *</label>
                <input id="co-cvv" name="cvv" required value="888" placeholder="888">
                <span class="field-error" data-err="cvv"></span>
              </div>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:22px;gap:12px;">
              <button type="button" class="btn btn-outline-dark" data-checkout-prev>← Back</button>
              <button type="submit" class="btn btn-primary">Review Order →</button>
            </div>
          </form>
        `;
      } else if (currentStep === 5) {
        stepBody = `
          <h2 style="font-family:var(--font-serif);font-size:1.65rem;margin-bottom:16px;">Step 6: Order Review</h2>
          <div class="demo-notice">This is a demo storefront simulation. Submitting creates a local demo order confirmation without charging any payment method.</div>
          <div style="border:1px solid var(--border-light);padding:20px;margin-bottom:18px;display:grid;grid-template-columns:1fr 1fr;gap:16px;font-size:13.5px;">
            <div>
              <strong style="text-transform:uppercase;font-size:11px;letter-spacing:0.12em;color:var(--text-secondary);">Contact & Shipping</strong>
              <p style="margin-top:6px;">${formState.firstName} ${formState.lastName}<br>${formState.email}<br>${formState.phone}</p>
              <p style="margin-top:8px;">${formState.address}${formState.apartment ? `, ${formState.apartment}` : ''}<br>${formState.city}, ${formState.postalCode}<br>${formState.country}</p>
            </div>
            <div>
              <strong style="text-transform:uppercase;font-size:11px;letter-spacing:0.12em;color:var(--text-secondary);">Delivery & Payment (Demo)</strong>
              <p style="margin-top:6px;">Method: <strong>${formState.deliveryMethod.toUpperCase()}</strong></p>
              <p style="margin-top:6px;">Payment: ${formState.paymentMethod === 'paypal' ? 'Demo Express Wallet' : `Demo Card ending in ${formState.cardLast4}`}</p>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:22px;gap:12px;">
            <button type="button" class="btn btn-outline-dark" data-checkout-prev>← Back</button>
            <button type="button" class="btn btn-primary" data-checkout-confirm>Place Demo Order (${formatPrice(finalTotal)})</button>
          </div>
        `;
      } else if (currentStep === 6) {
        root.innerHTML = `
          ${stepPills}
          <div style="grid-column:1 / -1;max-width:680px;margin:16px auto;text-align:center;background:var(--bg-soft);padding:52px 32px;border:1px solid var(--border-light);">
            <span class="section-eyebrow">DEMO ORDER CONFIRMED</span>
            <h2 style="font-family:var(--font-serif);font-size:2.3rem;margin-bottom:10px;">Thank You, ${formState.firstName || 'Guest'}</h2>
            <p style="color:var(--text-secondary);margin-bottom:22px;">Your demo order <strong>#${formState.orderNumber}</strong> has been generated. A confirmation summary is shown below.</p>
            <div style="background:#fff;border:1px solid var(--border-light);padding:20px;text-align:left;margin-bottom:28px;font-size:13.5px;">
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span>Order Reference</span><strong>${formState.orderNumber}</strong></div>
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span>Destination</span><span>${formState.city}, ${formState.country}</span></div>
              <div style="display:flex;justify-content:space-between;"><span>Status</span><span style="color:var(--accent-orange);font-weight:600;">Demo Order Simulated</span></div>
            </div>
            <a href="${pageUrl('index.html')}" class="btn btn-primary">Return to DMZ Home</a>
          </div>
        `;
        return;
      }

      root.innerHTML = `
        ${stepPills}
        <div>${stepBody}</div>
        <aside class="summary-card">
          <h3 style="font-family:var(--font-serif);font-size:1.35rem;margin-bottom:16px;">Order Summary</h3>
          ${baseTotals.items
            .map(
              (item) => `
            <div style="display:flex;justify-content:space-between;gap:10px;font-size:13px;padding-block:8px;border-bottom:1px solid var(--border-light);">
              <span>${item.qty} × ${item.name} <small style="color:var(--text-secondary);">(${item.size})</small></span>
              <span>${formatPrice(item.price * item.qty)}</span>
            </div>`
            )
            .join('')}
          <div class="summary-row" style="margin-top:8px;"><span>Subtotal</span><span>${formatPrice(baseTotals.subtotal)}</span></div>
          ${
            baseTotals.discount > 0
              ? `<div class="summary-row" style="color:var(--accent-orange);"><span>Discount</span><span>−${formatPrice(baseTotals.discount)}</span></div>`
              : ''
          }
          <div class="summary-row"><span>Delivery</span><span>${shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}</span></div>
          <div class="summary-row summary-total"><span>Total</span><span>${formatPrice(finalTotal)}</span></div>
        </aside>
      `;

      bindStepEvents();
    }

    function bindStepEvents() {
      const locationButton = root.querySelector('[data-change-location]');
      if (locationButton) locationButton.addEventListener('click', () => window.DMZ_LOCATION?.open());

      const nextBtn = root.querySelector('[data-checkout-next]');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          currentStep = Math.min(6, currentStep + 1);
          render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }

      const prevBtn = root.querySelector('[data-checkout-prev]');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          currentStep = Math.max(0, currentStep - 1);
          render();
        });
      }

      const confirmBtn = root.querySelector('[data-checkout-confirm]');
      if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
          const rand = Math.floor(100000 + Math.random() * 900000);
          formState.orderNumber = `DMZ-2026-${rand}`;
          window.DMZ_CART.clearCart();
          currentStep = 6;
          render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }

      const form = document.getElementById('checkout-step-form');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          let valid = true;
          form.querySelectorAll('.field-error').forEach((el) => (el.textContent = ''));
          form.querySelectorAll('input, select').forEach((el) => el.classList.remove('is-invalid'));

          if (currentStep === 2 && !window.DMZ_LOCATION?.getSelection()) {
            const locationError = document.getElementById('checkout-location-error');
            if (locationError) locationError.textContent = 'Choose your delivery location before continuing.';
            window.DMZ_LOCATION?.open();
            return;
          }

          form.querySelectorAll('[required]').forEach((input) => {
            const val = input.value.trim();
            const errEl = form.querySelector(`[data-err="${input.name}"]`);
            if (!val) {
              valid = false;
              input.classList.add('is-invalid');
              if (errEl) errEl.textContent = 'This field is required.';
            } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
              valid = false;
              input.classList.add('is-invalid');
              if (errEl) errEl.textContent = 'Enter a valid email address.';
            }
          });

          if (!valid) return;

          const data = new FormData(form);
          for (const [k, v] of data.entries()) {
            if (k === 'cardNumber') {
              const digits = String(v).replace(/\D/g, '');
              formState.cardLast4 = digits.slice(-4) || '4242';
            } else {
              formState[k] = String(v).trim();
            }
          }

          currentStep = Math.min(6, currentStep + 1);
          render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
    }

    document.addEventListener('dmz:location-changed', (event) => {
      const location = event.detail;
      formState.country = location.country;
      formState.city = location.city;
      const countryField = document.getElementById('co-country');
      const cityField = document.getElementById('co-city');
      if (countryField) countryField.value = location.country;
      if (cityField) cityField.value = location.city;
      const summary = document.getElementById('checkout-location-label');
      if (summary && window.DMZ_LOCATION) summary.textContent = window.DMZ_LOCATION.format(location);
      const locationError = document.getElementById('checkout-location-error');
      if (locationError) locationError.textContent = '';
    });

    render();
  }

  return { init };
})();
