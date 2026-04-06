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

let activeType = "All";
let searchQuery = "";

function goToCart() {
  window.location.href = "cart.html";
}

function onSearchInput(event) {
  searchQuery = event.target.value.trim().toLowerCase();
  loadProducts();
}

function logout() {
  logoutLocal();
  window.location.href = "login.html";
}

function openProduct(productId) {
  window.location.href = `product.html?id=${encodeURIComponent(productId)}`;
}

function addToCart(productId, quantity = 1) {
  const safeQty = Number(quantity) > 0 ? Number(quantity) : 1;
  addToCartLocal(productId, safeQty);
  showMessage(`Added ${safeQty} item${safeQty > 1 ? "s" : ""} to cart successfully.`, "success");
  
  // Play add-to-cart sound
  const audio = new Audio("file.mp3");
  audio.volume = 0.8;
  audio.play().catch(err => console.warn("Add-to-cart audio failed", err));
}

function renderTypeNav(types) {
  const nav = document.getElementById("typeNav");
  if (!nav) {
    return;
  }

  const allTypes = ["All", ...types];
  nav.innerHTML = "";

  allTypes.forEach((type) => {
    const btn = document.createElement("button");
    btn.className = "type-chip" + (type === activeType ? " active" : "");
    btn.textContent = type;
    btn.onclick = () => {
      activeType = type;
      renderTypeNav(types);
      loadProducts();
    };
    nav.appendChild(btn);
  });
}

function loadProducts() {
  const container = document.getElementById("products");
  container.innerHTML = "";

  const rawData = getProducts();
  const types = [...new Set(rawData.map((p) => p.type).filter(Boolean))].sort();
  renderTypeNav(types);

  let data = activeType === "All" ? rawData : rawData.filter((p) => p.type === activeType);
  if (searchQuery) {
    data = data.filter((p) => {
      const text = `${p.name} ${p.type}`.toLowerCase();
      return text.includes(searchQuery);
    });
  }

  if (!Array.isArray(data) || data.length === 0) {
    container.innerHTML = "<p class='subtext'>No matching products were found. Try a different search or category.</p>";
    return;
  }

  data.forEach((p) => {
    const div = document.createElement("article");
    div.className = "card clickable";
    const wishlisted = isInWishlist(p.id);

    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}" />
      <h3>${p.name}</h3>
      <p class="subtext">${p.type || "General"}</p>
      <p class="price">₹${Number(p.price)}</p>
      <div class="card-footer">
        <button class="secondary-btn wishlist-btn" onclick="toggleWishlist('${p.id}'); this.textContent = isInWishlist('${p.id}') ? '♥ Wishlisted' : '♡ Wishlist'; showMessage(isInWishlist('${p.id}') ? 'Added to wishlist!' : 'Removed from wishlist!', 'success');">${wishlisted ? '♥ Wishlisted' : '♡ Wishlist'}</button>
        <button class="primary-btn" onclick="addToCart('${p.id}')">Add to Cart</button>
      </div>
    `;

    div.addEventListener("click", (event) => {
      if (event.target.closest("button")) {
        return;
      }
      openProduct(p.id);
    });

    container.appendChild(div);
  });
}

requireAuth();
if (document.getElementById("products")) {
  loadProducts();
}
