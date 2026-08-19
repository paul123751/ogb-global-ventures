function renderProducts() {
  const grid = document.getElementById("prodGrid");
  if (!grid) return;

  grid.innerHTML = products.map(product => `
    <article class="prod-card">
      <div class="swatch" style="background:${product.color}">
        <span class="swatch-label">OGB Global Ventures</span>
      </div>

      <div class="prod-info">
        <div>
          <h3>${escapeHtml(product.name)}</h3>
          <div class="desc">${escapeHtml(product.desc)}</div>
        </div>
        <div class="price">${formatPrice(product.price)}</div>
      </div>

      <button
        class="add-link"
        type="button"
        data-add-product="${product.id}">
        Add to cart
      </button>
    </article>
  `).join("");

  grid.addEventListener("click", event => {
    const button = event.target.closest("[data-add-product]");
    if (!button) return;

    addToCart(button.dataset.addProduct);

    button.textContent = "Added ✓";
    button.classList.add("added");

    setTimeout(() => {
      button.textContent = "Add to cart";
      button.classList.remove("added");
    }, 1400);
  });
}

function setupCart() {
  const drawer = document.getElementById("cartDrawer");
  const backdrop = document.getElementById("backdrop");
  const openButton = document.querySelector("[data-open-cart]");
  const closeButton = document.getElementById("cartClose");
  const items = document.getElementById("cartItems");
  const checkoutButton = document.getElementById("checkoutBtn");

  function setCartOpen(open) {
    drawer.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    backdrop.hidden = !open;
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("cart-open", open);
  }

  openButton?.addEventListener("click", () => setCartOpen(true));
  closeButton?.addEventListener("click", () => setCartOpen(false));
  backdrop?.addEventListener("click", () => setCartOpen(false));

  items?.addEventListener("click", event => {
    const button = event.target.closest("[data-cart-action]");
    if (!button) return;

    const productId = button.dataset.productId;
    const action = button.dataset.cartAction;

    if (action === "increase") changeQuantity(productId, 1);
    if (action === "decrease") changeQuantity(productId, -1);
    if (action === "remove") removeFromCart(productId);
  });

  checkoutButton?.addEventListener("click", () => {
    if (getCartCount() === 0) return;

    alert(
      "Checkout is not connected yet. Your cart is ready to connect to a payment service such as Paystack or Flutterwave."
    );
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setCartOpen(false);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  setupCart();
  setupNewsletter();
  updateCartUI();
});
