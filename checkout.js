function showMessage(text, type) {
  const messageEl = document.getElementById("message");
  const overlay = document.getElementById("messageOverlay");
  if (!messageEl || !overlay) return;

  messageEl.textContent = text;
  messageEl.className = "message " + (type || "info");
  overlay.classList.remove("hidden");
  messageEl.classList.remove("hidden");

  // Auto-hide after 3 seconds
  setTimeout(() => {
    overlay.classList.add("hidden");
    messageEl.classList.add("hidden");
  }, 3000);
}

function loadCheckoutSummary() {
  const cart = getCart();
  const products = getProducts();
  const itemsContainer = document.getElementById("checkoutItems");
  
  if (!cart.items || cart.items.length === 0) {
    itemsContainer.innerHTML = '<p style="color: var(--muted);">No items in cart</p>';
    return;
  }

  let total = 0;
  itemsContainer.innerHTML = '';

  cart.items.forEach((item) => {
    const product = products.find((p) => p.id === item.product_id);
    if (!product) return;
    
    const lineTotal = Number(product.price) * Number(item.quantity);
    total += lineTotal;

    const itemDiv = document.createElement('div');
    itemDiv.className = 'checkout-item-row';
    itemDiv.innerHTML = `
      <div class="checkout-item-info">
        <p class="checkout-item-name">${product.name}</p>
        <p class="checkout-item-qty">Qty: ${item.quantity}</p>
      </div>
      <p class="checkout-item-price">₹${lineTotal}</p>
    `;
    itemsContainer.appendChild(itemDiv);
  });

  document.getElementById("checkoutSubtotal").innerText = "₹" + total;
  document.getElementById("checkoutTotal").innerText = "Total: ₹" + total;
  document.getElementById("checkoutTax").innerText = "₹0";
}

function placeOrder() {
  const cart = getCart();
  if (!cart.items || cart.items.length === 0) {
    showMessage("Your cart is empty. Add items before placing an order.", "error");
    return;
  }

  const deliveryAddress = {
    name: document.getElementById("name").value,
    address: document.getElementById("address").value,
    city: document.getElementById("city").value,
    state: document.getElementById("state").value,
    zip: document.getElementById("zip").value,
    phone: document.getElementById("phone").value
  };
  const paymentMethod = document.getElementById("paymentMethod").value;

  const order = placeOrderLocal(deliveryAddress, paymentMethod);
  
  // For non-UPI: show success modal immediately. For UPI: modal shown after QR appears.
  const modal = document.getElementById("successModal");
  if (paymentMethod !== "upi") {
    modal.classList.add("show");
  }

  // remove fake browser notification popup (not used)
  // Play success sound after modal appears
  const playConfirmationSound = () => {
    const preferredAudioUrl = "google_pay.mp3";
    const fallbackAudioUrl = "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg";
    const bonusAudioUrl = "https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3"; // new pleasant additional tone

    const play = (url) => {
      const audio = new Audio(url);
      audio.volume = 1.0;
      return audio.play();
    };

    play(preferredAudioUrl)
      .then(() => play(bonusAudioUrl).catch(err => console.warn("Bonus audio failed", err)))
      .catch(e => {
        console.warn("Preferred audio failed, falling back:", e);
        play(fallbackAudioUrl)
          .then(() => play(bonusAudioUrl).catch(err => console.warn("Bonus audio failed", err)))
          .catch(err2 => {
            console.error("Fallback audio failed:", err2);
            play(bonusAudioUrl).catch(err3 => console.error("Bonus audio failed", err3));
          });
      });
  };

  setTimeout(playConfirmationSound, 500);

  if (paymentMethod === "upi") {
    const upiId = "7708930459@fam";
    const qrUrl = "WhatsApp Image 2026-04-04 at 7.02.09 AM.jpeg"; // Your FamPay branded QR image
    const qrContainer = document.getElementById("upiQrContainer");

    // 7-second countdown before showing QR code
    let countdown = 7;
    showMessage(`⏳ Preparing QR Code... ${countdown}`, "info");
    const countdownInterval = setInterval(() => {
      countdown--;
      if (countdown > 0) {
        showMessage(`⏳ Preparing QR Code... ${countdown}`, "info");
      } else {
        clearInterval(countdownInterval);

        // Build QR code into the modal popup
        const modalQr = document.getElementById("modalQrContainer");
        modalQr.innerHTML = `
          <img src="${qrUrl}" alt="UPI QR Code"
            style="width:320px;height:320px;object-fit:contain;border-radius:16px;box-shadow:0 6px 28px rgba(0,0,0,0.35);display:block;margin:0 auto 10px;"/>
          <p style="font-size:13px;color:var(--muted);margin:0;">UPI ID: <strong>${upiId}</strong></p>
        `;
        modalQr.style.display = "block";

        // Update modal text
        document.getElementById("modalTitle").textContent = "📱 Scan & Pay";
        document.getElementById("modalSubtext").textContent = "Scan this QR code with any UPI app to complete your payment.";

        // Show the modal (QR is now inside it)
        modal.classList.add("show");
        showMessage("✅ Scan the QR code in the popup. Redirecting in 10 seconds...", "success");

        // After 10 seconds: switch to "Payment Submitted" message
        setTimeout(() => {
          document.getElementById("modalTitle").textContent = "✅ Payment Submitted!";
          document.getElementById("modalSubtext").textContent = "Your order has been placed successfully. Redirecting to your order summary...";
          modalQr.style.display = "none";
          setTimeout(() => {
            window.location.href = 'thank-you.html';
          }, 2000);
        }, 10000);
      }
    }, 1000);
  } else {
    setTimeout(() => {
      window.location.href = 'thank-you.html';
    }, 3000);
  }
}

function logout() {
  logoutLocal();
  window.location.href = "login.html";
}

requireAuth();
loadCheckoutSummary();

document.getElementById("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  placeOrder();
});