const CART_STORAGE_KEY = "ogb-cart";

let cart = loadCart();

function loadCart() {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.warn("Could not load cart:", error);
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function addToCart(productId) {
  const product = products.find(item => item.id === Number(productId));
  if (!product) return;

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  saveCart();
  updateCartUI();
}

function changeQuantity(productId, change) {
  const item = cart.find(product => product.id === Number(productId));
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== Number(productId));
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(product => product.id !== Number(productId));
  saveCart();
  updateCartUI();
}

function getCartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function getCartTotal() {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const itemsEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  const checkoutBtn = document.getElementById("checkoutBtn");

  if (!countEl || !itemsEl || !totalEl) return;

  countEl.textContent = getCartCount();
  totalEl.textContent = formatPrice(getCartTotal());

  if (checkoutBtn) {
    checkoutBtn.disabled = cart.length === 0;
  }

  if (cart.length === 0) {
    itemsEl.innerHTML = `
      <p class="cart-empty">Your cart is empty — for now.</p>
    `;
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <strong>${escapeHtml(item.name)}</strong>
        <small>${formatPrice(item.price)} × ${item.quantity}</small>

        <div class="cart-item-actions">
          <button class="qty-btn" type="button"
            data-cart-action="decrease" data-product-id="${item.id}">−</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" type="button"
            data-cart-action="increase" data-product-id="${item.id}">+</button>
          <button class="remove-btn" type="button"
            data-cart-action="remove" data-product-id="${item.id}">Remove</button>
        </div>
      </div>

      <strong>${formatPrice(item.price * item.quantity)}</strong>
    </div>
  `).join("");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

window.addEventListener("DOMContentLoaded", updateCartUI);
