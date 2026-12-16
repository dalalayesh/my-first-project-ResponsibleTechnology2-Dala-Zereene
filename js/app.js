/**
 * DMZ — Application Shell, Shared Components, Product Cards,
 * Hero Carousel, Quick View, PDP Hydration & Interactive Sections.
 */

window.DMZ_UI = (() => {
  const RECENT_KEY = 'dmz_recent_v1';

  function toast(message) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span>${message}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 0.25s, transform 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function closeAllOverlays(exceptId = null) {
    const ids = ['cart-drawer', 'wishlist-drawer', 'mobile-drawer', 'search-overlay', 'quickview-modal', 'account-modal', 'info-modal', 'location-modal'];
    ids.forEach((id) => {
      if (id === exceptId) return;
      const el = document.getElementById(id);
      if (el) {
        el.classList.remove('is-open');
        el.setAttribute('aria-hidden', 'true');
      }
    });
    if (!exceptId) {
      const backdrop = document.getElementById('global-backdrop');
      if (backdrop) backdrop.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
    }
  }

  function injectChrome() {
    const { pageUrl, assetUrl } = window.DMZ_DATA;

    const headerMount = document.getElementById('dmz-header-mount');
    if (headerMount) {
      headerMount.innerHTML = `
        <a href="#main-content" class="skip-link">Skip to main content</a>
        <div class="announcement-bar" role="region" aria-label="Promotions">
          <div class="announcement-inner">
            <button type="button" class="location-trigger" id="open-location-btn" aria-label="Choose delivery location" aria-haspopup="dialog" aria-controls="location-modal">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>
              <span id="selected-location-label">Choose location</span>
            </button>
            <div class="announcement-ticker">
              <div class="announcement-track">
                <span class="announcement-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                  FREE SHIPPING ON ORDERS OVER $75
                </span>
                <span class="announcement-sep" aria-hidden="true">|</span>
                <span class="announcement-item">EASY 30-DAY RETURNS</span>
                <span class="announcement-sep" aria-hidden="true">|</span>
                <span class="announcement-item">NEW AUTUMN COLLECTION LIVE NOW</span>
              </div>
            </div>
            <a href="${pageUrl('pages/shop.html?badge=NEW')}" class="announcement-cta">SHOP NOW →</a>
          </div>
        </div>

        <header class="site-header" id="site-header">
          <div class="container nav-container">
            <div class="nav-left">
              <button type="button" class="mobile-menu-toggle" id="open-mobile-menu" aria-label="Open navigation menu">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
              </button>
              <a href="${pageUrl('index.html')}" class="brand-logo" aria-label="DMZ Home"><img src="${assetUrl('assets/icons/dmz-logo.svg')}" alt="DMZ Fashion Style" class="brand-logo-img"></a>
            </div>

            <nav class="nav-center" aria-label="Primary Navigation">
              <ul class="nav-menu">
                <li class="nav-item">
                  <a href="${pageUrl('pages/shop.html?badge=NEW')}" class="nav-link">New In</a>
                  <div class="mega-menu">
                    <div class="mega-menu-inner">
                      <div>
                        <div class="mega-col-title">Seasonal Edits</div>
                        <ul class="mega-links">
                          <li><a href="${pageUrl('pages/shop.html?badge=NEW')}">Autumn Collection 2026</a></li>
                          <li><a href="${pageUrl('pages/shop.html?badge=BESTSELLER')}">Best Sellers</a></li>
                          <li><a href="${pageUrl('pages/shop.html')}">All New Arrivals</a></li>
                        </ul>
                      </div>
                      <div>
                        <div class="mega-col-title">Featured Categories</div>
                        <ul class="mega-links">
                          <li><a href="${pageUrl('pages/shop.html?category=outerwear')}">Coats & Trenches</a></li>
                          <li><a href="${pageUrl('pages/shop.html?category=knitwear')}">Merino Knitwear</a></li>
                          <li><a href="${pageUrl('pages/shop.html?category=dresses')}">Printed Dresses</a></li>
                        </ul>
                      </div>
                      <div>
                        <div class="mega-col-title">Palette Stories</div>
                        <ul class="mega-links">
                          <li><a href="${pageUrl('pages/shop.html?q=orange')}">Burnt Orange Edit</a></li>
                          <li><a href="${pageUrl('pages/shop.html?q=cream')}">Luminous Ivory</a></li>
                          <li><a href="${pageUrl('pages/shop.html?q=black')}">Tailored Noir</a></li>
                        </ul>
                      </div>
                      <a href="${pageUrl('pages/shop.html?badge=NEW')}" class="mega-feature">
                        <img src="${assetUrl('assets/images/banner-outerwear.jpg')}" alt="New Autumn Edit">
                        <div class="mega-feature-content">
                          <span>Autumn 2026</span>
                          <h4>The New Season</h4>
                        </div>
                      </a>
                    </div>
                  </div>
                </li>
                <li class="nav-item">
                  <a href="${pageUrl('pages/shop.html')}" class="nav-link">Women</a>
                  <div class="mega-menu">
                    <div class="mega-menu-inner">
                      <div>
                        <div class="mega-col-title">Ready to Wear</div>
                        <ul class="mega-links">
                          <li><a href="${pageUrl('pages/shop.html?category=outerwear')}">Outerwear</a></li>
                          <li><a href="${pageUrl('pages/shop.html?category=knitwear')}">Knitwear</a></li>
                          <li><a href="${pageUrl('pages/shop.html?category=tops')}">Tops & Cardigans</a></li>
                          <li><a href="${pageUrl('pages/shop.html?category=bottoms')}">Wide Leg Trousers</a></li>
                          <li><a href="${pageUrl('pages/shop.html?category=dresses')}">Midi Dresses</a></li>
                        </ul>
                      </div>
                      <div>
                        <div class="mega-col-title">Finishing Touches</div>
                        <ul class="mega-links">
                          <li><a href="${pageUrl('pages/shop.html?category=bags')}">Structured Handbags</a></li>
                          <li><a href="${pageUrl('pages/shop.html?category=footwear')}">Ankle Boots</a></li>
                          <li><a href="${pageUrl('pages/shop.html?category=accessories')}">Wool Berets & Gloves</a></li>
                        </ul>
                      </div>
                      <div>
                        <div class="mega-col-title">House of DMZ</div>
                        <ul class="mega-links">
                          <li><a href="${pageUrl('pages/about.html')}">Our Story</a></li>
                          <li><a href="${pageUrl('pages/about.html#sustainability')}">Sustainability</a></li>
                          <li><a href="${pageUrl('pages/wishlist.html')}">Saved Wishlist</a></li>
                        </ul>
                      </div>
                      <a href="${pageUrl('pages/shop.html?category=knitwear')}" class="mega-feature">
                        <img src="${assetUrl('assets/images/banner-knitwear.jpg')}" alt="Cozy Knits">
                        <div class="mega-feature-content">
                          <span>Cozy Textures</span>
                          <h4>Autumn Knitwear</h4>
                        </div>
                      </a>
                    </div>
                  </div>
                </li>
                <li class="nav-item"><a href="${pageUrl('pages/shop.html?category=knitwear')}" class="nav-link">Clothing</a></li>
                <li class="nav-item"><a href="${pageUrl('pages/shop.html?category=footwear')}" class="nav-link">Shoes</a></li>
                <li class="nav-item"><a href="${pageUrl('pages/shop.html?category=bags')}" class="nav-link">Bags</a></li>
                <li class="nav-item"><a href="${pageUrl('pages/shop.html?category=accessories')}" class="nav-link">Accessories</a></li>
                <li class="nav-item"><a href="${pageUrl('pages/shop.html?badge=SALE')}" class="nav-link nav-link-sale">Sale</a></li>
              </ul>
            </nav>

            <div class="nav-actions">
              <button type="button" class="nav-icon-btn" id="open-search-btn" aria-label="Search collection">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </button>
              <button type="button" class="nav-icon-btn" id="open-account-btn" aria-label="Account">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </button>
              <button type="button" class="nav-icon-btn" id="open-wishlist-btn" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                <span class="nav-badge nav-badge-wishlist is-empty" data-wishlist-count>0</span>
              </button>
              <button type="button" class="nav-icon-btn" id="open-cart-btn" aria-label="Shopping Bag">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                <span class="nav-badge is-empty" data-cart-count>0</span>
              </button>
            </div>
          </div>
        </header>
      `;
    }

    const footerMount = document.getElementById('dmz-footer-mount');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div>
                <a href="${pageUrl('index.html')}" class="brand-logo" aria-label="DMZ Home"><img src="${assetUrl('assets/icons/dmz-logo.svg')}" alt="DMZ Fashion Style" class="brand-logo-img brand-logo-img--footer"></a>
                <p class="footer-brand-desc">Modern women’s editorial wardrobe crafted with rich seasonal textures, considered silhouettes, and enduring autumn warmth.</p>
              </div>
              <div>
                <h3 class="footer-col-title">Shop</h3>
                <ul class="footer-links">
                  <li><a href="${pageUrl('pages/shop.html?badge=NEW')}">New Arrivals</a></li>
                  <li><a href="${pageUrl('pages/shop.html?category=knitwear')}">Clothing</a></li>
                  <li><a href="${pageUrl('pages/shop.html?category=footwear')}">Shoes</a></li>
                  <li><a href="${pageUrl('pages/shop.html?category=bags')}">Bags</a></li>
                  <li><a href="${pageUrl('pages/shop.html?category=accessories')}">Accessories</a></li>
                </ul>
              </div>
              <div>
                <h3 class="footer-col-title">Help</h3>
                <ul class="footer-links">
                  <li><a href="${pageUrl('pages/about.html#contact')}">Contact Us</a></li>
                  <li><a href="${pageUrl('pages/about.html#faqs')}">FAQs</a></li>
                  <li><a href="${pageUrl('pages/about.html#shipping')}">Shipping Information</a></li>
                  <li><a href="${pageUrl('pages/about.html#returns')}">Returns & Exchanges</a></li>
                </ul>
              </div>
              <div>
                <h3 class="footer-col-title">About</h3>
                <ul class="footer-links">
                  <li><a href="${pageUrl('pages/about.html')}">Our Story</a></li>
                  <li><a href="${pageUrl('pages/about.html#sustainability')}">Sustainability</a></li>
                  <li><a href="${pageUrl('pages/about.html#careers')}">Careers</a></li>
                </ul>
              </div>
              <div>
                <h3 class="footer-col-title">Follow Us</h3>
                <ul class="footer-links">
                  <li><a href="#social-gallery" data-social-link="Instagram">Instagram</a></li>
                  <li><a href="#social-gallery" data-social-link="Facebook">Facebook</a></li>
                  <li><a href="#social-gallery" data-social-link="Pinterest">Pinterest</a></li>
                  <li><a href="#social-gallery" data-social-link="TikTok">TikTok</a></li>
                </ul>
              </div>
            </div>

            <div class="footer-bottom">
              <div>© 2026 DMZ Fashion Atelier. All rights reserved.</div>
              <div class="footer-legal">
                <a href="${pageUrl('pages/privacy.html')}">Privacy Policy</a>
                <a href="${pageUrl('pages/terms.html')}">Terms & Conditions</a>
              </div>
              <div class="payment-icons" aria-label="Accepted payment methods">
                <span class="payment-pill">VISA</span>
                <span class="payment-pill">MASTERCARD</span>
                <span class="payment-pill">AMEX</span>
                <span class="payment-pill">APPLE PAY</span>
                <span class="payment-pill">PAYPAL</span>
              </div>
            </div>
          </div>
        </footer>
      `;
    }

    if (!document.getElementById('global-backdrop')) {
      const overlays = document.createElement('div');
      overlays.innerHTML = `
        <div class="backdrop" id="global-backdrop"></div>

        <!-- Search Overlay -->
        <div class="search-overlay" id="search-overlay" aria-hidden="true" role="dialog" aria-label="Search DMZ">
          <div class="container search-overlay-inner">
            <form id="search-overlay-form" class="search-bar-wrap">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input type="search" id="search-overlay-input" class="search-bar-input" placeholder="Search sweaters, trench coats, berets, boots..." autocomplete="off">
              <button type="button" id="search-clear-btn" class="btn btn-outline-dark btn-sm" style="display:none;padding:6px 12px;">Clear</button>
              <button type="button" class="icon-close-btn" data-close-overlays aria-label="Close search">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </form>
            <div id="search-results-container"></div>
          </div>
        </div>

        <!-- Cart Drawer -->
        <aside class="drawer" id="cart-drawer" aria-hidden="true" role="dialog" aria-label="Shopping Bag">
          <div class="drawer-header">
            <h3 class="drawer-title">Shopping Bag</h3>
            <button type="button" class="icon-close-btn" data-close-overlays aria-label="Close bag">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>
          <div class="shipping-progress-box" id="cart-shipping-progress"></div>
          <div class="drawer-body" id="cart-drawer-body"></div>
          <div class="drawer-footer" id="cart-drawer-footer"></div>
        </aside>

        <!-- Wishlist Drawer -->
        <aside class="drawer" id="wishlist-drawer" aria-hidden="true" role="dialog" aria-label="Saved Wishlist">
          <div class="drawer-header">
            <h3 class="drawer-title">Your Wishlist</h3>
            <button type="button" class="icon-close-btn" data-close-overlays aria-label="Close wishlist">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>
          <div class="drawer-body" id="wishlist-drawer-body"></div>
          <div class="drawer-footer" id="wishlist-drawer-footer"></div>
        </aside>

        <!-- Delivery Location Selector -->
        <div class="modal location-modal" id="location-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="location-modal-title">
          <div class="modal-dialog modal-dialog--sm location-dialog">
            <button type="button" class="icon-close-btn modal-close-abs" data-close-location aria-label="Close location selector">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <span class="section-eyebrow">DELIVERY LOCATION</span>
            <h2 id="location-modal-title">Where should we deliver?</h2>
            <p class="location-dialog-copy" id="location-dialog-copy">Choose your country and city. We’ll remember this choice in this browser and use it to prefill checkout.</p>
            <form id="location-form">
              <div class="form-field">
                <label for="location-country">Country / region</label>
                <select id="location-country" name="country" aria-describedby="location-dialog-copy location-message" required></select>
              </div>
              <div class="form-field">
                <label for="location-city">City</label>
                <select id="location-city" name="city" aria-describedby="location-dialog-copy location-message" required></select>
              </div>
              <p class="location-dialog-note">Location selection is a prototype preference only. It does not use GPS or calculate live delivery availability, currency, or pricing.</p>
              <p class="location-message" id="location-message" role="status" aria-live="polite" aria-atomic="true"></p>
              <button type="submit" class="btn btn-primary btn-block">Save delivery location</button>
            </form>
          </div>
        </div>

        <!-- Mobile Menu Drawer -->
        <aside class="drawer drawer--left" id="mobile-drawer" aria-hidden="true" role="dialog" aria-label="Mobile Navigation">
          <div class="drawer-header">
            <a href="${pageUrl('index.html')}" class="drawer-brand-logo" aria-label="DMZ Home"><img src="${assetUrl('assets/icons/dmz-logo.svg')}" alt="DMZ Fashion Style"></a>
            <button type="button" class="icon-close-btn" data-close-overlays aria-label="Close menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>
          <div class="drawer-body">
            <nav class="mobile-nav-links" aria-label="Mobile Menu Links">
              <a href="${pageUrl('pages/shop.html?badge=NEW')}">New In <span>→</span></a>
              <a href="${pageUrl('pages/shop.html')}">Women <span>→</span></a>
              <a href="${pageUrl('pages/shop.html?category=outerwear')}">Outerwear <span>→</span></a>
              <a href="${pageUrl('pages/shop.html?category=knitwear')}">Knitwear <span>→</span></a>
              <a href="${pageUrl('pages/shop.html?category=footwear')}">Shoes <span>→</span></a>
              <a href="${pageUrl('pages/shop.html?category=bags')}">Bags <span>→</span></a>
              <a href="${pageUrl('pages/shop.html?category=accessories')}">Accessories <span>→</span></a>
              <a href="${pageUrl('pages/shop.html?badge=SALE')}" style="color:var(--accent-orange);">Sale <span>→</span></a>
              <a href="${pageUrl('pages/wishlist.html')}">Wishlist <span>→</span></a>
              <a href="${pageUrl('pages/cart.html')}">Shopping Bag <span>→</span></a>
              <a href="${pageUrl('pages/about.html')}">About DMZ <span>→</span></a>
            </nav>
          </div>
        </aside>

        <!-- Quick View Modal -->
        <div class="modal" id="quickview-modal" aria-hidden="true" role="dialog" aria-label="Product Quick View">
          <div class="modal-dialog">
            <button type="button" class="icon-close-btn modal-close-abs" data-close-overlays aria-label="Close quick view">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <div id="quickview-content"></div>
          </div>
        </div>

        <!-- Account Modal (Demo) -->
        <div class="modal" id="account-modal" aria-hidden="true" role="dialog" aria-label="Member Account">
          <div class="modal-dialog modal-dialog--sm">
            <button type="button" class="icon-close-btn modal-close-abs" data-close-overlays aria-label="Close account modal">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <span class="section-eyebrow">DMZ CLUB</span>
            <h3 style="font-family:var(--font-serif);font-size:1.6rem;margin-bottom:8px;">Welcome Back</h3>
            <p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:18px;">Sign in to access saved wishlist pieces, seasonal previews, and demo order history.</p>
            <form id="account-demo-form">
              <div class="form-field">
                <label for="acc-email">Email</label>
                <input id="acc-email" type="email" required placeholder="member@dmz-atelier.com">
              </div>
              <div class="form-field">
                <label for="acc-pass">Password</label>
                <input id="acc-pass" type="password" required placeholder="••••••••">
              </div>
              <button type="submit" class="btn btn-primary btn-block" style="margin-top:8px;">Sign In</button>
            </form>
            <p id="account-demo-msg" style="margin-top:12px;font-size:13px;color:#1B5E20;"></p>
          </div>
        </div>

        <button type="button" class="back-to-top" id="back-to-top" aria-label="Back to top">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><polyline points="18 15 12 9 6 15"></polyline></svg>
        </button>
      `;
      document.body.appendChild(overlays);
    }

    // Bind chrome triggers
    document.getElementById('open-cart-btn')?.addEventListener('click', () => window.DMZ_CART.openDrawer());
    document.getElementById('open-wishlist-btn')?.addEventListener('click', () => window.DMZ_WISHLIST.openDrawer());
    document.getElementById('open-search-btn')?.addEventListener('click', () => window.DMZ_SEARCH.open());

    document.getElementById('open-mobile-menu')?.addEventListener('click', () => {
      closeAllOverlays('mobile-drawer');
      const mobileDrawer = document.getElementById('mobile-drawer');
      mobileDrawer?.classList.add('is-open');
      mobileDrawer?.setAttribute('aria-hidden', 'false');
      document.getElementById('global-backdrop')?.classList.add('is-open');
      document.body.classList.add('no-scroll');
    });

    document.getElementById('open-account-btn')?.addEventListener('click', () => {
      closeAllOverlays('account-modal');
      const accountModal = document.getElementById('account-modal');
      accountModal?.classList.add('is-open');
      accountModal?.setAttribute('aria-hidden', 'false');
      document.getElementById('global-backdrop')?.classList.add('is-open');
      document.body.classList.add('no-scroll');
    });

    document.getElementById('account-demo-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('acc-email').value.trim();
      const msg = document.getElementById('account-demo-msg');
      if (msg) msg.textContent = `Signed in as ${email} (Demo session active).`;
      toast(`Welcome back, ${email}`);
    });

    document.getElementById('global-backdrop')?.addEventListener('click', () => {
      if (document.getElementById('location-modal')?.classList.contains('is-open')) {
        window.DMZ_LOCATION?.close();
        return;
      }
      closeAllOverlays();
    });
    document.querySelectorAll('[data-close-overlays]').forEach((btn) => {
      btn.addEventListener('click', () => closeAllOverlays());
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (document.getElementById('location-modal')?.classList.contains('is-open')) {
          window.DMZ_LOCATION?.close();
          return;
        }
        closeAllOverlays();
      }
    });
  }

  function renderProductCard(product, options = {}) {
    const { assetUrl, pageUrl, formatPrice, effectivePrice, FALLBACK_SVG } = window.DMZ_DATA;
    const isLifestyle = options.lifestyle === true;
    const badge = product.badges[0] || '';
    const badgeClass =
      badge === 'SALE' ? 'product-badge--sale' : badge === 'BESTSELLER' ? 'product-badge--bestseller' : '';
    const primaryImg = assetUrl(product.images[0]);
    const secondaryImg = product.images[1] ? assetUrl(product.images[1]) : '';
    const isWishlisted = window.DMZ_WISHLIST ? window.DMZ_WISHLIST.has(product.id) : false;

    return `
      <article class="product-card ${isLifestyle ? 'product-card--lifestyle' : ''} ${secondaryImg ? 'has-alt-img' : ''}" data-product-card="${product.id}">
        <div class="product-media">
          ${badge ? `<span class="product-badge ${badgeClass}">${badge}</span>` : ''}
          <button type="button" class="card-wishlist-btn ${isWishlisted ? 'is-wishlisted' : ''}" data-wishlist-toggle="${product.id}" aria-label="Save ${product.name} to wishlist" aria-pressed="${isWishlisted}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
          </button>
          <a href="${pageUrl(`pages/product.html?id=${product.id}`)}" class="product-img-link">
            <img class="product-img-primary" src="${primaryImg}" alt="${product.name}" loading="lazy" onerror="this.src='${FALLBACK_SVG}'">
            ${secondaryImg ? `<img class="product-img-secondary" src="${secondaryImg}" alt="${product.name} alternate view" loading="lazy" onerror="this.style.display='none'">` : ''}
          </a>
          <div class="product-quick-actions">
            <button type="button" class="quick-action-btn" data-quickview="${product.id}">Quick View</button>
            <button type="button" class="quick-action-btn quick-action-btn--cart" data-quick-add="${product.id}">Add to Bag</button>
          </div>
        </div>
        <div class="product-info">
          <a href="${pageUrl(`pages/product.html?id=${product.id}`)}" class="product-title">${product.name}</a>
          <div class="product-price-wrap">
            ${
              product.salePrice
                ? `<span class="product-price-sale">${formatPrice(effectivePrice(product))}</span><span class="product-price-compare">${formatPrice(product.price)}</span>`
                : `<span>${formatPrice(product.price)}</span>`
            }
          </div>
          <div class="color-swatches" aria-label="Available colors">
            ${product.colors
              .map(
                (color, idx) => `
              <button type="button" class="color-swatch ${idx === 0 ? 'is-active' : ''}" style="background-color:${color.hex};" title="${color.name}" aria-label="Select ${color.name}" data-card-swatch="${product.id}" data-swatch-img="${assetUrl(color.image)}"></button>`
              )
              .join('')}
          </div>
        </div>
      </article>
    `;
  }

  function openQuickView(productId) {
    const product = window.DMZ_DATA.getProductById(productId);
    const modal = document.getElementById('quickview-modal');
    const content = document.getElementById('quickview-content');
    const backdrop = document.getElementById('global-backdrop');
    if (!product || !modal || !content) return;

    const { assetUrl, pageUrl, formatPrice, effectivePrice, FALLBACK_SVG } = window.DMZ_DATA;
    let selectedSize = product.sizes[0];
    let selectedColor = product.colors[0].name;

    closeAllOverlays('quickview-modal');
    content.innerHTML = `
      <div class="quickview-grid">
        <div class="quickview-media">
          <img id="qv-main-img" src="${assetUrl(product.images[0])}" alt="${product.name}" onerror="this.src='${FALLBACK_SVG}'">
        </div>
        <div class="quickview-body">
          <span class="section-eyebrow">${product.category}</span>
          <h2 style="font-family:var(--font-serif);font-size:1.7rem;line-height:1.15;">${product.name}</h2>
          <div class="pdp-price-row">
            <span>${formatPrice(effectivePrice(product))}</span>
            ${product.salePrice ? `<span class="product-price-compare">${formatPrice(product.price)}</span>` : ''}
          </div>
          <p style="font-size:13.5px;color:var(--text-secondary);line-height:1.6;">${product.description}</p>
          <div>
            <div class="pdp-option-label"><span>Color: <strong id="qv-color-label">${selectedColor}</strong></span></div>
            <div class="color-swatches">
              ${product.colors
                .map(
                  (c, idx) => `
                <button type="button" class="color-swatch color-swatch--lg ${idx === 0 ? 'is-active' : ''}" style="background:${c.hex};" data-qv-color="${c.name}" data-qv-img="${assetUrl(c.image)}" aria-label="${c.name}"></button>`
                )
                .join('')}
            </div>
          </div>
          <div>
            <div class="pdp-option-label"><span>Size</span></div>
            <div class="size-chip-grid">
              ${product.sizes
                .map(
                  (s, idx) => `<button type="button" class="size-chip ${idx === 0 ? 'is-active' : ''}" data-qv-size="${s}">${s}</button>`
                )
                .join('')}
            </div>
          </div>
          <div style="display:flex;gap:10px;margin-top:8px;">
            <button type="button" class="btn btn-primary" style="flex:1;" id="qv-add-btn">Add to Bag</button>
            <button type="button" class="btn btn-outline-dark" data-wishlist-toggle="${product.id}" aria-label="Save to wishlist">♡</button>
          </div>
          <a href="${pageUrl(`pages/product.html?id=${product.id}`)}" class="view-all-link" style="margin-top:6px;">View Full Product Details →</a>
        </div>
      </div>
    `;

    content.querySelectorAll('[data-qv-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedColor = btn.dataset.qvColor;
        document.getElementById('qv-color-label').textContent = selectedColor;
        document.getElementById('qv-main-img').src = btn.dataset.qvImg;
        content.querySelectorAll('[data-qv-color]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });
    });

    content.querySelectorAll('[data-qv-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.qvSize;
        content.querySelectorAll('[data-qv-size]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });
    });

    document.getElementById('qv-add-btn')?.addEventListener('click', () => {
      window.DMZ_CART.addItem(product.id, { size: selectedSize, color: selectedColor, qty: 1 });
      closeAllOverlays();
    });

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    if (backdrop) backdrop.classList.add('is-open');
    document.body.classList.add('no-scroll');
    window.DMZ_WISHLIST.syncHeartButtons();
  }

  function recordRecentlyViewed(productId) {
    try {
      const prev = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]').filter((id) => id !== productId);
      prev.unshift(productId);
      localStorage.setItem(RECENT_KEY, JSON.stringify(prev.slice(0, 6)));
    } catch {}
  }

  function initHomepage() {
    const heroMount = document.getElementById('hero-slides-mount');
    if (!heroMount) return;

    const {
      HERO_SLIDES,
      CATEGORIES,
      PRODUCTS,
      COMPLETE_LOOK,
      REVIEWS,
      SOCIAL_GALLERY,
      assetUrl,
      pageUrl,
      formatPrice,
      effectivePrice,
      getProductById,
      FALLBACK_SVG
    } = window.DMZ_DATA;

    // 1. Hero Carousel
    heroMount.innerHTML = HERO_SLIDES.map(
      (slide, idx) => `
      <div class="hero-slide ${idx === 0 ? 'is-active' : ''}" data-hero-slide="${idx}">
        <div class="hero-media">
          <img src="${assetUrl(slide.image)}" alt="${slide.alt}" data-parallax onerror="this.src='${FALLBACK_SVG}'">
        </div>
        <div class="hero-content-wrap">
          <div class="container">
            <div class="hero-content">
              <div class="hero-eyebrow">${slide.eyebrow}</div>
              <h2 class="hero-title">${slide.titleLine1}<br>${slide.titleLine2}</h2>
              <p class="hero-subtitle">${slide.subtitle}</p>
              <div class="hero-cta-wrap">
                <a href="${pageUrl(slide.ctaHref)}" class="btn btn-primary">${slide.ctaText} &nbsp;→</a>
              </div>
              <div class="hero-benefits">
                <div class="hero-benefit-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" focusable="false"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                  <span>Free Shipping<br>Over $75</span>
                </div>
                <div class="hero-benefit-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" focusable="false"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>
                  <span>Easy Returns<br>Within 30 Days</span>
                </div>
                <div class="hero-benefit-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>
                  <span>Premium Quality<br>Built to Last</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="hero-script-badge" aria-hidden="true">
          <div class="hero-script-text">${slide.scriptText}</div>
          <svg class="hero-script-swoosh" viewBox="0 0 120 14" fill="none"><path d="M4 10C38 2 78 2 116 9" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
        </div>
      </div>
    `
    ).join('');

    const dotsWrap = document.getElementById('hero-dots');
    if (dotsWrap) {
      dotsWrap.innerHTML = HERO_SLIDES.map(
        (_, i) => `<button type="button" class="hero-dot ${i === 0 ? 'is-active' : ''}" data-hero-dot="${i}" aria-label="Slide ${i + 1}"></button>`
      ).join('');
    }

    let heroIdx = 0;
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isPaused = prefersReducedMotion;
    let heroInterval = null;
    const autoplayBtn = document.getElementById('hero-autoplay-toggle');

    function syncAutoplayButton() {
      if (!autoplayBtn) return;
      autoplayBtn.setAttribute('aria-pressed', String(isPaused));
      autoplayBtn.setAttribute('aria-label', isPaused ? 'Play hero slideshow' : 'Pause hero slideshow');
      autoplayBtn.textContent = isPaused ? 'Play' : 'Pause';
    }

    function stopAutoplay() {
      if (heroInterval) {
        clearInterval(heroInterval);
        heroInterval = null;
      }
    }

    function startAutoplay() {
      stopAutoplay();
      if (!isPaused) {
        heroInterval = setInterval(() => setHeroSlide(heroIdx + 1), 6500);
      }
    }

    function setHeroSlide(nextIdx) {
      heroIdx = (nextIdx + HERO_SLIDES.length) % HERO_SLIDES.length;
      document.querySelectorAll('[data-hero-slide]').forEach((s, i) => s.classList.toggle('is-active', i === heroIdx));
      document.querySelectorAll('[data-hero-dot]').forEach((d, i) => d.classList.toggle('is-active', i === heroIdx));
    }

    autoplayBtn?.addEventListener('click', () => {
      isPaused = !isPaused;
      syncAutoplayButton();
      if (isPaused) stopAutoplay();
      else startAutoplay();
    });

    document.getElementById('hero-next-btn')?.addEventListener('click', () => setHeroSlide(heroIdx + 1));
    dotsWrap?.addEventListener('click', (e) => {
      const dot = e.target.closest('[data-hero-dot]');
      if (dot) setHeroSlide(parseInt(dot.dataset.heroDot, 10));
    });

    syncAutoplayButton();
    startAutoplay();

    // 2. Categories
    const catGrid = document.getElementById('category-grid-mount');
    if (catGrid) {
      catGrid.innerHTML = CATEGORIES.map(
        (c) => `
        <a href="${pageUrl(`pages/shop.html?category=${c.id}`)}" class="category-card">
          <div class="category-thumb">
            <img src="${assetUrl(c.image)}" alt="${c.name}" loading="lazy" onerror="this.src='${FALLBACK_SVG}'">
          </div>
          <span class="category-label">${c.name}</span>
        </a>
      `
      ).join('');
    }

    // 3. Autumn Favourites (Tabs + Carousel Arrows)
    const favGrid = document.getElementById('favourites-grid-mount');
    let favFilter = 'BESTSELLERS';
    let favOffset = 0;
    function renderFavourites() {
      if (!favGrid) return;
      let list = PRODUCTS.filter((p) => p.section === 'favourites');
      if (favFilter === 'NEW') {
        list = PRODUCTS.filter((p) => p.isNew).slice(0, 6);
      } else if (favFilter === 'SALE') {
        const sale = PRODUCTS.filter((p) => p.salePrice || p.badges.includes('SALE'));
        list = [...sale, ...PRODUCTS.filter((p) => !p.salePrice)].slice(0, 6);
      }
      const rotated = list.map((_, i) => list[(i + favOffset) % list.length]);
      favGrid.innerHTML = rotated.map((p) => renderProductCard(p)).join('');
      window.DMZ_WISHLIST.syncHeartButtons();
    }
    document.querySelectorAll('[data-fav-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        favFilter = btn.dataset.favTab;
        favOffset = 0;
        document.querySelectorAll('[data-fav-tab]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderFavourites();
      });
    });
    document.getElementById('fav-prev-btn')?.addEventListener('click', () => {
      favOffset = (favOffset - 1 + 6) % 6;
      renderFavourites();
    });
    document.getElementById('fav-next-btn')?.addEventListener('click', () => {
      favOffset = (favOffset + 1) % 6;
      renderFavourites();
    });
    renderFavourites();

    // 4. Fresh Pieces for Brighter Days (with category filter)
    const freshGrid = document.getElementById('fresh-grid-mount');
    let freshCat = 'all';
    function renderFresh() {
      if (!freshGrid) return;
      const base = PRODUCTS.filter((p) => p.section === 'fresh');
      const list = freshCat === 'all' ? base : PRODUCTS.filter((p) => p.category === freshCat).slice(0, 6);
      freshGrid.innerHTML = list.map((p) => renderProductCard(p, { lifestyle: true })).join('');
      window.DMZ_WISHLIST.syncHeartButtons();
    }
    document.querySelectorAll('[data-fresh-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        freshCat = btn.dataset.freshFilter;
        document.querySelectorAll('[data-fresh-filter]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderFresh();
      });
    });
    renderFresh();

    // 5. Complete The Look
    const lookMount = document.getElementById('complete-look-mount');
    if (lookMount) {
      const lookProducts = COMPLETE_LOOK.productIds.map(getProductById).filter(Boolean);
      const bundleTotal = lookProducts.reduce((sum, p) => sum + effectivePrice(p), 0);
      lookMount.innerHTML = `
        <div class="look-hero-card">
          <img src="${assetUrl(COMPLETE_LOOK.modelImage)}" alt="${COMPLETE_LOOK.caption}" onerror="this.src='${FALLBACK_SVG}'">
          <div class="look-hero-caption">${COMPLETE_LOOK.caption}</div>
        </div>
        <div class="look-items-panel">
          <div class="look-items-row">
            ${lookProducts
              .map(
                (p, idx) => `
              ${idx > 0 ? '<div class="look-plus-connector" aria-hidden="true">+</div>' : ''}
              <div class="look-item-card">
                <a href="${pageUrl(`pages/product.html?id=${p.id}`)}" class="look-item-media" style="display:block;">
                  <img src="${assetUrl(p.images[0])}" alt="${p.name}" loading="lazy" onerror="this.src='${FALLBACK_SVG}'">
                </a>
                <a href="${pageUrl(`pages/product.html?id=${p.id}`)}" class="look-item-title" style="display:block;">${p.name}</a>
                <div class="look-item-price">${formatPrice(effectivePrice(p))}</div>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="look-summary-bar">
            <div class="look-summary-info">
              <span>5 Curated Autumn Pieces</span>
              <strong>Complete Outfit — ${formatPrice(bundleTotal)}</strong>
            </div>
            <button type="button" class="btn btn-primary" id="shop-the-look-btn">Shop the Look →</button>
          </div>
        </div>
      `;
      document.getElementById('shop-the-look-btn')?.addEventListener('click', () => {
        lookProducts.forEach((p, idx) => {
          window.DMZ_CART.addItem(p.id, {
            size: p.sizes[0],
            color: p.colors[0].name,
            qty: 1,
            openDrawer: idx === lookProducts.length - 1
          });
        });
        toast('All 5 Complete the Look pieces added to your bag');
      });
    }

    // 6. Trending & Recently Viewed
    const trendingMount = document.getElementById('trending-grid-mount');
    if (trendingMount) {
      const trending = [...PRODUCTS].sort((a, b) => b.popularity - a.popularity).slice(0, 4);
      trendingMount.innerHTML = trending.map((p) => renderProductCard(p)).join('');
    }
    const recentSection = document.getElementById('recently-viewed-section');
    const recentMount = document.getElementById('recently-viewed-mount');
    if (recentSection && recentMount) {
      let recentIds = [];
      try {
        recentIds = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
      } catch {}
      const recentProducts = recentIds.map(getProductById).filter(Boolean);
      const displayRecent = recentProducts.length ? recentProducts.slice(0, 4) : PRODUCTS.slice(8, 12);
      recentMount.innerHTML = displayRecent.map((p) => renderProductCard(p)).join('');
    }

    // 7. Reviews
    const reviewsMount = document.getElementById('reviews-grid-mount');
    if (reviewsMount) {
      reviewsMount.innerHTML = REVIEWS.map(
        (r) => `
        <article class="review-card">
          <div>
            <div class="stars" aria-label="${r.rating} out of 5 stars" style="margin-bottom:12px;">★★★★★</div>
            <p class="review-quote">${r.quote}</p>
          </div>
          <div class="review-meta">
            <span class="review-author">${r.author}</span>
            <span>${r.item}</span>
          </div>
        </article>
      `
      ).join('');
    }

    // 8. Social Inspiration Gallery
    const socialMount = document.getElementById('social-grid-mount');
    if (socialMount) {
      socialMount.innerHTML = SOCIAL_GALLERY.map(
        (item) => `
        <a href="${pageUrl(`pages/product.html?id=${item.productId}`)}" class="social-tile" title="${item.caption}">
          <img src="${assetUrl(item.image)}" alt="${item.caption}" loading="lazy" onerror="this.src='${FALLBACK_SVG}'">
          <div class="social-tile-overlay">
            <span>${item.handle}</span>
            <strong>Shop Piece →</strong>
          </div>
        </a>
      `
      ).join('');
    }

    // 9. Newsletter
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('newsletter-email');
        const feedback = document.getElementById('newsletter-feedback');
        const val = emailInput.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          feedback.className = 'newsletter-feedback is-error';
          feedback.textContent = 'Please enter a valid email address.';
          return;
        }
        feedback.className = 'newsletter-feedback is-success';
        feedback.textContent = 'Welcome to DMZ. Use code AUTUMN15 for 15% off your first seasonal order.';
        emailInput.value = '';
        toast('Subscribed to DMZ Autumn Editorial');
      });
    }

    window.DMZ_WISHLIST.syncHeartButtons();
  }

  function initProductPage() {
    const mount = document.getElementById('pdp-mount');
    if (!mount) return;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'rib-knit-sweater';
    const product = window.DMZ_DATA.getProductById(id) || window.DMZ_DATA.PRODUCTS[0];
    recordRecentlyViewed(product.id);
    const { PRODUCTS, assetUrl, pageUrl, formatPrice, effectivePrice, FALLBACK_SVG } = window.DMZ_DATA;
    let selectedColor = '';
    let selectedSize = '';
    let qty = 1;
    mount.innerHTML = `
      <div class="breadcrumbs" style="grid-column:1 / -1;">
        <a href="${pageUrl('index.html')}">Home</a> /
        <a href="${pageUrl(`pages/shop.html?category=${product.category}`)}">${product.category.toUpperCase()}</a> /
        <span>${product.name}</span>
      </div>
      <div class="pdp-gallery">
        <div class="pdp-thumbs">
          ${product.images
            .map(
              (img, idx) => `
            <button type="button" class="pdp-thumb ${idx === 0 ? 'is-active' : ''}" data-pdp-thumb="${assetUrl(img)}">
              <img src="${assetUrl(img)}" alt="${product.name} view ${idx + 1}" onerror="this.src='${FALLBACK_SVG}'">
            </button>`
            )
            .join('')}
        </div>
        <div class="pdp-main-image">
          <img id="pdp-main-img" src="${assetUrl(product.images[0])}" alt="${product.name}" onerror="this.src='${FALLBACK_SVG}'">
        </div>
      </div>
      <div class="pdp-info">
        <div>
          <span class="section-eyebrow">${product.category}</span>
          <h1 class="pdp-title">${product.name}</h1>
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="stars">★★★★★</span>
          <span style="font-size:13px;color:var(--text-secondary);">${product.rating} (${product.reviewsCount} reviews)</span>
        </div>
        <div class="pdp-price-row">
          <span>${formatPrice(effectivePrice(product))}</span>
          ${product.salePrice ? `<span class="product-price-compare">${formatPrice(product.price)}</span>` : ''}
        </div>
        <div class="pdp-stock ${product.stock <= 10 ? 'is-low' : ''}">
          ${product.stock <= 10 ? `Only ${product.stock} left in stock` : `In Stock (${product.stock} available)`}
        </div>
        <p style="font-size:14.5px;color:var(--text-secondary);line-height:1.65;">${product.description}</p>
        <div>
          <div class="pdp-option-label"><span>Select Color: <strong id="pdp-color-label">Choose a color</strong></span></div>
          <div class="color-swatches">
            ${product.colors
              .map(
                (c) => `
              <button type="button" class="color-swatch color-swatch--lg" style="background:${c.hex};" data-pdp-color="${c.name}" data-pdp-img="${assetUrl(c.image)}" title="${c.name}" aria-label="${c.name}"></button>`
              )
              .join('')}
          </div>
        </div>
        <div>
          <div class="pdp-option-label"><span>Select Size: <strong id="pdp-size-label">Choose a size</strong></span></div>
          <div class="size-chip-grid">
            ${product.sizes.map((s) => `<button type="button" class="size-chip" data-pdp-size="${s}">${s}</button>`).join('')}
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:16px;">
          <span style="font-size:11.5px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;">Quantity</span>
          <div class="qty-stepper">
            <button type="button" id="pdp-qty-dec">−</button>
            <span id="pdp-qty-val">1</span>
            <button type="button" id="pdp-qty-inc">+</button>
          </div>
        </div>
        <p class="pdp-error-msg" id="pdp-error-msg"></p>
        <div class="pdp-actions-row">
          <button type="button" class="btn btn-primary" style="flex:1;" id="pdp-add-cart">Add to Shopping Bag</button>
          <button type="button" class="btn btn-outline-dark" data-wishlist-toggle="${product.id}" aria-label="Save to wishlist">♡ Wishlist</button>
        </div>
        <div style="border-top:1px solid var(--border-light);padding-top:18px;font-size:13px;color:var(--text-secondary);display:flex;flex-direction:column;gap:8px;">
          <div>✓ Complimentary shipping on orders over $75</div>
          <div>✓ Easy 30-day returns & exchanges</div>
        </div>
      </div>
    `;

    const relatedMount = document.getElementById('pdp-related-mount');
    if (relatedMount) {
      const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
      relatedMount.innerHTML = related.map((p) => renderProductCard(p)).join('');
    }

    mount.querySelectorAll('[data-pdp-thumb]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('pdp-main-img').src = btn.dataset.pdpThumb;
        mount.querySelectorAll('[data-pdp-thumb]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });
    });

    mount.querySelectorAll('[data-pdp-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedColor = btn.dataset.pdpColor;
        document.getElementById('pdp-color-label').textContent = selectedColor;
        document.getElementById('pdp-main-img').src = btn.dataset.pdpImg;
        document.getElementById('pdp-error-msg').textContent = '';
        mount.querySelectorAll('[data-pdp-color]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });
    });

    mount.querySelectorAll('[data-pdp-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.pdpSize;
        document.getElementById('pdp-size-label').textContent = selectedSize;
        document.getElementById('pdp-error-msg').textContent = '';
        mount.querySelectorAll('[data-pdp-size]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });
    });

    document.getElementById('pdp-qty-dec')?.addEventListener('click', () => {
      qty = Math.max(1, qty - 1);
      document.getElementById('pdp-qty-val').textContent = qty;
    });

    document.getElementById('pdp-qty-inc')?.addEventListener('click', () => {
      qty = Math.min(product.stock, qty + 1);
      document.getElementById('pdp-qty-val').textContent = qty;
    });

    document.getElementById('pdp-add-cart')?.addEventListener('click', () => {
      const err = document.getElementById('pdp-error-msg');
      if (!selectedColor || !selectedSize) {
        err.textContent = 'Please select both a color and a size before adding to your bag.';
        return;
      }
      window.DMZ_CART.addItem(product.id, { size: selectedSize, color: selectedColor, qty });
    });

    window.DMZ_WISHLIST.syncHeartButtons();
  }

  document.addEventListener('click', (e) => {
    const swatch = e.target.closest('[data-card-swatch]');
    if (swatch) {
      const card = swatch.closest('[data-product-card]');
      const img = card?.querySelector('.product-img-primary');
      if (img && swatch.dataset.swatchImg) img.src = swatch.dataset.swatchImg;
      card?.querySelectorAll('[data-card-swatch]').forEach((s) => s.classList.remove('is-active'));
      swatch.classList.add('is-active');
      return;
    }
    const qv = e.target.closest('[data-quickview]');
    if (qv) {
      openQuickView(qv.dataset.quickview);
      return;
    }
    const qa = e.target.closest('[data-quick-add]');
    if (qa) {
      window.DMZ_CART.addItem(qa.dataset.quickAdd);
    }
  });

  function bootstrap() {
    injectChrome();
    window.DMZ_LOCATION?.init();
    window.DMZ_CART.updateBadges(false);
    window.DMZ_WISHLIST.updateBadges();
    window.DMZ_SEARCH.init();
    initHomepage();
    initProductPage();
    if (window.DMZ_FILTERS) window.DMZ_FILTERS.init();
    if (window.DMZ_CART) window.DMZ_CART.renderCartPage();
    if (window.DMZ_WISHLIST) window.DMZ_WISHLIST.renderWishlistPage();
    if (window.DMZ_CHECKOUT) window.DMZ_CHECKOUT.init();
    if (window.DMZ_ANIMATIONS) window.DMZ_ANIMATIONS.init();
  }

  return {
    bootstrap,
    toast,
    closeAllOverlays,
    renderProductCard,
    openQuickView
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  window.DMZ_UI.bootstrap();
});
