// script.js — solo carrito + navegación
document.addEventListener("DOMContentLoaded", () => {
  // -----------------------
  // Cerrar lightbox con ESC
  // -----------------------
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      history.replaceState(null, null, " ");
      document.querySelectorAll(".light-box").forEach((box) => {
        box.style.opacity = 0;
        box.style.visibility = "hidden";
      });
    }
  });

  // -----------------------
  // Smooth scroll para enlaces internos
  // -----------------------
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (
        href !== "#" &&
        !href.startsWith("#shoe") &&
        !href.startsWith("#shirt") &&
        !href.startsWith("#funko")
      ) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  // -----------------------
  // Efecto carga tarjetas
  // -----------------------
  const productCards = document.querySelectorAll(".product-card");
  productCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    card.classList.add("fade-in");
  });

  // -----------------------
  // Elementos del DOM
  // -----------------------
  const navLinks = document.getElementById("nav-links");
  const hamburgerMenu = document.getElementById("hamburger-menu");

  const cartIcon = document.getElementById("cart-icon");
  const cartDropdown = document.getElementById("cart-dropdown");
  const cartItemsContainer = document.getElementById("cart-items");
  const cartCount = document.querySelector(".cart-count");
  const emptyCartBtn = document.querySelector(".empty-cart-btn");
  const continueBtn = document.querySelector(".continue-btn");

  // -----------------------
  // Contenedor total del carrito
  // -----------------------
  const cartTotalContainer = document.createElement("div");
  cartTotalContainer.className = "cart-total";
  cartTotalContainer.textContent = "Total: $0.00";
  if (continueBtn && continueBtn.parentNode) {
    continueBtn.parentNode.insertBefore(cartTotalContainer, continueBtn);
  } else if (cartItemsContainer && cartItemsContainer.parentNode) {
    cartItemsContainer.parentNode.insertBefore(
      cartTotalContainer,
      cartItemsContainer.nextSibling
    );
  }

  // -----------------------
  // Menú hamburguesa
  // -----------------------
  if (hamburgerMenu) {
    hamburgerMenu.addEventListener("click", () => {
      if (navLinks) navLinks.classList.toggle("active");
      if (cartDropdown) cartDropdown.classList.remove("active");
    });
  }

  // -----------------------
  // Estado del carrito
  // -----------------------
  window.cart = []; // items: { name, price, img, quantity }

  // -----------------------
  // Render del carrito
  // -----------------------
  window.updateCartDisplay = function () {
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = "";

    if (!cart || cart.length === 0) {
      cartItemsContainer.innerHTML =
        '<p style="text-align: center; padding: 1rem;">El carrito está vacío.</p>';
      if (emptyCartBtn) emptyCartBtn.style.display = "none";
      if (continueBtn) continueBtn.style.display = "none";
      cartTotalContainer.textContent = "";
      if (cartCount) cartCount.textContent = "0";
      return;
    }

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach((item, index) => {
      totalItems += item.quantity;
      totalPrice += item.price * item.quantity;

      const cartItemDiv = document.createElement("div");
      cartItemDiv.classList.add("cart-item");

      cartItemDiv.innerHTML = `
        <button class="remove-item-btn" data-index="${index}" aria-label="Eliminar producto">
          <i class="ri-close-line"></i>
        </button>

        <div class="cart-item-main" style="display:flex; gap:8px; align-items:center;">
          <img src="${item.img}" alt="${item.name}" class="cart-item-img">
          <div class="cart-item-info">
            <span class="cart-item-name">${item.name}</span>
            <span class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        </div>

        <div class="quantity-controls" style="display:flex; justify-content:center; gap:8px; margin-top:6px;">
          <button class="decrease" data-index="${index}">-</button>
          <span class="quantity-number">${item.quantity}</span>
          <button class="increase" data-index="${index}">+</button>
        </div>
      `;

      cartItemsContainer.appendChild(cartItemDiv);
    });

    if (cartCount) cartCount.textContent = totalItems;
    if (emptyCartBtn) emptyCartBtn.style.display = "block";
    if (continueBtn) continueBtn.style.display = "inline-block";
    cartTotalContainer.textContent = `Total: $${totalPrice.toFixed(2)}`;
  };

  // -----------------------
  // Abrir/cerrar carrito
  // -----------------------
  if (cartIcon && cartDropdown) {
    cartIcon.addEventListener("click", (event) => {
      cartDropdown.classList.toggle("active");
      if (navLinks) navLinks.classList.remove("active");
      event.stopPropagation();
    });
  }

  document.addEventListener("click", (event) => {
    if (cartDropdown && cartIcon) {
      if (!cartDropdown.contains(event.target) && !cartIcon.contains(event.target)) {
        cartDropdown.classList.remove("active");
      }
    }
  });

  // -----------------------
  // Añadir al carrito desde productos
  // -----------------------
  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", (event) => {
      const productCard = event.target.closest(".product-card");
      if (!productCard) return;

      const name = productCard.dataset.name || "Producto";
      const price = parseFloat(productCard.dataset.price) || 0;
      const img = productCard.dataset.img || "";

      const existing = cart.find((it) => it.name === name);
      if (existing) {
        existing.quantity++;
      } else {
        cart.push({ name, price, img, quantity: 1 });
      }

      updateCartDisplay();
    });
  });

  // -----------------------
  // Delegación botones carrito
  // -----------------------
  if (cartItemsContainer) {
    cartItemsContainer.addEventListener("click", (event) => {
      const removeBtn = event.target.closest(".remove-item-btn");
      const incBtn = event.target.closest(".increase");
      const decBtn = event.target.closest(".decrease");

      if (removeBtn) {
        const idx = parseInt(removeBtn.dataset.index, 10);
        if (!Number.isNaN(idx)) {
          cart.splice(idx, 1);
          updateCartDisplay();
        }
        return;
      }

      if (incBtn) {
        const idx = parseInt(incBtn.dataset.index, 10);
        if (!Number.isNaN(idx) && cart[idx]) {
          cart[idx].quantity++;
          updateCartDisplay();
        }
        return;
      }

      if (decBtn) {
        const idx = parseInt(decBtn.dataset.index, 10);
        if (!Number.isNaN(idx) && cart[idx]) {
          if (cart[idx].quantity > 1) {
            cart[idx].quantity--;
          } else {
            cart.splice(idx, 1);
          }
          updateCartDisplay();
        }
        return;
      }
    });
  }

  // -----------------------
  // Vaciar carrito
  // -----------------------
  if (emptyCartBtn) {
    emptyCartBtn.addEventListener("click", () => {
      cart = [];
      updateCartDisplay();
    });
  }

  // -----------------------
  // Inicializar vista
  // -----------------------
  updateCartDisplay();
});
