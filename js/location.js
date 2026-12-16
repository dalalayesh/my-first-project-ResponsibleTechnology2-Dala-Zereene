/**
 * DMZ — Persistent delivery-location selector
 * Stores only the visitor-selected destination in this browser; it does not
 * use geolocation or contact a location, delivery, or pricing service.
 */
window.DMZ_LOCATION = (() => {
  const STORAGE_KEY = 'dmz_location_v1';
  const COUNTRIES = [
    { name: 'United Arab Emirates', short: 'UAE', cities: ['Abu Dhabi', 'Dubai', 'Sharjah'] },
    { name: 'Saudi Arabia', short: 'Saudi Arabia', cities: ['Riyadh', 'Jeddah', 'Dammam'] },
    { name: 'Kuwait', short: 'Kuwait', cities: ['Kuwait City'] },
    { name: 'Qatar', short: 'Qatar', cities: ['Doha'] },
    { name: 'Bahrain', short: 'Bahrain', cities: ['Manama'] },
    { name: 'Oman', short: 'Oman', cities: ['Muscat'] },
    { name: 'United States', short: 'USA', cities: ['New York', 'Los Angeles', 'Chicago'] },
    { name: 'United Kingdom', short: 'UK', cities: ['London', 'Manchester', 'Birmingham'] },
    { name: 'Canada', short: 'Canada', cities: ['Toronto', 'Vancouver', 'Montreal'] },
    { name: 'France', short: 'France', cities: ['Paris', 'Lyon', 'Marseille'] },
    { name: 'Germany', short: 'Germany', cities: ['Berlin', 'Munich', 'Hamburg'] },
    { name: 'Australia', short: 'Australia', cities: ['Sydney', 'Melbourne', 'Brisbane'] }
  ];
  let returnFocusTo = null;

  function getCountries() {
    return COUNTRIES.map(({ name }) => name);
  }

  function getCities(country) {
    return COUNTRIES.find((item) => item.name === country)?.cities || [];
  }

  function getSelection() {
    try {
      const selection = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null');
      if (!selection || !getCities(selection.country).includes(selection.city)) return null;
      return { country: selection.country, city: selection.city };
    } catch {
      return null;
    }
  }

  function format(selection = getSelection()) {
    if (!selection) return 'Choose location';
    return `${selection.city}, ${COUNTRIES.find((item) => item.name === selection.country)?.short || selection.country}`;
  }

  function updateHeader() {
    const selection = getSelection();
    const button = document.getElementById('open-location-btn');
    const value = document.getElementById('selected-location-label');
    if (button) {
      button.setAttribute('aria-label', selection ? `Delivery location: ${selection.city}, ${selection.country}. Change location` : 'Choose delivery location');
      button.classList.toggle('has-location', Boolean(selection));
    }
    if (value) value.textContent = selection ? `Deliver to ${format(selection)}` : 'Choose location';
  }

  function populateCities(citySelect, country, selectedCity = '') {
    if (!citySelect) return;
    const cities = getCities(country);
    citySelect.innerHTML = cities.map((city) => `<option value="${city}">${city}</option>`).join('');
    if (cities.includes(selectedCity)) citySelect.value = selectedCity;
  }

  function open() {
    const modal = document.getElementById('location-modal');
    if (!modal) return;
    const countrySelect = document.getElementById('location-country');
    const citySelect = document.getElementById('location-city');
    const message = document.getElementById('location-message');
    const saved = getSelection();
    if (!modal.classList.contains('is-open')) {
      returnFocusTo = document.activeElement === document.body ? trigger : document.activeElement;
    }
    const country = saved?.country || 'United Arab Emirates';
    countrySelect.value = country;
    populateCities(citySelect, country, saved?.city || 'Dubai');
    if (message) message.textContent = '';
    if (window.DMZ_UI?.closeAllOverlays) window.DMZ_UI.closeAllOverlays('location-modal');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.getElementById('global-backdrop')?.classList.add('is-open');
    document.body.classList.add('no-scroll');
    window.setTimeout(() => {
      if (modal.classList.contains('is-open')) countrySelect.focus();
    }, 300);
  }

  function close() {
    const modal = document.getElementById('location-modal');
    if (!modal) return;
    const wasOpen = modal.classList.contains('is-open');
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    const anyOpen = document.querySelector('.drawer.is-open, .modal.is-open, .search-overlay.is-open');
    if (!anyOpen) {
      document.getElementById('global-backdrop')?.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
    }
    if (wasOpen) {
      const focusTarget = returnFocusTo && returnFocusTo.isConnected
        ? returnFocusTo
        : document.getElementById('open-location-btn');
      focusTarget?.focus();
    }
    returnFocusTo = null;
  }

  function save(country, city) {
    if (!getCities(country).includes(city)) {
      const message = document.getElementById('location-message');
      if (message) message.textContent = 'Choose a country and city to save your delivery location.';
      document.getElementById(!getCountries().includes(country) ? 'location-country' : 'location-city')?.focus();
      return false;
    }
    const selection = { country, city };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
    } catch {
      const message = document.getElementById('location-message');
      if (message) message.textContent = 'Your browser could not save this location. Check browser storage settings and try again.';
      return false;
    }
    updateHeader();
    close();
    document.dispatchEvent(new CustomEvent('dmz:location-changed', { detail: selection }));
    return true;
  }

  function init() {
    const trigger = document.getElementById('open-location-btn');
    const modal = document.getElementById('location-modal');
    if (!trigger || !modal) return;

    const countrySelect = document.getElementById('location-country');
    const citySelect = document.getElementById('location-city');
    const form = document.getElementById('location-form');
    const saved = getSelection();
    countrySelect.innerHTML = getCountries().map((country) => `<option value="${country}">${country}</option>`).join('');
    trigger.addEventListener('click', open);
    countrySelect.addEventListener('change', () => populateCities(citySelect, countrySelect.value));
    document.querySelectorAll('[data-close-location]').forEach((button) => button.addEventListener('click', close));
    modal.addEventListener('click', (event) => {
      if (event.target === modal) close();
    });
    document.addEventListener('keydown', (event) => {
      if (!modal.classList.contains('is-open') || event.key !== 'Tab') return;
      const focusable = [...modal.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )].filter((element) => element.getClientRects().length > 0);
      if (!focusable.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      save(countrySelect.value, citySelect.value);
    });
    populateCities(citySelect, saved?.country || 'United Arab Emirates', saved?.city || 'Dubai');
    updateHeader();
  }

  return { STORAGE_KEY, getCountries, getCities, getSelection, format, updateHeader, open, close, save, init };
})();
