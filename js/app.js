// FreshBoks Application State & Logic
let cart = JSON.parse(localStorage.getItem("freshboks_cart")) || [];
let activeCategory = "all";
let searchQuery = "";
let sortBy = "featured";
let discountRate = 0;

const TRACKING_STAGES = [
  { title: "Pesanan Diterima", desc: "Order terkonfirmasi dan diteruskan ke hub panen." },
  { title: "Sedang Dipanen & Dikemas", desc: "Tim kami menimbang bahan segar sesuai porsi pesanan." },
  { title: "Kurir Menuju Lokasi Anda", desc: "Paket dalam perjalanan dengan box berpendingin." },
  { title: "Pesanan Tiba di Tujuan", desc: "Selamat memasak bersama FreshBoks!" }
];
let currentTrackingIndex = 1;

// Currency formatter
function formatRupiah(amount) {
  return "Rp" + amount.toLocaleString("id-ID");
}

function saveCart() {
  localStorage.setItem("freshboks_cart", JSON.stringify(cart));
}

// Filter and Render Catalog
function renderProducts() {
  const grid = document.getElementById("productGrid");
  let filtered = PRODUCTS.filter((item) => {
    const matchCat = activeCategory === "all" || item.category === activeCategory;
    const matchQuery =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchQuery;
  });

  if (sortBy === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  }

  document.getElementById("productCountLabel").textContent = `Menampilkan ${filtered.length} produk tersedia`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-12 bg-white rounded-3xl border border-slate-200">
        <p class="text-3xl mb-2">🥗</p>
        <p class="font-bold text-slate-800">Produk tidak ditemukan</p>
        <p class="text-xs text-slate-500 mt-1">Coba kata kunci lain atau pilih kategori berbeda.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (product) => `
      <div class="product-card bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs flex flex-col justify-between">
        <div>
          <!-- Visual Banner -->
          <div onclick="openProductDetail(${product.id})" class="cursor-pointer bg-gradient-to-br from-emerald-50 to-lime-50 h-40 flex items-center justify-center relative">
            <span class="text-6xl select-none">${product.emoji}</span>
            <span class="absolute top-3 left-3 bg-white/95 text-[#15803D] text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs">
              ${product.badge}
            </span>
            <span class="absolute bottom-3 right-3 bg-slate-900/75 text-white text-[11px] px-2.5 py-0.5 rounded-full">
              ⏱️ ${product.prepTime}
            </span>
          </div>

          <!-- Content -->
          <div class="p-4">
            <p class="text-[11px] font-semibold text-[#16A34A] uppercase tracking-wide">${product.categoryLabel}</p>
            <h3 onclick="openProductDetail(${product.id})" class="cursor-pointer font-bold text-slate-900 text-base mt-0.5 hover:text-[#16A34A] transition line-clamp-1">
              ${product.name}
            </h3>
            <p class="text-xs text-slate-500 mt-1 line-clamp-2">${product.description}</p>
          </div>
        </div>

        <div class="px-4 pb-4 pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <p class="text-[11px] text-slate-400">${product.unit}</p>
            <p class="text-base font-extrabold text-slate-900">${formatRupiah(product.price)}</p>
          </div>
          <div class="flex items-center gap-1.5">
            ${
              product.category === "mealkit"
                ? `<button onclick="openProductDetail(${product.id})" class="px-2.5 py-2 rounded-xl border border-slate-200 hover:border-[#16A34A] text-xs font-semibold text-slate-700 transition" title="Lihat Resep">Resep</button>`
                : ""
            }
            <button onclick="addToCart(${product.id})" class="bg-[#16A34A] hover:bg-[#15803D] text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-xs transition">
              + Keranjang
            </button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function filterCategory(category) {
  activeCategory = category;
  document.querySelectorAll(".cat-btn").forEach((btn) => {
    if (btn.dataset.category === category) {
      btn.classList.add("bg-[#16A34A]", "text-white");
      btn.classList.remove("bg-slate-100", "text-slate-700");
    } else {
      btn.classList.remove("bg-[#16A34A]", "text-white");
      btn.classList.add("bg-slate-100", "text-slate-700");
    }
  });
  renderProducts();
}

// Product & Recipe Detail Modal
function openProductDetail(productId) {
  const item = PRODUCTS.find((p) => p.id === productId);
  if (!item) return;

  const modal = document.getElementById("detailModal");
  const content = document.getElementById("detailModalContent");

  content.innerHTML = `
    <div class="flex items-center gap-4 mb-5">
      <div class="w-20 h-20 rounded-2xl bg-emerald-50 flex items-center justify-center text-5xl shrink-0">
        ${item.emoji}
      </div>
      <div>
        <span class="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full mb-1">${item.categoryLabel}</span>
        <h3 class="text-xl font-extrabold text-slate-900">${item.name}</h3>
        <p class="text-xs text-slate-500 mt-0.5">${item.unit} • ⏱️ ${item.prepTime} • 🔥 ${item.calories}</p>
      </div>
    </div>

    <p class="text-sm text-slate-600 mb-5">${item.description}</p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <div class="bg-slate-50 p-4 rounded-2xl border border-slate-200/70">
        <h4 class="font-bold text-sm text-slate-900 mb-2">📦 Isi Dalam Boks (Sudah Ditimbang)</h4>
        <ul class="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
          ${item.ingredients.map((ing) => `<li>${ing}</li>`).join("")}
        </ul>
      </div>
      <div class="bg-emerald-50/60 p-4 rounded-2xl border border-emerald-200/70">
        <h4 class="font-bold text-sm text-slate-900 mb-2">👨‍🍳 Langkah Memasak Praktis</h4>
        <ol class="space-y-1.5 text-xs text-slate-700 list-decimal pl-4">
          ${item.steps.map((step) => `<li>${step}</li>`).join("")}
        </ol>
      </div>
    </div>

    <div class="flex items-center justify-between pt-4 border-t border-slate-200">
      <div>
        <p class="text-xs text-slate-400">Harga Paket</p>
        <p class="text-xl font-extrabold text-slate-900">${formatRupiah(item.price)}</p>
      </div>
      <button onclick="addToCart(${item.id}); closeDetailModal();" class="bg-[#16A34A] hover:bg-[#15803D] text-white font-bold px-6 py-3 rounded-xl text-sm shadow transition">
        + Tambah ke Keranjang
      </button>
    </div>
  `;

  modal.classList.remove("hidden");
}

function closeDetailModal() {
  document.getElementById("detailModal").classList.add("hidden");
}

// Cart Management
function addToCart(productId) {
  const existing = cart.find((c) => c.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    const prod = PRODUCTS.find((p) => p.id === productId);
    cart.push({ id: prod.id, name: prod.name, price: prod.price, emoji: prod.emoji, unit: prod.unit, qty: 1 });
  }
  saveCart();
  updateCartUI();
}

function changeQty(productId, delta) {
  const idx = cart.findIndex((c) => c.id === productId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartBadge").textContent = totalItems;

  const container = document.getElementById("cartItemsContainer");
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12">
        <p class="text-4xl mb-2">🛒</p>
        <p class="font-bold text-slate-800 text-sm">Keranjang masih kosong</p>
        <p class="text-xs text-slate-500 mt-1">Pilih meal kit atau sayur segar favoritmu!</p>
      </div>
    `;
  } else {
    container.innerHTML = cart
      .map(
        (item) => `
        <div class="flex items-center justify-between gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200/70">
          <div class="flex items-center gap-3">
            <span class="text-2xl">${item.emoji}</span>
            <div>
              <p class="text-xs font-bold text-slate-900 line-clamp-1">${item.name}</p>
              <p class="text-[11px] text-slate-500">${formatRupiah(item.price)} • ${item.unit}</p>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button onclick="changeQty(${item.id}, -1)" class="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-100">-</button>
            <span class="text-xs font-bold w-4 text-center">${item.qty}</span>
            <button onclick="changeQty(${item.id}, 1)" class="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold text-slate-700 hover:bg-slate-100">+</button>
          </div>
        </div>
      `
      )
      .join("");
  }

  // Calculate Totals
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = Math.round(subtotal * discountRate);
  const shipping = subtotal === 0 ? 0 : subtotal >= 100000 ? 0 : 10000;
  const total = Math.max(0, subtotal - discount + shipping);

  document.getElementById("subtotalText").textContent = formatRupiah(subtotal);
  document.getElementById("discountText").textContent = `-${formatRupiah(discount)}`;
  document.getElementById("shippingText").textContent = shipping === 0 && subtotal > 0 ? "GRATIS" : formatRupiah(shipping);
  document.getElementById("totalText").textContent = formatRupiah(total);
  document.getElementById("checkoutBtn").disabled = cart.length === 0;
}

// Live Tracking Renderer
function renderTrackingSteps() {
  const container = document.getElementById("trackingSteps");
  container.innerHTML = TRACKING_STAGES.map((stage, idx) => {
    const done = idx <= currentTrackingIndex;
    return `
      <div class="flex items-start gap-3">
        <div class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
          done ? "bg-[#16A34A] text-white" : "bg-slate-200 text-slate-500"
        }">
          ${done ? "✓" : idx + 1}
        </div>
        <div>
          <p class="text-xs font-bold ${done ? "text-slate-900" : "text-slate-400"}">${stage.title}</p>
          <p class="text-[11px] text-slate-500">${stage.desc}</p>
        </div>
      </div>
    `;
  }).join("");
}

// Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartUI();
  renderTrackingSteps();

  // Category buttons
  document.querySelectorAll(".cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => filterCategory(btn.dataset.category));
  });

  // Search & Sort
  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    sortBy = e.target.value;
    renderProducts();
  });

  // Area Selector
  document.getElementById("areaSelect").addEventListener("change", (e) => {
    document.getElementById("cartAreaLabel").textContent = e.target.value;
  });

  // Modals & Drawers
  document.getElementById("closeDetailModal").addEventListener("click", closeDetailModal);
  document.getElementById("openCartBtn").addEventListener("click", () => {
    document.getElementById("cartDrawer").classList.remove("hidden");
  });
  document.getElementById("closeCartBtn").addEventListener("click", () => {
    document.getElementById("cartDrawer").classList.add("hidden");
  });
  document.getElementById("cartBackdrop").addEventListener("click", () => {
    document.getElementById("cartDrawer").classList.add("hidden");
  });

  // Promo Code
  document.getElementById("applyPromoBtn").addEventListener("click", () => {
    const code = document.getElementById("promoInput").value.trim().toUpperCase();
    const msg = document.getElementById("promoMessage");
    msg.classList.remove("hidden", "text-emerald-600", "text-red-600");

    if (code === "FRESHBOKS20") {
      discountRate = 0.2;
      msg.textContent = "Kode FRESHBOKS20 berhasil! Diskon 20% diterapkan.";
      msg.classList.add("text-emerald-600");
    } else {
      discountRate = 0;
      msg.textContent = "Kode promo tidak valid. Coba FRESHBOKS20.";
      msg.classList.add("text-red-600");
    }
    updateCartUI();
  });

  // Checkout Flow
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    const slot = document.getElementById("deliverySlot").value;
    const orderNum = "FB-" + Math.floor(100000 + Math.random() * 900000);
    document.getElementById("orderIdLabel").textContent = `Order #${orderNum}`;
    document.getElementById("orderSlotLabel").textContent = `Estimasi tiba: ${slot}`;

    cart = [];
    saveCart();
    updateCartUI();
    currentTrackingIndex = 0;
    renderTrackingSteps();

    document.getElementById("cartDrawer").classList.add("hidden");
    document.getElementById("trackerModal").classList.remove("hidden");
  });

  // Order Tracker Modal
  document.getElementById("openTrackerBtn").addEventListener("click", () => {
    document.getElementById("trackerModal").classList.remove("hidden");
  });
  document.getElementById("closeTrackerModal").addEventListener("click", () => {
    document.getElementById("trackerModal").classList.add("hidden");
  });
  document.getElementById("advanceStatusBtn").addEventListener("click", () => {
    if (currentTrackingIndex < TRACKING_STAGES.length - 1) {
      currentTrackingIndex += 1;
      renderTrackingSteps();
    }
  });
});
