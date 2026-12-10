const products = [
  {id:1,name:"Oud Wood",category:"woody",label:"Древесный",description:"Тёплый древесный аромат с нотами уда.",price:2890,image:"https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700&q=80"},
  {id:2,name:"Rose Essence",category:"floral",label:"Цветочный",description:"Нежность розы и лёгкая сладость.",price:2490,image:"https://images.unsplash.com/photo-1541643600914-78b084683601?w=700&q=80"},
  {id:3,name:"Ocean Mist",category:"fresh",label:"Свежий",description:"Свежий морской бриз и цитрусы.",price:2190,image:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700&q=80"},
  {id:4,name:"Golden Amber",category:"woody",label:"Древесный",description:"Глубокий аромат амбры и ванили.",price:3190,image:"https://images.unsplash.com/photo-1743309043742-9b4976a16478?auto=format&fit=crop&fm=jpg&q=85&w=900"},
  {id:5,name:"Bloom",category:"floral",label:"Цветочный",description:"Цветочная композиция с мягким шлейфом.",price:2690,image:"https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=700&q=80"},
  {id:6,name:"Pure Citrus",category:"fresh",label:"Свежий",description:"Яркие цитрусовые ноты для каждого дня.",price:1990,image:"https://images.unsplash.com/photo-1750796987114-dd409dab14e2?auto=format&fit=crop&fm=jpg&q=85&w=900"}
];

let cart = [];
let favorites = [];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");

function renderProducts() {
  let filtered = [...products];
  const search = searchInput.value.toLowerCase();
  const category = categoryFilter.value;
  const sort = sortFilter.value;

  filtered = filtered.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);
    return matchesSearch && (category === "all" || product.category === category);
  });

  if (sort === "low") filtered.sort((a,b) => a.price-b.price);
  if (sort === "high") filtered.sort((a,b) => b.price-a.price);

  if (!filtered.length) {
    productGrid.innerHTML = '<p class="no-products">Ничего не найдено.</p>';
    return;
  }

  productGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <button class="favorite ${favorites.includes(product.id) ? "active" : ""}"
          data-favorite="${product.id}" aria-label="Добавить в избранное">
          ${favorites.includes(product.id) ? "♥" : "♡"}
        </button>
      </div>
      <div class="product-info">
        <span class="product-category">${product.label}</span>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-bottom">
          <span class="product-price">${product.price.toLocaleString("cs-CZ")} Kč</span>
          <button class="add-button" data-add="${product.id}">В корзину +</button>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity++;
  else cart.push({...product, quantity:1});
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

function renderCart() {
  const count = cart.reduce((total,item) => total + item.quantity,0);
  const total = cart.reduce((sum,item) => sum + item.price*item.quantity,0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = total.toLocaleString("cs-CZ") + " Kč";

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Ваша корзина пока пуста.</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div><h4>${item.name}</h4><p>${item.price.toLocaleString("cs-CZ")} Kč × ${item.quantity}</p></div>
      <button class="remove-button" data-remove="${item.id}">Удалить</button>
    </div>
  `).join("");
}

function toggleFavorite(id) {
  favorites = favorites.includes(id)
    ? favorites.filter(item => item !== id)
    : [...favorites,id];
  renderProducts();
}

function toggleCart(open) {
  cartPanel.classList.toggle("open",open);
  cartOverlay.classList.toggle("open",open);
}

document.getElementById("cartToggle").addEventListener("click",() => toggleCart(true));
document.getElementById("cartClose").addEventListener("click",() => toggleCart(false));
cartOverlay.addEventListener("click",() => toggleCart(false));

productGrid.addEventListener("click",event => {
  const addButton = event.target.closest("[data-add]");
  const favoriteButton = event.target.closest("[data-favorite]");
  if (addButton) addToCart(Number(addButton.dataset.add));
  if (favoriteButton) toggleFavorite(Number(favoriteButton.dataset.favorite));
});

cartItems.addEventListener("click",event => {
  const button = event.target.closest("[data-remove]");
  if (button) removeFromCart(Number(button.dataset.remove));
});

searchInput.addEventListener("input",renderProducts);
categoryFilter.addEventListener("change",renderProducts);
sortFilter.addEventListener("change",renderProducts);

document.getElementById("menuToggle").addEventListener("click",() => {
  document.getElementById("nav").classList.toggle("open");
});
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click",() => document.getElementById("nav").classList.remove("open"));
});

document.getElementById("checkoutButton").addEventListener("click",() => {
  if (!cart.length) {
    alert("Ваша корзина пуста!");
    return;
  }
  alert("Спасибо за интерес к VELORA! Это демонстрационный проект.");
});

renderProducts();
renderCart();
