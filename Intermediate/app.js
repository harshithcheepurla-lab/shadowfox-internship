const PRODUCTS = [
  {
    id: "barrier-serum",
    name: "Botanical Barrier Serum",
    category: "Serums",
    price: 38,
    volume: "30 ml / 1.0 fl oz",
    badge: "Bestseller",
    featured: true,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    description: "A fast-absorbing daily humectant serum powered by plant-derived squalane and centella asiatica to calm visible redness and reinforce your moisture barrier.",
    ingredients: "Aqua, Squalane, Glycerin, Centella Asiatica Extract, Panthenol, Sodium Hyaluronate, Allantoin.",
    usage: "Apply 2–3 drops onto damp skin morning and evening before moisturizer."
  },
  {
    id: "cloud-cleanser",
    name: "Chamomile Cloud Cleanser",
    category: "Cleansers",
    price: 26,
    volume: "120 ml / 4.0 fl oz",
    badge: "Gentle pH",
    featured: true,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
    description: "A sulfate-free gel-to-milk cleanser infused with chamomile flower water and oat amino acids to lift sunscreen and impurities without tightness.",
    ingredients: "Anthemis Nobilis Flower Water, Coco-Glucoside, Oat Amino Acids, Glycerin, Aloe Barbadensis Leaf Juice.",
    usage: "Massage onto wet skin for 30 seconds, then rinse thoroughly with lukewarm water."
  },
  {
    id: "ceramide-cream",
    name: "Deep Moisture Ceramide Cream",
    category: "Moisturizers",
    price: 44,
    volume: "50 ml / 1.7 fl oz",
    badge: "Top Rated",
    featured: true,
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=800&q=80",
    description: "Rich yet breathable whipped cream formulated with triple ceramides and shea butter to lock in 24-hour hydration for dry or sensitized skin.",
    ingredients: "Aqua, Butyrospermum Parkii Butter, Ceramide NP, Ceramide AP, Phytosphingosine, Niacinamide, Tocopherol.",
    usage: "Warm a pearl-sized amount between fingertips and press gently into face and neck."
  },
  {
    id: "neroli-mist",
    name: "Neroli & Green Tea Mist",
    category: "Cleansers",
    price: 28,
    volume: "100 ml / 3.4 fl oz",
    badge: "New",
    featured: false,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80",
    description: "An ultra-fine antioxidant facial mist crafted with steam-distilled orange blossom and green tea polyphenols to refresh dull skin anytime.",
    ingredients: "Citrus Aurantium Amara Flower Water, Camellia Sinensis Leaf Extract, Betaine, Panthenol.",
    usage: "Hold 8 inches away and mist generously over clean skin or throughout the day."
  },
  {
    id: "bakuchiol-oil",
    name: "Bakuchiol Renewal Night Oil",
    category: "Serums",
    price: 48,
    volume: "30 ml / 1.0 fl oz",
    badge: "Plant Retinol",
    featured: false,
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80",
    description: "A gentle plant-based retinol alternative blended into cold-pressed rosehip and jojoba oils to smooth fine lines overnight without irritation.",
    ingredients: "Simmondsia Chinensis Seed Oil, Rosa Canina Fruit Oil, Bakuchiol (1%), Squalane, Bisabolol.",
    usage: "Press 3–4 drops as the final step of your evening skincare ritual."
  },
  {
    id: "mineral-sunscreen",
    name: "Daily Mineral Dew SPF 40",
    category: "Moisturizers",
    price: 36,
    volume: "50 ml / 1.7 fl oz",
    badge: "Zero Cast",
    featured: false,
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80",
    description: "Broad-spectrum non-nano zinc oxide protection suspended in a dewy botanical emulsion that blends invisibly across all skin tones.",
    ingredients: "Zinc Oxide (18%), Aqua, Caprylic/Capric Triglyceride, Squalane, Ectoin, Vitamin E.",
    usage: "Apply generously every morning 15 minutes before sun exposure."
  }
];

let cart = JSON.parse(localStorage.getItem("verdant_cart")) || [];

function saveCart() {
  localStorage.setItem("verdant_cart", JSON.stringify(cart));
  updateCartUI();
}

function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...product, qty });
  }
  saveCart();
  openCart();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }
  saveCart();
}

function updateCartUI() {
  const countEl = document.getElementById("cart-count");
  const itemsEl = document.getElementById("cart-items");
  const subtotalEl = document.getElementById("cart-subtotal");

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (countEl) countEl.textContent = totalItems;
  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;

  if (itemsEl) {
    if (cart.length === 0) {
      itemsEl.innerHTML = `<p style="color: var(--muted); text-align:center; margin-top:2rem;">Your bag is currently empty.</p>`;
    } else {
      itemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <div style="font-size:0.85rem; color:var(--accent); font-weight:600;">$${item.price}</div>
            <div class="cart-item-controls">
              <button onclick="changeQty('${item.id}', -1)">−</button>
              <span>${item.qty}</span>
              <button onclick="changeQty('${item.id}', 1)">+</button>
            </div>
          </div>
        </div>
      `).join("");
    }
  }
}

function openCart() {
  document.getElementById("cart-drawer")?.classList.add("open");
  document.getElementById("cart-overlay")?.classList.add("open");
}

function closeCart() {
  document.getElementById("cart-drawer")?.classList.remove("open");
  document.getElementById("cart-overlay")?.classList.remove("open");
}

function checkoutDemo() {
  if (cart.length === 0) return alert("Your cart is empty!");
  alert("Thank you for your VERDANT order! This is a frontend demo checkout.");
  cart = [];
  saveCart();
  closeCart();
}

function createProductCard(p) {
  return `
    <article class="product-card">
      <a href="product.html?id=${p.id}" class="card-img-wrap">
        <span class="badge">${p.badge}</span>
        <img src="${p.image}" alt="${p.name}">
      </a>
      <div class="card-body">
        <span class="card-cat">${p.category}</span>
        <a href="product.html?id=${p.id}" class="card-title">${p.name}</a>
        <div class="card-price">$${p.price}.00</div>
        <div class="card-actions">
          <a href="product.html?id=${p.id}" class="btn-outline">Details</a>
          <button class="btn-add" onclick="addToCart('${p.id}')">Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

// Page-specific rendering on load
document.addEventListener("DOMContentLoaded", () => {
  updateCartUI();

  // 1. Homepage Featured Products
  const featuredGrid = document.getElementById("featured-grid");
  if (featuredGrid) {
    const featured = PRODUCTS.filter(p => p.featured);
    featuredGrid.innerHTML = featured.map(createProductCard).join("");
  }

  // 2. Shop Page All Products + Filters
  const shopGrid = document.getElementById("shop-grid");
  if (shopGrid) {
    const renderShop = (category = "All") => {
      const list = category === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === category);
      shopGrid.innerHTML = list.map(createProductCard).join("");
    };
    renderShop();

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderShop(btn.dataset.category);
      });
    });
  }

  // 3. Product Detail Page
  const pdpContainer = document.getElementById("pdp-container");
  if (pdpContainer) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || PRODUCTS[0].id;
    const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
    let selectedQty = 1;

    pdpContainer.innerHTML = `
      <div class="pdp-grid">
        <div class="pdp-image">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="pdp-info">
          <span class="eyebrow">${product.category} • ${product.volume}</span>
          <h1>${product.name}</h1>
          <div class="pdp-price">$${product.price}.00</div>
          <p class="pdp-desc">${product.description}</p>
          <div class="qty-row">
            <div class="qty-box">
              <button id="qty-minus">−</button>
              <span id="qty-val">1</span>
              <button id="qty-plus">+</button>
            </div>
            <button class="btn-primary" id="pdp-add-btn">Add to Bag — $${product.price}</button>
          </div>
          <div class="pdp-meta">
            <h4>Key Ingredients</h4>
            <p>${product.ingredients}</p>
          </div>
          <div class="pdp-meta">
            <h4>How to Use</h4>
            <p>${product.usage}</p>
          </div>
        </div>
      </div>
    `;

    const qtyVal = document.getElementById("qty-val");
    const addBtn = document.getElementById("pdp-add-btn");
    document.getElementById("qty-minus").onclick = () => {
      if (selectedQty > 1) {
        selectedQty--;
        qtyVal.textContent = selectedQty;
        addBtn.textContent = `Add to Bag — $${product.price * selectedQty}`;
      }
    };
    document.getElementById("qty-plus").onclick = () => {
      selectedQty++;
      qtyVal.textContent = selectedQty;
      addBtn.textContent = `Add to Bag — $${product.price * selectedQty}`;
    };
    addBtn.onclick = () => addToCart(product.id, selectedQty);
  }
});