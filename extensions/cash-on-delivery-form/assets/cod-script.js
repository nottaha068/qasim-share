document.addEventListener("DOMContentLoaded", function () {
  const codBtn = document.getElementById("cod-order-btn");
  const modalOverlay = document.getElementById("cod-modal-overlay");
  const closeModal = document.getElementById("cod-modal-close");
  const form = document.getElementById("cod-form");
  const toast = document.getElementById("cod-toast");

  // Product info setup
  const container = document.querySelector(".ecod-container");
  const productTitle = document.getElementById("cod-product-title");
  const productPrice = document.getElementById("cod-product-price");

  if (container && productTitle && productPrice) {
    const title = container.dataset.productTitle;
    const price = parseFloat(container.dataset.variantPrice).toFixed(2);
    productTitle.textContent = title;
    productPrice.textContent = `$${price}`;
  }

  // Show modal
  if (codBtn && modalOverlay) {
    codBtn.addEventListener("click", () => {
      modalOverlay.classList.add("active");
      modalOverlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  }

  // Close modal
  if (closeModal) {
    closeModal.addEventListener("click", () => {
      modalOverlay.classList.remove("active");
      modalOverlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    });
  }

  // Close modal on background click
  modalOverlay?.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove("active");
      modalOverlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
  });

  // Quantity control
  const quantityDisplay = document.getElementById("cod-quantity-value");
  const quantityButtons = document.querySelectorAll(".quantity-btn");
  quantityButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      let qty = parseInt(quantityDisplay.textContent);
      if (btn.dataset.action === "increase") qty++;
      if (btn.dataset.action === "decrease" && qty > 1) qty--;
      quantityDisplay.textContent = qty;
    });
  });

  // Form submit (demo only)
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("✅ Order placed successfully!");
      modalOverlay.classList.remove("active");
      modalOverlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      form.reset();
      quantityDisplay.textContent = "1";
    });
  }

  // Toast
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    toast.setAttribute("aria-hidden", "false");
    setTimeout(() => {
      toast.classList.remove("show");
      toast.setAttribute("aria-hidden", "true");
    }, 3000);
  }
});
