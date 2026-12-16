/**
 * DMZ — Shopping Cart System
 * Persistent localStorage cart, promo codes, free shipping ($75+),
 * slide-out drawer & full cart page synchronization.
 */

window.DMZ_CART = (() => {
  const STORAGE_KEY = 'dmz_cart_v1';
  const PROMO_KEY = 'dmz_promo_v1';
  const FREE_SHIPPING_THRESHOLD = 75;
  const STANDARD_SHIPPING = 8.95;

  const PROMO_CODES = {
    DMZ10: { code: 'DMZ10', type: 'percent', value: 0.1, label: '10% Welcome Offer' },
    AUTUMN15: { code: 'AUTUMN15', type: 'percent', value: 0.15, label: '15% Autumn Edit' }
  };

  function getItems() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveItems(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    updateBadges(true);
    renderDrawer();
    renderCartPage();
    document.dispatchEvent(new CustomEvent('dmz:cart-updated', { detail: { items } }));
  }

  function getActivePromo() {
    try {
      const code = localStorage.getItem(PROMO_KEY);
      return code && PROMO_CODES[code] ? PROMO_CODES[code] : null;
    } catch {
      return null;
    }
  }

  function applyPromo(codeInput) {
    const clean = String(codeInput || '').trim().toUpperCase();
    if (!clean) {
      localStorage.removeItem(PROMO_KEY);
      renderDrawer();
      renderCartPage();
      return { ok: true, cleared: true, message: 'Promo code removed.' };
    }
    const found = PROMO_CODES[clean];
    if (!found) {
      return { ok: false, message: 'Invalid code. Try DMZ10 or AUTUMN15.' };
    }
    localStorage.setItem(PROMO_KEY, clean);
    renderDrawer();
    renderCartPage();
    return { ok: true, promo: found, message: `${found.label} applied!` };
  }

  function addItem(productId, options = {}) {
    const product = window.DMZ_DATA.getProductById(productId);
    if (!product) return false;

    const size = options.size || product.sizes[0] || 'One Size';
    const color = options.color || (product.colors[0] ? product.colors[0].name : 'Default');
    const qty = Math.max(1, parseInt(options.qty || 1, 10));

    const colorObj = product.colors.find((c) => c.name === color) || product.colors[0];
    const image = (colorObj && colorObj.image) || product.images[0];

    const items = getItems();
    const existing = items.find((i) => i.id === productId && i.size === size && i.color === color);
    if (existing) {
      existing.qty = Math.min(product.stock, existing.qty + qty);
    } else {
      items.push({
        id: productId,
        name: product.name,
        price: window.DMZ_DATA.effectivePrice(product),
        originalPrice: product.price,
        size,
        color,
        image,
        qty: Math.min(product.stock, qty)
      });
    }

    saveItems(items);
    if (options.openDrawer !== false) {
      openDrawer();
    }
    if (window.DMZ_UI && window.DMZ_UI.toast) {
      window.DMZ_UI.toast(`Added "${product.name}" (${size}) to your bag`);
    }
    return true;
  }

  function updateQuantity(index, delta) {
    const items = getItems();
    const item = items[index];
    if (!item) return;
    const product = window.DMZ_DATA.getProductById(item.id);
    const maxStock = product ? product.stock : 20;
    const nextQty = item.qty + delta;
    if (nextQty <= 0) {
      items.splice(index, 1);
    } else {
      item.qty = Math.min(maxStock, nextQty);
    }
    saveItems(items);
  }

  function removeItem(index) {
    const items = getItems();
    if (index < 0 || index >= items.length) return;
    items.splice(index, 1);
    saveItems(items);
  }

  function clearCart() {
    localStorage.removeItem(PROMO_KEY);
    saveItems([]);
  }

  function getTotals(shippingOverride = null) {
    const items = getItems();
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const promo = getActivePromo();
    const discount = promo ? subtotal * promo.value : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const baseShipping =
      items.length === 0 ? 0 : afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
    const shipping = shippingOverride !== null ? shippingOverride : baseShipping;
    const total = afterDiscount + shipping;
    const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
    const freeProgress = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);

    return {
      items,
      count,
      subtotal,
      discount,
      promo,
      shipping,
      total,
      remainingForFree,
      freeProgress
    };
  }

  function updateBadges(animate = false) {
    const { count } = getTotals();
    document.querySelectorAll('[data-cart-count]').forEach((badge) => {
      badge.textContent = count;
      badge.classList.toggle('is-empty', count === 0);
      if (animate && count > 0) {
        badge.classList.remove('animate-badge-pulse');
        void badge.offsetWidth;
        badge.classList.add('animate-badge-pulse');
      }
    });
  }

  function openDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const backdrop = document.getElementById('global-backdrop');
    if (!drawer) return;
    if (window.DMZ_UI && window.DMZ_UI.closeAllOverlays) {
      window.DMZ_UI.closeAllOverlays('cart-drawer');
    }
    renderDrawer();
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (backdrop) backdrop.classList.add('is-open');
    document.body.classList.add('no-scroll');
  }

  function closeDrawer() {
    const drawer = document.getElementById('cart-drawer');
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
  }

  function renderDrawer() {
    const body = document.getElementById('cart-drawer-body');
    const footer = document.getElementById('cart-drawer-footer');
    const shippingBox = document.getElementById('cart-shipping-progress');
    if (!body || !footer) return;

    const { assetUrl, pageUrl, formatPrice, FALLBACK_SVG } = window.DMZ_DATA;
    const totals = getTotals();

    if (shippingBox) {
      if (totals.count === 0) {
        shippingBox.innerHTML = `Free shipping on orders over <strong>$${FREE_SHIPPING_THRESHOLD}</strong>`;
      } else if (totals.remainingForFree === 0) {
        shippingBox.innerHTML = `
          <div>You have unlocked <strong>Free Express Shipping</strong></div>
          <div class="shipping-progress-track"><div class="shipping-progress-fill" style="width:100%"></div></div>
        `;
      } else {
        shippingBox.innerHTML = `
          <div>Add <strong>${formatPrice(totals.remainingForFree)}</strong> more for <strong>Free Shipping</strong></div>
          <div class="shipping-progress-track"><div class="shipping-progress-fill" style="width:${totals.freeProgress}%"></div></div>
        `;
      }
    }

    if (totals.items.length === 0) {
      body.innerHTML = `
        <div class="empty-state">
          <h4>Your bag is empty</h4>
          <p style="margin-bottom:20px;font-size:13.5px;">Explore the Autumn 2026 collection to find your seasonal essentials.</p>
          <a href="${pageUrl('pages/shop.html')}" class="btn btn-primary btn-sm">Shop Collection</a>
        </div>
      `;
      footer.innerHTML = '';
      return;
    }

    body.innerHTML = totals.items
      .map(
        (item, idx) => `
      <div class="cart-item">
        <a href="${pageUrl(`pages/product.html?id=${item.id}`)}">
          <img class="cart-item-img" src="${assetUrl(item.image)}" alt="${item.name}" onerror="this.src='${FALLBACK_SVG}'">
        </a>
        <div>
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
            <a href="${pageUrl(`pages/product.html?id=${item.id}`)}" style="font-size:13.5px;font-weight:500;">${item.name}</a>
            <span style="font-size:13.5px;font-weight:600;">${formatPrice(item.price * item.qty)}</span>
          </div>
          <div class="cart-item-meta">${item.color} · Size ${item.size}</div>
          <div class="cart-item-bottom">
            <div class="qty-stepper" aria-label="Quantity selector">
              <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-item-btn" data-cart-remove="${idx}">Remove</button>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    footer.innerHTML = `
      <div class="summary-row" style="padding-block:4px;">
        <span style="color:var(--text-secondary);">Subtotal</span>
        <span>${formatPrice(totals.subtotal)}</span>
      </div>
      ${
        totals.discount > 0
          ? `<div class="summary-row" style="padding-block:4px;color:var(--accent-orange);">
               <span>Discount (${totals.promo.code})</span>
               <span>−${formatPrice(totals.discount)}</span>
             </div>`
          : ''
      }
      <div class="summary-row" style="padding-block:4px;">
        <span style="color:var(--text-secondary);">Shipping</span>
        <span>${totals.shipping === 0 ? 'FREE' : formatPrice(totals.shipping)}</span>
      </div>
      <div class="summary-row summary-total" style="margin-bottom:14px;">
        <span>Estimated Total</span>
        <span>${formatPrice(totals.total)}</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <a href="${pageUrl('pages/cart.html')}" class="btn btn-outline-dark btn-sm">View Bag</a>
        <a href="${pageUrl('pages/checkout.html')}" class="btn btn-primary btn-sm">Checkout</a>
      </div>
    `;
  }

  function renderCartPage() {
    const container = document.getElementById('cart-page-content');
    if (!container) return;

    const { assetUrl, pageUrl, formatPrice, FALLBACK_SVG } = window.DMZ_DATA;
    const totals = getTotals();

    if (totals.items.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;padding:72px 20px;background:var(--bg-soft);">
          <h4>Your Shopping Bag is Empty</h4>
          <p style="margin-bottom:24px;">You haven’t added any pieces yet. Discover our latest autumn essentials.</p>
          <a href="${pageUrl('pages/shop.html')}" class="btn btn-primary">Continue Shopping</a>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div>
        <div class="shipping-progress-box" style="margin-bottom:20px;border:1px solid var(--border-light);">
          ${
            totals.remainingForFree === 0
              ? `<div>Complimentary <strong>Free Shipping</strong> unlocked for your order!</div>`
              : `<div>Add <strong>${formatPrice(totals.remainingForFree)}</strong> more to qualify for <strong>Free Shipping</strong>.</div>`
          }
          <div class="shipping-progress-track"><div class="shipping-progress-fill" style="width:${totals.freeProgress}%"></div></div>
        </div>
        ${totals.items
          .map(
            (item, idx) => `
          <div class="cart-item" style="grid-template-columns:108px 1fr;gap:20px;padding-block:22px;">
            <a href="${pageUrl(`pages/product.html?id=${item.id}`)}">
              <img class="cart-item-img" style="width:108px;height:132px;" src="${assetUrl(item.image)}" alt="${item.name}" onerror="this.src='${FALLBACK_SVG}'">
            </a>
            <div style="display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <div style="display:flex;justify-content:space-between;gap:12px;">
                  <a href="${pageUrl(`pages/product.html?id=${item.id}`)}" style="font-family:var(--font-serif);font-size:1.15rem;font-weight:600;">${item.name}</a>
                  <strong style="font-size:1.05rem;">${formatPrice(item.price * item.qty)}</strong>
                </div>
                <div class="cart-item-meta" style="font-size:13px;">Color: ${item.color} &nbsp;|&nbsp; Size: ${item.size} &nbsp;|&nbsp; Unit: ${formatPrice(item.price)}</div>
              </div>
              <div class="cart-item-bottom">
                <div class="qty-stepper">
                  <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="remove-item-btn" data-cart-remove="${idx}">Remove item</button>
              </div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
      <aside class="summary-card">
        <h3 style="font-family:var(--font-serif);font-size:1.45rem;margin-bottom:18px;">Order Summary</h3>
        <div class="summary-row">
          <span>Subtotal (${totals.count} items)</span>
          <span>${formatPrice(totals.subtotal)}</span>
        </div>
        <div class="summary-row">
          <span>Shipping</span>
          <span>${totals.shipping === 0 ? 'FREE' : formatPrice(totals.shipping)}</span>
        </div>
        ${
          totals.discount > 0
            ? `<div class="summary-row" style="color:var(--accent-orange);">
                 <span>Promo (${totals.promo.code})</span>
                 <span>−${formatPrice(totals.discount)}</span>
               </div>`
            : ''
        }
        <form id="cart-promo-form" style="margin-block:14px;display:flex;gap:8px;">
          <input type="text" id="cart-promo-input" value="${totals.promo ? totals.promo.code : ''}" placeholder="Promo code (try DMZ10)" style="flex:1;height:40px;padding-inline:12px;border:1px solid var(--border-medium);font-size:13px;background:#fff;">
          <button type="submit" class="btn btn-dark btn-sm">Apply</button>
        </form>
        <p id="cart-promo-msg" style="font-size:12px;margin-bottom:10px;color:var(--text-secondary);"></p>
        <div class="summary-row summary-total">
          <span>Total</span>
          <span>${formatPrice(totals.total)}</span>
        </div>
        <a href="${pageUrl('pages/checkout.html')}" class="btn btn-primary btn-block" style="margin-top:18px;">Proceed to Checkout</a>
        <a href="${pageUrl('pages/shop.html')}" class="btn btn-outline-dark btn-block" style="margin-top:10px;">Continue Shopping</a>
      </aside>
    `;

    const promoForm = document.getElementById('cart-promo-form');
    if (promoForm) {
      promoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('cart-promo-input');
        const res = applyPromo(input.value);
        // Applying a code redraws the cart page, so query the live message node afterward.
        const msgEl = document.getElementById('cart-promo-msg');
        if (msgEl) {
          msgEl.textContent = res.message;
          msgEl.style.color = res.ok ? '#1B5E20' : '#C62828';
        }
      });
    }
  }

  // Global delegated cart events
  document.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-cart-inc]');
    if (inc) {
      updateQuantity(parseInt(inc.dataset.cartInc, 10), 1);
      return;
    }
    const dec = e.target.closest('[data-cart-dec]');
    if (dec) {
      updateQuantity(parseInt(dec.dataset.cartDec, 10), -1);
      return;
    }
    const rem = e.target.closest('[data-cart-remove]');
    if (rem) {
      removeItem(parseInt(rem.dataset.cartRemove, 10));
    }
  });

  return {
    FREE_SHIPPING_THRESHOLD,
    STANDARD_SHIPPING,
    getItems,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    applyPromo,
    getTotals,
    updateBadges,
    openDrawer,
    closeDrawer,
    renderDrawer,
    renderCartPage
  };
})();
