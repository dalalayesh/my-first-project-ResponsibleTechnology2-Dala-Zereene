/**
 * DMZ — Live Search Overlay
 * Instant suggestions across product names, categories, keywords, and colors.
 */

window.DMZ_SEARCH = (() => {
  function init() {
    const overlay = document.getElementById('search-overlay');
    const input = document.getElementById('search-overlay-input');
    const clearBtn = document.getElementById('search-clear-btn');
    const resultsEl = document.getElementById('search-results-container');
    const form = document.getElementById('search-overlay-form');
    if (!overlay || !input || !resultsEl) return;

    function renderResults(query) {
      const q = String(query || '').trim().toLowerCase();
      const { PRODUCTS, assetUrl, pageUrl, formatPrice, effectivePrice, FALLBACK_SVG } = window.DMZ_DATA;

      if (clearBtn) {
        clearBtn.style.display = q ? 'inline-flex' : 'none';
      }

      if (!q) {
        const trending = PRODUCTS.slice(0, 4);
        resultsEl.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:16px;">
            <span style="font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:var(--text-secondary);">Trending Searches</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${['Knitwear', 'Trench Coat', 'Beret', 'Boots', 'Blazer', 'Trousers']
                .map((term) => `<button type="button" class="size-chip" data-search-chip="${term}">${term}</button>`)
                .join('')}
            </div>
          </div>
          <div class="search-results-grid">
            ${trending
              .map(
                (p) => `
              <a href="${pageUrl(`pages/product.html?id=${p.id}`)}" class="product-card">
                <div class="product-media"><img class="product-img-primary" src="${assetUrl(p.images[0])}" alt="${p.name}" onerror="this.src='${FALLBACK_SVG}'"></div>
                <div class="product-info">
                  <span class="product-title">${p.name}</span>
                  <span class="product-price-wrap">${formatPrice(effectivePrice(p))}</span>
                </div>
              </a>`
              )
              .join('')}
          </div>
        `;
        return;
      }

      const matches = PRODUCTS.filter((p) => {
        const colorNames = p.colors.map((c) => c.name.toLowerCase()).join(' ');
        const badges = p.badges.join(' ').toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          colorNames.includes(q) ||
          badges.includes(q)
        );
      });

      if (matches.length === 0) {
        resultsEl.innerHTML = `
          <div class="empty-state" style="padding:36px 16px;">
            <h4>No pieces found for “${query.replace(/</g, '&lt;')}”</h4>
            <p style="font-size:13.5px;margin-bottom:16px;">Try searching for “sweater”, “coat”, “beret”, “boots”, or browse our full collection.</p>
            <a href="${pageUrl('pages/shop.html')}" class="btn btn-dark btn-sm">Browse All Pieces</a>
          </div>
        `;
        return;
      }

      resultsEl.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;">
          <span style="font-size:12px;color:var(--text-secondary);">Showing ${Math.min(matches.length, 4)} of ${matches.length} results</span>
          <a href="${pageUrl(`pages/shop.html?q=${encodeURIComponent(q)}`)}" class="view-all-link">View All Results →</a>
        </div>
        <div class="search-results-grid">
          ${matches
            .slice(0, 4)
            .map(
              (p) => `
            <a href="${pageUrl(`pages/product.html?id=${p.id}`)}" class="product-card">
              <div class="product-media"><img class="product-img-primary" src="${assetUrl(p.images[0])}" alt="${p.name}" onerror="this.src='${FALLBACK_SVG}'"></div>
              <div class="product-info">
                <span class="product-title">${p.name}</span>
                <span class="product-price-wrap">${formatPrice(effectivePrice(p))}</span>
              </div>
            </a>`
            )
            .join('')}
        </div>
      `;
    }

    input.addEventListener('input', () => renderResults(input.value));

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        input.value = '';
        renderResults('');
        input.focus();
      });
    }

    resultsEl.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-search-chip]');
      if (chip) {
        input.value = chip.dataset.searchChip;
        renderResults(input.value);
      }
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = input.value.trim();
        window.location.href = window.DMZ_DATA.pageUrl(
          q ? `pages/shop.html?q=${encodeURIComponent(q)}` : 'pages/shop.html'
        );
      });
    }

    renderResults('');
  }

  function open() {
    const overlay = document.getElementById('search-overlay');
    const backdrop = document.getElementById('global-backdrop');
    const input = document.getElementById('search-overlay-input');
    if (!overlay) return;
    if (window.DMZ_UI && window.DMZ_UI.closeAllOverlays) {
      window.DMZ_UI.closeAllOverlays('search-overlay');
    }
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    if (backdrop) backdrop.classList.add('is-open');
    document.body.classList.add('no-scroll');
    setTimeout(() => input && input.focus(), 120);
  }

  function close() {
    const overlay = document.getElementById('search-overlay');
    if (overlay) {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
    }
  }

  return { init, open, close };
})();
