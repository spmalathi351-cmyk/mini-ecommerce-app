/**
 * ShopEase — Mini E-Commerce Web Application
 * Vanilla JavaScript storefront with dynamic catalog, filtering/sorting,
 * slide-over cart, INR pricing, SAVE10 demo coupon, checkout preview modal,
 * contact form validation, and safe localStorage persistence.
 */

"use strict";

/* ==========================================================================
   1. Product Catalog Data (12 Realistic Products)
   ========================================================================== */

const products = [
  {
    id: "p1",
    name: "AeroPulse Wireless ANC Headphones",
    category: "Electronics",
    price: 2499,
    originalPrice: 3999,
    image: "assets/images/product-headphones.jpg",
    description: "Active noise-cancelling over-ear headphones with 40-hour battery life and rich studio sound.",
    rating: 4.8,
    badge: "Bestseller"
  },
  {
    id: "p2",
    name: "ChronoFit Smart Fitness Watch",
    category: "Electronics",
    price: 1899,
    originalPrice: 2999,
    image: "assets/images/product-smartwatch.jpg",
    description: "AMOLED display smartwatch with continuous heart-rate tracking, sleep insights, and water resistance.",
    rating: 4.6,
    badge: "Top Pick"
  },
  {
    id: "p3",
    name: "VoltFast Braided USB-C Cable (2m)",
    category: "Electronics",
    price: 349,
    originalPrice: 599,
    image: "assets/images/VoltFast USB-C Cable (2m).jpg",
    description: "Heavy-duty 100W fast-charging braided nylon cable with reinforced aluminum connectors.",
    rating: 4.5,
    badge: "Value Pick"
  },
  {
    id: "p4",
    name: "UrbanWeave Classic Denim Jacket",
    category: "Fashion",
    price: 1799,
    originalPrice: 2799,
    image: "assets/images/product-jacket.svg",
    description: "Tailored dark-indigo cotton twill denim jacket built for breathable all-season layering.",
    rating: 4.7,
    badge: "Trending"
  },
  {
    id: "p5",
    name: "CloudStep Everyday Running Sneakers",
    category: "Fashion",
    price: 2199,
    originalPrice: 3499,
    image: "assets/images/product-sneakers.jpg",
    description: "Lightweight cushioned knit sneakers engineered for daily comfort, walking, and light runs.",
    rating: 4.9,
    badge: "Top Rated"
  },
  {
    id: "p6",
    name: "PureCotton Essential Crewneck Tee",
    category: "Fashion",
    price: 449,
    originalPrice: 799,
    image: "assets/images/T-shirt.jpg",
    description: "Soft 100% combed organic cotton t-shirt with a relaxed modern fit and pre-shrunk finish.",
    rating: 4.4,
    badge: "Essential"
  },
  {
    id: "p7",
    name: "NomadSlim Genuine Leather Wallet",
    category: "Accessories",
    price: 899,
    originalPrice: 1499,
    image: "assets/images/product-wallet.jpg",
    description: "Handcrafted full-grain leather bifold wallet with RFID protection and 8 quick-access slots.",
    rating: 4.6,
    badge: "Popular"
  },
  {
    id: "p8",
    name: "SunShade Polarized Aviator Sunglasses",
    category: "Accessories",
    price: 1199,
    originalPrice: 1999,
    image: "assets/images/product-sunglasses.jpg",
    description: "Lightweight matte-gold frames paired with UV400 polarized lenses for crisp outdoor clarity.",
    rating: 4.5,
    badge: "New Arrival"
  },
  {
    id: "p9",
    name: "MetroPack Minimalist Laptop Backpack",
    category: "Accessories",
    price: 1599,
    originalPrice: 2499,
    image: "assets/images/bagpack.jpg",
    description: "Water-resistant commuter backpack with padded 16-inch laptop sleeve and hidden travel pocket.",
    rating: 4.8,
    badge: "Bestseller"
  },
  {
    id: "p10",
    name: "NordicGlow Minimalist Desk Lamp",
    category: "Home & Living",
    price: 1299,
    originalPrice: 1999,
    image: "assets/images/desk lamp.jpg",
    description: "Scandinavian matte-navy and oak desk lamp with three warm dimming levels for cozy workspaces.",
    rating: 4.7,
    badge: "Editor Choice"
  },
  {
    id: "p11",
    name: "ArtisanBrew Matte Ceramic Mug Set",
    category: "Home & Living",
    price: 479,
    originalPrice: 799,
    image: "assets/images/new-cup.jpg",
    description: "Set of two stoneware coffee mugs featuring a satin matte glaze and comfortable ergonomic handle.",
    rating: 4.6,
    badge: "Value Pick"
  },
  {
    id: "p12",
    name: "ZenMist Ultrasonic Aroma Diffuser",
    category: "Home & Living",
    price: 999,
    originalPrice: 1699,
    image: "assets/images/product-diffuser.jpg",
    description: "Whisper-quiet ceramic essential oil diffuser with warm ambient glow and auto shut-off timer.",
    rating: 4.5,
    badge: "Popular"
  }
];

/* ==========================================================================
   2. Constants & Application State
   ========================================================================== */

const STORAGE_CART_KEY = "shopease_cart_v1";
const STORAGE_COUPON_KEY = "shopease_coupon_v1";
const FALLBACK_IMAGE = "assets/images/fallback-product.svg";
const FREE_DELIVERY_THRESHOLD = 500;
const STANDARD_DELIVERY_FEE = 40;
const VALID_COUPON_CODE = "SAVE10";
const COUPON_DISCOUNT_RATE = 0.1;

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR"
});

let cart = [];
let appliedCoupon = null;
let activeCategory = "All";
let searchQuery = "";
let sortOption = "featured";

/* ==========================================================================
   3. DOM References
   ========================================================================== */

const dom = {
  productGrid: document.getElementById("product-grid"),
  emptyProducts: document.getElementById("empty-products"),
  resultsSummary: document.getElementById("results-summary"),
  searchInput: document.getElementById("product-search"),
  categoryPillsContainer: document.getElementById("category-filter-pills"),
  categoryCardsContainer: document.getElementById("category-cards"),
  sortSelect: document.getElementById("sort-select"),
  clearFiltersBtn: document.getElementById("clear-filters-btn"),
  emptyResetBtn: document.getElementById("empty-reset-btn"),
  navSearchBtn: document.getElementById("nav-search-btn"),

  mobileMenuBtn: document.getElementById("mobile-menu-btn"),
  mobileNav: document.getElementById("mobile-nav"),

  openCartBtn: document.getElementById("open-cart-btn"),
  closeCartBtn: document.getElementById("close-cart-btn"),
  cartBackdrop: document.getElementById("cart-backdrop"),
  cartDrawer: document.getElementById("cart-drawer"),
  cartCountBadge: document.getElementById("cart-count-badge"),
  cartTotalItemsLabel: document.getElementById("cart-total-items-label"),
  cartItemsList: document.getElementById("cart-items-list"),
  emptyCartState: document.getElementById("empty-cart-state"),
  cartFooter: document.getElementById("cart-footer"),
  browseProductsBtn: document.getElementById("browse-products-btn"),

  deliveryBannerText: document.getElementById("delivery-banner-text"),
  deliveryProgressFill: document.getElementById("delivery-progress-fill"),

  couponForm: document.getElementById("coupon-form"),
  couponInput: document.getElementById("coupon-input"),
  couponStatus: document.getElementById("coupon-status"),

  cartSubtotal: document.getElementById("cart-subtotal"),
  cartDelivery: document.getElementById("cart-delivery"),
  cartDiscountRow: document.getElementById("cart-discount-row"),
  appliedCouponLabel: document.getElementById("applied-coupon-label"),
  cartDiscount: document.getElementById("cart-discount"),
  cartGrandTotal: document.getElementById("cart-grand-total"),
  checkoutBtn: document.getElementById("checkout-btn"),

  checkoutBackdrop: document.getElementById("checkout-backdrop"),
  checkoutModal: document.getElementById("checkout-modal"),
  closeCheckoutBtn: document.getElementById("close-checkout-btn"),
  cancelCheckoutBtn: document.getElementById("cancel-checkout-btn"),
  checkoutFormView: document.getElementById("checkout-form-view"),
  orderSuccessView: document.getElementById("order-success-view"),
  checkoutItemsList: document.getElementById("checkout-items-list"),
  checkoutSubtotal: document.getElementById("checkout-subtotal"),
  checkoutDelivery: document.getElementById("checkout-delivery"),
  checkoutDiscountRow: document.getElementById("checkout-discount-row"),
  checkoutDiscount: document.getElementById("checkout-discount"),
  checkoutGrandTotal: document.getElementById("checkout-grand-total"),
  checkoutForm: document.getElementById("checkout-form"),
  customerNameInput: document.getElementById("customer-name"),
  customerEmailInput: document.getElementById("customer-email"),
  customerAddressInput: document.getElementById("customer-address"),
  customerNameError: document.getElementById("customer-name-error"),
  customerEmailError: document.getElementById("customer-email-error"),
  customerAddressError: document.getElementById("customer-address-error"),
  confirmedOrderId: document.getElementById("confirmed-order-id"),
  confirmedCustomerName: document.getElementById("confirmed-customer-name"),
  confirmedOrderTotal: document.getElementById("confirmed-order-total"),
  continueShoppingBtn: document.getElementById("continue-shopping-btn"),

  contactForm: document.getElementById("contact-form"),
  contactNameInput: document.getElementById("contact-name"),
  contactEmailInput: document.getElementById("contact-email"),
  contactMessageInput: document.getElementById("contact-message"),
  contactNameError: document.getElementById("contact-name-error"),
  contactEmailError: document.getElementById("contact-email-error"),
  contactMessageError: document.getElementById("contact-message-error"),
  contactFeedback: document.getElementById("contact-feedback"),

  toastContainer: document.getElementById("toast-container")
};

/* ==========================================================================
   4. Helper & Formatting Utilities
   ========================================================================== */

function formatPrice(amount) {
  return inrFormatter.format(amount);
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function getDiscountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) {
    return 0;
  }
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

function showToast(message, type = "info") {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  dom.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

/* ==========================================================================
   5. LocalStorage Persistence (Safe Read & Write)
   ========================================================================== */

function saveCart() {
  try {
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    if (appliedCoupon) {
      localStorage.setItem(STORAGE_COUPON_KEY, appliedCoupon);
    } else {
      localStorage.removeItem(STORAGE_COUPON_KEY);
    }
  } catch (error) {
    console.warn("Unable to save cart state to localStorage:", error);
  }
}

function loadCart() {
  try {
    const rawCart = localStorage.getItem(STORAGE_CART_KEY);
    if (rawCart) {
      const parsedCart = JSON.parse(rawCart);
      if (Array.isArray(parsedCart)) {
        // Reconcile stored entries against the current catalog to ignore corrupted items
        cart = parsedCart
          .filter((item) => item && typeof item.id === "string" && Number.isInteger(item.quantity) && item.quantity > 0)
          .map((item) => {
            const catalogProduct = products.find((p) => p.id === item.id);
            if (!catalogProduct) {
              return null;
            }
            return {
              id: catalogProduct.id,
              name: catalogProduct.name,
              price: catalogProduct.price,
              image: catalogProduct.image,
              quantity: Math.min(item.quantity, 99)
            };
          })
          .filter(Boolean);
      } else {
        cart = [];
      }
    }

    const savedCoupon = localStorage.getItem(STORAGE_COUPON_KEY);
    if (savedCoupon === VALID_COUPON_CODE && cart.length > 0) {
      appliedCoupon = VALID_COUPON_CODE;
    } else {
      appliedCoupon = null;
      localStorage.removeItem(STORAGE_COUPON_KEY);
    }
  } catch (error) {
    console.warn("Corrupted localStorage data detected. Resetting cart safely.", error);
    cart = [];
    appliedCoupon = null;
    localStorage.removeItem(STORAGE_CART_KEY);
    localStorage.removeItem(STORAGE_COUPON_KEY);
  }
}

/* ==========================================================================
   6. Product Filtering, Searching, Sorting & Rendering
   ========================================================================== */

function getProcessedProducts() {
  let list = products.slice();

  // Filter by category
  if (activeCategory !== "All") {
    list = list.filter((product) => product.category === activeCategory);
  }

  // Search by name or description
  if (searchQuery.trim() !== "") {
    const term = searchQuery.trim().toLowerCase();
    list = list.filter(
      (product) =>
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term)
    );
  }

  // Sort results
  if (sortOption === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (sortOption === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else if (sortOption === "rating-desc") {
    list.sort((a, b) => b.rating - a.rating);
  }

  return list;
}

function renderProducts(productList = getProcessedProducts()) {
  dom.resultsSummary.textContent = `Showing ${productList.length} of ${products.length} products`;

  if (productList.length === 0) {
    dom.productGrid.innerHTML = "";
    dom.emptyProducts.hidden = false;
    return;
  }

  dom.emptyProducts.hidden = true;

  dom.productGrid.innerHTML = productList
    .map((product) => {
      const discountPercent = getDiscountPercent(product.price, product.originalPrice);
      return `
        <article class="product-card" data-product-id="${escapeHtml(product.id)}">
          <div class="product-media">
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.name)}"
              class="product-image"
              loading="lazy"
              onerror="this.onerror=null; this.src='${FALLBACK_IMAGE}';"
            />
            <div class="product-badges">
              <span class="badge-tag badge-discount">${discountPercent}% OFF</span>
              <span class="badge-tag badge-highlight">${escapeHtml(product.badge)}</span>
            </div>
          </div>

          <div class="product-body">
            <div class="product-top-meta">
              <span class="product-category">${escapeHtml(product.category)}</span>
              <span class="product-rating" aria-label="Rated ${product.rating} out of 5">
                <span class="rating-star" aria-hidden="true">&#9733;</span>
                ${product.rating.toFixed(1)}
              </span>
            </div>

            <h3 class="product-title">${escapeHtml(product.name)}</h3>
            <p class="product-description">${escapeHtml(product.description)}</p>

            <div class="product-footer">
              <div class="product-pricing">
                <span class="price-current">${formatPrice(product.price)}</span>
                <span class="price-original">${formatPrice(product.originalPrice)}</span>
              </div>
              <button
                type="button"
                class="btn add-to-cart-btn"
                data-action="add-to-cart"
                data-id="${escapeHtml(product.id)}"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function syncCategoryActiveUI() {
  const pills = dom.categoryPillsContainer.querySelectorAll(".filter-pill");
  pills.forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.category === activeCategory);
  });

  const categoryCards = dom.categoryCardsContainer.querySelectorAll(".category-card");
  categoryCards.forEach((card) => {
    card.classList.toggle("active", card.dataset.category === activeCategory);
  });
}

function filterProducts(category) {
  activeCategory = category || "All";
  syncCategoryActiveUI();
  renderProducts();
}

function searchProducts(query) {
  searchQuery = query;
  renderProducts();
}

function sortProducts(sortValue) {
  sortOption = sortValue;
  renderProducts();
}

function resetAllFilters() {
  activeCategory = "All";
  searchQuery = "";
  sortOption = "featured";
  dom.searchInput.value = "";
  dom.sortSelect.value = "featured";
  syncCategoryActiveUI();
  renderProducts();
}

/* ==========================================================================
   7. Shopping Cart, Totals & Coupon Logic
   ========================================================================== */

function calculateTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  let deliveryFee = 0;
  if (cart.length > 0) {
    deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  }

  let discount = 0;
  if (cart.length > 0 && appliedCoupon === VALID_COUPON_CODE) {
    discount = Number((subtotal * COUPON_DISCOUNT_RATE).toFixed(2));
  }

  const grandTotal = Math.max(0, Number((subtotal + deliveryFee - discount).toFixed(2)));
  const totalItems = cart.reduce((count, item) => count + item.quantity, 0);

  return {
    subtotal,
    deliveryFee,
    discount,
    grandTotal,
    totalItems
  };
}

function updateCartCount() {
  const { totalItems } = calculateTotals();
  dom.cartCountBadge.textContent = String(totalItems);
  dom.cartTotalItemsLabel.textContent = `${totalItems} ${totalItems === 1 ? "item" : "items"}`;
}

function renderCouponUI() {
  if (appliedCoupon === VALID_COUPON_CODE && cart.length > 0) {
    dom.couponInput.value = VALID_COUPON_CODE;
    dom.couponStatus.className = "coupon-status success";
    dom.couponStatus.innerHTML = `
      <span>Coupon <strong>${VALID_COUPON_CODE}</strong> applied (10% off)</span>
      <button type="button" class="remove-coupon-btn" id="remove-coupon-btn">Remove</button>
    `;
  } else {
    dom.couponStatus.className = "coupon-status";
    dom.couponStatus.textContent = "";
  }
}

function renderDeliveryBanner(subtotal) {
  if (cart.length === 0) {
    dom.deliveryBannerText.innerHTML = `Free delivery on orders of <strong>${formatPrice(FREE_DELIVERY_THRESHOLD)}</strong> or more`;
    dom.deliveryProgressFill.style.width = "0%";
    return;
  }

  if (subtotal >= FREE_DELIVERY_THRESHOLD) {
    dom.deliveryBannerText.innerHTML = `<strong>Free Delivery unlocked!</strong> Your order qualifies for &#8377;0 shipping.`;
    dom.deliveryProgressFill.style.width = "100%";
  } else {
    const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
    const progressPercent = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));
    dom.deliveryBannerText.innerHTML = `Add <strong>${formatPrice(remaining)}</strong> more for <strong>Free Delivery</strong>`;
    dom.deliveryProgressFill.style.width = `${progressPercent}%`;
  }
}

function renderCart() {
  updateCartCount();
  const { subtotal, deliveryFee, discount, grandTotal } = calculateTotals();
  renderDeliveryBanner(subtotal);

  if (cart.length === 0) {
    dom.cartItemsList.innerHTML = "";
    dom.emptyCartState.hidden = false;
    dom.cartFooter.hidden = true;
    appliedCoupon = null;
    dom.couponInput.value = "";
    renderCouponUI();
    return;
  }

  dom.emptyCartState.hidden = true;
  dom.cartFooter.hidden = false;

  dom.cartItemsList.innerHTML = cart
    .map((item) => {
      const lineTotal = item.price * item.quantity;
      return `
        <article class="cart-item" data-cart-id="${escapeHtml(item.id)}">
          <img
            src="${escapeHtml(item.image)}"
            alt="${escapeHtml(item.name)}"
            class="cart-item-image"
            onerror="this.onerror=null; this.src='${FALLBACK_IMAGE}';"
          />
          <div class="cart-item-details">
            <div class="cart-item-top">
              <h3 class="cart-item-name">${escapeHtml(item.name)}</h3>
              <button
                type="button"
                class="remove-item-btn"
                data-action="remove-item"
                data-id="${escapeHtml(item.id)}"
                aria-label="Remove ${escapeHtml(item.name)}"
              >
                Remove
              </button>
            </div>
            <p class="cart-item-unit">${formatPrice(item.price)} each</p>
            <div class="cart-item-bottom">
              <div class="qty-controls" role="group" aria-label="Quantity controls for ${escapeHtml(item.name)}">
                <button
                  type="button"
                  class="qty-btn"
                  data-action="decrease-qty"
                  data-id="${escapeHtml(item.id)}"
                  aria-label="Decrease quantity of ${escapeHtml(item.name)}"
                >
                  &minus;
                </button>
                <span class="qty-value" aria-live="polite">${item.quantity}</span>
                <button
                  type="button"
                  class="qty-btn"
                  data-action="increase-qty"
                  data-id="${escapeHtml(item.id)}"
                  aria-label="Increase quantity of ${escapeHtml(item.name)}"
                >
                  +
                </button>
              </div>
              <span class="cart-item-line-total">${formatPrice(lineTotal)}</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  dom.cartSubtotal.textContent = formatPrice(subtotal);
  dom.cartDelivery.textContent = deliveryFee === 0 ? `${formatPrice(0)} (Free)` : formatPrice(deliveryFee);

  if (discount > 0) {
    dom.cartDiscountRow.hidden = false;
    dom.appliedCouponLabel.textContent = appliedCoupon;
    dom.cartDiscount.textContent = `-${formatPrice(discount)}`;
  } else {
    dom.cartDiscountRow.hidden = true;
  }

  dom.cartGrandTotal.textContent = formatPrice(grandTotal);
  renderCouponUI();
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) {
    return;
  }

  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    if (existingItem.quantity < 99) {
  existingItem.quantity += 1;
} else {
  showToast("Maximum quantity is 99.", "error");
  return;
}
    showToast(`Increased "${product.name}" quantity to ${existingItem.quantity}.`, "success");
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
    showToast(`Added "${product.name}" to your cart.`, "success");
  }

  saveCart();
  renderCart();
}

function changeQuantity(productId, delta) {
  const item = cart.find((entry) => entry.id === productId);
  if (!item) {
    return;
  }

  const nextQty = item.quantity + delta;
  if (nextQty <= 0) {
    removeItem(productId);
    return;
  }

  item.quantity = Math.min(nextQty, 99);
  saveCart();
  renderCart();
}

function removeItem(productId) {
  const existing = cart.find((item) => item.id === productId);
  if (!existing) {
    return;
  }

  cart = cart.filter((item) => item.id !== productId);
  if (cart.length === 0) {
    appliedCoupon = null;
  }

  saveCart();
  renderCart();
  showToast(`Removed "${existing.name}" from cart.`, "info");
}

function applyCoupon(rawCode) {
  const normalized = (rawCode || "").trim().toUpperCase();

  if (cart.length === 0) {
    dom.couponStatus.className = "coupon-status error";
    dom.couponStatus.textContent = "Add items to your cart before applying a coupon.";
    return;
  }

  if (!normalized) {
    dom.couponStatus.className = "coupon-status error";
    dom.couponStatus.textContent = "Please enter a coupon code.";
    return;
  }

  if (appliedCoupon === VALID_COUPON_CODE) {
    dom.couponStatus.className = "coupon-status error";
    dom.couponStatus.innerHTML = `
      <span>Coupon <strong>${VALID_COUPON_CODE}</strong> is already applied.</span>
      <button type="button" class="remove-coupon-btn" id="remove-coupon-btn">Remove</button>
    `;
    showToast("SAVE10 is already applied to this order.", "info");
    return;
  }

  if (normalized !== VALID_COUPON_CODE) {
    dom.couponStatus.className = "coupon-status error";
    dom.couponStatus.textContent = `Invalid coupon "${normalized}". Try SAVE10 for 10% off.`;
    showToast("Invalid coupon code.", "error");
    return;
  }

  appliedCoupon = VALID_COUPON_CODE;
  saveCart();
  renderCart();
  showToast("Coupon SAVE10 applied! 10% discount added.", "success");
}

function removeCoupon() {
  appliedCoupon = null;
  dom.couponInput.value = "";
  saveCart();
  renderCart();
  showToast("Coupon removed.", "info");
}

/* ==========================================================================
   8. Cart Drawer Controls
   ========================================================================== */

function openCartDrawer() {
  dom.cartBackdrop.hidden = false;
  dom.cartDrawer.hidden = false;
  dom.openCartBtn.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
  dom.closeCartBtn.focus();
}

function closeCartDrawer() {
  dom.cartBackdrop.hidden = true;
  dom.cartDrawer.hidden = true;
  dom.openCartBtn.setAttribute("aria-expanded", "false");
  if (dom.checkoutBackdrop.hidden) {
    document.body.style.overflow = "";
  }
}

/* ==========================================================================
   9. Checkout Preview Modal & Validation
   ========================================================================== */

function clearCheckoutErrors() {
  [
    [dom.customerNameInput, dom.customerNameError],
    [dom.customerEmailInput, dom.customerEmailError],
    [dom.customerAddressInput, dom.customerAddressError]
  ].forEach(([input, errorEl]) => {
    input.classList.remove("input-invalid");
    errorEl.textContent = "";
  });
}

function openCheckout() {
  if (cart.length === 0) {
    showToast("Your cart is empty. Add products before checkout.", "error");
    return;
  }

  const { subtotal, deliveryFee, discount, grandTotal } = calculateTotals();

  dom.checkoutItemsList.innerHTML = cart
    .map(
      (item) => `
      <li class="checkout-item-row">
        <div>
          <div class="checkout-item-title">${escapeHtml(item.name)}</div>
          <div class="checkout-item-qty">Qty: ${item.quantity} &times; ${formatPrice(item.price)}</div>
        </div>
        <span class="checkout-item-amount">${formatPrice(item.price * item.quantity)}</span>
      </li>
    `
    )
    .join("");

  dom.checkoutSubtotal.textContent = formatPrice(subtotal);
  dom.checkoutDelivery.textContent = deliveryFee === 0 ? `${formatPrice(0)} (Free)` : formatPrice(deliveryFee);

  if (discount > 0) {
    dom.checkoutDiscountRow.hidden = false;
    dom.checkoutDiscount.textContent = `-${formatPrice(discount)}`;
  } else {
    dom.checkoutDiscountRow.hidden = true;
  }

  dom.checkoutGrandTotal.textContent = formatPrice(grandTotal);

  clearCheckoutErrors();
  dom.checkoutFormView.hidden = false;
  dom.orderSuccessView.hidden = true;

  closeCartDrawer();
  dom.checkoutBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  dom.customerNameInput.focus();
}

function closeCheckout() {
  dom.checkoutBackdrop.hidden = true;
  document.body.style.overflow = "";
}

function validateCheckout() {
  clearCheckoutErrors();
  let isValid = true;

  const name = dom.customerNameInput.value.trim();
  const email = dom.customerEmailInput.value.trim();
  const address = dom.customerAddressInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 2) {
    dom.customerNameInput.classList.add("input-invalid");
    dom.customerNameError.textContent = "Please enter your full name (at least 2 characters).";
    isValid = false;
  }

  if (!emailPattern.test(email)) {
    dom.customerEmailInput.classList.add("input-invalid");
    dom.customerEmailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (address.length < 10) {
    dom.customerAddressInput.classList.add("input-invalid");
    dom.customerAddressError.textContent = "Please enter a complete delivery address (at least 10 characters).";
    isValid = false;
  }

  return isValid;
}

function confirmOrder(event) {
  event.preventDefault();

  if (!validateCheckout()) {
    showToast("Please fix the highlighted checkout details.", "error");
    return;
  }

  const { grandTotal } = calculateTotals();
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const demoOrderId = `SE-2026-${randomDigits}`;
  const customerName = dom.customerNameInput.value.trim();

  dom.confirmedOrderId.textContent = demoOrderId;
  dom.confirmedCustomerName.textContent = customerName;
  dom.confirmedOrderTotal.textContent = formatPrice(grandTotal);

  // Clear cart & coupon state after successful demo order
  cart = [];
  appliedCoupon = null;
  dom.couponInput.value = "";
  saveCart();
  renderCart();

  dom.checkoutForm.reset();
  dom.checkoutFormView.hidden = true;
  dom.orderSuccessView.hidden = false;
  showToast(`Demo Order ${demoOrderId} confirmed!`, "success");
}

/* ==========================================================================
   10. Contact Form Validation & Demo Feedback
   ========================================================================== */

function handleContactSubmit(event) {
  event.preventDefault();

  [
    [dom.contactNameInput, dom.contactNameError],
    [dom.contactEmailInput, dom.contactEmailError],
    [dom.contactMessageInput, dom.contactMessageError]
  ].forEach(([input, errorEl]) => {
    input.classList.remove("input-invalid");
    errorEl.textContent = "";
  });

  dom.contactFeedback.hidden = true;

  const name = dom.contactNameInput.value.trim();
  const email = dom.contactEmailInput.value.trim();
  const message = dom.contactMessageInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let valid = true;

  if (name.length < 2) {
    dom.contactNameInput.classList.add("input-invalid");
    dom.contactNameError.textContent = "Please enter your name.";
    valid = false;
  }

  if (!emailPattern.test(email)) {
    dom.contactEmailInput.classList.add("input-invalid");
    dom.contactEmailError.textContent = "Please enter a valid email address.";
    valid = false;
  }

  if (message.length < 10) {
    dom.contactMessageInput.classList.add("input-invalid");
    dom.contactMessageError.textContent = "Please enter a message (at least 10 characters).";
    valid = false;
  }

  if (!valid) {
    showToast("Please complete all contact fields accurately.", "error");
    return;
  }

  dom.contactFeedback.textContent = `Thanks, ${name}! Your demo inquiry has been recorded. Our team will respond to ${email} shortly.`;
  dom.contactFeedback.hidden = false;
  dom.contactForm.reset();
  showToast("Message sent (demo mode).", "success");
}

/* ==========================================================================
   11. Event Listeners & Initialization
   ========================================================================== */

function bindEvents() {
  // Product grid Add to Cart (Event Delegation)
  dom.productGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action='add-to-cart']");
    if (!button) {
      return;
    }
    addToCart(button.dataset.id);
  });

  // Search, Filter & Sort Controls
  dom.searchInput.addEventListener("input", (event) => {
    searchProducts(event.target.value);
  });

  dom.categoryPillsContainer.addEventListener("click", (event) => {
    const pill = event.target.closest(".filter-pill");
    if (!pill) {
      return;
    }
    filterProducts(pill.dataset.category);
  });

  dom.categoryCardsContainer.addEventListener("click", (event) => {
    const card = event.target.closest(".category-card");
    if (!card) {
      return;
    }
    filterProducts(card.dataset.category);
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  });

  document.querySelectorAll(".footer-category-link").forEach((link) => {
    link.addEventListener("click", () => {
      filterProducts(link.dataset.category);
    });
  });

  dom.sortSelect.addEventListener("change", (event) => {
    sortProducts(event.target.value);
  });

  dom.clearFiltersBtn.addEventListener("click", resetAllFilters);
  dom.emptyResetBtn.addEventListener("click", resetAllFilters);

  // Navbar search button scrolls to shop search input and focuses it
  dom.navSearchBtn.addEventListener("click", () => {
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      dom.searchInput.focus();
    }, 350);
  });

  // Mobile Menu Toggle
  dom.mobileMenuBtn.addEventListener("click", () => {
    const isHidden = dom.mobileNav.hidden;
    dom.mobileNav.hidden = !isHidden;
    dom.mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
  });

  dom.mobileNav.addEventListener("click", (event) => {
    if (event.target.classList.contains("mobile-nav-link")) {
      dom.mobileNav.hidden = true;
      dom.mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  });

  // Cart Drawer Open / Close
  dom.openCartBtn.addEventListener("click", openCartDrawer);
  dom.closeCartBtn.addEventListener("click", closeCartDrawer);
  dom.cartBackdrop.addEventListener("click", closeCartDrawer);
  dom.browseProductsBtn.addEventListener("click", () => {
    closeCartDrawer();
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  });

  // Cart Quantity & Remove Controls (Event Delegation)
  dom.cartItemsList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) {
      return;
    }

    const { action, id } = button.dataset;
    if (action === "increase-qty") {
      changeQuantity(id, 1);
    } else if (action === "decrease-qty") {
      changeQuantity(id, -1);
    } else if (action === "remove-item") {
      removeItem(id);
    }
  });

  // Coupon Apply & Remove
  dom.couponForm.addEventListener("submit", (event) => {
    event.preventDefault();
    applyCoupon(dom.couponInput.value);
  });

  dom.couponStatus.addEventListener("click", (event) => {
    if (event.target && event.target.id === "remove-coupon-btn") {
      removeCoupon();
    }
  });

  // Checkout Modal Controls
  dom.checkoutBtn.addEventListener("click", openCheckout);
  dom.closeCheckoutBtn.addEventListener("click", closeCheckout);
  dom.cancelCheckoutBtn.addEventListener("click", () => {
    closeCheckout();
    openCartDrawer();
  });
  dom.checkoutBackdrop.addEventListener("click", (event) => {
    if (event.target === dom.checkoutBackdrop) {
      closeCheckout();
    }
  });
  dom.checkoutForm.addEventListener("submit", confirmOrder);
  dom.continueShoppingBtn.addEventListener("click", () => {
    closeCheckout();
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  });

  // Contact Form
  dom.contactForm.addEventListener("submit", handleContactSubmit);

  // Keyboard Escape support for drawer & modal
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }
    if (!dom.checkoutBackdrop.hidden) {
      closeCheckout();
    } else if (!dom.cartDrawer.hidden) {
      closeCartDrawer();
    } else if (!dom.mobileNav.hidden) {
      dom.mobileNav.hidden = true;
      dom.mobileMenuBtn.setAttribute("aria-expanded", "false");
    }
  });
}

function initApp() {
  loadCart();
  renderProducts();
  renderCart();
  bindEvents();
}

document.addEventListener("DOMContentLoaded", initApp);
