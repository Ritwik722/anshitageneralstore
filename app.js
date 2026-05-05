const phoneNumber = "918770014615";

const items = [
  {
    id: "mp-online",
    name: "MP Online Form Help",
    hindi: "एमपी ऑनलाइन फॉर्म सहायता",
    category: "MP Online",
    badge: "Service",
    description: "Online forms, applications, upload support, admit card and result printout assistance.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80",
    alt: "Laptop showing online work",
    tags: ["mp online", "form", "application", "admit card", "result"]
  },
  {
    id: "printout",
    name: "Printout",
    hindi: "प्रिंट आउट",
    category: "Printing",
    badge: "A4",
    description: "PDF, school project, online form, admit card, and document printouts.",
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=700&q=80",
    alt: "Printer on a desk",
    tags: ["print", "printer", "pdf", "document"]
  },
  {
    id: "photocopy",
    name: "Photocopy",
    hindi: "फोटो कॉपी",
    category: "Printing",
    badge: "Copy",
    description: "Black and white photocopy for school, office, ID, and general documents.",
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=700&q=80",
    alt: "Office printer and paper",
    tags: ["photocopy", "copy", "xerox", "document"]
  },
  {
    id: "stationery",
    name: "School Stationery",
    hindi: "स्कूल स्टेशनरी",
    category: "Stationery",
    badge: "School",
    description: "Notebooks, registers, pens, pencils, erasers, sharpeners, scales, files, and folders.",
    image: "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=700&q=80",
    alt: "Stationery supplies on a desk",
    tags: ["notebook", "pen", "pencil", "register", "file", "folder"]
  },
  {
    id: "color-cosmetic",
    name: "Color Cosmetic",
    hindi: "कलर कॉस्मेटिक",
    category: "Cosmetics",
    badge: "Beauty",
    description: "Daily cosmetic items, color cosmetic products, and beauty essentials.",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=80",
    alt: "Cosmetics arranged on a table",
    tags: ["cosmetic", "makeup", "beauty", "lipstick"]
  },
  {
    id: "jewellery",
    name: "Artificial Jewellery",
    hindi: "आर्टिफिशियल ज्वेलरी",
    category: "Accessories",
    badge: "Fashion",
    description: "Artificial jewellery and small fashion accessories for daily and occasion use.",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80",
    alt: "Artificial jewellery on display",
    tags: ["jewellery", "accessory", "fashion"]
  },
  {
    id: "gifts",
    name: "Gift Items",
    hindi: "गिफ्ट आइटम",
    category: "Gifts",
    badge: "Gift",
    description: "Small gift items for birthdays, festivals, school functions, and home use.",
    image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=700&q=80",
    alt: "Wrapped gift boxes",
    tags: ["gift", "birthday", "festival"]
  },
  {
    id: "toys",
    name: "Toys",
    hindi: "खिलौने",
    category: "Gifts",
    badge: "Kids",
    description: "Toys and small play items for children.",
    image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=700&q=80",
    alt: "Colorful toys",
    tags: ["toy", "kids", "children"]
  },
  {
    id: "purse",
    name: "Purse & Bags",
    hindi: "पर्स",
    category: "Accessories",
    badge: "Daily",
    description: "Purses, small bags, and useful everyday carry items.",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80",
    alt: "Purses and bags on display",
    tags: ["purse", "bag", "accessory"]
  },
  {
    id: "leggings",
    name: "Leggings & Scarves",
    hindi: "लेगिंग्स और स्कार्फ",
    category: "Clothing",
    badge: "Wear",
    description: "Leggings, scarves, hosiery, and daily clothing accessories.",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=700&q=80",
    alt: "Clothing rack with colorful clothes",
    tags: ["leggings", "scarf", "hosiery", "clothing"]
  },
  {
    id: "petticoat",
    name: "Fall, Astar & Petticoat",
    hindi: "फॉल, अस्तर, पेटीकोट",
    category: "Clothing",
    badge: "Ladies",
    description: "Fall, astar, petticoat, and related ladies clothing essentials.",
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=80",
    alt: "Folded fabric and clothing",
    tags: ["fall", "astar", "petticoat", "fabric"]
  },
  {
    id: "general-items",
    name: "Daily General Items",
    hindi: "जनरल आइटम",
    category: "General Store",
    badge: "Daily",
    description: "Useful everyday items available for local customers.",
    image: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=700&q=80",
    alt: "General store shelves",
    tags: ["general", "daily", "store", "household"]
  }
];

const state = {
  search: "",
  category: "All",
  sort: "featured",
  basket: loadBasket(),
  needType: "pickup"
};

const els = {
  productGrid: document.querySelector("[data-product-grid]"),
  categoryFilters: document.querySelector("[data-category-filters]"),
  search: document.querySelector("[data-search]"),
  sort: document.querySelector("[data-sort]"),
  resultsCount: document.querySelector("[data-results-count]"),
  resetFilters: document.querySelector("[data-reset-filters]"),
  emptyState: document.querySelector("[data-empty-state]"),
  countBadges: document.querySelectorAll("[data-cart-count]"),
  drawer: document.querySelector("[data-cart-drawer]"),
  backdrop: document.querySelector("[data-drawer-backdrop]"),
  basketItems: document.querySelector("[data-cart-items]"),
  needType: document.querySelector("[data-fulfillment]"),
  note: document.querySelector("[data-customer-note]"),
  checkout: document.querySelector("[data-checkout]"),
  checkoutStatus: document.querySelector("[data-checkout-status]"),
  toast: document.querySelector("[data-toast]"),
  quickForm: document.querySelector("[data-quick-form]"),
  formStatus: document.querySelector("[data-form-status]"),
  menuToggle: document.querySelector("[data-menu-toggle]"),
  navLinks: document.querySelector("[data-nav-links]")
};

function loadBasket() {
  try {
    return JSON.parse(localStorage.getItem("anshita-store-basket")) || {};
  } catch {
    return {};
  }
}

function saveBasket() {
  localStorage.setItem("anshita-store-basket", JSON.stringify(state.basket));
}

function getItem(itemId) {
  return items.find((item) => item.id === itemId);
}

function getQuantity(itemId) {
  return state.basket[itemId] || 0;
}

function getCategories() {
  return ["All", ...new Set(items.map((item) => item.category))];
}

function getFilteredItems() {
  const term = state.search.trim().toLowerCase();
  let list = items.filter((item) => {
    const matchesCategory = state.category === "All" || item.category === state.category;
    const searchable = [item.name, item.hindi, item.category, item.description, ...item.tags].join(" ").toLowerCase();
    return matchesCategory && searchable.includes(term);
  });

  if (state.sort === "name") {
    list = list.sort((a, b) => a.name.localeCompare(b.name));
  } else if (state.sort === "category") {
    list = list.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
  }

  return list;
}

function renderCategories() {
  els.categoryFilters.innerHTML = getCategories()
    .map((category) => {
      const isActive = category === state.category;
      return `<button class="chip" type="button" aria-pressed="${isActive}" data-category="${category}">${category}</button>`;
    })
    .join("");
}

function renderItems() {
  const list = getFilteredItems();
  els.resultsCount.textContent = list.length === items.length
    ? `Showing all ${items.length} items and services`
    : `Showing ${list.length} of ${items.length} items and services`;
  els.emptyState.hidden = list.length > 0;

  els.productGrid.innerHTML = list
    .map((item) => {
      const quantity = getQuantity(item.id);
      return `
        <article class="product-card">
          <div class="product-image">
            <img src="${item.image}" alt="${item.alt}" loading="lazy">
            <span class="badge">${item.badge}</span>
          </div>
          <div class="product-body">
            <div class="product-meta">
              <span>${item.category}</span>
              <span>${item.hindi}</span>
            </div>
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="add-row">
              <button class="button primary" type="button" data-add="${item.id}">Add enquiry</button>
              <div class="quantity-stepper" aria-label="Quantity for ${item.name}">
                <button type="button" data-decrement="${item.id}" aria-label="Decrease quantity">-</button>
                <span>${quantity}</span>
                <button type="button" data-increment="${item.id}" aria-label="Increase quantity">+</button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function updateBasket(itemId, quantity) {
  const item = getItem(itemId);
  if (!item) return;

  const nextQuantity = Math.max(0, Math.min(quantity, 99));
  if (nextQuantity === 0) {
    delete state.basket[itemId];
  } else {
    state.basket[itemId] = nextQuantity;
  }

  saveBasket();
  renderAll();
}

function getBasketItems() {
  return Object.entries(state.basket)
    .map(([id, quantity]) => ({ item: getItem(id), quantity }))
    .filter((entry) => entry.item);
}

function renderBasket() {
  const basketItems = getBasketItems();
  const itemCount = basketItems.reduce((sum, entry) => sum + entry.quantity, 0);

  els.countBadges.forEach((badge) => {
    badge.textContent = itemCount;
  });

  if (basketItems.length === 0) {
    els.basketItems.innerHTML = `<div class="cart-empty"><p>Your enquiry basket is empty.</p></div>`;
    return;
  }

  els.basketItems.innerHTML = basketItems
    .map(({ item, quantity }) => `
      <article class="cart-item">
        <img src="${item.image}" alt="${item.alt}" loading="lazy">
        <div class="cart-item-info">
          <div class="cart-item-top">
            <div>
              <h3>${item.name}</h3>
              <p>${item.hindi} • ${item.category}</p>
            </div>
            <strong>x${quantity}</strong>
          </div>
          <div class="cart-controls">
            <div class="quantity-stepper" aria-label="Quantity for ${item.name}">
              <button type="button" data-decrement="${item.id}" aria-label="Decrease quantity">-</button>
              <span>${quantity}</span>
              <button type="button" data-increment="${item.id}" aria-label="Increase quantity">+</button>
            </div>
            <button class="remove-button" type="button" data-remove="${item.id}">Remove</button>
          </div>
        </div>
      </article>
    `)
    .join("");
}

function renderAll() {
  renderCategories();
  renderItems();
  renderBasket();
}

function openBasket() {
  els.drawer.classList.add("open");
  els.drawer.setAttribute("aria-hidden", "false");
  els.backdrop.hidden = false;
  document.body.classList.add("drawer-open");
}

function closeBasket() {
  els.drawer.classList.remove("open");
  els.drawer.setAttribute("aria-hidden", "true");
  els.backdrop.hidden = true;
  document.body.classList.remove("drawer-open");
  els.checkoutStatus.textContent = "";
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    els.toast.classList.remove("show");
  }, 2200);
}

function handleItemAction(target) {
  const addId = target.closest("[data-add]")?.dataset.add;
  const incrementId = target.closest("[data-increment]")?.dataset.increment;
  const decrementId = target.closest("[data-decrement]")?.dataset.decrement;
  const removeId = target.closest("[data-remove]")?.dataset.remove;

  if (addId) {
    updateBasket(addId, getQuantity(addId) + 1);
    showToast(`${getItem(addId).name} added to enquiry basket`);
  }

  if (incrementId) {
    updateBasket(incrementId, getQuantity(incrementId) + 1);
  }

  if (decrementId) {
    updateBasket(decrementId, getQuantity(decrementId) - 1);
  }

  if (removeId) {
    updateBasket(removeId, 0);
  }
}

function buildWhatsAppMessage() {
  const basketItems = getBasketItems();
  const note = els.note.value.trim();
  const lines = [
    "Namaste Anshita General Store,",
    `I want to enquire about: ${state.needType}.`
  ];

  basketItems.forEach(({ item, quantity }, index) => {
    lines.push(`${index + 1}. ${item.name} (${item.hindi}) - Qty/Need: ${quantity}`);
  });

  if (note) {
    lines.push(`Note: ${note}`);
  }

  lines.push("Please share availability and price.");
  return lines.join("\n");
}

function openWhatsApp(message) {
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

els.search.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderItems();
});

els.sort.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderItems();
});

els.categoryFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  renderAll();
});

els.resetFilters.addEventListener("click", () => {
  state.search = "";
  state.category = "All";
  state.sort = "featured";
  els.search.value = "";
  els.sort.value = "featured";
  renderAll();
});

document.addEventListener("click", (event) => {
  handleItemAction(event.target);
});

document.querySelectorAll("[data-cart-open]").forEach((button) => {
  button.addEventListener("click", openBasket);
});

document.querySelector("[data-cart-close]").addEventListener("click", closeBasket);
els.backdrop.addEventListener("click", closeBasket);

els.needType.addEventListener("change", (event) => {
  state.needType = event.target.value;
});

els.checkout.addEventListener("click", () => {
  if (getBasketItems().length === 0) {
    els.checkoutStatus.textContent = "Add an item or service before sending.";
    return;
  }

  els.checkoutStatus.textContent = "Opening WhatsApp enquiry...";
  openWhatsApp(buildWhatsAppMessage());
});

els.quickForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = event.currentTarget.querySelector("input");
  const message = `Namaste Anshita General Store,\nI want to ask about: ${input.value.trim()}\nPlease share details.`;
  openWhatsApp(message);
  input.value = "";
  els.formStatus.textContent = "Opening WhatsApp...";
});

els.menuToggle.addEventListener("click", () => {
  const isOpen = els.navLinks.classList.toggle("open");
  els.menuToggle.setAttribute("aria-expanded", String(isOpen));
});

els.navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    els.navLinks.classList.remove("open");
    els.menuToggle.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeBasket();
    els.navLinks.classList.remove("open");
    els.menuToggle.setAttribute("aria-expanded", "false");
  }
});

renderAll();
