// =====================
// DROPDOWN
// =====================
const dropdown = document.querySelector('.dropdown');
const dropdownBtn = document.querySelector('.dropdown-btn');

if (dropdown && dropdownBtn) {
  dropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
  });

  document.addEventListener('click', () => {
    dropdown.classList.remove('open');
  });
}

// =====================
// PRODUCTS (DATA)
// =====================
const products = [
  { id: 1, name: 'Vitamin C', price: 12, img: 'images/VitaminCc.png', desc: 'Strengthens immunity and protects your body from oxidative stress.', category :'Vitamins' },
  { id: 2, name: 'Vitamin D', price: 25, img: 'images/VitaminD.png', desc: 'Supports strong bones, muscles, and immune health.' },
  { id: 3, name: 'Vitamin B', price: 18, img: 'images/VitaminB1.png', desc: 'Helps convert food into energy and supports nervous system health.' },
  { id: 4, name: 'Omega-3', price: 30, img: 'images/Omega3.png', desc: 'Supports heart health, brain function, and overall wellness.' },
  { id: 5, name: 'Magnes', price: 17, img: 'images/Magnes.jpg', desc: 'Promotes muscle relaxation, nerve function, and natural energy.' },
  { id: 6, name: 'Zinc', price: 20, img: 'images/zincc.png', desc: 'Enhances immune defense and supports healthy skin.' },
  { id: 7, name: 'Iron', price: 28, img: 'images/iron.png', desc: 'Supports healthy blood circulation and helps fight daily fatigue.' },
  { id: 8, name: 'Brain Supplement', price: 35, img: 'images/Brainsupplement.png', desc: 'Boosts focus, memory, and mental clarity for everyday performance.' }
];

// =====================
// SLIDER (SHOWCASE)
// =====================
let currentindex = 0;

const productCategory = document.getElementById('data-category');
const productName = document.getElementById('prodname');
const productPrice = document.getElementById('prodPrice');
const productDesc = document.getElementById('prodDesc');
const productImg = document.getElementById('prodImg');

function renderProduct(index) {
  const p = products[index];
  if (!p) return;

  if (productCategory) productCategory.textContent = data-category;
  if (productName) productName.textContent = p.name;
  if (productPrice) productPrice.textContent = `€${p.price}`;
  if (productDesc) productDesc.textContent = p.desc;
  if (productImg) {
    productImg.src = p.img;
    productImg.alt = p.name;
  }
}

const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    currentindex = (currentindex + 1) % products.length;
    renderProduct(currentindex);
  });
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    currentindex = (currentindex - 1 + products.length) % products.length;
    renderProduct(currentindex);
  });
}

renderProduct(currentindex);

// =====================
// CART PANEL (OPEN/CLOSE)
// =====================
const cartPanel = document.getElementById('cartPanel');
const cartIcon = document.querySelector('.cart');
const closeCartBtn = document.getElementById('closeCart');

if (cartIcon && cartPanel) {
  cartIcon.addEventListener('click', () => {
    cartPanel.classList.toggle('open');
  });
}

if (closeCartBtn && cartPanel) {
  closeCartBtn.addEventListener('click', () => {
    cartPanel.classList.remove('open');
  });
}

// =====================
// CART LOGIC
// =====================
let cart = [];

const cartItemsEl = document.getElementById('CartItems');
const cartTotalEl = document.getElementById('cartTotal');
const cartCountEl = document.getElementById('cartCount');
const addToCartBtn = document.getElementById('AddToCartBtn');

function updateCartCount() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  if (cartCountEl) cartCountEl.textContent = totalQty;
}

function renderCart() {
  if (!cartItemsEl || !cartTotalEl) return;

  cartItemsEl.innerHTML = '';

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    cartTotalEl.textContent = '€0';
    updateCartCount();
    return;
  }

  let Total = 0;

  cart.forEach(item => {
    Total += item.price * item.qty;

    const row = document.createElement('div');
    row.className = 'cart-row';
    row.innerHTML = `
      <div class="cart-item">
        <div class="cart-item-top">
          <strong>${item.name}</strong>
          <span>€${item.price}</span>
        </div>

        <div class="cart-item-bottom">
          <div class="qty-controls">
            <button class="qty-btn" data-action="decrease" data-id="${item.id}">-</button>
            <span class="qty">${item.qty}</span>
            <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
          </div>

          <span class="item-subtotal">€${item.price * item.qty}</span>
        </div>
      </div>
    `;
    cartItemsEl.appendChild(row);
  });

  cartTotalEl.textContent = `€${Total}`;
  updateCartCount();
}

function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  renderCart();
}

// Add To Cart button
if (addToCartBtn) {
  addToCartBtn.addEventListener('click', () => {
    addToCart(products[currentindex]);
  });
}

// Qty + / - (event delegation)
if (cartItemsEl) {
  cartItemsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.qty-btn');
    if (!btn) return;

    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;

    const item = cart.find(p => p.id === id);
    if (!item) return;

    if (action === 'increase') item.qty += 1;
    if (action === 'decrease') item.qty -= 1;

    if (item.qty <= 0) {
      cart = cart.filter(p => p.id !== id);
    }

    renderCart();
  });
}

// start
renderCart();

// ===== CHECKOUT =====
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutTotal = document.getElementById('checkoutTotal');

function openCheckout() {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }
  checkoutTotal.textContent = cartTotalEl.textContent; // merr totalin nga cart
  checkoutModal.classList.add('open');
}

function closeCheckoutModal() {
  checkoutModal.classList.remove('open');
}

checkoutBtn.addEventListener('click', openCheckout);
closeCheckout.addEventListener('click', closeCheckoutModal);

// mbyll modal kur klikon jashtë kutisë
checkoutModal.addEventListener('click', (e) => {
  if (e.target === checkoutModal) closeCheckoutModal();
});

// submit porosie
checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const fullName = document.getElementById('fullName').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const address = document.getElementById('address').value.trim();

  if (!fullName || !phone || !address) return;

  alert("Order placed successfully ✅");

  // boshatis cart + update UI
  cart = [];
  renderCart();
  cartPanel.classList.remove('open');
  closeCheckoutModal();
  checkoutForm.reset();
});
