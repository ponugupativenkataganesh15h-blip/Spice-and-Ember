const API_BASE = "http://127.0.0.1:8000/api";

// Application State
let MENU_ITEMS = [];
let cart = JSON.parse(localStorage.getItem("spice_ember_cart")) || [];
let activeCategory = "all";
let searchQuery = "";
let vegOnly = false;

// DOM Elements
const menuGrid = document.getElementById("menu-grid");
const searchInput = document.getElementById("search-input");
const vegCheckbox = document.getElementById("veg-only-checkbox");
const categoryButtons = document.querySelectorAll(".filter-btn");
const themeToggle = document.getElementById("theme-toggle");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

// Initialize App
document.addEventListener("DOMContentLoaded", async () => {
  initTheme();
  setMinBookingDate();
  updateCartUI();
  await fetchMenuFromAPI();
});

// 1. Fetch Menu from FastAPI + MySQL
async function fetchMenuFromAPI() {
  menuGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center;">Loading menu from database...</p>`;
  try {
    const res = await fetch(`${API_BASE}/menu`);
    if (!res.ok) throw new Error("Failed to fetch menu");
    MENU_ITEMS = await res.json();
    renderFilteredMenu();
  } catch (err) {
    console.error(err);
    menuGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#dc2626;">Could not connect to FastAPI server. Make sure uvicorn is running on port 8000.</p>`;
  }
}

function renderFilteredMenu() {
  const filtered = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesVeg = !vegOnly || item.isVeg;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery) ||
      item.desc.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesVeg && matchesSearch;
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:var(--text-muted);">No dishes match your filters.</p>`;
    return;
  }

  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="card">
        <img src="${item.image}" alt="${item.name}" class="card-img" loading="lazy" />
        <div class="card-body">
          <div>
            <div class="card-title-row">
              <h3>${item.name}</h3>
              <span class="${item.isVeg ? "veg-indicator" : "nonveg-indicator"}" title="${
        item.isVeg ? "Vegetarian" : "Non-Vegetarian"
      }">●</span>
            </div>
            <p>${item.desc}</p>
          </div>
          <div class="card-footer">
            <span class="price">₹${item.price}</span>
            <button class="add-btn" onclick="addToCart(${item.id})">+ Add</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderFilteredMenu();
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderFilteredMenu();
});

vegCheckbox.addEventListener("change", (e) => {
  vegOnly = e.target.checked;
  renderFilteredMenu();
});

// 2. Cart & Checkout via FastAPI
function addToCart(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    const menuItem = MENU_ITEMS.find((item) => item.id === id);
    cart.push({ ...menuItem, qty: 1 });
  }
  saveAndRenderCart();
  showToast("Added to your order!");
}

function changeQuantity(id, delta) {
  const index = cart.findIndex((item) => item.id === id);
  if (index === -1) return;

  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveAndRenderCart();
}

function saveAndRenderCart() {
  localStorage.setItem("spice_ember_cart", JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + tax;

  document.getElementById("cart-count").innerText = totalItems;
  document.getElementById("cart-subtotal").innerText = subtotal;
  document.getElementById("cart-tax").innerText = tax;
  document.getElementById("cart-total").innerText = grandTotal;

  const cartContainer = document.getElementById("cart-items");
  if (cart.length === 0) {
    cartContainer.innerHTML = `<p style="color:var(--text-muted); text-align:center; margin-top:2rem;">Your cart is empty.</p>`;
    return;
  }

  cartContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <div style="font-size:0.85rem; color:var(--text-muted);">₹${item.price} × ${item.qty} = ₹${
        item.price * item.qty
      }</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function toggleCart() {
  document.getElementById("cart-panel").classList.toggle("open");
  document.getElementById("cart-overlay").classList.toggle("open");
}

async function placeOrder() {
  if (cart.length === 0) {
    showToast("Add items to your cart first!");
    return;
  }

  const subtotal = Number(document.getElementById("cart-subtotal").innerText);
  const tax = Number(document.getElementById("cart-tax").innerText);
  const grandTotal = Number(document.getElementById("cart-total").innerText);

  const payload = {
    items: cart.map(({ id, name, price, qty }) => ({ id, name, price, qty })),
    subtotal,
    tax,
    grand_total: grandTotal,
  };

  try {
    const res = await fetch(`${API_BASE}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Order failed");
    const data = await res.json();

    cart = [];
    saveAndRenderCart();
    toggleCart();
    showToast(`Order #${data.order_id} saved! Total: ₹${grandTotal}`);
  } catch (err) {
    console.error(err);
    showToast("Error saving order. Check FastAPI server.");
  }
}

// 3. Table Reservation via FastAPI
function setMinBookingDate() {
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("booking-date").setAttribute("min", today);
  document.getElementById("booking-date").value = today;
}

function openBookingModal() {
  document.getElementById("booking-modal").classList.add("open");
  document.getElementById("booking-form").classList.remove("hidden");
  document.getElementById("booking-confirmation").classList.add("hidden");
}

function closeBookingModal() {
  document.getElementById("booking-modal").classList.remove("open");
}

document.getElementById("booking-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    guest_name: document.getElementById("guest-name").value.trim(),
    guest_phone: document.getElementById("guest-phone").value.trim(),
    booking_date: document.getElementById("booking-date").value,
    time_slot: document.getElementById("booking-time").value,
    guest_count: Number(document.getElementById("guest-count").value),
  };

  try {
    const res = await fetch(`${API_BASE}/reservations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Booking failed");
    const data = await res.json();

    const confirmBox = document.getElementById("booking-confirmation");
    confirmBox.innerHTML = `
      <strong>Reservation Confirmed (Booking #${data.booking_id})!</strong><br/>
      Thank you, <b>${payload.guest_name}</b>. Your table for <b>${payload.guest_count} guests</b> is booked on <b>${payload.booking_date}</b> at <b>${payload.time_slot}</b>.
    `;
    document.getElementById("booking-form").classList.add("hidden");
    confirmBox.classList.remove("hidden");
    e.target.reset();
    setMinBookingDate();
  } catch (err) {
    console.error(err);
    showToast("Could not save reservation. Check FastAPI server.");
  }
});

// 4. Theme Toggle & Mobile Menu
function initTheme() {
  const savedTheme = localStorage.getItem("spice_ember_theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  themeToggle.innerText = savedTheme === "dark" ? "☀️" : "🌙";
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("spice_ember_theme", next);
  themeToggle.innerText = next === "dark" ? "☀️" : "🌙";
});

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// 5. Toast Notification Helper
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.innerText = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}