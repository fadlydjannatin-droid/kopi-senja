// Format angka jadi rupiah, contoh: 35000 -> "Rp 35.000"
function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka);
}

function toggleCart() {
  document.getElementById("cartPanel").classList.toggle("open");
  renderCart();
}

function renderCart() {
  const box = document.getElementById("cartItems");
  box.innerHTML = "";

  if (cart.length === 0) {
    box.innerHTML = "<p>Your cart is empty.</p>";
  }
  let total = 0;
  cart.forEach(function (c) {
    const product = products.find(function (p) {
      return p.id === c.id;
    });
    const subtotal = getPrice(product, c.size) * c.qty;
    total = total + subtotal;
    const sizeLabel =
      product.category === "snack" ? "" : ` (${SIZES[c.size].label})`;
    box.innerHTML += `
          <div class="cart-row">
            <span>${product.name}${sizeLabel}</span>
            <div class="qty-controls">
              <button onclick="changeQty(${c.id}, '${c.size}', -1)">-</button>
              <span>${c.qty}</span>
              <button onclick="changeQty(${c.id}, '${c.size}', 1)">+</button>
            </div>
            <span>${formatRupiah(subtotal)}</span>
            <button class="remove-btn" onclick="removeItem(${c.id}, '${c.size}')"><i class="fas fa-trash"></i>
              </button>
          </div>
        `;
  });
  document.getElementById("cartTotal").innerText = formatRupiah(total);
}

function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("active");
}

document.addEventListener("click", function (event) {
  const navLinks = document.querySelector(".nav-links");
  const hamburger = document.querySelector(".hamburger");
  const cartPanel = document.getElementById("cartPanel");
  const cartToggle = document.getElementById("cartToggle");
  const path = event.composedPath();

  if (!path.includes(navLinks) && !path.includes(hamburger)) {
    navLinks.classList.remove("active");
  }

  if (
    !path.includes(cartPanel) &&
    !path.includes(cartToggle) &&
    !event.target.closest(".add-btn")
  ) {
    cartPanel.classList.remove("open");
  }
});

function updateThemeIcon() {
  let icon = document.getElementById("themeIcon");
  if (document.body.classList.contains("dark")) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
}
function toggleDarkMode() {
  document.body.classList.toggle("dark");
  let sedangGelap = document.body.classList.contains("dark");
  localStorage.setItem("theme", sedangGelap ? "dark" : "light");
  updateThemeIcon();
}

// Jalan sekali saat halaman dibuka: cek pilihan yang tersimpan di localStorage
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}
updateThemeIcon();

// Harga dalam rupiah (angka bulat, tanpa desimal).
// Harga di bawah ini hanya contoh, ganti sesuai harga asli.
const SIZES = {
  regular: {
    label: "Regular",
    extra: 0,
  },
  large: {
    label: "Large",
    extra: 5000,
  },
};

// Harga satu produk untuk ukuran tertentu.
function getPrice(product, size) {
  return product.price + SIZES[size].extra;
}

const products = [
  {
    id: 1,
    name: "Coffee Latte",
    desc: "A smooth blend of espresso and steamed milk.",
    price: 35000,
    image: "kopi1.jpg",
    category: "hot",
  },
  {
    id: 2,
    name: "Cappuccino",
    desc: "A rich and creamy coffee topped with frothy milk.",
    price: 37500,
    image: "kopi2.jpg",
    category: "hot",
  },
  {
    id: 3,
    name: "Coffee Mocha",
    desc: "A delightful mix of chocolate and coffee flavors.",
    price: 40000,
    image: "kopi3.jpg",
    category: "cold",
  },
  {
    id: 4,
    name: "Americano",
    desc: "A classic coffee made with espresso and hot water.",
    price: 25000,
    image: "kopi4.jpg",
    category: "hot", // sebelumnya "cold", padahal deskripsinya pakai hot water
  },
  {
    id: 5,
    name: "Iced Coffee Milk",
    desc: "A refreshing cold coffee served over ice.",
    price: 30000,
    image: "kopi5.jpg",
    category: "cold",
  },
  {
    id: 6,
    name: "Cold Brew Coffee",
    desc: "Coffee steeped in cold water for 12 hours, smooth and low in acidity.",
    price: 35000,
    image: "kopi6.jpg",
    category: "cold",
  },
  {
    id: 7,
    name: "Croissant",
    desc: "A buttery, flaky pastry perfect for breakfast or a snack.",
    price: 20000,
    image: "snack1.jpg",
    category: "snack",
  },
  {
    id: 8,
    name: "Breakfast Toast",
    desc: "A delicious toast topped with fresh ingredients for a hearty breakfast.",
    price: 25000,
    image: "snack2.jpg",
    category: "snack",
  },
];

let activeCategory = "all"; // kategori aktif saat ini

const selectSizes = {};
function renderMenu() {
  const grid = document.getElementById("menuGrid");
  grid.innerHTML = ""; // kosongkan grid sebelum menampilkan menu

  const keyword = document.getElementById("searchInput").value.toLowerCase();

  const list = products.filter(function (p) {
    const cocokKategori =
      activeCategory === "all" || p.category === activeCategory;
    const cocokNama = p.name.toLowerCase().includes(keyword);
    return cocokKategori && cocokNama;
  });

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <i class="fas fa-mug-hot"></i>
        <p>No products found.</p>
        <small>Try searching for something else.</small>
      </div>
    `;
    return;
  }

  list.forEach(function (product) {
    let sizeSelect = "";
    if (product.category !== "snack") {
      const savedSize = selectSizes[product.id] || "regular"; // ambil ukuran yang tersimpan, default ke regular
      sizeSelect = `
      <select id="size-${product.id}" onchange="rememberSize(${product.id}, this.value)">
      <option value="regular" ${savedSize === "regular" ? "selected" : ""}>Regular</option>
      <option value="large" ${savedSize === "large" ? "selected" : ""}>Large (+${formatRupiah(SIZES.large.extra)})</option>
      </select>
    `;
    }

    grid.innerHTML += `
            <div class="menu-item">
              <img src="${product.image}" alt="${product.name}" />
              <h3>${product.name}</h3>
              <p>${product.desc}</p>
              <span class="price">${formatRupiah(product.price)}</span>
              ${sizeSelect}
              <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
          `;
  });
}

function filterMenu(category, btn) {
  document.querySelectorAll(".filter-btn").forEach(function (b) {
    b.classList.remove("active");
  });
  btn.classList.add("active");
  activeCategory = category;
  renderMenu();
}

function searchMenu() {
  renderMenu();
}

let cart = (JSON.parse(localStorage.getItem("cart")) || [])
  .filter(function (c) {
    return products.some(function (p) {
      return p.id === c.id;
    });
  })
  .map(function (c) {
    return {
      id: c.id,
      size: SIZES[c.size] ? c.size : "regular", // default ke regular jika size tidak valid
      qty: c.qty,
    };
  });

function addToCart(id) {
  // 1. Ambil elemen dropdown kartu ini. Untuk snack, elemennya tidak ada.
  const sizeEl = document.getElementById(`size-${id}`);

  // 2. Pakai nilainya jika ada, atau default ke "regular" jika tidak ada.
  const size = sizeEl ? sizeEl.value : "regular";

  // 3. Cari produk berdasarkan id.
  let item = cart.find(function (c) {
    return c.id === id && c.size === size;
  });

  if (item) {
    item.qty = item.qty + 1;
  } else {
    cart.push({ id: id, size: size, qty: 1 }); // tambahkan item ke keranjang
  }
  updateCartCount();
}

function changeQty(id, size, change) {
  let item = cart.find(function (c) {
    return c.id === id && c.size === size;
  });
  item.qty = item.qty + change;

  if (item.qty <= 0) {
    removeItem(id, size);
    return; // keluar dari fungsi jika item dihapus
  }
  updateCartCount();
}

function removeItem(id, size) {
  cart = cart.filter(function (c) {
    return !(c.id === id && c.size === size);
  });
  updateCartCount();
}

function checkoutWhatsApp() {
  const formError = document.getElementById("formError");
  formError.innerText = "";

  if (cart.length === 0) {
    formError.innerText = "Your cart is empty!";
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const orderType = document.getElementById("orderType").value;
  const tableNumber = Number(document.getElementById("tableNumber").value);

  if (name === "") {
    formError.innerText = "Please enter your name.";
    return;
  }

  if (
    orderType === "dine-in" &&
    (!Number.isInteger(tableNumber) || tableNumber < 1 || tableNumber > 30)
  ) {
    formError.innerText = "Table number must be between 1 and 30.";
    return;
  }

  let total = 0;
  const lines = cart.map(function (c) {
    const product = products.find(function (p) {
      return p.id === c.id;
    });
    const subtotal = getPrice(product, c.size) * c.qty;
    total += subtotal;
    const sizeLabel =
      product.category === "snack" ? "" : ` (${SIZES[c.size].label})`;
    return `- ${product.name}${sizeLabel} x ${c.qty} = ${formatRupiah(subtotal)}`;
  });

  const orderInfo =
    orderType === "dine-in" ? `Dine In (Table ${tableNumber})` : "Take Away";

  const message =
    `Hello, I would like to order:\n` +
    `Name: ${name}\n` +
    `Type: ${orderInfo}\n\n` +
    `${lines.join("\n")}\n\n` +
    `Total: ${formatRupiah(total)}`;

  const phoneNumber = "6285242186970"; // Ganti dengan nomor WhatsApp Anda
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

function updateCartCount() {
  let total = 0;
  cart.forEach(function (c) {
    total = total + c.qty;
  });
  document.getElementById("cartCount").innerText = total;
  renderCart(); // update jumlah item di keranjang
  localStorage.setItem("cart", JSON.stringify(cart)); // simpan keranjang ke localStorage
}

renderMenu();
updateCartCount(); // update jumlah item di keranjang saat halaman dimuat

function limitTableNumber(input) {
  input.value = input.value.replace(/\D/g, "").slice(0, 2);
}
function toggleTableField() {
  const orderType = document.getElementById("orderType").value;
  const tableField = document.getElementById("tableField");

  if (orderType === "takeaway") {
    tableField.style.display = "none";
  } else {
    tableField.style.display = "";
  }
}

toggleTableField();

function clearFormError() {
  document.getElementById("formError").innerText = "";
}

function rememberSize(id, size) {
  selectSizes[id] = size;
}
