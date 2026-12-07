/* =========================================================
   SUPER LANKA SUPERMARKET MANAGEMENT SYSTEM
   Smart Shopping Assistant — Web Application Logic
   ========================================================= */

(function () {
  const STORAGE_KEY = "superlanka_state_v1";

  const INITIAL_PRODUCTS = [
    ["101", "Basmathi Rice 1kg", "Groceries", 400.00, 50],
    ["102", "Nadu Rice 1kg", "Groceries", 220.0, 30],
    ["103", "Keeri Samba Rice 1kg", "Groceries", 190.0, 25],
    ["104", "Dhal 500g", "Groceries", 250.0, 50],
    ["105", "Green Grams 500g", "Groceries", 180.0, 40],
    ["125", "Tea", "Beverages", 350.0, 100],
    ["106", "Coffee", "Beverages", 600.0, 100],
    ["107", "Milk", "Beverages", 120.0, 88],
    ["108", "Necto", "Beverages", 280.0, 50],
    ["109", "Orange Crush", "Beverages", 280.0, 30],
    ["110", "Ice cream", "Beverages", 150.0, 20],
    ["111", "Lysol", "Household", 300.0, 30],
    ["112", "Detergent", "Household", 290.0, 20],
    ["113", "Signal Toothpaste", "Household", 220.0, 20],
    ["114", "Pears Baby Soap", "Household", 300.0, 30],
    ["115", "Lifebuoy Soap", "Household", 180.0, 30],
    ["116", "Clogard Toothpaste", "Household", 140.0, 50],
    ["117", "Vim soap", "Household", 130.0, 30],
    ["118", "Wheat Flour 1kg", "Groceries", 130.0, 30],
    ["119", "Kurakkan Flour 1kg", "Groceries", 125.0, 20],
    ["120", "Rice Flour", "Groceries", 125.0, 30],
    ["121", "Prima Kottu Me", "Groceries", 300.0, 30],
    ["122", "Maggi Noodles", "Groceries", 300.0, 30],
    ["123", "Signal Toothbrush", "Groceries", 120.0, 30],
    ["124", "Clear Mens Shampoo", "Household", 280.0, 50],
    ["126", "White Sugar 1kg", "Groceries", 260.0, 50],
    ["129", "Coconut Oil 500ml", "Groceries", 765.0, 25],
    ["130", "Cooking Salt 400g", "Groceries", 150.0, 40],
    ["131", "Banana 1kg", "Fruits", 260.0, 30],
    ["132", "Papaya 1kg", "Fruits", 210.0, 25],
    ["133", "Apple 1kg", "Fruits", 1990.0, 15],
    ["134", "Orange 1kg", "Fruits", 2190.0, 15],
    ["135", "Potato 1kg", "Vegetables", 430.0, 40],
    ["136", "Tomato 1kg", "Vegetables", 790.0, 30],
    ["137", "Carrot 1kg", "Vegetables", 900.0, 25],
    ["138", "Big Onion 1kg", "Vegetables", 430.0, 30],
    ["139", "Pumpkin 1kg", "Vegetables", 210.0, 25],
    ["140", "Green Chillies 250g", "Vegetables", 200.0, 20],
    ["141", "Garlic 250g", "Vegetables", 223.0, 20],
    ["142", "Lifebuoy Hand Wash", "Personal Care", 450.0, 20],
    ["143", "Head & Shoulders Shampoo", "Personal Care", 850.0, 15],
    ["144", "Closeup Toothpaste", "Personal Care", 350.0, 25],
    ["145", "Sunlight Dishwash Liquid", "Household", 400.0, 25],
    ["146", "Harpic Toilet Cleaner", "Household", 650.0, 20],
    ["147", "Surf Excel Detergent 1kg", "Household", 900.0, 20],
    ["248", "Baby Shampoo 200ml", "Personal Care", 650.0, 15],
    ["249", "Face Wash 100ml", "Personal Care", 750.0, 15],
    ["250", "Body Lotion 200ml", "Personal Care", 850.0, 15],
    ["251", "Hair Oil 200ml", "Personal Care", 550.0, 20],
    ["252", "Toothbrush Medium", "Personal Care", 180.0, 30],
    ["253", "Bathing Sponge", "Personal Care", 250.0, 20]
  ];

  // Application State
  let state = loadState();
  let ui = {
    activeView: "main",
    customerCategory: "All",
    customerSearch: "",
    customerExactId: null,
    customerSort: "default",
    customerDisplayMode: "grid", // 'grid' | 'table'
    officerLoggedIn: false,
    officerTab: "inventory",
    officerSearch: "",
    editingProductId: null
  };

  function cloneInitialProducts() {
    return INITIAL_PRODUCTS.map((p) => [p[0], p[1], p[2], Number(p[3]), Number(p[4])]);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.products) && Array.isArray(parsed.sales)) {
          return {
            products: parsed.products,
            sales: parsed.sales,
            cart: Array.isArray(parsed.cart) ? parsed.cart : [],
            receipts: Array.isArray(parsed.receipts) ? parsed.receipts : [],
            categoryRevenue: parsed.categoryRevenue || {}
          };
        }
      }
    } catch (_) {
      // Fallback to fresh defaults if storage is unavailable
    }
    return {
      products: cloneInitialProducts(),
      sales: [0, 0.0],
      cart: [],
      receipts: [],
      categoryRevenue: {}
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage quota issues
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatRs(amount) {
    return "Rs. " + Number(amount).toFixed(2);
  }

  function roundMoney(num) {
    return Math.round(num * 100) / 100;
  }

  function findProduct(productId) {
    return state.products.find((p) => p[0] === productId) || null;
  }

  function getCategories() {
    const order = ["Groceries", "Beverages", "Fruits", "Vegetables", "Household", "Personal Care"];
    const present = new Set(state.products.map((p) => p[2]));
    const result = order.filter((c) => present.has(c));
    for (const c of present) {
      if (!result.includes(c)) result.push(c);
    }
    return result;
  }

  function showToast(message, type = "info") {
    const stack = document.getElementById("toast-stack");
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    const icon = type === "success" ? "✅" : type === "error" ? "⚠️" : "ℹ️";
    el.innerHTML = `<span>${icon}</span><span>${escapeHtml(message)}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3400);
  }

  // ---------- View Navigation ----------
  function switchView(viewName) {
    // Match Python behavior: leaving customer portal with unpurchased cart discards cart
    if (ui.activeView === "customer" && viewName !== "customer" && state.cart.length > 0) {
      state.cart = [];
      saveState();
      showToast("The unpurchased cart was discarded, stock remained unchanged.", "info");
    }

    ui.activeView = viewName;

    document.querySelectorAll(".view-section").forEach((sec) => sec.classList.add("hidden"));
    document.getElementById(`view-${viewName}`).classList.remove("hidden");

    document.querySelectorAll(".nav-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.view === viewName);
    });

    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ---------- Main Menu Rendering ----------
  function renderMainMenu() {
    const totalProducts = state.products.length;
    const totalStock = state.products.reduce((sum, p) => sum + Number(p[4]), 0);

    document.getElementById("stat-total-products").textContent = totalProducts;
    document.getElementById("stat-total-stock").textContent = totalStock.toLocaleString();
    document.getElementById("stat-total-sales").textContent = formatRs(state.sales[1]);

    const showcase = document.getElementById("main-category-showcase");
    const categories = getCategories();
    showcase.innerHTML = categories
      .map((cat) => {
        const count = state.products.filter((p) => p[2] === cat).length;
        const imgSrc =
          (window.SuperLankaVisuals && window.SuperLankaVisuals.categoryBanners[cat]) ||
          "assets/cat-groceries.svg";
        return `
          <button type="button" class="category-tile" data-jump-category="${escapeHtml(cat)}">
            <img src="${imgSrc}" alt="${escapeHtml(cat)}" />
            <div class="category-tile-body">
              <div class="category-tile-name">${escapeHtml(cat)}</div>
              <div class="category-tile-count">${count} products</div>
            </div>
          </button>
        `;
      })
      .join("");
  }

  // ---------- Customer Portal Rendering ----------
  function getFilteredCustomerProducts() {
    let items = [...state.products];

    if (ui.customerExactId !== null) {
      const exact = findProduct(ui.customerExactId);
      return exact ? [exact] : [];
    }

    if (ui.customerCategory !== "All") {
      items = items.filter((p) => p[2] === ui.customerCategory);
    }

    const q = ui.customerSearch.trim().toLowerCase();
    if (q) {
      items = items.filter(
        (p) =>
          p[0].toLowerCase().includes(q) ||
          p[1].toLowerCase().includes(q) ||
          p[2].toLowerCase().includes(q)
      );
    }

    if (ui.customerSort === "id-asc") {
      items.sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true }));
    } else if (ui.customerSort === "price-asc") {
      items.sort((a, b) => Number(a[3]) - Number(b[3]));
    } else if (ui.customerSort === "price-desc") {
      items.sort((a, b) => Number(b[3]) - Number(a[3]));
    } else if (ui.customerSort === "name-asc") {
      items.sort((a, b) => a[1].localeCompare(b[1]));
    }

    return items;
  }

  function getCartQuantity(productId) {
    const found = state.cart.find((c) => c[0] === productId);
    return found ? found[1] : 0;
  }

  function renderCustomerPortal() {
    const cats = ["All", ...getCategories()];
    const pillsWrap = document.getElementById("customer-category-pills");
    pillsWrap.innerHTML = cats
      .map(
        (cat) => `
          <button type="button" class="filter-chip ${ui.customerCategory === cat && ui.customerExactId === null ? "active" : ""}" data-cat="${escapeHtml(cat)}">
            ${escapeHtml(cat)}
          </button>
        `
      )
      .join("");

    const items = getFilteredCustomerProducts();
    const grid = document.getElementById("customer-products-grid");
    const tableWrap = document.getElementById("customer-products-table-wrap");
    const tbody = document.getElementById("customer-products-tbody");
    const emptyState = document.getElementById("customer-empty-state");
    const modeBtn = document.getElementById("toggle-display-mode-btn");

    modeBtn.textContent = ui.customerDisplayMode === "grid" ? "☰ Table View" : "▦ Card View";

    if (items.length === 0) {
      grid.classList.add("hidden");
      tableWrap.classList.add("hidden");
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");

    if (ui.customerDisplayMode === "grid") {
      grid.classList.remove("hidden");
      tableWrap.classList.add("hidden");

      grid.innerHTML = items
        .map((p) => {
          const [id, name, cat, price, stock] = p;
          const inCart = getCartQuantity(id);
          const remaining = Number(stock) - inCart;
          const stockClass = stock === 0 ? "stock-out" : stock <= 5 ? "stock-low" : "stock-ok";
          const stockLabel = stock === 0 ? "Out of stock" : stock <= 5 ? `Low: ${stock}` : `Stock: ${stock}`;
          const imgUrl = window.SuperLankaVisuals ? window.SuperLankaVisuals.getProductImage(p) : "";

          return `
            <article class="product-card">
              <div class="product-media">
                <img src="${imgUrl}" alt="${escapeHtml(name)}" />
                <span class="product-id-tag">#${escapeHtml(id)}</span>
                <span class="stock-tag ${stockClass}">${stockLabel}</span>
              </div>
              <div class="product-body">
                <span class="product-cat">${escapeHtml(cat)}</span>
                <h3 class="product-name">${escapeHtml(name)}</h3>
                ${inCart > 0 ? `<div class="in-cart-pill">In Cart: ${inCart}</div>` : ""}
                <div class="product-price-row">
                  <span class="product-price">${formatRs(price)}</span>
                  <span class="product-stock-text">Avail: ${Math.max(0, remaining)}</span>
                </div>
                <div class="product-add-row">
                  <input
                    type="number"
                    min="1"
                    max="${Math.max(1, remaining)}"
                    value="1"
                    class="qty-input"
                    data-qty-input="${escapeHtml(id)}"
                    aria-label="Quantity for ${escapeHtml(name)}"
                    ${remaining <= 0 ? "disabled" : ""}
                  />
                  <button
                    type="button"
                    class="btn btn-primary btn-sm"
                    style="flex: 1;"
                    data-add-cart="${escapeHtml(id)}"
                    ${remaining <= 0 ? "disabled" : ""}
                  >
                    ${stock === 0 ? "Out of Stock" : remaining <= 0 ? "Max in Cart" : "+ Add to Cart"}
                  </button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    } else {
      grid.classList.add("hidden");
      tableWrap.classList.remove("hidden");

      tbody.innerHTML = items
        .map((p) => {
          const [id, name, cat, price, stock] = p;
          const inCart = getCartQuantity(id);
          const remaining = Number(stock) - inCart;
          return `
            <tr>
              <td class="mono"><strong>${escapeHtml(id)}</strong></td>
              <td>
                <strong>${escapeHtml(name)}</strong>
                ${inCart > 0 ? `<span class="in-cart-pill" style="margin-left:8px;">In Cart: ${inCart}</span>` : ""}
              </td>
              <td>${escapeHtml(cat)}</td>
              <td class="text-right mono">${Number(price).toFixed(2)}</td>
              <td class="text-right mono">${stock}</td>
              <td class="text-right">
                <div style="display: inline-flex; gap: 6px; align-items: center;">
                  <input type="number" min="1" value="1" class="qty-input" style="width: 56px; padding: 5px;" data-qty-input="${escapeHtml(id)}" ${remaining <= 0 ? "disabled" : ""} />
                  <button type="button" class="btn btn-primary btn-sm" data-add-cart="${escapeHtml(id)}" ${remaining <= 0 ? "disabled" : ""}>Add</button>
                </div>
              </td>
            </tr>
          `;
        })
        .join("");
    }
  }

  function addToCart(productId, rawQty) {
    const product = findProduct(productId);
    if (!product) {
      showToast("Invalid product ID.", "error");
      return;
    }

    const strVal = String(rawQty).trim();
    if (!/^\d+$/.test(strVal) || strVal.length > 9 || Number(strVal) < 1) {
      showToast("Invalid quantity!", "error");
      return;
    }

    const quantity = Number(strVal);
    const existing = state.cart.find((item) => item[0] === productId);
    const previous = existing ? existing[1] : 0;
    const stock = Number(product[4]);

    if (previous + quantity > stock) {
      showToast(`Insufficient stock. Available to add: ${Math.max(0, stock - previous)}`, "error");
      return;
    }

    if (existing) {
      existing[1] += quantity;
    } else {
      state.cart.push([productId, quantity]);
    }

    saveState();
    showToast(`Added ${quantity} × ${product[1]} to cart.`, "success");
    renderAll();
  }

  // ---------- Cart Drawer & Checkout ----------
  function renderCart() {
    const totalCount = state.cart.reduce((sum, item) => sum + item[1], 0);
    document.getElementById("nav-cart-count").textContent = totalCount;
    document.getElementById("drawer-item-count").textContent =
      totalCount === 1 ? "1 item in cart" : `${totalCount} items in cart`;

    const container = document.getElementById("cart-drawer-items");
    let totalBill = 0;

    if (state.cart.length === 0) {
      container.innerHTML = `
        <div style="text-align:center; padding: 48px 16px; color: var(--text-muted);">
          <div style="font-size: 2.5rem; margin-bottom: 10px;">🛒</div>
          <p style="font-weight: 700; color: var(--text-main); margin-bottom: 4px;">You don't have anything in your cart!</p>
          <p style="font-size: 0.85rem;">Add groceries or fresh produce from the Customer Portal.</p>
        </div>
      `;
      document.getElementById("cart-total-bill").textContent = formatRs(0);
      return;
    }

    container.innerHTML = state.cart
      .map((item) => {
        const product = findProduct(item[0]);
        if (!product) return "";
        const price = Number(product[3]);
        const subtotal = roundMoney(price * item[1]);
        totalBill += subtotal;
        const imgUrl = window.SuperLankaVisuals ? window.SuperLankaVisuals.getProductImage(product) : "";

        return `
          <div class="cart-item">
            <img src="${imgUrl}" alt="${escapeHtml(product[1])}" />
            <div>
              <div class="cart-item-title">${escapeHtml(product[1])}</div>
              <div class="cart-item-meta">${formatRs(price)} &times; ${item[1]}</div>
              <div class="qty-stepper">
                <button type="button" data-cart-dec="${escapeHtml(item[0])}" aria-label="Decrease quantity">-</button>
                <span>${item[1]}</span>
                <button type="button" data-cart-inc="${escapeHtml(item[0])}" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <div style="text-align: right;">
              <div style="font-weight: 800; font-size: 0.94rem;">${formatRs(subtotal)}</div>
              <button type="button" class="btn btn-ghost btn-sm" style="color: var(--danger); padding: 4px 6px;" data-cart-remove="${escapeHtml(item[0])}">
                Remove
              </button>
            </div>
          </div>
        `;
      })
      .join("");

    totalBill = roundMoney(totalBill);
    document.getElementById("cart-total-bill").textContent = formatRs(totalBill);
  }

  function openCartDrawer() {
    renderCart();
    document.getElementById("cart-drawer-backdrop").classList.remove("hidden");
  }

  function closeCartDrawer() {
    document.getElementById("cart-drawer-backdrop").classList.add("hidden");
  }

  function cancelCart() {
    state.cart = [];
    saveState();
    renderAll();
    showToast("Cancelling cart, stock not changed.", "info");
  }

  function openModal(html) {
    document.getElementById("modal-content").innerHTML = html;
    document.getElementById("modal-backdrop").classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("modal-backdrop").classList.add("hidden");
  }

  function startCheckout() {
    if (state.cart.length === 0) {
      showToast("Your cart is empty.", "error");
      return;
    }

    for (const item of state.cart) {
      const product = findProduct(item[0]);
      if (!product) {
        showToast(`Product ID '${item[0]}' no longer exists.`, "error");
        return;
      }
      if (item[1] > Number(product[4])) {
        showToast(`There are not enough "${product[1]}".`, "error");
        return;
      }
    }

    let total = 0;
    const rowsHtml = state.cart
      .map((item) => {
        const p = findProduct(item[0]);
        const price = Number(p[3]);
        const sub = roundMoney(price * item[1]);
        total += sub;
        return `
          <div class="receipt-line">
            <span>${escapeHtml(p[1])} &times; ${item[1]}</span>
            <span>${formatRs(sub)}</span>
          </div>
        `;
      })
      .join("");

    total = roundMoney(total);
    closeCartDrawer();

    openModal(`
      <h3 style="margin-bottom: 8px; font-size: 1.25rem;">Confirm Purchase</h3>
      <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 16px;">
        Review your itemized bill below. Confirming will deduct stock and generate your official receipt.
      </p>
      <div class="receipt-paper" style="margin-bottom: 18px;">
        ${rowsHtml}
        <div class="receipt-line receipt-total">
          <span>TOTAL BILL</span>
          <span>${formatRs(total)}</span>
        </div>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
        <button type="button" class="btn btn-danger" id="modal-cancel-purchase">No, Cancel Purchase</button>
        <button type="button" class="btn btn-primary" id="modal-confirm-purchase">Yes, Confirm &amp; Pay</button>
      </div>
    `);

    document.getElementById("modal-cancel-purchase").addEventListener("click", () => {
      state.cart = [];
      saveState();
      closeModal();
      renderAll();
      showToast("Purchase cancelled, no changes in stock.", "info");
    });

    document.getElementById("modal-confirm-purchase").addEventListener("click", () => {
      completePurchase();
    });
  }

  function completePurchase() {
    let total = 0;
    const purchasedItems = [];

    for (const item of state.cart) {
      const product = findProduct(item[0]);
      if (!product || item[1] > Number(product[4])) {
        closeModal();
        showToast("Stock changed before checkout. Please review cart.", "error");
        return;
      }
    }

    for (const item of state.cart) {
      const product = findProduct(item[0]);
      product[4] = Number(product[4]) - item[1];
      const sub = roundMoney(Number(product[3]) * item[1]);
      total += sub;

      const cat = product[2];
      state.categoryRevenue[cat] = roundMoney((state.categoryRevenue[cat] || 0) + sub);

      purchasedItems.push({
        id: product[0],
        name: product[1],
        price: Number(product[3]),
        qty: item[1],
        subtotal: sub
      });
    }

    total = roundMoney(total);
    state.sales[0] = Number(state.sales[0]) + 1;
    state.sales[1] = roundMoney(Number(state.sales[1]) + total);

    const receiptRecord = {
      receiptNo: state.sales[0],
      timestamp: new Date().toLocaleString(),
      items: purchasedItems,
      total
    };
    state.receipts.unshift(receiptRecord);
    state.cart = [];
    saveState();
    renderAll();

    const lines = purchasedItems
      .map(
        (it) => `
        <div class="receipt-line">
          <span>${escapeHtml(it.name)} (${it.qty} &times; ${it.price.toFixed(2)})</span>
          <span>${it.subtotal.toFixed(2)}</span>
        </div>
      `
      )
      .join("");

    openModal(`
      <div class="receipt-paper">
        <div class="receipt-header">
          <div style="font-weight: 800; font-size: 1.05rem;">SUPER LANKA SUPERMARKET</div>
          <div>PURCHASE RECEIPT #${receiptRecord.receiptNo}</div>
          <div style="font-size: 0.76rem; color: var(--text-muted);">${escapeHtml(receiptRecord.timestamp)}</div>
        </div>
        ${lines}
        <div class="receipt-line receipt-total">
          <span>TOTAL (Rs.)</span>
          <span>${formatRs(receiptRecord.total)}</span>
        </div>
        <div style="text-align: center; margin-top: 14px; font-weight: 700;">
          Thanks for buying!
        </div>
      </div>
      <div class="no-print" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 18px;">
        <button type="button" class="btn btn-outline" id="modal-print-receipt">🖨️ Print Receipt</button>
        <button type="button" class="btn btn-primary" id="modal-done-receipt">Done</button>
      </div>
    `);

    document.getElementById("modal-print-receipt").addEventListener("click", () => window.print());
    document.getElementById("modal-done-receipt").addEventListener("click", closeModal);
  }

  // ---------- Officer Portal Rendering ----------
  function renderOfficerPortal() {
    const loginView = document.getElementById("officer-login-view");
    const dashView = document.getElementById("officer-dashboard-view");

    if (!ui.officerLoggedIn) {
      loginView.classList.remove("hidden");
      dashView.classList.add("hidden");
      return;
    }

    loginView.classList.add("hidden");
    dashView.classList.remove("hidden");

    const totalUnits = state.products.reduce((s, p) => s + Number(p[4]), 0);
    const lowStockItems = state.products.filter((p) => Number(p[4]) <= 5);

    document.getElementById("kpi-products").textContent = state.products.length;
    document.getElementById("kpi-units").textContent = totalUnits.toLocaleString();
    document.getElementById("kpi-low-stock").textContent = lowStockItems.length;
    document.getElementById("kpi-purchases").textContent = state.sales[0];
    document.getElementById("kpi-revenue").textContent = formatRs(state.sales[1]);

    // Tab switching visibility
    document.querySelectorAll("[data-officer-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.officerTab === ui.officerTab);
    });
    document.querySelectorAll(".officer-tab-panel").forEach((panel) => panel.classList.add("hidden"));
    document.getElementById(`officer-tab-${ui.officerTab}`).classList.remove("hidden");

    // Tab 1: Inventory Table
    const q = ui.officerSearch.trim().toLowerCase();
    const filtered = state.products.filter(
      (p) =>
        !q ||
        p[0].toLowerCase().includes(q) ||
        p[1].toLowerCase().includes(q) ||
        p[2].toLowerCase().includes(q)
    );

    document.getElementById("officer-inventory-tbody").innerHTML = filtered
      .map(
        (p) => `
        <tr>
          <td class="mono"><strong>${escapeHtml(p[0])}</strong></td>
          <td><strong>${escapeHtml(p[1])}</strong></td>
          <td>${escapeHtml(p[2])}</td>
          <td class="text-right mono">${Number(p[3]).toFixed(2)}</td>
          <td class="text-right mono" style="${Number(p[4]) <= 5 ? "color: var(--danger); font-weight: 800;" : ""}">${p[4]}</td>
          <td class="text-right">
            <button type="button" class="btn btn-outline btn-sm" data-edit-product="${escapeHtml(p[0])}">Edit</button>
          </td>
        </tr>
      `
      )
      .join("");

    // Tab 3: Update Product Editor
    const editor = document.getElementById("update-product-editor");
    const editProd = ui.editingProductId ? findProduct(ui.editingProductId) : null;
    if (editProd) {
      editor.classList.remove("hidden");
      document.getElementById("update-prod-img").src = window.SuperLankaVisuals
        ? window.SuperLankaVisuals.getProductImage(editProd)
        : "";
      document.getElementById("update-prod-title").textContent = `#${editProd[0]} — ${editProd[1]}`;
      document.getElementById("update-prod-meta").textContent = `${editProd[2]} • Current Price: ${formatRs(editProd[3])} • Current Stock: ${editProd[4]}`;
      document.getElementById("update-new-price").value = Number(editProd[3]).toFixed(2);
      document.getElementById("update-new-stock").value = Number(editProd[4]);
    } else {
      editor.classList.add("hidden");
    }

    // Tab 4: Low Stock Table
    const lowBody = document.getElementById("officer-lowstock-tbody");
    if (lowStockItems.length === 0) {
      lowBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding: 30px; color: var(--text-muted);">
            No low-stock products (&le; 5 units). All inventory levels are healthy!
          </td>
        </tr>
      `;
    } else {
      lowBody.innerHTML = lowStockItems
        .map(
          (p) => `
          <tr>
            <td class="mono"><strong>${escapeHtml(p[0])}</strong></td>
            <td><strong>${escapeHtml(p[1])}</strong></td>
            <td>${escapeHtml(p[2])}</td>
            <td class="text-right mono">${Number(p[3]).toFixed(2)}</td>
            <td class="text-right mono" style="color: var(--danger); font-weight: 800;">${p[4]}</td>
            <td class="text-right">
              <button type="button" class="btn btn-accent btn-sm" data-quick-restock="${escapeHtml(p[0])}">+20 Restock</button>
            </td>
          </tr>
        `
        )
        .join("");
    }

    // Tab 5: Sales Report
    document.getElementById("report-purchases").textContent = state.sales[0];
    document.getElementById("report-revenue").textContent = formatRs(state.sales[1]);

    const catBars = document.getElementById("report-category-bars");
    const catEntries = Object.entries(state.categoryRevenue);
    if (catEntries.length === 0) {
      catBars.innerHTML = `<p style="font-size: 0.85rem; color: var(--text-muted);">Complete a customer checkout to see category revenue breakdown.</p>`;
    } else {
      const maxVal = Math.max(...catEntries.map(([, val]) => val), 1);
      catBars.innerHTML = catEntries
        .sort((a, b) => b[1] - a[1])
        .map(
          ([cat, val]) => `
          <div class="bar-row">
            <span>${escapeHtml(cat)}</span>
            <div class="bar-track"><div class="bar-fill" style="width: ${Math.round((val / maxVal) * 100)}%;"></div></div>
            <span class="text-right mono">${formatRs(val)}</span>
          </div>
        `
        )
        .join("");
    }

    const receiptsList = document.getElementById("report-receipts-list");
    if (state.receipts.length === 0) {
      receiptsList.innerHTML = `<p style="font-size: 0.85rem; color: var(--text-muted);">No receipts issued yet in this session.</p>`;
    } else {
      receiptsList.innerHTML = state.receipts
        .slice(0, 8)
        .map(
          (r) => `
          <div style="border: 1px solid var(--border); border-radius: 10px; padding: 12px; display:flex; justify-content:space-between; align-items:center;">
            <div>
              <strong>Receipt #${r.receiptNo}</strong>
              <div style="font-size: 0.76rem; color: var(--text-muted);">${escapeHtml(r.timestamp)} &bull; ${r.items.length} line(s)</div>
            </div>
            <strong style="color: var(--primary);">${formatRs(r.total)}</strong>
          </div>
        `
        )
        .join("");
    }
  }

  function renderAll() {
    renderMainMenu();
    renderCustomerPortal();
    renderCart();
    renderOfficerPortal();
  }

  // ---------- Event Bindings ----------
  function bindEvents() {
    document.getElementById("brand-home").addEventListener("click", () => switchView("main"));

    document.querySelectorAll(".nav-pill").forEach((pill) => {
      pill.addEventListener("click", () => switchView(pill.dataset.view));
    });

    document.getElementById("hero-shop-btn").addEventListener("click", () => switchView("customer"));
    document.getElementById("hero-officer-btn").addEventListener("click", () => switchView("officer"));
    document.getElementById("card-customer-btn").addEventListener("click", () => switchView("customer"));
    document.getElementById("card-officer-btn").addEventListener("click", () => switchView("officer"));

    document.getElementById("card-exit-btn").addEventListener("click", () => {
      if (state.cart.length > 0) {
        state.cart = [];
        saveState();
      }
      ui.officerLoggedIn = false;
      renderAll();
      openModal(`
        <div style="text-align: center; padding: 12px 6px;">
          <div style="font-size: 2.6rem; margin-bottom: 10px;">👋</div>
          <h3 style="margin-bottom: 8px;">Thanks for using Super Lanka!</h3>
          <p style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 20px;">
            Your session has been safely closed. Unpurchased carts were cleared without altering stock, and Officer access is locked. Goodbye!
          </p>
          <button type="button" class="btn btn-primary" id="modal-exit-ok">Return to Welcome Screen</button>
        </div>
      `);
      document.getElementById("modal-exit-ok").addEventListener("click", closeModal);
    });

    document.getElementById("reset-demo-btn").addEventListener("click", () => {
      state = {
        products: cloneInitialProducts(),
        sales: [0, 0.0],
        cart: [],
        receipts: [],
        categoryRevenue: {}
      };
      saveState();
      renderAll();
      showToast("Demo inventory and sales reset to initial state.", "success");
    });

    // Category Showcase Jump
    document.getElementById("main-category-showcase").addEventListener("click", (e) => {
      const tile = e.target.closest("[data-jump-category]");
      if (!tile) return;
      ui.customerCategory = tile.dataset.jumpCategory;
      ui.customerExactId = null;
      ui.customerSearch = "";
      document.getElementById("customer-search-input").value = "";
      switchView("customer");
    });

    // Customer Portal Controls
    document.getElementById("customer-back-main-btn").addEventListener("click", () => switchView("main"));
    document.getElementById("customer-view-cart-btn").addEventListener("click", openCartDrawer);
    document.getElementById("customer-cancel-cart-btn").addEventListener("click", cancelCart);

    document.getElementById("customer-category-pills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      ui.customerCategory = btn.dataset.cat;
      ui.customerExactId = null;
      renderCustomerPortal();
    });

    const searchInput = document.getElementById("customer-search-input");
    searchInput.addEventListener("input", () => {
      ui.customerExactId = null;
      ui.customerSearch = searchInput.value;
      renderCustomerPortal();
    });

    document.getElementById("customer-id-search-btn").addEventListener("click", () => {
      const val = searchInput.value.trim();
      if (!val) {
        ui.customerExactId = null;
        renderCustomerPortal();
        return;
      }
      const found = findProduct(val);
      if (!found) {
        ui.customerExactId = val;
        showToast("Product not found.", "error");
      } else {
        ui.customerExactId = val;
      }
      renderCustomerPortal();
    });

    document.getElementById("customer-clear-search-btn").addEventListener("click", () => {
      searchInput.value = "";
      ui.customerSearch = "";
      ui.customerExactId = null;
      ui.customerCategory = "All";
      renderCustomerPortal();
    });

    document.getElementById("reset-customer-filters-btn").addEventListener("click", () => {
      searchInput.value = "";
      ui.customerSearch = "";
      ui.customerExactId = null;
      ui.customerCategory = "All";
      renderCustomerPortal();
    });

    document.getElementById("customer-sort-select").addEventListener("change", (e) => {
      ui.customerSort = e.target.value;
      renderCustomerPortal();
    });

    document.getElementById("toggle-display-mode-btn").addEventListener("click", () => {
      ui.customerDisplayMode = ui.customerDisplayMode === "grid" ? "table" : "grid";
      renderCustomerPortal();
    });

    // Add to Cart delegation (Grid & Table)
    document.getElementById("view-customer").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add-cart]");
      if (!btn) return;
      const productId = btn.dataset.addCart;
      const qtyInput = document.querySelector(`[data-qty-input="${CSS.escape(productId)}"]`);
      addToCart(productId, qtyInput ? qtyInput.value : 1);
    });

    // Cart Drawer Events
    document.getElementById("open-cart-btn").addEventListener("click", openCartDrawer);
    document.getElementById("close-cart-btn").addEventListener("click", closeCartDrawer);
    document.getElementById("cart-drawer-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "cart-drawer-backdrop") closeCartDrawer();
    });
    document.getElementById("drawer-cancel-cart-btn").addEventListener("click", cancelCart);
    document.getElementById("drawer-checkout-btn").addEventListener("click", startCheckout);

    document.getElementById("cart-drawer-items").addEventListener("click", (e) => {
      const inc = e.target.closest("[data-cart-inc]");
      if (inc) {
        addToCart(inc.dataset.cartInc, 1);
        return;
      }
      const dec = e.target.closest("[data-cart-dec]");
      if (dec) {
        const id = dec.dataset.cartDec;
        const idx = state.cart.findIndex((c) => c[0] === id);
        if (idx !== -1) {
          if (state.cart[idx][1] > 1) {
            state.cart[idx][1] -= 1;
          } else {
            state.cart.splice(idx, 1);
          }
          saveState();
          renderAll();
        }
        return;
      }
      const rem = e.target.closest("[data-cart-remove]");
      if (rem) {
        state.cart = state.cart.filter((c) => c[0] !== rem.dataset.cartRemove);
        saveState();
        renderAll();
      }
    });

    // Officer Portal Events
    document.getElementById("autofill-officer-btn").addEventListener("click", () => {
      document.getElementById("officer-username").value = "superlanka";
      document.getElementById("officer-password").value = "superlanka123";
    });

    document.getElementById("officer-login-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const user = document.getElementById("officer-username").value;
      const pass = document.getElementById("officer-password").value;
      const errEl = document.getElementById("officer-login-error");

      if (user !== "superlanka" || pass !== "superlanka123") {
        errEl.classList.remove("hidden");
        showToast("Bad username or password.", "error");
        return;
      }

      errEl.classList.add("hidden");
      ui.officerLoggedIn = true;
      showToast("Login successful.", "success");
      renderOfficerPortal();
    });

    document.getElementById("officer-logout-btn").addEventListener("click", () => {
      ui.officerLoggedIn = false;
      document.getElementById("officer-password").value = "";
      showToast("Logged out successfully.", "info");
      renderOfficerPortal();
    });

    document.querySelectorAll("[data-officer-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.officerTab = btn.dataset.officerTab;
        renderOfficerPortal();
      });
    });

    document.getElementById("officer-search-input").addEventListener("input", (e) => {
      ui.officerSearch = e.target.value;
      renderOfficerPortal();
    });

    // Add New Product
    document.getElementById("add-product-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("new-prod-id").value.trim();
      const name = document.getElementById("new-prod-name").value.trim();
      const category = document.getElementById("new-prod-category").value.trim();
      const priceStr = document.getElementById("new-prod-price").value.trim();
      const stockStr = document.getElementById("new-prod-stock").value.trim();

      if (!id || findProduct(id) !== null) {
        showToast("Invalid or existing product ID.", "error");
        return;
      }
      if (!name || !category) {
        showToast("Name and category are not allowed to be empty.", "error");
        return;
      }
      if (!/^\d+(\.\d{1,2})?$/.test(priceStr) || Number(priceStr) <= 0) {
        showToast("Invalid price!", "error");
        return;
      }
      if (!/^\d+$/.test(stockStr) || Number(stockStr) < 0) {
        showToast("Invalid quantity!", "error");
        return;
      }

      state.products.push([id, name, category, Number(priceStr), Number(stockStr)]);
      saveState();
      e.target.reset();
      showToast("The product is added successfully.", "success");
      ui.officerTab = "inventory";
      renderAll();
    });

    // Inventory Edit Button -> Jump to Update Tab
    document.getElementById("officer-inventory-tbody").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-edit-product]");
      if (!btn) return;
      ui.editingProductId = btn.dataset.editProduct;
      document.getElementById("update-lookup-id").value = ui.editingProductId;
      ui.officerTab = "update";
      renderOfficerPortal();
    });

    // Lookup Product in Update Tab
    document.getElementById("update-lookup-btn").addEventListener("click", () => {
      const id = document.getElementById("update-lookup-id").value.trim();
      const found = findProduct(id);
      if (!found) {
        ui.editingProductId = null;
        showToast("Product not found.", "error");
      } else {
        ui.editingProductId = id;
      }
      renderOfficerPortal();
    });

    // Update Price
    document.getElementById("update-price-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const prod = findProduct(ui.editingProductId);
      if (!prod) return;
      const val = document.getElementById("update-new-price").value.trim();
      if (!/^\d+(\.\d{1,2})?$/.test(val) || Number(val) <= 0) {
        showToast("Invalid price!", "error");
        return;
      }
      prod[3] = Number(val);
      saveState();
      showToast("Price updated successfully.", "success");
      renderAll();
    });

    // Update Stock
    document.getElementById("update-stock-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const prod = findProduct(ui.editingProductId);
      if (!prod) return;
      const val = document.getElementById("update-new-stock").value.trim();
      if (!/^\d+$/.test(val) || Number(val) < 0) {
        showToast("Invalid quantity!", "error");
        return;
      }
      prod[4] = Number(val);
      saveState();
      showToast("Stock updated successfully.", "success");
      renderAll();
    });

    // Quick Restock in Low Stock Tab
    document.getElementById("officer-lowstock-tbody").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-quick-restock]");
      if (!btn) return;
      const prod = findProduct(btn.dataset.quickRestock);
      if (!prod) return;
      prod[4] = Number(prod[4]) + 20;
      saveState();
      showToast(`Restocked ${prod[1]} (+20 units).`, "success");
      renderAll();
    });
  }

  bindEvents();
  renderAll();
})();
