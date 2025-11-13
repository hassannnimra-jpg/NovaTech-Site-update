// js/product.js
// Product listing and local storage handling

const grid = document.getElementById("productsGrid");
const form = document.getElementById("addProductForm");

// Default products (shown if localStorage empty)
const defaultProducts = [
  {
    name: "NovaPad X1",
    price: 799,
    img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800",
  },
  {
    name: "CloudSync Software",
    price: 199,
    img: "https://images.unsplash.com/photo-1556155092-490a1ba16284?w=800",
  },
  {
    name: "Nova AI Assistant",
    price: 299,
    img: "https://images.unsplash.com/photo-1611605698335-8b0b576474cc?w=800",
  },
  {
    name: "Ultra HD Display",
    price: 499,
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
  },
];

// Load products from storage or defaults
function loadProducts() {
  const saved = JSON.parse(localStorage.getItem("products") || "[]");
  return saved.length ? saved : defaultProducts;
}

// Save products
function saveProducts(products) {
  localStorage.setItem("products", JSON.stringify(products));
}

// Render all products
function renderProducts() {
  const products = loadProducts();
  grid.innerHTML = "";

  products.forEach((p) => {
    const card = document.createElement("div");
    card.className =
      "card bg-white rounded-lg overflow-hidden shadow hover:scale-105 transition-transform fade-up";

    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" class="h-48 w-full object-cover" />
      <div class="p-4">
        <h3 class="font-semibold text-lg">${p.name}</h3>
        <p class="text-slate-600">$${p.price}</p>
        <button class="mt-3 px-3 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Buy Now</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Add new product
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("productName").value.trim();
    const price = document.getElementById("productPrice").value.trim();
    const img = document.getElementById("productImage").value.trim();

    if (!name || !price || !img) return alert("Please fill all fields");

    const products = loadProducts();
    products.push({ name, price, img });
    saveProducts(products);
    renderProducts();
    form.reset();
  });
}

// Animate on scroll
function fadeUpAnimation() {
  const elements = document.querySelectorAll(".fade-up");
  elements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) el.classList.add("show");
  });
}
window.addEventListener("scroll", fadeUpAnimation);
fadeUpAnimation();

renderProducts();
