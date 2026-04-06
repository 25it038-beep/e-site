const STORE_KEYS = {
  products: "lux_products",
  carts: "lux_carts",
  orders: "lux_orders",
  user: "lux_user"
};

const DEFAULT_PRODUCTS = [
  {
    id: "p1",
    name: "Velvet Noir Perfume",
    price: 4999,
    type: "Beauty",
    brand: "Noir Atelier",
    rating: 4.9,
    reviews: 128,
    stock: 18,
    sku: "VN-PRF-01",
    delivery: "Free express delivery within 2–3 business days.",
    description: "A luxurious evening fragrance with warm amber, patchouli, and velvety vanilla for a lasting premium aroma.",
    highlights: ["Long-lasting scent", "Silk-inspired glass bottle", "Perfect gift-ready packaging"],
    features: ["50ml fine eau de parfum", "Alcohol-based formula", "Cruelty-free and vegan"],
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p2",
    name: "Auric Leather Wallet",
    price: 3299,
    type: "Accessories",
    brand: "Auric Atelier",
    rating: 4.7,
    reviews: 92,
    stock: 23,
    sku: "ALW-02",
    delivery: "Standard delivery in 3–5 days.",
    description: "A sculpted leather wallet finished with premium stitching, offering style and organization for everyday essentials.",
    highlights: ["Italian leather exterior", "RFID-protected pockets", "Slim profile for pocket comfort"],
    features: ["6 card slots", "2 bill compartments", "Secure coin pocket"],
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p3",
    name: "Signature Timepiece",
    price: 12999,
    type: "Watches",
    brand: "Epoch Luxe",
    rating: 4.8,
    reviews: 76,
    stock: 12,
    sku: "ST-03",
    delivery: "Express shipping included.",
    description: "A sophisticated timepiece with polished metal details, sapphire glass, and Swiss-inspired quartz precision.",
    highlights: ["Minimalist luxury finish", "Water-resistant up to 50 meters", "Diamond-cut bezel"],
    features: ["Japanese quartz movement", "Stainless steel case", "Low-profile leather strap"],
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p4",
    name: "Obsidian Sunglasses",
    price: 4599,
    type: "Accessories",
    brand: "Obsidian Co.",
    rating: 4.6,
    reviews: 84,
    stock: 16,
    sku: "OBS-04",
    delivery: "Free returns within 14 days.",
    description: "Bold polarized lenses and lightweight frames deliver premium sun protection and an elevated modern aesthetic.",
    highlights: ["UV400 polarization", "Anti-reflective coating", "Adaptive nose bridge"],
    features: ["Scratch-resistant lenses", "Flexible hinge frame", "Includes premium case"],
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p5",
    name: "Premium Silk Scarf",
    price: 2899,
    type: "Fashion",
    brand: "Silk & Stone",
    rating: 4.7,
    reviews: 60,
    stock: 20,
    sku: "PSS-05",
    delivery: "Fast shipping in 2–4 days.",
    description: "A sumptuously soft silk scarf that adds refined texture and luxe color to any outfit.",
    highlights: ["Pure silk weave", "Lightweight drape", "Edge-finished sewing"],
    features: ["105 x 105 cm square", "Hypoallergenic fabric", "Easy-care design"],
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p6",
    name: "Elite Travel Bag",
    price: 8999,
    type: "Travel",
    brand: "Voyage Luxe",
    rating: 4.8,
    reviews: 54,
    stock: 10,
    sku: "ETB-06",
    delivery: "Free next-day shipping available.",
    description: "A premium travel bag with structured form, multiple compartments, and durable hardware for seamless trips.",
    highlights: ["Expandable interior", "Luxury leather trim", "Padded laptop sleeve"],
    features: ["Water-resistant nylon", "Detachable shoulder strap", "Secure zippered pockets"],
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p7",
    name: "Royal Cuff Bracelet",
    price: 3799,
    type: "Jewelry",
    brand: "Royal Atelier",
    rating: 4.5,
    reviews: 38,
    stock: 14,
    sku: "RCB-07",
    delivery: "Standard delivery in 3–5 days.",
    description: "A couture cuff bracelet with polished finish and subtle sculptural lines for everyday glamour.",
    highlights: ["Highly polished finish", "Comfort-fit design", "Gift-ready packaging"],
    features: ["Alloy metal with plating", "Adjustable fit", "Hypoallergenic wear"],
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p8",
    name: "Executive Pen Set",
    price: 2199,
    type: "Office",
    brand: "Aurum Stationery",
    rating: 4.6,
    reviews: 47,
    stock: 21,
    sku: "EPS-08",
    delivery: "Free express shipping included.",
    description: "A refined pen set finished in matte black with smooth ink flow and luxurious craftsmanship.",
    highlights: ["Precision metal body", "Soft grip comfort", "Premium ink refill"],
    features: ["Includes gift box", "Metal clip design", "Refillable cartridges"],
    image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p9",
    name: "Urban Luxe Sneakers",
    price: 6999,
    type: "Fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p10",
    name: "Aurora Desk Lamp",
    price: 3499,
    type: "Home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p11",
    name: "Monarch Headphones",
    price: 9999,
    type: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p12",
    name: "Crystal Water Bottle",
    price: 1599,
    type: "Lifestyle",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p13",
    name: "Premium Camera Belt",
    price: 2499,
    type: "Photography",
    image: "https://images.pexels.com/photos/4354391/pexels-photo-4354391.jpeg"
  },
  {
    id: "p14",
    name: "Sterling Silver Ring",
    price: 5299,
    type: "Jewelry",
    image: "https://images.pexels.com/photos/11560352/pexels-photo-11560352.jpeg"
  },
  {
    id: "p15",
    name: "Luxury Candle Gift Set",
    price: 3899,
    type: "Home",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p16",
    name: "Designer Sunglasses Pro",
    price: 7999,
    type: "Accessories",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "p17",
    name: "Cashmere Wool Scarf",
    price: 4199,
    type: "Fashion",
    image: "https://images.pexels.com/photos/27539587/pexels-photo-27539587.jpeg"
  },
  {
    id: "p18",
    name: "Premium Leather Gloves",
    price: 2799,
    type: "Fashion",
    image: "https://images.pexels.com/photos/7256253/pexels-photo-7256253.jpeg"
  },
  {
    id: "p19",
    name: "Platinum Face Care Kit",
    price: 6499,
    type: "Beauty",
    image: "https://images.pexels.com/photos/18441532/pexels-photo-18441532.jpeg"
  },
  {
    id: "p20",
    name: "Artisan Coffee Maker",
    price: 4899,
    type: "Home",
    image: "https://images.pexels.com/photos/30431225/pexels-photo-30431225.jpeg"
  }
];

function readJSON(key, fallback) {
  const raw = localStorage.getItem(key);
  if (!raw) {
    return fallback;
  }
  try {
    return JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

function writeJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getSessionId() {
  let sessionId = localStorage.getItem("sessionId");
  if (!sessionId) {
    sessionId = "sess_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem("sessionId", sessionId);
  }
  return sessionId;
}

function ensureProducts() {
  const current = readJSON(STORE_KEYS.products, null);
  if (!Array.isArray(current) || current.length === 0) {
    writeJSON(STORE_KEYS.products, DEFAULT_PRODUCTS);
    return;
  }

  const currentById = new Map(current.map((item) => [item.id, item]));
  let changed = false;

  DEFAULT_PRODUCTS.forEach((item) => {
    const existing = currentById.get(item.id);
    if (!existing) {
      current.push(item);
      changed = true;
      return;
    }

    if (!existing.type) {
      existing.type = item.type;
      changed = true;
    }
    
    if (!existing.image || existing.image !== item.image) {
      existing.image = item.image;
      changed = true;
    }
  });

  if (changed) {
    writeJSON(STORE_KEYS.products, current);
  }
}

function getProducts() {
  ensureProducts();
  return readJSON(STORE_KEYS.products, []);
}

function getCart() {
  const sessionId = getSessionId();
  const carts = readJSON(STORE_KEYS.carts, {});
  return carts[sessionId] || { items: [] };
}

function saveCart(cart) {
  const sessionId = getSessionId();
  const carts = readJSON(STORE_KEYS.carts, {});
  carts[sessionId] = cart;
  writeJSON(STORE_KEYS.carts, carts);
}

function addToCartLocal(productId, quantity) {
  const safeQty = Number(quantity) > 0 ? Number(quantity) : 1;
  const cart = getCart();
  const existing = cart.items.find((item) => item.product_id === productId);

  if (existing) {
    existing.quantity += safeQty;
  } else {
    cart.items.push({ product_id: productId, quantity: safeQty });
  }

  saveCart(cart);
}

function updateCartItemQuantity(productId, newQuantity) {
  const cart = getCart();
  const item = cart.items.find((x) => x.product_id === productId);
  
  if (!item) return;
  
  if (newQuantity <= 0) {
    removeFromCart(productId);
    return;
  }
  
  item.quantity = newQuantity;
  saveCart(cart);
}

function removeFromCart(productId) {
  const cart = getCart();
  cart.items = cart.items.filter((item) => item.product_id !== productId);
  saveCart(cart);
}

function getWishlist() {
  const sessionId = getSessionId();
  const wishlists = readJSON(STORE_KEYS.wishlists, {});
  return Array.isArray(wishlists[sessionId]) ? wishlists[sessionId] : [];
}

function saveWishlist(wishlist) {
  const sessionId = getSessionId();
  const wishlists = readJSON(STORE_KEYS.wishlists, {});
  wishlists[sessionId] = wishlist;
  writeJSON(STORE_KEYS.wishlists, wishlists);
}

function isInWishlist(productId) {
  return getWishlist().includes(productId);
}

function toggleWishlist(productId) {
  const wishlist = getWishlist();
  const existingIndex = wishlist.indexOf(productId);
  if (existingIndex >= 0) {
    wishlist.splice(existingIndex, 1);
    saveWishlist(wishlist);
    return false;
  }

  wishlist.push(productId);
  saveWishlist(wishlist);
  return true;
}

function removeFromWishlist(productId) {
  const wishlist = getWishlist().filter((id) => id !== productId);
  saveWishlist(wishlist);
}

function placeOrderLocal(deliveryAddress, paymentMethod) {
  const products = getProducts();
  const cart = getCart();
  const orders = readJSON(STORE_KEYS.orders, []);

  const enrichedItems = cart.items
    .map((item) => {
      const product = products.find((p) => p.id === item.product_id);
      if (!product) {
        return null;
      }
      return {
        product_id: item.product_id,
        name: product.name,
        quantity: item.quantity,
        price: Number(product.price),
        subtotal: Number(product.price) * Number(item.quantity)
      };
    })
    .filter(Boolean);

  const total = enrichedItems.reduce((sum, item) => sum + item.subtotal, 0);
  const order = {
    id: "ord_" + Date.now().toString(36),
    sessionId: getSessionId(),
    createdAt: new Date().toISOString(),
    items: enrichedItems,
    total,
    deliveryAddress,
    paymentMethod
  };

  orders.push(order);
  writeJSON(STORE_KEYS.orders, orders);
  saveCart({ items: [] });
  return order;
}

function loginLocal(email, password) {
  const safeEmail = (email || "").trim().toLowerCase();
  const safePassword = password || "";
  if (!safeEmail || !safePassword) {
    return false;
  }

  const user = {
    email: safeEmail,
    password: safePassword,
    loggedInAt: new Date().toISOString()
  };
  writeJSON(STORE_KEYS.user, user);
  return true;
}

function getCurrentUser() {
  return readJSON(STORE_KEYS.user, null);
}

function isLoggedIn() {
  const user = getCurrentUser();
  return Boolean(user && (user.email || user.name) && user.password);
}

function logoutLocal() {
  localStorage.removeItem(STORE_KEYS.user);
}

function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = "login.html";
  }
}