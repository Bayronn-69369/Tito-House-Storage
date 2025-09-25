// js/checklist.js

document.addEventListener("DOMContentLoaded", () => {
  const continueBtn = document.querySelector(".continue-btn"); // botón del carrito
  const checklistModal = document.getElementById("checklistModal"); // modal confirmación
  const seguirComprandoBtn = document.getElementById("seguirComprandoBtn"); 
  const confirmarPedidoBtn = document.getElementById("confirmarPedidoBtn"); 
  const pedidoResumen = document.getElementById("pedidoResumen");
  const cartItems = document.getElementById("cart-items");

  // Mostrar modal al dar click en "Continuar"
  if (continueBtn) {
    continueBtn.addEventListener("click", () => {
      // Limpiar el resumen antes de rellenar
      pedidoResumen.innerHTML = "";

      // Clonar los items del carrito dentro del modal
      const items = cartItems.querySelectorAll(".cart-item");
      if (items.length === 0) {
        pedidoResumen.innerHTML = "<p>Tu carrito está vacío.</p>";
      } else {
        items.forEach(item => {
          const clone = item.cloneNode(true);
          clone.querySelector(".remove-item-btn")?.remove(); // quita botón borrar
          pedidoResumen.appendChild(clone);
        });
      }

      // Mostrar modal
      checklistModal.style.display = "flex";
    });
  }

  // Botón "Seguir comprando"
  if (seguirComprandoBtn) {
    seguirComprandoBtn.addEventListener("click", () => {
      checklistModal.style.display = "none";
    });
  }

  // Botón "Confirmar pedido" → abre modal de pago
  if (confirmarPedidoBtn) {
    confirmarPedidoBtn.addEventListener("click", () => {
      checklistModal.style.display = "none"; 
      const paymentModal = document.getElementById("paymentModal");
      if (paymentModal) paymentModal.style.display = "flex";
    });
  }

  // Cerrar modal al hacer click fuera del contenido
  window.addEventListener("click", (e) => {
    if (e.target === checklistModal) {
      checklistModal.style.display = "none";
    }
  });
});
