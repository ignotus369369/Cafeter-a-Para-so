// Datos
const data = {
  inicio: {
  title: "Bienvenido a Paraíso",
  description: "Descubre nuestros productos más vendidos y promociones especiales en Huancayo.",
  products: [
    // Más vendidos
    { name: "Cappuccino", desc: "Clásico italiano con espuma de leche", price: 5, img: "images/1.webp" },
    { name: "Brownie", desc: "Delicioso brownie casero con chocolate intenso", price: 6, img: "images/bro.jpg" },
    { name: "Croissant", desc: "Mantecoso, crujiente y recién horneado", price: 5, img: "images/cro.jpg" },

    // Promociones
    { name: "Combo Café + Brownie", desc: "Perfecto para estudiar en la universidad", price: 10, img: "images/cabo.jpg" },
    { name: "Frappé", desc: "Refrescante y ligero", price: 15, img: "images/fra.jpg" },
    { name: "Café especial + Wafles", desc: "Dulzura ideal para compartir", price: 10, img: "images/waf.jpg" }
  ]
  },
  cafes: {
    title: "Nuestros Cafés",
    products: [
      { name: "Espresso", desc: "Intenso y aromático", price: 7, img: "images/espre.webp" },
      { name: "Cappuccino", desc: "Clásico con espuma", price: 5, img: "images/1.webp" },
      { name: "Mocha", desc: "Con chocolate", price: 7, img: "images/moca.png" },
      { name: "Chocolate", desc: "Refrescante y cremoso", price: 6, img: "images/cho.jpg" }
    ]
  },
  postres: {
    title: "Postres",
    products: [
      { name: "Brownie", desc: "Chocolate intenso", price: 6, img: "images/bro.jpg" },
      { name: "Cheesecake", desc: "Suave y cremoso", price: 5, img: "images/ch.avif" },
      { name: "Tiramisú", desc: "Receta italiana", price: 12, img: "images/tir.avif" }
    ]
  },
  panes: {
    title: "Panadería",
    products: [
      { name: "Croissant", desc: "Mantecoso y crujiente", price: 6, img: "images/cos.jpg" },
      { name: "Pan de Chocolate", desc: "Relleno de cacao", price: 7, img: "images/to.jpg" },
      { name: "Baguette", desc: "Tradicional francesa", price: 5, img: "images/cen.jpg" }
    ]
  },
  promos: {
    title: "Promociones Universitarias",
    description: "Combos especiales con precios accesibles sólo para estudiantes de la Universidad Continental.",
    products: [
      { name: "Combo Café + Brownie", desc: "Perfecto para estudiar", price: 5, img: "images/cabo.jpg" },
      { name: "Café cremoso+ Croissant", desc: "Refrescante y ligero", price: 7, img: "images/com.jpg" }
    ]
  }
};

// Renderizar secciones
const content = document.getElementById("content");

function renderSection(section) {
  const sec = data[section];
  let html = ``;

  if (section === 'inicio') {
    html += `<div class="hero">Paraíso en Huancayo • Tu café ideal</div>`;
  }

  html += `<h2 class="section-title">${sec.title}</h2>`;
  if (sec.description) html += `<p style="text-align:center; margin-bottom:1.5rem;">${sec.description}</p>`;

  html += `<div class="products">`;
  sec.products.forEach((p, index) => {
    html += `
      <div class="product">
        <img src="${p.img}" alt="${p.name}" class="product-img" onerror="this.src='img/placeholder.jpg'">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="price">S/. ${p.price}</div>
        <button onclick="addToCart('${section}', ${index})">Agregar al pedido</button>
      </div>
    `;
  });
  html += `</div>`;
  content.innerHTML = html;
}

// Carrito
let cart = [];

function addToCart(section, index) {
  const item = data[section].products[index];
  cart.push(item);
  updateCart();
  alert(`${item.name} agregado al pedido ✅`);
}

function updateCart() {
  document.getElementById("cart-count").innerText = cart.length;
  const cartList = document.getElementById("cart-list");
  cartList.innerHTML = cart.map(i => `<li>${i.name} - S/. ${i.price}</li>`).join("");
  const total = cart.reduce((sum, i) => sum + i.price, 0);
  document.getElementById("cart-total").innerText = `Total: S/. ${total}`;
}

function toggleCart() {
  document.getElementById("cart-modal").style.display = "flex";
}
function closeCart() {
  document.getElementById("cart-modal").style.display = "none";
}

// Cargar inicio por defecto
renderSection("inicio");
