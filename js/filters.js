/**
 * DMZ — Shop Catalog Filtering, Sorting & Loading Skeletons
 */

window.DMZ_FILTERS = (() => {
  function init() {
    const grid = document.getElementById('shop-products-grid');
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    const state = {
      categories: params.get('category') ? [params.get('category').toLowerCase()] : [],
      badge: params.get('badge') ? params.get('badge').toUpperCase() : '',
      search: params.get('q') || '',
      maxPrice: 250,
      size: '',
      color: '',
      sort: 'featured'
    };

    const countEl = document.getElementById('shop-results-count');
    const sortSelect = document.getElementById('shop-sort-select');
    const priceRange = document.getElementById('filter-price-range');
    const priceValue = document.getElementById('filter-price-value');
    const searchInput = document.getElementById('shop-inline-search');
    const clearBtn = document.getElementById('shop-clear-filters');
    const titleEl = document.getElementById('shop-page-title');

    // Initialize inputs from URL params
    document.querySelectorAll('[data-filter-cat]').forEach((cb) => {
      cb.checked = state.categories.includes(cb.value.toLowerCase());
      cb.addEventListener('change', () => {
        state.categories = Array.from(document.querySelectorAll('[data-filter-cat]:checked')).map((el) =>
          el.value.toLowerCase()
        );
        renderWithSkeleton();
      });
    });

    if (searchInput && state.search) {
      searchInput.value = state.search;
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.search = searchInput.value;
        render();
      });
    }

    if (priceRange && priceValue) {
      priceRange.addEventListener('input', () => {
        state.maxPrice = Number(priceRange.value);
        priceValue.textContent = `Up to $${state.maxPrice}`;
        render();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        state.sort = sortSelect.value;
        renderWithSkeleton();
      });
    }

    document.querySelectorAll('[data-filter-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.filterSize;
        state.size = state.size === val ? '' : val;
        document.querySelectorAll('[data-filter-size]').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.filterSize === state.size);
        });
        renderWithSkeleton();
      });
    });

    document.querySelectorAll('[data-filter-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.filterColor;
        state.color = state.color === val ? '' : val;
        document.querySelectorAll('[data-filter-color]').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.filterColor === state.color);
        });
        renderWithSkeleton();
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.categories = [];
        state.badge = '';
        state.search = '';
        state.maxPrice = 250;
        state.size = '';
        state.color = '';
        state.sort = 'featured';
        document.querySelectorAll('[data-filter-cat]').forEach((cb) => (cb.checked = false));
        document.querySelectorAll('[data-filter-size], [data-filter-color]').forEach((b) =>
          b.classList.remove('is-active')
        );
        if (priceRange) priceRange.value = 250;
        if (priceValue) priceValue.textContent = 'Up to $250';
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'featured';
        renderWithSkeleton();
      });
    }

    function updatePageHeading() {
      if (!titleEl) return;
      if (state.search) {
        titleEl.textContent = `Search: “${state.search}”`;
      } else if (state.badge === 'SALE') {
        titleEl.textContent = 'Seasonal Sale';
      } else if (state.badge === 'NEW') {
        titleEl.textContent = 'New Arrivals';
      } else if (state.categories.length === 1) {
        const name = state.categories[0];
        titleEl.textContent = name.charAt(0).toUpperCase() + name.slice(1);
      } else {
        titleEl.textContent = 'Autumn Collection 2026';
      }
    }

    function getFilteredProducts() {
      const { PRODUCTS, effectivePrice } = window.DMZ_DATA;
      let list = PRODUCTS.filter((p) => {
        if (state.categories.length > 0 && !state.categories.includes(p.category.toLowerCase())) {
          return false;
        }
        if (state.badge && !p.badges.includes(state.badge)) {
          return false;
        }
        if (effectivePrice(p) > state.maxPrice) {
          return false;
        }
        if (state.size && !p.sizes.includes(state.size)) {
          return false;
        }
        if (state.color) {
          const hasColor = p.colors.some((c) => c.name.toLowerCase().includes(state.color.toLowerCase()));
          if (!hasColor) return false;
        }
        if (state.search.trim()) {
          const q = state.search.trim().toLowerCase();
          const colors = p.colors.map((c) => c.name.toLowerCase()).join(' ');
          const match =
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            colors.includes(q);
          if (!match) return false;
        }
        return true;
      });

      if (state.sort === 'price-asc') {
        list.sort((a, b) => effectivePrice(a) - effectivePrice(b));
      } else if (state.sort === 'price-desc') {
        list.sort((a, b) => effectivePrice(b) - effectivePrice(a));
      } else if (state.sort === 'newest') {
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.popularity - a.popularity);
      } else if (state.sort === 'popular') {
        list.sort((a, b) => b.popularity - a.popularity);
      }

      return list;
    }

    function renderWithSkeleton() {
      grid.innerHTML = Array.from({ length: 8 })
        .map(
          () => `
        <div>
          <div class="skeleton skeleton-card-img"></div>
          <div class="skeleton skeleton-line"></div>
          <div class="skeleton skeleton-line skeleton-line--short"></div>
        </div>`
        )
        .join('');
      setTimeout(render, 180);
    }

    function render() {
      updatePageHeading();
      const list = getFilteredProducts();
      if (countEl) {
        countEl.textContent = `${list.length} ${list.length === 1 ? 'piece' : 'pieces'}`;
      }

      if (list.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1 / -1;background:var(--bg-soft);">
            <h4>No Matching Pieces</h4>
            <p style="margin-bottom:18px;font-size:14px;">Adjust your filters or clear your search to view all autumn styles.</p>
            <button type="button" class="btn btn-dark btn-sm" id="empty-reset-btn">Reset Filters</button>
          </div>
        `;
        const resetBtn = document.getElementById('empty-reset-btn');
        if (resetBtn && clearBtn) resetBtn.addEventListener('click', () => clearBtn.click());
        return;
      }

      grid.innerHTML = list.map((p) => window.DMZ_UI.renderProductCard(p)).join('');
      if (window.DMZ_WISHLIST) window.DMZ_WISHLIST.syncHeartButtons();
    }

    render();
  }

  return { init };
})();
