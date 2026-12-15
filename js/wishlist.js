/**
 * DMZ — Wishlist System
 * Persistent localStorage wishlist, slide-out drawer, live counter,
 * and dedicated wishlist page synchronization.
 */

window.DMZ_WISHLIST = (() => {
  const STORAGE_KEY = 'dmz_wishlist_v1';

  function getIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveIds(ids) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    updateBadges();
    syncHeartButtons();
    renderDrawer();
    renderWishlistPage();
  }

  function has(productId) {
    return getIds().includes(productId);
  }

  function toggle(productId, triggerEl = null) {
    const ids = getIds();
    const idx = ids.indexOf(productId);
    const product = window.DMZ_DATA.getProductById(productId);
    let added = false;

    if (idx >= 0) {
      ids.splice(idx, 1);
    } else {
      ids.unshift(productId);
      added = true;
    }

    saveIds(ids);

    if (triggerEl) {
      triggerEl.classList.remove('animate-heart-pop');
      void triggerEl.offsetWidth;
      triggerEl.classList.add('animate-heart-pop');
    }

    if (window.DMZ_UI && window.DMZ_UI.toast && product) {
      window.DMZ_UI.toast(
        added ? `Saved "${product.name}" to your wishlist` : `Removed "${product.name}" from wishlist`
      );
    }
    return added;
  }

  function remove(productId) {
    const ids = getIds().filter((id) => id !== productId);
    saveIds(ids);
  }

  function moveToCart(productId) {
    const product = window.DMZ_DATA.getProductById(productId);
    if (!product) return;
    window.DMZ_CART.addItem(productId, {
      size: product.sizes[0],
      color: product.colors[0].name,
      qty: 1,
      openDrawer: true
    });
    remove(productId);
  }

  function updateBadges() {
    const count = getIds().length;
    document.querySelectorAll('[data-wishlist-count]').forEach((badge) => {
      badge.textContent = count;
      badge.classList.toggle('is-empty', count === 0);
      badge.classList.toggle('has-items', count > 0);
    });
  }

  function syncHeartButtons() {
    const ids = getIds();
    document.querySelectorAll('[data-wishlist-toggle]').forEach((btn) => {
      const pid = btn.dataset.wishlistToggle;
      const active = ids.includes(pid);
      btn.classList.toggle('is-wishlisted', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function openDrawer() {
    const drawer = document.getElementById('wishlist-drawer');
    const backdrop = document.getElementById('global-backdrop');
    if (!drawer) return;
    if (window.DMZ_UI && window.DMZ_UI.closeAllOverlays) {
      window.DMZ_UI.closeAllOverlays('wishlist-drawer');
    }
    renderDrawer();
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (backdrop) backdrop.classList.add('is-open');
    document.body.classList.add('no-scroll');
  }

  function closeDrawer() {
    const drawer = document.getElementById('wishlist-drawer');
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
  }

  function renderDrawer() {
    const body = document.getElementById('wishlist-drawer-body');
    const footer = document.getElementById('wishlist-drawer-footer');
    if (!body || !footer) return;

    const { getProductById, assetUrl, pageUrl, formatPrice, effectivePrice, FALLBACK_SVG } = window.DMZ_DATA;
    const products = getIds().map(getProductById).filter(Boolean);

    if (products.length === 0) {
      body.innerHTML = `
        <div class="empty-state">
          <h4>Your Wishlist is Empty</h4>
          <p style="margin-bottom:20px;font-size:13.5px;">Tap the heart icon on any piece to curate your personal autumn edit.</p>
          <a href="${pageUrl('pages/shop.html')}" class="btn btn-primary btn-sm">Discover Pieces</a>
        </div>
      `;
      footer.innerHTML = '';
      return;
    }

    body.innerHTML = products
      .map(
        (p) => `
      <div class="cart-item">
        <a href="${pageUrl(`pages/product.html?id=${p.id}`)}">
          <img class="cart-item-img" src="${assetUrl(p.images[0])}" alt="${p.name}" onerror="this.src='${FALLBACK_SVG}'">
        </a>
        <div>
          <div style="display:flex;justify-content:space-between;gap:8px;">
            <a href="${pageUrl(`pages/product.html?id=${p.id}`)}" style="font-size:13.5px;font-weight:500;">${p.name}</a>
            <span style="font-size:13.5px;font-weight:600;">${formatPrice(effectivePrice(p))}</span>
          </div>
          <div class="cart-item-meta">${p.category.toUpperCase()}</div>
          <div class="cart-item-bottom" style="margin-top:10px;">
            <button type="button" class="btn btn-dark btn-sm" style="padding:7px 12px;font-size:10px;" data-wishlist-move="${p.id}">Move to Bag</button>
            <button type="button" class="remove-item-btn" data-wishlist-remove="${p.id}">Remove</button>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    footer.innerHTML = `
      <a href="${pageUrl('pages/wishlist.html')}" class="btn btn-outline-dark btn-block btn-sm">Open Full Wishlist Page</a>
    `;
  }

  function renderWishlistPage() {
    const grid = document.getElementById('wishlist-page-grid');
    if (!grid) return;

    const { getProductById, assetUrl, pageUrl, formatPrice, effectivePrice, FALLBACK_SVG } = window.DMZ_DATA;
    const products = getIds().map(getProductById).filter(Boolean);

    if (products.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;padding:72px 20px;background:var(--bg-soft);">
          <h4>No Saved Pieces Yet</h4>
          <p style="margin-bottom:24px;">Save your favourite coats, knits, and accessories while browsing.</p>
          <a href="${pageUrl('pages/shop.html')}" class="btn btn-primary">Explore Collection</a>
        </div>
      `;
      return;
    }

    grid.innerHTML = products
      .map(
        (p) => `
      <article class="product-card">
        <div class="product-media">
          <a class="product-img-link" href="${pageUrl(`pages/product.html?id=${p.id}`)}">
            <img class="product-img-primary" src="${assetUrl(p.images[0])}" alt="${p.name}" onerror="this.src='${FALLBACK_SVG}'">
          </a>
          <button type="button" class="card-wishlist-btn is-wishlisted" data-wishlist-remove="${p.id}" aria-label="Remove from wishlist">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
          </button>
        </div>
        <div class="product-info">
          <a href="${pageUrl(`pages/product.html?id=${p.id}`)}" class="product-title">${p.name}</a>
          <div class="product-price-wrap">
            <span>${formatPrice(effectivePrice(p))}</span>
            ${p.salePrice ? `<span class="product-price-compare">${formatPrice(p.price)}</span>` : ''}
          </div>
          <div style="display:flex;gap:8px;margin-top:10px;">
            <button type="button" class="btn btn-dark btn-sm" style="flex:1;" data-wishlist-move="${p.id}">Move to Bag</button>
            <button type="button" class="btn btn-outline-dark btn-sm" data-wishlist-remove="${p.id}">Remove</button>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('[data-wishlist-toggle]');
    if (toggleBtn) {
      e.preventDefault();
      toggle(toggleBtn.dataset.wishlistToggle, toggleBtn);
      return;
    }
    const moveBtn = e.target.closest('[data-wishlist-move]');
    if (moveBtn) {
      moveToCart(moveBtn.dataset.wishlistMove);
      return;
    }
    const remBtn = e.target.closest('[data-wishlist-remove]');
    if (remBtn) {
      remove(remBtn.dataset.wishlistRemove);
    }
  });

  return {
    getIds,
    has,
    toggle,
    remove,
    moveToCart,
    updateBadges,
    syncHeartButtons,
    openDrawer,
    closeDrawer,
    renderDrawer,
    renderWishlistPage
  };
})();
