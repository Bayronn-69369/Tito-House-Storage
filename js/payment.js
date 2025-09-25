// Elementos del modal de pago
const paymentModal = document.getElementById("paymentModal");
const cancelPaymentBtn = document.getElementById("cancelPaymentBtn");
const paymentForm = document.getElementById("paymentForm");
const metodoRadios = document.querySelectorAll('input[name="payment"]');

// Formularios dinámicos
const cardForm = document.getElementById("cardForm");
const paypalForm = document.getElementById("paypalForm");

// -----------------------
// Cambiar formulario según método seleccionado
// -----------------------
metodoRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    if (radio.value === "card") {
      cardForm.style.display = "block";
      paypalForm.style.display = "none";
    } else if (radio.value === "paypal") {
      paypalForm.style.display = "block";
      cardForm.style.display = "none";
    }
  });
});

// -----------------------
// Cerrar modal de pago
// -----------------------
if (cancelPaymentBtn && paymentModal) {
  cancelPaymentBtn.addEventListener("click", () => {
    paymentModal.style.display = "none";
  });
}

// -----------------------
// Procesar pago
// -----------------------
if (paymentForm && paymentModal) {
  paymentForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const metodo = document.querySelector('input[name="payment"]:checked');
    if (!metodo) {
      alert("⚠️ Debes elegir un método de pago.");
      return;
    }

    let datosPago = {};

    if (metodo.value === "card") {
      datosPago = {
        numero: document.getElementById("cardNumber").value,
        nombre: document.getElementById("cardName").value,
        vencimiento: document.getElementById("cardExpiry").value,
        cvv: document.getElementById("cardCVV").value,
      };
    } else if (metodo.value === "paypal") {
      datosPago = {
        correo: document.getElementById("paypalEmail").value,
        password: document.getElementById("paypalPassword").value,
      };
    }

    console.log("Pago realizado con:", metodo.value, datosPago);

    // Cerrar modal de pago
    paymentModal.style.display = "none";

    // Vaciar carrito después de pago
    if (typeof cart !== "undefined") {
      cart = [];
      if (typeof updateCartDisplay === "function") {
        updateCartDisplay();
      }
    }

    // Mostrar mensaje de éxito (puedes cambiarlo por un modal bonito)
    alert("✅ Pago completado con " + metodo.value + ". ¡Gracias por tu compra!");
  });
}

// -----------------------
// Cerrar modal si clic fuera
// -----------------------
window.addEventListener("click", (e) => {
  if (e.target === paymentModal) {
    paymentModal.style.display = "none";
  }
});
