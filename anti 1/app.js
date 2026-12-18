/**
 * ATELIER — Modern Responsive E-Commerce Application
 * Pure HTML / CSS / JavaScript with LocalStorage persistence
 */

'use strict';

/* ==========================================================================
   1. Product Catalog Data
   ========================================================================== */
const PRODUCTS = [
  {
    id: 1,
    name: 'Solis One Acoustic Speaker',
    category: 'Audio',
    price: 280,
    compareAt: 320,
    rating: 4.9,
    reviews: 142,
    badge: 'Bestseller',
    inStock: true,
    isNew: false,
    image: 'assets/images/prod-speaker.jpg',
    description:
      'Precision-milled anodized aluminum enclosure paired with oiled American walnut. Delivers omnidirectional 360° room-filling acoustics with AirPlay 2 and lossless Bluetooth 5.3.',
    specs: [
      'Dimensions: 140 × 215 mm · Weight: 1.8 kg',
      'Drivers: 4" custom woofer + dual silk-dome tweeters',
      'Connectivity: Wi-Fi 6, Bluetooth 5.3, USB-C line-in'
    ],
    variants: [
      { name: 'Charcoal / Walnut', hex: '#2D2C2A' },
      { name: 'Brushed Silver / Oak', hex: '#C7C3BA' },
      { name: 'Warm Sand', hex: '#D8CFC2' }
    ]
  },
  {
    id: 2,
    name: 'Aura Reference Headphones',
    category: 'Audio',
    price: 340,
    compareAt: null,
    rating: 4.8,
    reviews: 98,
    badge: 'New',
    inStock: true,
    isNew: true,
    image: 'assets/images/prod-headphones.jpg',
    description:
      'Adaptive active noise cancellation meets breathable lambskin memory-foam earcups. Engineered for 42 hours of fatigue-free studio listening.',
    specs: [
      'Battery: 42 hours ANC on · Fast charge 10 min = 5 hrs',
      'Materials: Brushed stainless steel & matte composite',
      'Includes: Woven USB-C cable & linen travel case'
    ],
    variants: [
      { name: 'Dune Sand', hex: '#D5CBBF' },
      { name: 'Graphite Black', hex: '#232322' }
    ]
  },
  {
    id: 3,
    name: 'Terra Cordless Table Lamp',
    category: 'Lighting',
    price: 165,
    compareAt: 195,
    rating: 4.9,
    reviews: 214,
    badge: 'Sale',
    inStock: true,
    isNew: false,
    image: 'assets/images/prod-lamp.jpg',
    description:
      'Sculptural mushroom silhouette with three-stage touch dimming (2700K warm candlelight to 3200K reading glow). Rechargeable USB-C battery runs up to 48 hours.',
    specs: [
      'Dimensions: 180 mm Ø × 260 mm H',
      'Finish: Matte mineral terracotta & brushed brass',
      'Rating: IP44 splash-resistant for patio or bedside'
    ],
    variants: [
      { name: 'Terracotta / Brass', hex: '#C85A32' },
      { name: 'Chalk White / Brass', hex: '#EAE7E0' },
      { name: 'Espresso / Bronze', hex: '#3B322C' }
    ]
  },
  {
    id: 4,
    name: 'Tactile 65 Wireless Keyboard',
    category: 'Workspace',
    price: 210,
    compareAt: null,
    rating: 4.9,
    reviews: 176,
    badge: 'Bestseller',
    inStock: true,
    isNew: true,
    image: 'assets/images/prod-keyboard.jpg',
    description:
      'Gasket-mounted 65% CNC aluminum mechanical keyboard with custom silenced linear switches, PBT dye-sub keycaps, and multi-device Bluetooth switching.',
    specs: [
      'Layout: 68-key ANSI · Hot-swappable PCB',
      'Compatibility: macOS & Windows dual keycap set included',
      'Battery: 4000 mAh rechargeable (up to 6 weeks)'
    ],
    variants: [
      { name: 'Stone Gray / Terracotta', hex: '#8F8D88' },
      { name: 'Obsidian Black', hex: '#1F1F1E' }
    ]
  },
  {
    id: 5,
    name: 'Kanso Gooseneck Pour Kettle',
    category: 'Home & Living',
    price: 145,
    compareAt: null,
    rating: 4.8,
    reviews: 131,
    badge: null,
    inStock: true,
    isNew: false,
    image: 'assets/images/prod-kettle.jpg',
    description:
      'Counterbalanced precision pour spout with PID degree-by-degree temperature control and a sculpted solid walnut handle that stays cool to the touch.',
    specs: [
      'Capacity: 900 ml · 1200W rapid boil',
      'Temperature range: 40°C – 100°C with 60-min hold',
      'Materials: 304 surgical stainless steel & walnut'
    ],
    variants: [
      { name: 'Matte Black / Walnut', hex: '#1D1D1C' },
      { name: 'Warm Cream / Oak', hex: '#E5DFD3' }
    ]
  },
  {
    id: 6,
    name: 'Monolith Commuter Pack',
    category: 'Workspace',
    price: 190,
    compareAt: 225,
    rating: 4.7,
    reviews: 84,
    badge: 'Sale',
    inStock: true,
    isNew: false,
    image: 'assets/images/prod-backpack.jpg',
    description:
      'Weatherproof architectural daypack built from recycled matte ballistic weave with full-grain leather trim and a suspended 16" laptop vault.',
    specs: [
      'Volume: 20 Liters · Weight: 980 g',
      'Storage: Padded 16" laptop sleeve + hidden passport pocket',
      'Hardware: Anodized aluminum G-hooks & YKK AquaGuard zips'
    ],
    variants: [
      { name: 'Slate Olive', hex: '#4B5248' },
      { name: 'Carbon Black', hex: '#1F2020' }
    ]
  },
  {
    id: 7,
    name: 'Speckled Stoneware Mug Duo',
    category: 'Home & Living',
    price: 54,
    compareAt: null,
    rating: 4.9,
    reviews: 203,
    badge: 'New',
    inStock: true,
    isNew: true,
    image: 'assets/images/prod-mug.svg',
    description:
      'Wheel-thrown in small batches from iron-flecked clay and finished with a satin raw-earth glaze. Set of two generously proportioned 300 ml vessels.',
    specs: [
      'Capacity: 300 ml (10 oz) per mug · Set of 2',
      'Care: Dishwasher and microwave safe',
      'Origin: Hand-finished in Kyoto & Portland partner kilns'
    ],
    variants: [
      { name: 'Oatmeal Speckle', hex: '#DFD8CC' },
      { name: 'Basalt Clay', hex: '#484542' }
    ]
  },
  {
    id: 8,
    name: 'Forma Analog Desk Clock',
    category: 'Workspace',
    price: 88,
    compareAt: null,
    rating: 4.6,
    reviews: 67,
    badge: null,
    inStock: true,
    isNew: false,
    image: 'assets/images/prod-clock.svg',
    description:
      'Inspired by mid-century German industrial timepieces. Features a whisper-quiet sweeping quartz movement, matte aluminum housing, and luminous hour markers.',
    specs: [
      'Dimensions: 92 × 92 × 42 mm',
      'Movement: Silent non-ticking sweep quartz (1× AA included)',
      'Features: Integrated gentle crescendo alarm & touch snooze'
    ],
    variants: [
      { name: 'Matte Black / Signal Orange', hex: '#202020' },
      { name: 'Brushed Aluminum', hex: '#C6C7C4' }
    ]
  },
  {
    id: 9,
    name: 'Solis Mini Portable Speaker',
    category: 'Audio',
    price: 135,
    compareAt: null,
    rating: 4.7,
    reviews: 59,
    badge: 'Limited',
    inStock: false,
    isNew: false,
    image: 'assets/images/prod-speaker.jpg',
    description:
      'Compact travel edition of our flagship Solis architecture. IP67 dust and water resistance with 16-hour battery life and stereo pairing.',
    specs: [
      'Dimensions: 90 × 125 mm · Weight: 620 g',
      'Battery: 16 hours playback via USB-C',
      'Stereo Pair: Link two units wirelessly'
    ],
    variants: [
      { name: 'Charcoal / Walnut', hex: '#2D2C2A' },
      { name: 'Moss Gray', hex: '#7A7E75' }
    ]
  },
  {
    id: 10,
    name: 'Atelier Brass Nightlight',
    category: 'Lighting',
    price: 115,
    compareAt: null,
    rating: 4.8,
    reviews: 74,
    badge: 'New',
    inStock: true,
    isNew: true,
    image: 'assets/images/prod-lamp.jpg',
    description:
      'Low-glare ambient accent light designed for bookshelves, reading nooks, and studio consoles. Warm 2400K LED diffuser softens any corner.',
    specs: [
      'Dimensions: 135 mm Ø × 195 mm H',
      'Output: 220 lumens · CRI 95+ true-color LED',
      'Cordless: 36-hour runtime per charge'
    ],
    variants: [
      { name: 'Terracotta / Brass', hex: '#C85A32' },
      { name: 'Sandstone', hex: '#CFC5B4' }
    ]
  }
];

const PROMO_CODES = {
  WELCOME10: { rate: 0.10, label: 'WELCOME10 (10% off)' },
  ATELIER20: { rate: 0.20, label: 'ATELIER20 (20% off)' }
};

const FREE_SHIPPING_THRESHOLD = 150;
const SHIPPING_FEE = 12;

/* ==========================================================================
   2. Application State & Persistence
   ========================================================================== */
const STORAGE_KEYS = {
  CART: 'atelier_cart_v1',
  WISHLIST: 'atelier_wishlist_v1',
  USERS: 'atelier_users_v1',
  SESSION: 'atelier_session_v1',
  ORDERS: 'atelier_orders_v1',
  PROMO: 'atelier_promo_v1'
};

const state = {
  category: 'All',
  search: '',
  maxPrice: 400,
  inStockOnly: false,
  sort: 'featured',
  selectedVariants: {}, // productId -> variantIndex
  cart: loadJSON(STORAGE_KEYS.CART, []),
  wishlist: loadJSON(STORAGE_KEYS.WISHLIST, []),
  promoCode: loadJSON(STORAGE_KEYS.PROMO, null),
  users: loadJSON(STORAGE_KEYS.USERS, [
    {
      name: 'Alex Morgan',
      email: 'alex@atelier.design',
      passwordHash: simpleHash('Atelier2026!'),
      joinedAt: '2026-09-14'
    }
  ]),
  currentUser: loadJSON(STORAGE_KEYS.SESSION, null),
  orders: loadJSON(STORAGE_KEYS.ORDERS, [])
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return `h_${Math.abs(hash)}`;
}

function formatCurrency(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

/* ==========================================================================
   3. DOM References
   ========================================================================== */
const els = {
  announcementBar: document.getElementById('announcement-bar'),
  closeAnnouncement: document.getElementById('close-announcement'),
  headerSearchBtn: document.getElementById('header-search-btn'),
  headerSearchPanel: document.getElementById('header-search-panel'),
  headerSearchInput: document.getElementById('header-search-input'),
  closeHeaderSearch: document.getElementById('close-header-search'),
  headerWishlistBtn: document.getElementById('header-wishlist-btn'),
  wishlistCount: document.getElementById('wishlist-count'),
  authTriggerBtn: document.getElementById('auth-trigger-btn'),
  authTriggerLabel: document.getElementById('auth-trigger-label'),
  accountDropdown: document.getElementById('account-dropdown'),
  dropdownUserName: document.getElementById('dropdown-user-name'),
  dropdownUserEmail: document.getElementById('dropdown-user-email'),
  logoutBtn: document.getElementById('logout-btn'),
  openCartBtn: document.getElementById('open-cart-btn'),
  cartCount: document.getElementById('cart-count'),

  // Mobile Nav
  openMobileMenu: document.getElementById('open-mobile-menu'),
  closeMobileMenu: document.getElementById('close-mobile-menu'),
  mobileNavDrawer: document.getElementById('mobile-nav-drawer'),
  mobileNavBackdrop: document.getElementById('mobile-nav-backdrop'),
  mobileAuthBtn: document.getElementById('mobile-auth-btn'),

  // Catalog
  categoryPills: document.getElementById('category-pills'),
  catalogSearch: document.getElementById('catalog-search'),
  priceRange: document.getElementById('price-range'),
  priceRangeValue: document.getElementById('price-range-value'),
  inStockOnly: document.getElementById('in-stock-only'),
  sortSelect: document.getElementById('sort-select'),
  catalogResultCount: document.getElementById('catalog-result-count'),
  activeFilters: document.getElementById('active-filters'),
  activeFilterChips: document.getElementById('active-filter-chips'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  emptyResetBtn: document.getElementById('empty-reset-btn'),
  productGrid: document.getElementById('product-grid'),
  catalogEmpty: document.getElementById('catalog-empty'),

  // Cart Drawer
  cartBackdrop: document.getElementById('cart-backdrop'),
  cartDrawer: document.getElementById('cart-drawer'),
  closeCartBtn: document.getElementById('close-cart-btn'),
  cartDrawerSubtitle: document.getElementById('cart-drawer-subtitle'),
  shippingProgressText: document.getElementById('shipping-progress-text'),
  shippingProgressFill: document.getElementById('shipping-progress-fill'),
  cartItemsBody: document.getElementById('cart-items-body'),
  cartDrawerFooter: document.getElementById('cart-drawer-footer'),
  promoForm: document.getElementById('promo-form'),
  promoInput: document.getElementById('promo-input'),
  promoStatus: document.getElementById('promo-status'),
  cartSubtotal: document.getElementById('cart-subtotal'),
  cartDiscountRow: document.getElementById('cart-discount-row'),
  cartPromoLabel: document.getElementById('cart-promo-label'),
  cartDiscountAmount: document.getElementById('cart-discount-amount'),
  cartShipping: document.getElementById('cart-shipping'),
  cartTotal: document.getElementById('cart-total'),
  proceedCheckoutBtn: document.getElementById('proceed-checkout-btn'),

  // Quick View
  quickviewModal: document.getElementById('quickview-modal'),
  closeQuickview: document.getElementById('close-quickview'),
  quickviewContent: document.getElementById('quickview-content'),

  // Auth Modal
  authModal: document.getElementById('auth-modal'),
  closeAuthModal: document.getElementById('close-auth-modal'),
  loginForm: document.getElementById('login-form'),
  signupForm: document.getElementById('signup-form'),
  fillDemoUser: document.getElementById('fill-demo-user'),
  loginFormAlert: document.getElementById('login-form-alert'),
  signupFormAlert: document.getElementById('signup-form-alert'),
  signupPassword: document.getElementById('signup-password'),
  pwStrengthFill: document.getElementById('pw-strength-fill'),
  pwStrengthText: document.getElementById('pw-strength-text'),

  // Checkout Modal
  checkoutModal: document.getElementById('checkout-modal'),
  closeCheckoutModal: document.getElementById('close-checkout-modal'),
  checkoutFormView: document.getElementById('checkout-form-view'),
  checkoutSuccessView: document.getElementById('checkout-success-view'),
  checkoutForm: document.getElementById('checkout-form'),
  checkoutItemsList: document.getElementById('checkout-items-list'),
  checkoutTotals: document.getElementById('checkout-totals'),
  checkoutError: document.getElementById('checkout-error'),
  confirmedOrderMeta: document.getElementById('confirmed-order-meta'),
  confirmedOrderBox: document.getElementById('confirmed-order-box'),
  continueAfterOrder: document.getElementById('continue-after-order'),
  viewOrdersAfterOrder: document.getElementById('view-orders-after-order'),

  // Account Modal
  accountModal: document.getElementById('account-modal'),
  closeAccountModal: document.getElementById('close-account-modal'),
  panelProfile: document.getElementById('panel-profile'),
  panelWishlist: document.getElementById('panel-wishlist'),
  panelOrders: document.getElementById('panel-orders'),

  // Newsletter & Footer
  newsletterForm: document.getElementById('newsletter-form'),
  newsletterEmail: document.getElementById('newsletter-email'),
  newsletterFeedback: document.getElementById('newsletter-feedback'),
  toastContainer: document.getElementById('toast-container')
};

/* ==========================================================================
   4. Catalog Filtering, Sorting & Rendering
   ========================================================================== */
function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();

  let list = PRODUCTS.filter((p) => {
    if (state.category !== 'All' && p.category !== state.category) return false;
    if (p.price > state.maxPrice) return false;
    if (state.inStockOnly && !p.inStock) return false;
    if (q) {
      const hay = `${p.name} ${p.category} ${p.description} ${p.variants.map((v) => v.name).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  switch (state.sort) {
    case 'price-asc':
      list = [...list].sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      list = [...list].sort((a, b) => b.price - a.price);
      break;
    case 'rating-desc':
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      break;
    case 'newest':
      list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id);
      break;
    default:
      break;
  }

  return list;
}

function renderCatalog() {
  const filtered = getFilteredProducts();

  // Sync category pills
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    const active = btn.dataset.category === state.category;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  els.catalogResultCount.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'object' : 'objects'}`;
  renderActiveFilters();

  if (filtered.length === 0) {
    els.productGrid.innerHTML = '';
    els.catalogEmpty.hidden = false;
    return;
  }

  els.catalogEmpty.hidden = true;

  els.productGrid.innerHTML = filtered
    .map((product) => {
      const selectedIdx = state.selectedVariants[product.id] ?? 0;
      const isWishlisted = state.wishlist.includes(product.id);
      const badgeClass =
        !product.inStock ? 'soldout' : product.badge === 'Sale' ? 'sale' : '';
      const badgeLabel = !product.inStock ? 'Sold Out' : product.badge;

      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-media">
            ${badgeLabel ? `<div class="product-badges"><span class="badge ${badgeClass}">${badgeLabel}</span></div>` : ''}
            <button
              type="button"
              class="wishlist-card-btn ${isWishlisted ? 'active' : ''}"
              data-wishlist-toggle="${product.id}"
              aria-label="${isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            <button type="button" class="quickview-overlay-btn" data-quickview="${product.id}">
              Quick View
            </button>
          </div>

          <div class="product-body">
            <div class="product-meta-row">
              <span>${product.category}</span>
              <span class="product-rating">
                <span class="star" aria-hidden="true">★</span>
                ${product.rating.toFixed(1)} (${product.reviews})
              </span>
            </div>

            <h3 class="product-title">${product.name}</h3>

            <div class="product-swatches" role="group" aria-label="Select finish for ${product.name}">
              ${product.variants
                .map(
                  (v, idx) => `
                  <button
                    type="button"
                    class="swatch-dot ${idx === selectedIdx ? 'active' : ''}"
                    style="background-color: ${v.hex};"
                    title="${v.name}"
                    aria-label="${v.name}"
                    data-swatch-product="${product.id}"
                    data-swatch-index="${idx}"
                  ></button>`
                )
                .join('')}
            </div>

            <div class="product-footer">
              <div class="product-price-wrap">
                <span class="product-price">${formatCurrency(product.price)}</span>
                ${product.compareAt ? `<span class="product-compare-price">${formatCurrency(product.compareAt)}</span>` : ''}
              </div>
              <button
                type="button"
                class="add-to-cart-btn"
                data-add-cart="${product.id}"
                ${!product.inStock ? 'disabled' : ''}
              >
                ${product.inStock ? 'Add to Bag' : 'Waitlist'}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderActiveFilters() {
  const chips = [];
  if (state.category !== 'All') {
    chips.push({ label: `Category: ${state.category}`, key: 'category' });
  }
  if (state.search.trim()) {
    chips.push({ label: `Search: "${state.search.trim()}"`, key: 'search' });
  }
  if (state.maxPrice < 400) {
    chips.push({ label: `Max: $${state.maxPrice}`, key: 'price' });
  }
  if (state.inStockOnly) {
    chips.push({ label: 'In Stock Only', key: 'stock' });
  }

  if (chips.length === 0) {
    els.activeFilters.hidden = true;
    els.activeFilterChips.innerHTML = '';
    return;
  }

  els.activeFilters.hidden = false;
  els.activeFilterChips.innerHTML = chips
    .map(
      (c) => `
      <span class="filter-chip">
        ${escapeHTML(c.label)}
        <button type="button" data-remove-filter="${c.key}" aria-label="Remove ${escapeHTML(c.label)}">×</button>
      </span>`
    )
    .join('');
}

function resetAllFilters() {
  state.category = 'All';
  state.search = '';
  state.maxPrice = 400;
  state.inStockOnly = false;
  state.sort = 'featured';

  els.catalogSearch.value = '';
  els.headerSearchInput.value = '';
  els.priceRange.value = '400';
  els.priceRangeValue.textContent = '$400';
  els.inStockOnly.checked = false;
  els.sortSelect.value = 'featured';

  renderCatalog();
}

function setCategoryAndScroll(category) {
  state.category = category;
  renderCatalog();
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ==========================================================================
   5. Quick View Modal
   ========================================================================== */
function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const selectedIdx = state.selectedVariants[product.id] ?? 0;
  const activeVariant = product.variants[selectedIdx];
  const isWishlisted = state.wishlist.includes(product.id);

  els.quickviewContent.innerHTML = `
    <div class="qv-media">
      <img src="${product.image}" alt="${product.name}" />
    </div>
    <div class="qv-info">
      <span class="eyebrow">${product.category} · ★ ${product.rating.toFixed(1)} (${product.reviews} reviews)</span>
      <h2 id="qv-title">${product.name}</h2>
      <div class="qv-price-row">
        <span class="qv-price">${formatCurrency(product.price)}</span>
        ${product.compareAt ? `<span class="product-compare-price">${formatCurrency(product.compareAt)}</span>` : ''}
        <span class="badge ${product.inStock ? '' : 'soldout'}">${product.inStock ? 'In Stock — Ships in 48h' : 'Currently Out of Stock'}</span>
      </div>
      <p class="qv-desc">${product.description}</p>
      <ul class="qv-specs">
        ${product.specs.map((s) => `<li>${escapeHTML(s)}</li>`).join('')}
      </ul>

      <div>
        <span class="qv-option-label">Finish: <strong id="qv-variant-name">${activeVariant.name}</strong></span>
        <div class="product-swatches">
          ${product.variants
            .map(
              (v, idx) => `
              <button
                type="button"
                class="swatch-dot ${idx === selectedIdx ? 'active' : ''}"
                style="background-color: ${v.hex}; width: 22px; height: 22px;"
                aria-label="${v.name}"
                data-qv-swatch="${idx}"
              ></button>`
            )
            .join('')}
        </div>
      </div>

      <div class="qv-actions">
        <div class="qty-stepper" aria-label="Quantity selector">
          <button type="button" id="qv-qty-minus" aria-label="Decrease quantity">−</button>
          <span id="qv-qty-val">1</span>
          <button type="button" id="qv-qty-plus" aria-label="Increase quantity">+</button>
        </div>
        <button type="button" class="btn btn-primary" id="qv-add-btn" ${!product.inStock ? 'disabled' : ''}>
          ${product.inStock ? 'Add to Bag' : 'Out of Stock'}
        </button>
        <button type="button" class="btn btn-outline" id="qv-wish-btn">
          ${isWishlisted ? 'Saved in Wishlist ♥' : 'Save to Wishlist'}
        </button>
      </div>
    </div>
  `;

  let qvQty = 1;
  let qvVariantIdx = selectedIdx;

  els.quickviewContent.querySelectorAll('[data-qv-swatch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      qvVariantIdx = Number(btn.dataset.qvSwatch);
      state.selectedVariants[product.id] = qvVariantIdx;
      document.getElementById('qv-variant-name').textContent = product.variants[qvVariantIdx].name;
      els.quickviewContent.querySelectorAll('[data-qv-swatch]').forEach((b, i) => {
        b.classList.toggle('active', i === qvVariantIdx);
      });
      renderCatalog();
    });
  });

  document.getElementById('qv-qty-minus').addEventListener('click', () => {
    if (qvQty > 1) {
      qvQty -= 1;
      document.getElementById('qv-qty-val').textContent = String(qvQty);
    }
  });

  document.getElementById('qv-qty-plus').addEventListener('click', () => {
    if (qvQty < 10) {
      qvQty += 1;
      document.getElementById('qv-qty-val').textContent = String(qvQty);
    }
  });

  document.getElementById('qv-add-btn').addEventListener('click', () => {
    addToCart(product.id, qvVariantIdx, qvQty);
    closeModal(els.quickviewModal);
  });

  document.getElementById('qv-wish-btn').addEventListener('click', (e) => {
    toggleWishlist(product.id);
    const saved = state.wishlist.includes(product.id);
    e.currentTarget.textContent = saved ? 'Saved in Wishlist ♥' : 'Save to Wishlist';
  });

  openModal(els.quickviewModal);
}

/* ==========================================================================
   6. Shopping Cart & Checkout Logic
   ========================================================================== */
function getCartMetrics() {
  const itemCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  const promo = state.promoCode ? PROMO_CODES[state.promoCode] : null;
  const discount = promo ? subtotal * promo.rate : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = afterDiscount + shipping;

  return { itemCount, subtotal, promo, discount, afterDiscount, shipping, total };
}

function addToCart(productId, variantIdx = null, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product || !product.inStock) return;

  const vIdx = variantIdx ?? (state.selectedVariants[productId] ?? 0);
  const variantName = product.variants[vIdx]?.name || product.variants[0].name;

  const existing = state.cart.find(
    (item) => item.productId === productId && item.variantName === variantName
  );

  if (existing) {
    existing.qty = Math.min(20, existing.qty + qty);
  } else {
    state.cart.push({ productId, variantName, qty });
  }

  saveJSON(STORAGE_KEYS.CART, state.cart);
  renderCart();

  // Subtle bump animation on bag badge
  els.openCartBtn.classList.add('bump');
  setTimeout(() => els.openCartBtn.classList.remove('bump'), 250);

  showToast(`Added ${product.name} (${variantName}) to your bag`, 'success');
}

function updateCartQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveJSON(STORAGE_KEYS.CART, state.cart);
  renderCart();
}

function removeCartItem(index) {
  state.cart.splice(index, 1);
  saveJSON(STORAGE_KEYS.CART, state.cart);
  renderCart();
}

function renderCart() {
  const { itemCount, subtotal, promo, discount, afterDiscount, shipping, total } = getCartMetrics();

  els.cartCount.textContent = String(itemCount);
  els.cartDrawerSubtitle.textContent = `${itemCount} ${itemCount === 1 ? 'item' : 'items'}`;

  // Shipping progress bar
  const progress = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);
  els.shippingProgressFill.style.width = `${progress}%`;

  if (afterDiscount >= FREE_SHIPPING_THRESHOLD) {
    els.shippingProgressText.innerHTML = 'You have unlocked <strong>complimentary express shipping</strong>!';
  } else {
    const remaining = FREE_SHIPPING_THRESHOLD - afterDiscount;
    els.shippingProgressText.innerHTML = `Add <strong>${formatCurrency(remaining)}</strong> more for complimentary express shipping`;
  }

  if (state.cart.length === 0) {
    els.cartDrawerFooter.hidden = true;
    els.cartItemsBody.innerHTML = `
      <div class="cart-empty-state">
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" style="margin:0 auto;color:var(--ink-muted)">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
        <h3>Your bag is empty</h3>
        <p>Explore our studio collection to find objects built for everyday calm.</p>
        <button type="button" class="btn btn-primary" id="empty-cart-browse">Browse Collection</button>
      </div>
    `;
    document.getElementById('empty-cart-browse')?.addEventListener('click', () => {
      closeCart();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
    return;
  }

  els.cartDrawerFooter.hidden = false;

  els.cartItemsBody.innerHTML = state.cart
    .map((item, idx) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return '';
      return `
        <div class="cart-item">
          <img class="cart-item-img" src="${product.image}" alt="${product.name}" />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <h4 class="cart-item-title">${product.name}</h4>
              <button type="button" class="cart-item-remove" data-cart-remove="${idx}" aria-label="Remove ${product.name}">Remove</button>
            </div>
            <span class="cart-item-variant">Finish: ${escapeHTML(item.variantName)}</span>
            <div class="cart-item-bottom">
              <div class="qty-stepper">
                <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity">−</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity">+</button>
              </div>
              <span class="cart-item-price">${formatCurrency(product.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  els.cartSubtotal.textContent = formatCurrency(subtotal);

  if (promo) {
    els.cartDiscountRow.hidden = false;
    els.cartPromoLabel.textContent = state.promoCode;
    els.cartDiscountAmount.textContent = `-${formatCurrency(discount)}`;
    els.promoStatus.textContent = `Applied: ${promo.label}`;
    els.promoStatus.classList.remove('error');
  } else {
    els.cartDiscountRow.hidden = true;
    els.promoStatus.textContent = '';
  }

  els.cartShipping.textContent = shipping === 0 ? 'FREE' : formatCurrency(shipping);
  els.cartTotal.textContent = formatCurrency(total);
}

function openCart() {
  els.cartBackdrop.hidden = false;
  els.cartDrawer.classList.add('open');
  els.cartDrawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
}

function closeCart() {
  els.cartDrawer.classList.remove('open');
  els.cartDrawer.setAttribute('aria-hidden', 'true');
  els.cartBackdrop.hidden = true;
  document.body.classList.remove('no-scroll');
}

function openCheckout() {
  if (state.cart.length === 0) return;
  closeCart();

  els.checkoutFormView.hidden = false;
  els.checkoutSuccessView.hidden = true;
  els.checkoutError.hidden = true;

  if (state.currentUser) {
    document.getElementById('chk-name').value = state.currentUser.name;
    document.getElementById('chk-email').value = state.currentUser.email;
  }

  const { subtotal, discount, shipping, total } = getCartMetrics();

  els.checkoutItemsList.innerHTML = state.cart
    .map((item) => {
      const p = PRODUCTS.find((prod) => prod.id === item.productId);
      if (!p) return '';
      return `
        <div class="chk-item-row">
          <span>${p.name} (${escapeHTML(item.variantName)}) × ${item.qty}</span>
          <strong>${formatCurrency(p.price * item.qty)}</strong>
        </div>
      `;
    })
    .join('');

  els.checkoutTotals.innerHTML = `
    <div class="total-row"><span>Subtotal</span><span>${formatCurrency(subtotal)}</span></div>
    ${discount > 0 ? `<div class="total-row discount-row"><span>Promo (${state.promoCode})</span><span>-${formatCurrency(discount)}</span></div>` : ''}
    <div class="total-row"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : formatCurrency(shipping)}</span></div>
    <div class="total-row grand-total"><span>Total</span><span>${formatCurrency(total)}</span></div>
  `;

  openModal(els.checkoutModal);
}

/* ==========================================================================
   7. Wishlist & Authentication (Login / Signup)
   ========================================================================== */
function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  const product = PRODUCTS.find((p) => p.id === productId);

  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast(`Removed ${product?.name || 'item'} from wishlist`);
  } else {
    state.wishlist.push(productId);
    showToast(`Saved ${product?.name || 'item'} to wishlist`, 'success');
  }

  saveJSON(STORAGE_KEYS.WISHLIST, state.wishlist);
  updateWishlistBadge();
  renderCatalog();
}

function updateWishlistBadge() {
  const count = state.wishlist.length;
  els.wishlistCount.textContent = String(count);
  els.wishlistCount.hidden = count === 0;
}

function updateAuthUI() {
  if (state.currentUser) {
    const firstName = state.currentUser.name.split(' ')[0];
    els.authTriggerLabel.textContent = firstName;
    els.authTriggerBtn.classList.add('logged-in');
    els.dropdownUserName.textContent = state.currentUser.name;
    els.dropdownUserEmail.textContent = state.currentUser.email;
    els.mobileAuthBtn.textContent = `Account (${firstName})`;
  } else {
    els.authTriggerLabel.textContent = 'Sign In';
    els.authTriggerBtn.classList.remove('logged-in');
    els.accountDropdown.hidden = true;
    els.mobileAuthBtn.textContent = 'Sign In / Create Account';
  }
}

function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach((btn) => {
    const isActive = btn.dataset.authTab === tab;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
  els.loginForm.hidden = tab !== 'login';
  els.signupForm.hidden = tab !== 'signup';
  clearAuthErrors();
}

function clearAuthErrors() {
  document.querySelectorAll('.field-error').forEach((el) => {
    el.textContent = '';
  });
  document.querySelectorAll('.auth-form input').forEach((input) => {
    input.classList.remove('invalid');
  });
  els.loginFormAlert.hidden = true;
  els.signupFormAlert.hidden = true;
}

function evaluatePasswordStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw)) score += 1;
  if (/[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;

  const levels = [
    { width: '0%', color: 'transparent', text: 'Password strength' },
    { width: '25%', color: 'var(--danger)', text: 'Weak' },
    { width: '50%', color: 'var(--warning)', text: 'Fair' },
    { width: '75%', color: '#2F855A', text: 'Good' },
    { width: '100%', color: 'var(--success)', text: 'Strong' }
  ];
  return levels[score];
}

function openAccountModal(initialPanel = 'profile') {
  renderAccountPanels();
  switchAccountPanel(initialPanel);
  els.accountDropdown.hidden = true;
  openModal(els.accountModal);
}

function switchAccountPanel(panelName) {
  document.querySelectorAll('.account-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.accountPanel === panelName);
  });
  els.panelProfile.hidden = panelName !== 'profile';
  els.panelWishlist.hidden = panelName !== 'wishlist';
  els.panelOrders.hidden = panelName !== 'orders';
}

function renderAccountPanels() {
  // Profile Panel
  if (state.currentUser) {
    els.panelProfile.innerHTML = `
      <div class="profile-box">
        <div><strong>Full Name:</strong> ${escapeHTML(state.currentUser.name)}</div>
        <div><strong>Email:</strong> ${escapeHTML(state.currentUser.email)}</div>
        <div><strong>Member Since:</strong> ${escapeHTML(state.currentUser.joinedAt || '2026')}</div>
        <div style="margin-top: 8px;">
          <button type="button" class="btn btn-outline btn-sm" id="modal-logout-btn">Log Out</button>
        </div>
      </div>
    `;
    document.getElementById('modal-logout-btn')?.addEventListener('click', () => {
      logoutUser();
      closeModal(els.accountModal);
    });
  } else {
    els.panelProfile.innerHTML = `
      <div class="profile-box">
        <p style="margin:0;color:var(--ink-secondary)">You are browsing as a guest. Sign in or create a free account to sync your profile and order history.</p>
        <div>
          <button type="button" class="btn btn-primary btn-sm" id="panel-signin-cta">Sign In / Sign Up</button>
        </div>
      </div>
    `;
    document.getElementById('panel-signin-cta')?.addEventListener('click', () => {
      closeModal(els.accountModal);
      openModal(els.authModal);
    });
  }

  // Wishlist Panel
  const wishProducts = PRODUCTS.filter((p) => state.wishlist.includes(p.id));
  if (wishProducts.length === 0) {
    els.panelWishlist.innerHTML = `<p style="color:var(--ink-muted)">No items saved to your wishlist yet. Tap the heart icon on any object to save it here.</p>`;
  } else {
    els.panelWishlist.innerHTML = `
      <div class="wishlist-grid">
        ${wishProducts
          .map(
            (p) => `
          <div class="wishlist-row">
            <img src="${p.image}" alt="${p.name}" />
            <div class="wishlist-row-info">
              <strong>${p.name}</strong>
              <span style="color:var(--ink-muted);font-size:0.875rem">${formatCurrency(p.price)}</span>
            </div>
            <div class="wishlist-row-actions">
              <button type="button" class="btn btn-primary btn-sm" data-wish-add="${p.id}" ${!p.inStock ? 'disabled' : ''}>Add to Bag</button>
              <button type="button" class="btn btn-outline btn-sm" data-wish-remove="${p.id}">Remove</button>
            </div>
          </div>`
          )
          .join('')}
      </div>
    `;

    els.panelWishlist.querySelectorAll('[data-wish-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToCart(Number(btn.dataset.wishAdd));
      });
    });
    els.panelWishlist.querySelectorAll('[data-wish-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleWishlist(Number(btn.dataset.wishRemove));
        renderAccountPanels();
      });
    });
  }

  // Orders Panel
  if (state.orders.length === 0) {
    els.panelOrders.innerHTML = `<p style="color:var(--ink-muted)">You have not placed any orders yet.</p>`;
  } else {
    els.panelOrders.innerHTML = `
      <div class="orders-list">
        ${state.orders
          .map(
            (o) => `
          <div class="order-card">
            <div class="order-card-head">
              <span>Order #${escapeHTML(o.id)}</span>
              <span>${formatCurrency(o.total)}</span>
            </div>
            <div class="order-card-meta">
              ${escapeHTML(o.date)} · ${o.items.length} ${o.items.length === 1 ? 'item' : 'items'} · Shipped to ${escapeHTML(o.city)}
            </div>
          </div>`
          )
          .join('')}
      </div>
    `;
  }
}

function logoutUser() {
  state.currentUser = null;
  saveJSON(STORAGE_KEYS.SESSION, null);
  updateAuthUI();
  showToast('You have been logged out');
}

/* ==========================================================================
   8. Modals, Mobile Drawer & Utilities
   ========================================================================== */
function openModal(modalEl) {
  modalEl.hidden = false;
  document.body.classList.add('no-scroll');
}

function closeModal(modalEl) {
  modalEl.hidden = true;
  document.body.classList.remove('no-scroll');
}

function openMobileMenu() {
  els.mobileNavBackdrop.hidden = false;
  els.mobileNavDrawer.classList.add('open');
  els.mobileNavDrawer.setAttribute('aria-hidden', 'false');
  els.openMobileMenu.setAttribute('aria-expanded', 'true');
  document.body.classList.add('no-scroll');
}

function closeMobileMenu() {
  els.mobileNavDrawer.classList.remove('open');
  els.mobileNavDrawer.setAttribute('aria-hidden', 'true');
  els.openMobileMenu.setAttribute('aria-expanded', 'false');
  els.mobileNavBackdrop.hidden = true;
  document.body.classList.remove('no-scroll');
}
window.closeMobileMenu = closeMobileMenu;

function showToast(message, type = 'default') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  els.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(6px)';
    toast.style.transition = 'opacity 200ms ease, transform 200ms ease';
    setTimeout(() => toast.remove(), 220);
  }, 2800);
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ==========================================================================
   9. Event Bindings
   ========================================================================== */
function bindEvents() {
  // Announcement dismiss
  els.closeAnnouncement.addEventListener('click', () => {
    els.announcementBar.hidden = true;
  });

  // Header search toggle
  els.headerSearchBtn.addEventListener('click', () => {
    els.headerSearchPanel.hidden = !els.headerSearchPanel.hidden;
    if (!els.headerSearchPanel.hidden) {
      els.headerSearchInput.focus();
    }
  });

  els.closeHeaderSearch.addEventListener('click', () => {
    els.headerSearchPanel.hidden = true;
  });

  els.headerSearchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    els.catalogSearch.value = state.search;
    renderCatalog();
  });

  els.headerSearchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      els.headerSearchPanel.hidden = true;
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Mobile Menu
  els.openMobileMenu.addEventListener('click', openMobileMenu);
  els.closeMobileMenu.addEventListener('click', closeMobileMenu);
  els.mobileNavBackdrop.addEventListener('click', closeMobileMenu);

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.querySelectorAll('[data-filter-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeMobileMenu();
      setCategoryAndScroll(btn.dataset.filterCategory);
    });
  });

  document.querySelectorAll('[data-footer-cat]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      setCategoryAndScroll(link.dataset.footerCat);
    });
  });

  document.getElementById('view-all-collections').addEventListener('click', () => {
    state.category = 'All';
    renderCatalog();
  });

  // Catalog Filters
  els.categoryPills.addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (!pill) return;
    state.category = pill.dataset.category;
    renderCatalog();
  });

  els.catalogSearch.addEventListener('input', (e) => {
    state.search = e.target.value;
    els.headerSearchInput.value = state.search;
    renderCatalog();
  });

  els.priceRange.addEventListener('input', (e) => {
    state.maxPrice = Number(e.target.value);
    els.priceRangeValue.textContent = `$${state.maxPrice}`;
    renderCatalog();
  });

  els.inStockOnly.addEventListener('change', (e) => {
    state.inStockOnly = e.target.checked;
    renderCatalog();
  });

  els.sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  els.activeFilterChips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove-filter]');
    if (!btn) return;
    const key = btn.dataset.removeFilter;
    if (key === 'category') state.category = 'All';
    if (key === 'search') {
      state.search = '';
      els.catalogSearch.value = '';
      els.headerSearchInput.value = '';
    }
    if (key === 'price') {
      state.maxPrice = 400;
      els.priceRange.value = '400';
      els.priceRangeValue.textContent = '$400';
    }
    if (key === 'stock') {
      state.inStockOnly = false;
      els.inStockOnly.checked = false;
    }
    renderCatalog();
  });

  els.resetFiltersBtn.addEventListener('click', resetAllFilters);
  els.emptyResetBtn.addEventListener('click', resetAllFilters);

  // Product Grid Delegation (Swatches, Wishlist, Quick View, Add to Bag)
  els.productGrid.addEventListener('click', (e) => {
    const swatch = e.target.closest('[data-swatch-product]');
    if (swatch) {
      const pid = Number(swatch.dataset.swatchProduct);
      const idx = Number(swatch.dataset.swatchIndex);
      state.selectedVariants[pid] = idx;
      renderCatalog();
      return;
    }

    const wishBtn = e.target.closest('[data-wishlist-toggle]');
    if (wishBtn) {
      toggleWishlist(Number(wishBtn.dataset.wishlistToggle));
      return;
    }

    const qvBtn = e.target.closest('[data-quickview]');
    if (qvBtn) {
      openQuickView(Number(qvBtn.dataset.quickview));
      return;
    }

    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      addToCart(Number(addBtn.dataset.addCart));
    }
  });

  // Hero floating quickview
  document.querySelector('.hero-floating-card')?.addEventListener('click', (e) => {
    openQuickView(Number(e.currentTarget.dataset.quickview));
  });

  // Cart Drawer
  els.openCartBtn.addEventListener('click', openCart);
  els.closeCartBtn.addEventListener('click', closeCart);
  els.cartBackdrop.addEventListener('click', closeCart);

  els.cartItemsBody.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-cart-inc]');
    if (inc) return updateCartQty(Number(inc.dataset.cartInc), 1);

    const dec = e.target.closest('[data-cart-dec]');
    if (dec) return updateCartQty(Number(dec.dataset.cartDec), -1);

    const rem = e.target.closest('[data-cart-remove]');
    if (rem) return removeCartItem(Number(rem.dataset.cartRemove));
  });

  els.promoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = els.promoInput.value.trim().toUpperCase();
    if (!code) return;

    if (PROMO_CODES[code]) {
      state.promoCode = code;
      saveJSON(STORAGE_KEYS.PROMO, code);
      renderCart();
      showToast(`Promo code ${code} applied!`, 'success');
    } else {
      els.promoStatus.textContent = 'Invalid code. Try WELCOME10 or ATELIER20.';
      els.promoStatus.classList.add('error');
    }
  });

  els.proceedCheckoutBtn.addEventListener('click', openCheckout);

  // Quick View Close
  els.closeQuickview.addEventListener('click', () => closeModal(els.quickviewModal));

  // Header Wishlist & Account Menu
  els.headerWishlistBtn.addEventListener('click', () => openAccountModal('wishlist'));

  els.authTriggerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (state.currentUser) {
      els.accountDropdown.hidden = !els.accountDropdown.hidden;
    } else {
      switchAuthTab('login');
      openModal(els.authModal);
    }
  });

  document.addEventListener('click', (e) => {
    if (!els.accountDropdown.hidden && !e.target.closest('#account-menu-wrap')) {
      els.accountDropdown.hidden = true;
    }
  });

  document.querySelectorAll('[data-account-tab]').forEach((btn) => {
    btn.addEventListener('click', () => openAccountModal(btn.dataset.accountTab));
  });

  els.logoutBtn.addEventListener('click', logoutUser);

  els.mobileAuthBtn.addEventListener('click', () => {
    closeMobileMenu();
    if (state.currentUser) {
      openAccountModal('profile');
    } else {
      switchAuthTab('login');
      openModal(els.authModal);
    }
  });

  document.getElementById('footer-account-link').addEventListener('click', (e) => {
    e.preventDefault();
    if (state.currentUser) {
      openAccountModal('profile');
    } else {
      switchAuthTab('login');
      openModal(els.authModal);
    }
  });

  document.getElementById('footer-cart-link').addEventListener('click', (e) => {
    e.preventDefault();
    openCart();
  });

  // Auth Modal
  els.closeAuthModal.addEventListener('click', () => closeModal(els.authModal));

  document.querySelectorAll('.auth-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchAuthTab(tab.dataset.authTab));
  });

  document.querySelectorAll('[data-toggle-pw]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.togglePw);
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      btn.textContent = isPassword ? 'Hide' : 'Show';
    });
  });

  els.fillDemoUser.addEventListener('click', () => {
    document.getElementById('login-email').value = 'alex@atelier.design';
    document.getElementById('login-password').value = 'Atelier2026!';
    clearAuthErrors();
  });

  els.signupPassword.addEventListener('input', (e) => {
    const res = evaluatePasswordStrength(e.target.value);
    els.pwStrengthFill.style.width = res.width;
    els.pwStrengthFill.style.backgroundColor = res.color;
    els.pwStrengthText.textContent = res.text;
  });

  // Login Submit
  els.loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearAuthErrors();

    const emailInput = document.getElementById('login-email');
    const pwInput = document.getElementById('login-password');
    const email = emailInput.value.trim().toLowerCase();
    const password = pwInput.value;

    let valid = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailInput.classList.add('invalid');
      document.getElementById('login-email-error').textContent = 'Please enter a valid email address.';
      valid = false;
    }
    if (!password) {
      pwInput.classList.add('invalid');
      document.getElementById('login-password-error').textContent = 'Please enter your password.';
      valid = false;
    }
    if (!valid) return;

    const user = state.users.find(
      (u) => u.email.toLowerCase() === email && u.passwordHash === simpleHash(password)
    );

    if (!user) {
      els.loginFormAlert.textContent = 'Incorrect email or password. Try the demo account button above.';
      els.loginFormAlert.hidden = false;
      return;
    }

    state.currentUser = { name: user.name, email: user.email, joinedAt: user.joinedAt };
    saveJSON(STORAGE_KEYS.SESSION, state.currentUser);
    updateAuthUI();
    closeModal(els.authModal);
    showToast(`Welcome back, ${user.name.split(' ')[0]}!`, 'success');
  });

  // Signup Submit
  els.signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearAuthErrors();

    const nameInput = document.getElementById('signup-name');
    const emailInput = document.getElementById('signup-email');
    const pwInput = document.getElementById('signup-password');
    const confirmInput = document.getElementById('signup-confirm');
    const termsInput = document.getElementById('signup-terms');

    const name = nameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const password = pwInput.value;
    const confirm = confirmInput.value;

    let valid = true;
    if (name.length < 2) {
      nameInput.classList.add('invalid');
      document.getElementById('signup-name-error').textContent = 'Please enter your full name.';
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailInput.classList.add('invalid');
      document.getElementById('signup-email-error').textContent = 'Please enter a valid email address.';
      valid = false;
    }
    if (password.length < 8) {
      pwInput.classList.add('invalid');
      document.getElementById('signup-password-error').textContent = 'Password must be at least 8 characters.';
      valid = false;
    }
    if (password !== confirm) {
      confirmInput.classList.add('invalid');
      document.getElementById('signup-confirm-error').textContent = 'Passwords do not match.';
      valid = false;
    }
    if (!termsInput.checked) {
      document.getElementById('signup-terms-error').textContent = 'Please accept the terms to continue.';
      valid = false;
    }
    if (!valid) return;

    if (state.users.some((u) => u.email.toLowerCase() === email)) {
      els.signupFormAlert.textContent = 'An account with this email already exists. Please log in.';
      els.signupFormAlert.hidden = false;
      return;
    }

    const newUser = {
      name,
      email,
      passwordHash: simpleHash(password),
      joinedAt: new Date().toISOString().slice(0, 10)
    };
    state.users.push(newUser);
    saveJSON(STORAGE_KEYS.USERS, state.users);

    state.currentUser = { name: newUser.name, email: newUser.email, joinedAt: newUser.joinedAt };
    saveJSON(STORAGE_KEYS.SESSION, state.currentUser);
    updateAuthUI();
    closeModal(els.authModal);
    showToast(`Account created! Welcome to ATELIER, ${name.split(' ')[0]}.`, 'success');
  });

  // Checkout Modal
  els.closeCheckoutModal.addEventListener('click', () => closeModal(els.checkoutModal));

  // Format card number spacing
  document.getElementById('chk-card').addEventListener('input', (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
    e.target.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  });

  document.getElementById('chk-exp').addEventListener('input', (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
    e.target.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  });

  els.checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    els.checkoutError.hidden = true;

    const name = document.getElementById('chk-name').value.trim();
    const email = document.getElementById('chk-email').value.trim();
    const address = document.getElementById('chk-address').value.trim();
    const city = document.getElementById('chk-city').value.trim();
    const zip = document.getElementById('chk-zip').value.trim();
    const card = document.getElementById('chk-card').value.replace(/\s/g, '');
    const exp = document.getElementById('chk-exp').value.trim();
    const cvc = document.getElementById('chk-cvc').value.trim();

    if (!name || !email.includes('@') || !address || !city || !zip || card.length < 12 || exp.length < 4 || cvc.length < 3) {
      els.checkoutError.textContent = 'Please complete all shipping and demo payment fields.';
      els.checkoutError.hidden = false;
      return;
    }

    const { total } = getCartMetrics();
    const orderId = `ATL-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      id: orderId,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      customer: name,
      city,
      total,
      items: [...state.cart]
    };

    state.orders.unshift(newOrder);
    saveJSON(STORAGE_KEYS.ORDERS, state.orders);

    state.cart = [];
    state.promoCode = null;
    saveJSON(STORAGE_KEYS.CART, state.cart);
    saveJSON(STORAGE_KEYS.PROMO, null);
    renderCart();

    els.checkoutFormView.hidden = true;
    els.checkoutSuccessView.hidden = false;
    els.confirmedOrderMeta.textContent = `Order #${orderId} is confirmed for ${name}.`;
    els.confirmedOrderBox.innerHTML = `
      <div><strong>Order ID:</strong> #${orderId}</div>
      <div><strong>Destination:</strong> ${escapeHTML(address)}, ${escapeHTML(city)} ${escapeHTML(zip)}</div>
      <div><strong>Total Paid (Demo):</strong> ${formatCurrency(total)}</div>
    `;
  });

  els.continueAfterOrder.addEventListener('click', () => {
    closeModal(els.checkoutModal);
  });

  els.viewOrdersAfterOrder.addEventListener('click', () => {
    closeModal(els.checkoutModal);
    openAccountModal('orders');
  });

  // Account Modal
  els.closeAccountModal.addEventListener('click', () => closeModal(els.accountModal));
  document.querySelectorAll('.account-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchAccountPanel(tab.dataset.accountPanel));
  });

  // Backdrop clicks & Escape key for modals
  [els.quickviewModal, els.authModal, els.checkoutModal, els.accountModal].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeMobileMenu();
      [els.quickviewModal, els.authModal, els.checkoutModal, els.accountModal].forEach((m) => {
        if (!m.hidden) closeModal(m);
      });
    }
  });

  // Newsletter form
  els.newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = els.newsletterEmail.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      els.newsletterFeedback.textContent = 'Please enter a valid email address.';
      return;
    }
    els.newsletterFeedback.textContent = 'Welcome to the dispatch — use code WELCOME10 at checkout.';
    els.newsletterEmail.value = '';
    showToast('Subscribed to ATELIER Studio Dispatch!', 'success');
  });
}

/* ==========================================================================
   10. Initialize
   ========================================================================== */
function init() {
  bindEvents();
  updateAuthUI();
  updateWishlistBadge();
  renderCatalog();
  renderCart();
}

document.addEventListener('DOMContentLoaded', init);
