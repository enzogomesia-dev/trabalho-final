const STORE_WHATSAPP = "553237228872";
const PIX_KEY = "00.000.000/0001-00";

const products = [
  // MODA FEMININA (6)
  {
    id: 1,
    name: "Vestido Midi Linho",
    category: "Feminina",
    price: 189.9,
    isNew: true,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Blazer Alfaiataria Feminino",
    category: "Feminina",
    price: 259.9,
    isNew: true,
    image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Conjunto Cropped e Wide Leg",
    category: "Feminina",
    price: 229.9,
    isNew: false,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Camisa Oversized Branca",
    category: "Feminina",
    price: 139.9,
    isNew: false,
    image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Jaqueta Jeans Feminina",
    category: "Feminina",
    price: 219.9,
    isNew: true,
    image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Calça Pantalona Cintura Alta",
    category: "Feminina",
    price: 179.9,
    isNew: false,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80"
  },

  // MODA MASCULINA (6)
  {
    id: 7,
    name: "Camiseta Heavyweight Off-White",
    category: "Masculina",
    price: 99.9,
    isNew: true,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    name: "Camisa Polo Piquet Azul Marinho",
    category: "Masculina",
    price: 129.9,
    isNew: false,
    image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    name: "Jaqueta Bomber Masculina",
    category: "Masculina",
    price: 249.9,
    isNew: true,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    name: "Calça Chino Bege",
    category: "Masculina",
    price: 169.9,
    isNew: false,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 11,
    name: "Moletom Canguru Streetwear",
    category: "Masculina",
    price: 199.9,
    isNew: true,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 12,
    name: "Blazer Slim Alfaiataria Masculino",
    category: "Masculina",
    price: 289.9,
    isNew: false,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80"
  }
];

let selectedCategory = "Tudo";
let searchQuery = "";
let sortBy = "featured";
let selectedSizes = {};
let cart = [];

const productsGrid = document.getElementById("productsGrid");
const catalogCountBadge = document.getElementById("catalogCountBadge");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const bagContent = document.getElementById("bagContent");
const bagItemsCount = document.getElementById("bagItemsCount");
const headerCartCount = document.getElementById("headerCartCount");
const bagSubtotal = document.getElementById("bagSubtotal");
const bagTotal = document.getElementById("bagTotal");
const toastEl = document.getElementById("toast");

const formatBRL = (value) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 2600);
}

function getFilteredProducts() {
  let list = products.filter((p) => {
    const matchCategory = selectedCategory === "Tudo" || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (sortBy === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  }
  return list;
}

function renderProducts() {
  const list = getFilteredProducts();
  catalogCountBadge.textContent = `${list.length} ${list.length === 1 ? "PEÇA" : "PEÇAS"} NA VITRINE`;

  if (list.length === 0) {
    productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#64748b;">Nenhuma peça encontrada com esse filtro.</p>`;
    return;
  }

  productsGrid.innerHTML = list
    .map((p) => {
      const activeSize = selectedSizes[p.id] || "M";
      return `
        <article class="product-card">
          <div class="product-img-wrap">
            ${p.isNew ? `<span class="product-badge-new">NOVO</span>` : ""}
            <span class="product-tag">${p.category.toUpperCase()}</span>
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
          </div>
          <div class="product-body">
            <h3>${p.name}</h3>
            <span class="product-price">${formatBRL(p.price)}</span>
            <div class="size-selector">
              ${["P", "M", "G", "GG"]
                .map(
                  (size) => `
                <button type="button" class="size-btn ${activeSize === size ? "active" : ""}" data-id="${p.id}" data-size="${size}">
                  ${size}
                </button>`
                )
                .join("")}
            </div>
            <button type="button" class="add-to-bag-btn" data-add="${p.id}">
              Adicionar à sacola
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCart() {
  const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  headerCartCount.textContent = totalQty;
  bagItemsCount.textContent = `${totalQty} ${totalQty === 1 ? "item" : "itens"}`;
  bagSubtotal.textContent = formatBRL(subtotal);
  bagTotal.textContent = formatBRL(subtotal);

  if (cart.length === 0) {
    bagContent.innerHTML = `
      <div class="empty-bag">
        <i class="fa-solid fa-bag-shopping"></i>
        <p>Sua sacola está vazia</p>
        <a href="#catalogo" class="btn btn-outline btn-sm">Escolher peças no catálogo</a>
      </div>
    `;
    return;
  }

  bagContent.innerHTML = cart
    .map(
      (item, index) => `
      <div class="bag-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="bag-item-info">
          <strong>${item.name}</strong>
          <small>Tamanho ${item.size} • ${formatBRL(item.price)}</small>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-action="dec" data-index="${index}">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-action="inc" data-index="${index}">+</button>
          </div>
        </div>
        <button type="button" class="remove-item-btn" data-action="remove" data-index="${index}" aria-label="Remover item">
          <i class="fa-regular fa-trash-can"></i>
        </button>
      </div>
    `
    )
    .join("");
}

// Eventos dos filtros
document.querySelectorAll(".filter-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedCategory = btn.dataset.category;
    renderProducts();
  });
});

document.querySelectorAll(".style-card").forEach((card) => {
  card.addEventListener("click", () => {
    const cat = card.dataset.quickFilter;
    selectedCategory = cat;
    document.querySelectorAll(".filter-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.category === cat);
    });
    renderProducts();
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

sortSelect.addEventListener("change", (e) => {
  sortBy = e.target.value;
  renderProducts();
});

// Clique nos cards de produto (tamanho + adicionar)
productsGrid.addEventListener("click", (e) => {
  const sizeBtn = e.target.closest(".size-btn");
  if (sizeBtn) {
    selectedSizes[sizeBtn.dataset.id] = sizeBtn.dataset.size;
    renderProducts();
    return;
  }

  const addBtn = e.target.closest(".add-to-bag-btn");
  if (addBtn) {
    const product = products.find((p) => p.id === Number(addBtn.dataset.add));
    const size = selectedSizes[product.id] || "M";
    const existing = cart.find((item) => item.id === product.id && item.size === size);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, size, qty: 1 });
    }
    renderCart();
    showToast(`${product.name} (${size}) adicionada à sacola!`);
  }
});

// Ações na sacola
bagContent.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const idx = Number(btn.dataset.index);
  const action = btn.dataset.action;

  if (action === "inc") cart[idx].qty += 1;
  if (action === "dec") {
    cart[idx].qty -= 1;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
  }
  if (action === "remove") cart.splice(idx, 1);
  renderCart();
});

// Seleção visual de Entrega e Pagamento
document.querySelectorAll(".choice-card").forEach((card) => {
  card.addEventListener("click", () => {
    const input = card.querySelector("input");
    const groupName = input.name;
    document.querySelectorAll(`.choice-card input[name="${groupName}"]`).forEach((inp) => {
      inp.closest(".choice-card").classList.remove("active");
    });
    input.checked = true;
    card.classList.add("active");

    if (groupName === "payment") {
      document.getElementById("pixKeyNote").style.display =
        input.value === "Pix" ? "block" : "none";
    }
  });
});

// FAQ Accordion
document.querySelectorAll(".faq-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.closest(".faq-item");
    const content = item.querySelector(".faq-content");
    const isOpen = item.classList.contains("open");

    item.classList.toggle("open", !isOpen);
    trigger.setAttribute("aria-expanded", String(!isOpen));
    content.style.maxHeight = !isOpen ? `${content.scrollHeight}px` : null;
  });
});

// Envio do pedido e Modal
const orderForm = document.getElementById("orderForm");
const orderModal = document.getElementById("orderModal");
const closeModalBtn = document.getElementById("closeModalBtn");

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (cart.length === 0) {
    showToast("Adicione pelo menos uma peça na sacola antes de finalizar.");
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  if (!name || !phone) {
    showToast("Preencha seu nome completo e WhatsApp.");
    return;
  }

  const delivery = document.querySelector('input[name="delivery"]:checked').value;
  const payment = document.querySelector('input[name="payment"]:checked').value;
  const notes = document.getElementById("orderNotes").value.trim();
  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const itemsText = cart
    .map((item) => `• ${item.qty}x ${item.name} (${item.size}) - ${formatBRL(item.price * item.qty)}`)
    .join("\n");

  const whatsappMsg = `Olá, Amnésia! Fiz uma encomenda pelo site:\n\n*Cliente:* ${name}\n*WhatsApp:* ${phone}\n*Recebimento:* ${delivery}\n*Pagamento:* ${payment}\n\n*Itens:*\n${itemsText}\n\n*Total:* ${formatBRL(total)}${notes ? `\n*Observações:* ${notes}` : ""}`;

  document.getElementById("modalSummaryText").textContent =
    `${name}, seu pedido de ${formatBRL(total)} (${delivery} • ${payment}) está pronto para envio.`;

  const pixArea = document.getElementById("pixArea");
  if (payment === "Pix") {
    pixArea.style.display = "block";
    const pixCode = `00020126360014BR.GOV.BCB.PIX0114${PIX_KEY}520400005303986540${total.toFixed(2)}5802BR5914AMNESIA MURIAE6006MURIAE6304`;
    document.getElementById("pixCodeInput").value = pixCode;
    document.getElementById("pixQrImg").src =
      `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(pixCode)}`;
  } else {
    pixArea.style.display = "none";
  }

  document.getElementById("whatsappOrderLink").href =
    `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(whatsappMsg)}`;

  orderModal.classList.add("open");
  orderModal.setAttribute("aria-hidden", "false");
});

document.getElementById("copyPixBtn").addEventListener("click", () => {
  const input = document.getElementById("pixCodeInput");
  input.select();
  navigator.clipboard.writeText(input.value);
  showToast("Código Pix copiado!");
});

closeModalBtn.addEventListener("click", () => {
  orderModal.classList.remove("open");
  orderModal.setAttribute("aria-hidden", "true");
});

orderModal.addEventListener("click", (e) => {
  if (e.target === orderModal) {
    orderModal.classList.remove("open");
    orderModal.setAttribute("aria-hidden", "true");
  }
});

// Inicializa
renderProducts();
renderCart();
