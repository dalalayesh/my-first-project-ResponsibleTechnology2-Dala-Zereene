/**
 * DMZ — Local Shopping Data Controls
 * Lets visitors inspect and clear only DMZ shopping data saved in this browser.
 */
window.DMZ_PRIVACY = (() => {
  const STORAGE_KEYS = {
    cart: 'dmz_cart_v1',
    promo: 'dmz_promo_v1',
    wishlist: 'dmz_wishlist_v1',
    recentlyViewed: 'dmz_recent_v1',
    location: 'dmz_location_v1'
  };

  function readArray(key) {
    try {
      const value = JSON.parse(window.localStorage.getItem(key) || '[]');
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  function getSummary() {
    try {
      const location = window.DMZ_LOCATION?.getSelection();
      return {
        available: true,
        cart: readArray(STORAGE_KEYS.cart).reduce((count, item) => count + (Number(item.qty) || 0), 0),
        wishlist: readArray(STORAGE_KEYS.wishlist).length,
        recentlyViewed: readArray(STORAGE_KEYS.recentlyViewed).length,
        promo: window.localStorage.getItem(STORAGE_KEYS.promo) || '',
        location: location && window.DMZ_LOCATION ? window.DMZ_LOCATION.format(location) : ''
      };
    } catch {
      return { available: false, cart: 0, wishlist: 0, recentlyViewed: 0, promo: '' };
    }
  }

  function formatCount(count, noun) {
    return `${count} ${noun}${count === 1 ? '' : 's'}`;
  }

  function init() {
    const manager = document.getElementById('local-data-manager');
    if (!manager) return;

    const clearButton = document.getElementById('show-clear-local-data');
    const confirmation = document.getElementById('confirm-clear-local-data');
    const cancelButton = document.getElementById('cancel-clear-local-data');
    const confirmButton = document.getElementById('confirm-clear-local-data-button');
    const message = document.getElementById('local-data-message');

    function updateSummary() {
      const summary = getSummary();
      manager.querySelector('[data-local-data="cart"]').textContent = summary.available
        ? formatCount(summary.cart, 'item')
        : 'Unavailable';
      manager.querySelector('[data-local-data="wishlist"]').textContent = summary.available
        ? formatCount(summary.wishlist, 'item')
        : 'Unavailable';
      manager.querySelector('[data-local-data="recently-viewed"]').textContent = summary.available
        ? formatCount(summary.recentlyViewed, 'item')
        : 'Unavailable';
      manager.querySelector('[data-local-data="promo"]').textContent = summary.available
        ? summary.promo || 'None'
        : 'Unavailable';
      manager.querySelector('[data-local-data="location"]').textContent = summary.available
        ? summary.location || 'Not selected'
        : 'Unavailable';
      clearButton.disabled = !summary.available;
      if (!summary.available) {
        message.textContent = 'Browser storage is unavailable, so saved shopping data cannot be managed here.';
      }
    }

    clearButton.addEventListener('click', () => {
      confirmation.hidden = false;
      message.textContent = '';
      confirmButton.focus();
    });

    cancelButton.addEventListener('click', () => {
      confirmation.hidden = true;
      message.textContent = 'Your saved shopping data was kept.';
      clearButton.focus();
    });

    confirmButton.addEventListener('click', () => {
      try {
        Object.values(STORAGE_KEYS).forEach((key) => window.localStorage.removeItem(key));
      } catch {
        message.textContent = 'The browser could not clear all saved shopping data. Please check your browser storage settings and try again.';
        return;
      }

      confirmation.hidden = true;
      updateSummary();
      window.DMZ_CART?.updateBadges(false);
      window.DMZ_CART?.renderDrawer();
      window.DMZ_CART?.renderCartPage();
      window.DMZ_LOCATION?.updateHeader();
      window.DMZ_WISHLIST?.updateBadges();
      window.DMZ_WISHLIST?.syncHeartButtons();
      window.DMZ_WISHLIST?.renderDrawer();
      window.DMZ_WISHLIST?.renderWishlistPage();
      document.dispatchEvent(new CustomEvent('dmz:local-data-cleared'));
      message.textContent = 'Saved DMZ shopping data has been cleared from this browser.';
      clearButton.focus();
    });

    window.addEventListener('storage', (event) => {
      if (event.key === null || Object.values(STORAGE_KEYS).includes(event.key)) {
        updateSummary();
      }
    });

    updateSummary();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }

  return { getSummary, init };
})();
