/* ==========================================================================
   Deodar Hearth — Interactive Menu, Pre-Order Tray, Gallery & Inquiry Form
   Pure Vanilla JavaScript (Zero external dependencies)
   ========================================================================== */

const MENU_ITEMS = [
  {
    id: "country-sourdough",
    name: "Country White Sourdough",
    category: "breads",
    price: 280,
    desc: "36-hour cold-fermented boule made with stone-milled sharbati wheat, wild levain, and sea salt.",
    tags: ["Vegan", "Eggless"],
    bakeTime: "8:00 AM"
  },
  {
    id: "ragi-walnut-boule",
    name: "Garhwali Ragi & Walnut Boule",
    category: "breads",
    price: 340,
    desc: "Earthy Uttarakhand finger millet folded with toasted Kashmiri walnuts and a blistered crust.",
    tags: ["Vegan", "Eggless", "Wholegrain"],
    bakeTime: "11:00 AM"
  },
  {
    id: "rosemary-focaccia",
    name: "Roasted Garlic & Rosemary Focaccia",
    category: "breads",
    price: 240,
    desc: "High-hydration olive oil slab dimpled with garden rosemary, confit garlic cloves, and flaky salt.",
    tags: ["Vegan", "Eggless"],
    bakeTime: "9:30 AM"
  },
  {
    id: "emmer-sandwich-loaf",
    name: "Heritage Emmer Tin Loaf",
    category: "breads",
    price: 260,
    desc: "Soft, nutty everyday slicing loaf milled from organic hill emmer wheat and raw forest honey.",
    tags: ["Eggless", "Wholegrain"],
    bakeTime: "8:30 AM"
  },
  {
    id: "butter-croissant",
    name: "Cultured Butter Croissant",
    category: "viennoiserie",
    price: 180,
    desc: "Three-day laminated pastry with honeycomb crumb, made using local highland cultured butter.",
    tags: ["Eggless"],
    bakeTime: "8:30 AM"
  },
  {
    id: "pain-au-chocolat",
    name: "Dark Chocolate Pain au Chocolat",
    category: "viennoiserie",
    price: 210,
    desc: "Crisp laminated pastry wrapped around two batons of 70% single-origin Idukki dark chocolate.",
    tags: ["Eggless"],
    bakeTime: "8:30 AM"
  },
  {
    id: "cardamom-morning-bun",
    name: "Cardamom & Jaggery Morning Bun",
    category: "viennoiserie",
    price: 190,
    desc: "Swirled croissant dough dusted with freshly pounded green cardamom and organic sugarcane jaggery.",
    tags: ["Eggless"],
    bakeTime: "9:00 AM"
  },
  {
    id: "millet-scones",
    name: "Oat & Millet Honey Scones (Pair)",
    category: "viennoiserie",
    price: 200,
    desc: "Crumbly golden scones served warm with house-made apple cinnamon compote.",
    tags: ["Eggless", "Wholegrain"],
    bakeTime: "9:30 AM"
  },
  {
    id: "pistachio-rose-cake",
    name: "Pistachio, Rose & Forest Honey Cake",
    category: "cakes",
    price: 260,
    desc: "Moist cardamom sponge soaked in Badrinath honey glaze, topped with roasted pistachios and dried rose petals.",
    tags: ["Eggless"],
    bakeTime: "10:00 AM"
  },
  {
    id: "basque-cheesecake",
    name: "Burnt Basque Cheesecake",
    category: "cakes",
    price: 290,
    desc: "Deeply caramelized crust with a custardy vanilla-bean center baked in small afternoon batches.",
    tags: ["House Favorite"],
    bakeTime: "12:00 PM"
  },
  {
    id: "apple-millet-teacake",
    name: "Harsil Apple & Millet Tea Cake",
    category: "cakes",
    price: 220,
    desc: "Warmly spiced loaf cake baked with orchard apples from Harsil valley and wholegrain flour.",
    tags: ["Vegan", "Eggless", "Wholegrain"],
    bakeTime: "10:30 AM"
  },
  {
    id: "chikmagalur-v60",
    name: "Chikmagalur Pour-Over (V60)",
    category: "coffee",
    price: 190,
    desc: "Washed medium-light estate Arabica with bright notes of mandarin peel, cacao nibs, and caramel.",
    tags: ["Vegan", "Eggless"],
    bakeTime: "All Day"
  },
  {
    id: "jaggery-cortado",
    name: "Cinnamon Jaggery Cortado",
    category: "coffee",
    price: 210,
    desc: "Double espresso balanced with velvety steamed milk, a touch of palm jaggery, and Ceylon cinnamon.",
    tags: ["Eggless"],
    bakeTime: "All Day"
  },
  {
    id: "kangra-tea",
    name: "Kangra First-Flush Loose Leaf Tea",
    category: "coffee",
    price: 170,
    desc: "Delicate floral Himalayan black tea brewed to order in a stoneware pot.",
    tags: ["Vegan", "Eggless"],
    bakeTime: "All Day"
  }
];

const GALLERY_ITEMS = [
  {
    src: "images/hero-bakery.jpg",
    title: "The 8:00 AM Deck Oven Batch",
    caption: "Crusty country sourdough, laminated croissants, and pour-over coffee on our Rajpur Road teak table."
  },
  {
    src: "images/cafe-interior.jpg",
    title: "Mornings Facing the Foothills",
    caption: "Warm lime-plaster walls, sunlit bread shelves, and views toward the misty Mussoorie ridge."
  },
  {
    src: "images/patisserie-spread.jpg",
    title: "Small-Batch Patisserie & Celebration Cakes",
    caption: "Cardamom pistachio honey cake, pain au chocolat, and wholegrain millet scones on handmade stoneware."
  }
];

const state = {
  category: "all",
  dietary: "all",
  tray: {}, // { itemId: quantity }
  lightboxIndex: 0
};

let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("visible");
  }, 2400);
}

function getFilteredMenu() {
  return MENU_ITEMS.filter((item) => {
    const matchCategory = state.category === "all" || item.category === state.category;
    const matchDietary = state.dietary === "all" || item.tags.includes(state.dietary);
    return matchCategory && matchDietary;
  });
}

function renderMenu() {
  const grid = document.getElementById("menu-grid");
  const countEl = document.getElementById("menu-count");
  if (!grid || !countEl) return;

  const items = getFilteredMenu();
  countEl.textContent = `Showing ${items.length} of ${MENU_ITEMS.length} fresh bakes`;

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="menu-card" style="grid-column: 1 / -1; text-align: center; padding: 2.5rem;">
        <p style="margin: 0; color: var(--ink-muted);">No items match that exact filter combination. Try switching to "All" dietary options.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = items.map((item) => {
    const qty = state.tray[item.id] || 0;
    const tagsHtml = item.tags.map((tag) => {
      const cls = tag === "Vegan" || tag === "Wholegrain" ? "item-tag sage" : "item-tag";
      return `<span class="${cls}">${tag}</span>`;
    }).join("");

    const actionHtml = qty > 0
      ? `<div class="qty-control" aria-label="Quantity for ${item.name}">
           <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity">&minus;</button>
           <span class="qty-val">${qty}</span>
           <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
         </div>`
      : `<button type="button" class="add-btn" data-action="add" data-id="${item.id}">+ Add to Tray</button>`;

    return `
      <article class="menu-card">
        <div>
          <div class="menu-card-top">
            <h3>${item.name}</h3>
            <span class="menu-price">&#8377;${item.price}</span>
          </div>
          <p class="menu-desc">${item.desc}</p>
        </div>
        <div class="menu-card-footer">
          <div class="tag-list">
            ${tagsHtml}
            <span class="item-tag">Out ${item.bakeTime}</span>
          </div>
          ${actionHtml}
        </div>
      </article>
    `;
  }).join("");
}

function updateTrayUI() {
  const countEl = document.getElementById("tray-count");
  const bodyEl = document.getElementById("drawer-body");
  const totalEl = document.getElementById("tray-total");
  const transferBtn = document.getElementById("transfer-tray-btn");
  const clearBtn = document.getElementById("clear-tray-btn");

  const entries = Object.entries(state.tray).filter(([, qty]) => qty > 0);
  const totalItems = entries.reduce((sum, [, qty]) => sum + qty, 0);
  const totalAmount = entries.reduce((sum, [id, qty]) => {
    const item = MENU_ITEMS.find((m) => m.id === id);
    return sum + (item ? item.price * qty : 0);
  }, 0);

  if (countEl) countEl.textContent = String(totalItems);
  if (totalEl) totalEl.textContent = `\u20B9${totalAmount.toLocaleString("en-IN")}`;
  if (transferBtn) transferBtn.disabled = totalItems === 0;
  if (clearBtn) clearBtn.disabled = totalItems === 0;

  if (!bodyEl) return;

  if (entries.length === 0) {
    bodyEl.innerHTML = `
      <div class="tray-empty">
        <p><strong>Your pre-order tray is empty.</strong></p>
        <p style="font-size: 0.88rem;">Add sourdough loaves, pastries, or cakes from the menu to pre-fill a pickup inquiry.</p>
      </div>
    `;
    return;
  }

  bodyEl.innerHTML = entries.map(([id, qty]) => {
    const item = MENU_ITEMS.find((m) => m.id === id);
    if (!item) return "";
    return `
      <div class="tray-item">
        <div class="tray-item-info">
          <strong>${item.name}</strong>
          <span>&#8377;${item.price} &times; ${qty} = &#8377;${(item.price * qty).toLocaleString("en-IN")}</span>
        </div>
        <div class="qty-control">
          <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease ${item.name}">&minus;</button>
          <span class="qty-val">${qty}</span>
          <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase ${item.name}">+</button>
        </div>
      </div>
    `;
  }).join("");
}

function mutateTray(itemId, delta) {
  const current = state.tray[itemId] || 0;
  const next = Math.max(0, current + delta);
  if (next === 0) {
    delete state.tray[itemId];
  } else {
    state.tray[itemId] = next;
  }
  renderMenu();
  updateTrayUI();
}

function setDrawerOpen(isOpen) {
  const drawer = document.getElementById("tray-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  if (!drawer || !backdrop) return;
  drawer.classList.toggle("open", isOpen);
  backdrop.classList.toggle("open", isOpen);
  drawer.setAttribute("aria-hidden", String(!isOpen));
}

function openLightbox(index) {
  const modal = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  const caption = document.getElementById("lightbox-caption");
  if (!modal || !img || !title || !caption) return;

  state.lightboxIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  const item = GALLERY_ITEMS[state.lightboxIndex];
  const cardImg = document.querySelector(`[data-gallery-index="${state.lightboxIndex}"] img`);
  img.src = cardImg ? cardImg.src : item.src;
  img.alt = item.title;
  title.textContent = item.title;
  caption.textContent = item.caption;
  modal.classList.add("open");
}

function closeLightbox() {
  const modal = document.getElementById("lightbox");
  if (modal) modal.classList.remove("open");
}

function validateAndSubmitForm(event) {
  event.preventDefault();

  const nameInput = document.getElementById("cust-name");
  const emailInput = document.getElementById("cust-email");
  const phoneInput = document.getElementById("cust-phone");
  const typeInput = document.getElementById("inquiry-type");
  const dateInput = document.getElementById("pickup-date");
  const messageInput = document.getElementById("cust-message");
  const successBox = document.getElementById("form-success");

  const errors = {
    name: "",
    email: "",
    phone: "",
    message: ""
  };

  const nameVal = nameInput.value.trim();
  const emailVal = emailInput.value.trim();
  const phoneVal = phoneInput.value.trim();
  const messageVal = messageInput.value.trim();

  if (nameVal.length < 2) {
    errors.name = "Please enter your full name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
    errors.email = "Please enter a valid email address.";
  }
  if (phoneVal && !/^[0-9+\-\s()]{8,16}$/.test(phoneVal)) {
    errors.phone = "Please enter a valid 10-digit phone number.";
  }
  if (messageVal.length < 10) {
    errors.message = "Please share a few details about your order or inquiry.";
  }

  document.getElementById("err-name").textContent = errors.name;
  document.getElementById("err-email").textContent = errors.email;
  document.getElementById("err-phone").textContent = errors.phone;
  document.getElementById("err-message").textContent = errors.message;

  if (Object.values(errors).some(Boolean)) {
    showToast("Please check the highlighted form fields.");
    return;
  }

  const refCode = "DH-2026-" + String(Math.floor(1000 + Math.random() * 9000));
  const preferredDate = dateInput.value ? ` for ${dateInput.value}` : "";

  successBox.innerHTML = `
    <strong>Thank you, ${nameVal}. Inquiry received (${refCode}).</strong>
    <p style="margin: 0.35rem 0 0; font-size: 0.9rem;">
      Meera's team has logged your <em>${typeInput.value}</em> request${preferredDate} and will reply to <strong>${emailVal}</strong> within 4 business hours.
    </p>
  `;
  successBox.classList.add("visible");
  showToast(`Inquiry ${refCode} submitted!`);
  event.target.reset();
}

function initSite() {
  renderMenu();
  updateTrayUI();

  // Category filter tabs
  document.getElementById("category-tabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    document.querySelectorAll("#category-tabs .tab-btn").forEach((el) => {
      el.classList.toggle("active", el === btn);
    });
    renderMenu();
  });

  // Dietary filter pills
  document.getElementById("dietary-pills").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-diet]");
    if (!btn) return;
    state.dietary = btn.dataset.diet;
    document.querySelectorAll("#dietary-pills .diet-btn").forEach((el) => {
      el.classList.toggle("active", el === btn);
    });
    renderMenu();
  });

  // Menu add/qty delegation
  document.getElementById("menu-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;
    if (action === "add" || action === "inc") {
      mutateTray(id, 1);
      if (action === "add") {
        const item = MENU_ITEMS.find((m) => m.id === id);
        if (item) showToast(`Added ${item.name} to tray`);
      }
    } else if (action === "dec") {
      mutateTray(id, -1);
    }
  });

  // Drawer qty delegation
  document.getElementById("drawer-body").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    mutateTray(btn.dataset.id, btn.dataset.action === "inc" ? 1 : -1);
  });

  // Drawer open/close
  document.getElementById("open-tray-btn").addEventListener("click", () => setDrawerOpen(true));
  document.getElementById("close-tray-btn").addEventListener("click", () => setDrawerOpen(false));
  document.getElementById("drawer-backdrop").addEventListener("click", () => setDrawerOpen(false));

  // Clear tray
  document.getElementById("clear-tray-btn").addEventListener("click", () => {
    state.tray = {};
    renderMenu();
    updateTrayUI();
    showToast("Pre-order tray cleared.");
  });

  // Transfer tray items to inquiry form
  document.getElementById("transfer-tray-btn").addEventListener("click", () => {
    const entries = Object.entries(state.tray).filter(([, qty]) => qty > 0);
    if (entries.length === 0) return;

    let total = 0;
    const lines = entries.map(([id, qty]) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      if (!item) return "";
      total += item.price * qty;
      return `- ${qty}x ${item.name} (\u20B9${item.price * qty})`;
    }).filter(Boolean);

    const msgBox = document.getElementById("cust-message");
    const typeSelect = document.getElementById("inquiry-type");
    if (typeSelect) typeSelect.value = "Pre-Order Pickup";
    if (msgBox) {
      msgBox.value = `Hello Deodar Hearth team,\n\nI would like to pre-order the following items for pickup:\n${lines.join("\n")}\n\nEstimated Total: \u20B9${total.toLocaleString("en-IN")}\nPreferred pickup time: `;
    }
    setDrawerOpen(false);
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    showToast("Tray items copied to the inquiry form.");
  });

  // Mobile navigation toggle
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  mobileToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mobileNav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      mobileNav.classList.remove("open");
      mobileToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Gallery lightbox
  document.querySelectorAll("[data-gallery-index]").forEach((card) => {
    card.addEventListener("click", () => {
      openLightbox(Number(card.dataset.galleryIndex));
    });
  });
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => openLightbox(state.lightboxIndex - 1));
  document.getElementById("lightbox-next").addEventListener("click", () => openLightbox(state.lightboxIndex + 1));
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    const lightbox = document.getElementById("lightbox");
    if (e.key === "Escape") {
      setDrawerOpen(false);
      closeLightbox();
    } else if (lightbox && lightbox.classList.contains("open")) {
      if (e.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
      if (e.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
    }
  });

  // Inquiry form submission
  document.getElementById("inquiry-form").addEventListener("submit", validateAndSubmitForm);
}

document.addEventListener("DOMContentLoaded", initSite);
