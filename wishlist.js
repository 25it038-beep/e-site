function renderWishlist() {
  const container = document.getElementById("wishlistContainer");
  if (!container) return;

  const productIds = getWishlist();
  const products = productIds
    .map((id) => getProducts().find((product) => product.id === id))
    .filter(Boolean);

  if (!products.length) {
    container.innerHTML = `
      <div class="card">
        <h3>Your wishlist is empty</h3>
        <p class="subtext">Add your favorite items to the wishlist to save them for later.</p>
        <button class="primary-btn" onclick="window.location.href='index.html'">Browse Products</button>
      </div>
    `;
    return;
  }

  container.innerHTML = "";
  products.forEach((product) => {
    const div = document.createElement("article");
    div.className = "card wishlist-card";

    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p class="subtext">${product.type || "General"}</p>
      <p class="price">₹${Number(product.price)}</p>
      <div class="card-footer">
        <button class="secondary-btn wishlist-btn" onclick="removeFromWishlist('${product.id}'); renderWishlist(); showMessage('Removed from wishlist.', 'success');">Remove</button>
        <button class="primary-btn" onclick="addToCart('${product.id}'); showMessage('Moved to cart from wishlist.', 'success');">Add to Cart</button>
      </div>
    `;

    div.addEventListener("click", (event) => {
      if (event.target.closest("button")) {
        return;
      }
      openProduct(product.id);
    });

    container.appendChild(div);
  });
}

window.addEventListener("DOMContentLoaded", renderWishlist);
