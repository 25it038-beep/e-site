function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

function goBackToProducts() {
  window.location.href = "index.html";
}

function renderStars(value) {
  const fullStars = Math.floor(value);
  const halfStar = value % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    "★".repeat(fullStars) +
    (halfStar ? "☆" : "") +
    "☆".repeat(emptyStars)
  );
}

function renderProductDetail() {
  const productId = getQueryParam("id");
  const container = document.getElementById("productDetail");
  if (!container) return;

  const product = getProducts().find((p) => p.id === productId);
  const wishlisted = isInWishlist(productId);
  if (!product) {
    container.innerHTML = `
      <div class="card">
        <h3>Product not found</h3>
        <p class="subtext">This product may no longer be available. Please return to the shop to continue browsing.</p>
        <button class="secondary-btn" onclick="goBackToProducts()">Back to Products</button>
      </div>
    `;
    return;
  }

  const description = product.description || `Enjoy the refined quality of ${product.name}. This premium ${product.type || "product"} is designed to elevate your everyday style and experience.`;
  const brand = product.brand || "FLEX MART";
  const sku = product.sku || "N/A";
  const rating = Number(product.rating || 4.6).toFixed(1);
  const reviews = Number(product.reviews || 42);
  const stock = Number(product.stock || 12);
  const availability = stock > 0 ? "In stock" : "Out of stock";
  const delivery = product.delivery || "Free express delivery in 2–3 business days.";
  const highlights = product.highlights || [
    "Premium materials for daily luxury",
    "Sleek, modern design with refined details",
    "Complimentary gift-ready packaging"
  ];
  const features = product.features || [
    "Crafted from top-grade materials",
    "Designed for durability and polish",
    "Perfect for gifting or self-care"
  ];

  container.innerHTML = `
    <div class="product-detail animate-card">
      <div class="detail-media">
        <div class="detail-image-wrap">
          <img src="${product.image}" alt="${product.name}" />
        </div>
      </div>

      <div class="product-detail-content">
        <div class="detail-title-row">
          <span class="badge">${product.type || "Featured"}</span>
          <span class="brand-tag">${brand}</span>
        </div>
        <h1>${product.name}</h1>
        <div class="detail-meta-row">
          <span class="rating-bar">${renderStars(Number(rating))}</span>
          <span class="rating-text">${rating} · ${reviews} reviews</span>
          <span class="stock ${stock > 0 ? "in-stock" : "out-stock"}">${availability}</span>
        </div>
        <p class="detail-intro">${description}</p>

        <div class="detail-grid">
          <div>
            <h3>Why it stands out</h3>
            <ul class="feature-list">
              ${highlights.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
          <div>
            <h3>Product details</h3>
            <ul class="feature-list">
              ${features.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="detail-specs">
          <div><strong>Price:</strong> ₹${Number(product.price)}</div>
          <div><strong>SKU:</strong> ${sku}</div>
          <div><strong>Delivery:</strong> ${delivery}</div>
        </div>

        <div class="quantity-panel">
          <label for="productQty">Quantity</label>
          <input id="productQty" class="qty-input" type="number" min="1" value="1" />
        </div>

        <div class="detail-actions">
          <button class="primary-btn" onclick="addToCart('${product.id}', Number(document.getElementById('productQty').value))">Add to Cart</button>
          <button class="secondary-btn" onclick="toggleWishlist('${product.id}'); renderProductDetail(); showMessage(isInWishlist('${product.id}') ? 'Added to wishlist!' : 'Removed from wishlist!', 'success');">${wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}</button>
          <button class="secondary-btn" onclick="goBackToProducts()">Continue Shopping</button>
        </div>
      </div>
    </div>
  `;
}

window.addEventListener("DOMContentLoaded", renderProductDetail);
