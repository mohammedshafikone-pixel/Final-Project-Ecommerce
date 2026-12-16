// ============================================
// 1. General HTML Elements
// ============================================

const grid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const resultCount = document.getElementById('resultCount');
const cartCount = document.getElementById('cartCount');
const toast = document.getElementById('toast');

// ============================================
// 2. Authentication Elements
// ============================================

const authArea = document.getElementById('authArea');

const loginOverlay = document.getElementById('loginOverlay');
const closeLogin = document.getElementById('closeLogin');
const loginForm = document.getElementById('loginForm');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');
const loginMessage = document.getElementById('loginMessage');

// Sign Up Elements
const signupOverlay = document.getElementById('signupOverlay');
const closeSignup = document.getElementById('closeSignup');
const signupForm = document.getElementById('signupForm');
const signupName = document.getElementById('signupName');
const signupEmail = document.getElementById('signupEmail');
const signupPhone = document.getElementById('signupPhone');
const signupAddress = document.getElementById('signupAddress');
const signupPassword = document.getElementById('signupPassword');
const signupConfirmPassword = document.getElementById('signupConfirmPassword');
const signupMessage = document.getElementById('signupMessage');

// Edit Profile Elements
const profileOverlay = document.getElementById('profileOverlay');
const closeProfile = document.getElementById('closeProfile');
const profileForm = document.getElementById('profileForm');
const profileName = document.getElementById('profileName');
const profileEmail = document.getElementById('profileEmail');
const profilePhone = document.getElementById('profilePhone');
const profileAddress = document.getElementById('profileAddress');
const profilePassword = document.getElementById('profilePassword');
const profileMessage = document.getElementById('profileMessage');

// ============================================
// 3. My Orders Elements
// ============================================

const ordersOverlay = document.getElementById('ordersOverlay');
const closeOrders = document.getElementById('closeOrders');
const ordersContent = document.getElementById('ordersContent');

let currentCustomer = null;

// ============================================
// 4. Products and Shopping Cart Data
// ============================================

let products = [];
let cart = [];
let cartLoaded = false;

// ============================================
// 5. Shopping Cart & Checkout Elements
// ============================================

const cartButton = document.getElementById('cartButton');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const continueShopping = document.getElementById('continueShopping');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const checkoutButton = document.getElementById('checkoutButton');
const checkoutPromoCode = document.getElementById('checkoutPromoCode');
const checkoutPaymentMethod = document.getElementById('checkoutPaymentMethod');
const checkoutAddress = document.getElementById('checkoutAddress');

// ============================================
// 6. Admin Elements (A1 - A5)
// ============================================

const adminButton = document.getElementById('adminButton');
const adminOverlay = document.getElementById('adminOverlay');
const closeAdmin = document.getElementById('closeAdmin');
const adminLogoutBtn = document.getElementById('adminLogoutBtn');
const adminStatusText = document.getElementById('adminStatusText');
const adminLoginPanel = document.getElementById('adminLoginPanel');
const adminLoginTabBtn = document.getElementById('adminLoginTabBtn');
const adminRegisterTabBtn = document.getElementById('adminRegisterTabBtn');
const adminLoginForm = document.getElementById('adminLoginForm');
const adminEmail = document.getElementById('adminEmail');
const adminPassword = document.getElementById('adminPassword');
const adminLoginMessage = document.getElementById('adminLoginMessage');
const adminRegisterForm = document.getElementById('adminRegisterForm');
const adminRegName = document.getElementById('adminRegName');
const adminRegEmail = document.getElementById('adminRegEmail');
const adminRegPassword = document.getElementById('adminRegPassword');
const adminRegisterMessage = document.getElementById('adminRegisterMessage');
const adminWorkspace = document.getElementById('adminWorkspace');

const adminProductForm = document.getElementById('adminProductForm');
const editProductId = document.getElementById('editProductId');
const admProdName = document.getElementById('admProdName');
const admProdPrice = document.getElementById('admProdPrice');
const admProdStock = document.getElementById('admProdStock');
const admProdReorder = document.getElementById('admProdReorder');
const admProdCategory = document.getElementById('admProdCategory');
const admProdBrand = document.getElementById('admProdBrand');
const admProdActive = document.getElementById('admProdActive');
const admProdDesc = document.getElementById('admProdDesc');
const resetProductFormBtn = document.getElementById('resetProductFormBtn');
const adminProductsList = document.getElementById('adminProductsList');

const adminStockList = document.getElementById('adminStockList');
const supplierOrderForm = document.getElementById('supplierOrderForm');
const supOrderSupplier = document.getElementById('supOrderSupplier');
const supOrderProduct = document.getElementById('supOrderProduct');
const supOrderQty = document.getElementById('supOrderQty');
const supOrderCost = document.getElementById('supOrderCost');
const supOrderExpected = document.getElementById('supOrderExpected');
const adminSupplierOrdersList = document.getElementById('adminSupplierOrdersList');

const promoCodeForm = document.getElementById('promoCodeForm');
const promoCodeInput = document.getElementById('promoCodeInput');
const promoTypeInput = document.getElementById('promoTypeInput');
const promoValueInput = document.getElementById('promoValueInput');
const promoLimitInput = document.getElementById('promoLimitInput');
const promoStartInput = document.getElementById('promoStartInput');
const promoEndInput = document.getElementById('promoEndInput');
const adminPromosList = document.getElementById('adminPromosList');

const adminReportsContent = document.getElementById('adminReportsContent');

const DEFAULT_CATEGORIES = [
  { category_id: 'Laptops', category_name: 'Laptops' },
  { category_id: 'Smartphones', category_name: 'Smartphones' },
  { category_id: 'Tablets', category_name: 'Tablets' },
  { category_id: 'iPads', category_name: 'iPads' },
  { category_id: 'Accessories', category_name: 'Accessories' }
];

const DEFAULT_BRANDS = [
  { brand_id: 'Sony', brand_name: 'Sony' },
  { brand_id: 'Samsung', brand_name: 'Samsung' },
  { brand_id: 'Apple', brand_name: 'Apple' },
  { brand_id: 'Panasonic', brand_name: 'Panasonic' },
  { brand_id: 'Oppo', brand_name: 'Oppo' },
  { brand_id: 'Huawei', brand_name: 'Huawei' }
];

let currentAdmin = null;
let adminCategories = [];
let adminBrands = [];
let adminProductsData = [];
let adminSupplierProducts = [];

// ============================================
// 7. Helpers
// ============================================

function money(value) {
  return new Intl.NumberFormat('en-EG', {
    style: 'currency',
    currency: 'EGP',
    maximumFractionDigits: 0
  }).format(Number(value) || 0);
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2200);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// ============================================
// 8. Login / Sign Up / Edit Profile Modals
// ============================================

function openLoginModal() {
  if (!loginOverlay || !loginForm) return;
  loginMessage.textContent = '';
  loginForm.reset();
  loginOverlay.classList.add('active');
}

function closeLoginModal() {
  loginOverlay?.classList.remove('active');
}

closeLogin?.addEventListener('click', closeLoginModal);
loginOverlay?.addEventListener('click', (event) => {
  if (event.target === loginOverlay) closeLoginModal();
});

function openSignupModal() {
  if (!signupOverlay || !signupForm) {
    showToast('Sign Up form is missing from index.html');
    return;
  }
  signupForm.reset();
  signupMessage.textContent = '';
  signupOverlay.classList.add('active');
}

function closeSignupModal() {
  signupOverlay?.classList.remove('active');
}

closeSignup?.addEventListener('click', closeSignupModal);
signupOverlay?.addEventListener('click', (event) => {
  if (event.target === signupOverlay) closeSignupModal();
});

async function openEditProfileModal() {
  if (!currentCustomer) {
    showToast('Please login first');
    return;
  }
  if (!profileOverlay || !profileForm) {
    showToast('Edit Profile form is missing from index.html');
    return;
  }

  profileForm.reset();
  profileMessage.textContent = 'Loading profile...';

  try {
    const response = await fetch('/api/auth/profile', {
      method: 'GET',
      credentials: 'same-origin'
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to load profile');

    const customer = data.customer;
    currentCustomer = { ...currentCustomer, ...customer };
    profileName.value = customer.full_name || '';
    profileEmail.value = customer.email || '';
    profilePhone.value = customer.phone || '';
    profileAddress.value = customer.address || '';
    profilePassword.value = '';
    profileMessage.textContent = '';
    profileOverlay.classList.add('active');
  } catch (error) {
    console.error('Load Profile Error:', error);
    profileMessage.textContent = error.message || 'Could not load your profile.';
    profileOverlay.classList.add('active');
  }
}

function closeProfileModal() {
  profileOverlay?.classList.remove('active');
}

closeProfile?.addEventListener('click', closeProfileModal);
profileOverlay?.addEventListener('click', (event) => {
  if (event.target === profileOverlay) closeProfileModal();
});

// ============================================
// 9. Customer Auth UI & Events
// ============================================

function updateAuthUI() {
  authArea.innerHTML = '';

  if (currentCustomer) {
    const name = document.createElement('span');
    name.className = 'customer-name';
    name.textContent = `Welcome, ${currentCustomer.full_name}`;

    const ordersButton = document.createElement('button');
    ordersButton.className = 'orders-button';
    ordersButton.id = 'ordersButton';
    ordersButton.textContent = 'My Orders';

    const editButton = document.createElement('button');
    editButton.className = 'login-button';
    editButton.id = 'editProfileButton';
    editButton.textContent = 'Edit Profile';

    const logoutButton = document.createElement('button');
    logoutButton.className = 'logout-button';
    logoutButton.id = 'logoutButton';
    logoutButton.textContent = 'Logout';

    authArea.append(name, ordersButton, editButton, logoutButton);
  } else {
    const loginButton = document.createElement('button');
    loginButton.className = 'login-button';
    loginButton.id = 'loginButton';
    loginButton.textContent = 'Login';

    const signupButton = document.createElement('button');
    signupButton.className = 'login-button';
    signupButton.id = 'signupButton';
    signupButton.textContent = 'Sign Up';

    authArea.append(loginButton, signupButton);
  }
}

authArea.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;

  if (button.id === 'loginButton') openLoginModal();
  else if (button.id === 'signupButton') openSignupModal();
  else if (button.id === 'editProfileButton') openEditProfileModal();
  else if (button.id === 'logoutButton') logoutCustomer();
  else if (button.id === 'ordersButton') loadCustomerOrders();
});

// ============================================
// 10. My Orders Modal
// ============================================

closeOrders?.addEventListener('click', () => {
  ordersOverlay.classList.remove('active');
});

ordersOverlay?.addEventListener('click', (event) => {
  if (event.target === ordersOverlay) ordersOverlay.classList.remove('active');
});

async function loadCustomerOrders() {
  ordersContent.innerHTML = '<p>Loading orders...</p>';
  ordersOverlay.classList.add('active');

  try {
    const response = await fetch('/api/orders', { credentials: 'same-origin' });
    const data = await response.json();
    if (!response.ok || !data.success || !Array.isArray(data.orders)) {
      throw new Error(data.message || 'Failed to load orders');
    }
    displayCustomerOrders(data.orders);
  } catch (error) {
    console.error('Load Orders Error:', error);
    ordersContent.innerHTML =
      '<p class="orders-error">Unable to load your orders. Please try again.</p>';
  }
}

function displayCustomerOrders(orders) {
  ordersContent.innerHTML = '';

  if (orders.length === 0) {
    ordersContent.innerHTML = '<p class="orders-empty">You have no orders yet.</p>';
    return;
  }

  orders.forEach((order) => {
    const card = document.createElement('div');
    card.className = 'order-card';

    const header = document.createElement('div');
    header.className = 'order-card-header';

    const title = document.createElement('h3');
    title.textContent = `Order #${order.order_id}`;

    const status = document.createElement('span');
    status.className = 'order-status';
    status.textContent = order.status;

    header.append(title, status);

    const info = document.createElement('div');
    info.className = 'order-info';

    const date = document.createElement('p');
    date.textContent = `Date: ${new Date(order.order_date).toLocaleString()}`;

    const address = document.createElement('p');
    address.textContent = `Shipping Address: ${order.shipping_address || 'Not specified'}`;

    const meta = document.createElement('p');
    const discountText = Number(order.discount_amount) > 0
      ? ` | Discount: -${money(order.discount_amount)}`
      : '';
    const payText = order.payment_method
      ? ` | Payment: ${order.payment_method} (${order.payment_status || 'Pending'})`
      : '';
    meta.textContent = `Subtotal: ${money(order.subtotal)}${discountText}${payText}`;

    info.append(date, address, meta);

    const itemsContainer = document.createElement('div');
    itemsContainer.className = 'order-items';

    (order.items || []).forEach((item) => {
      const itemRow = document.createElement('div');
      itemRow.className = 'order-item';

      const itemName = document.createElement('span');
      itemName.textContent = `${item.product_name} × ${item.quantity}`;

      const itemPrice = document.createElement('strong');
      itemPrice.textContent = money(item.item_total);

      itemRow.append(itemName, itemPrice);
      itemsContainer.appendChild(itemRow);
    });

    const total = document.createElement('div');
    total.className = 'order-total';
    total.textContent = `Total: ${money(order.total_amount)}`;

    card.append(header, info, itemsContainer, total);
    ordersContent.appendChild(card);
  });
}

// ============================================
// 11. Cart & Auth API Calls
// ============================================

function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + Number(item.quantity), 0);
  cartCount.textContent = totalItems;
}

async function loadCart() {
  if (!currentCustomer) {
    cart = [];
    cartLoaded = false;
    updateCartCount();
    return;
  }

  try {
    const response = await fetch('/api/cart', {
      method: 'GET',
      credentials: 'same-origin'
    });

    if (response.status === 401) {
      cart = [];
      cartLoaded = false;
      updateCartCount();
      return;
    }

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to load cart');

    cart = Array.isArray(data.items) ? data.items : [];
    cartLoaded = true;
    updateCartCount();
  } catch (error) {
    console.error('Load Cart Error:', error);
    showToast('Failed to load shopping cart');
  }
}

async function loginCustomer(email, password) {
  try {
    loginMessage.textContent = 'Signing in...';
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Login failed');

    currentCustomer = data.customer;
    closeLoginModal();
    updateAuthUI();
    await loadCart();
    showToast(`Welcome, ${currentCustomer.full_name}`);
  } catch (error) {
    console.error('Login Error:', error);
    loginMessage.textContent = error.message;
  }
}

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const email = loginEmail.value.trim();
  const password = loginPassword.value;
  if (!email || !password) {
    loginMessage.textContent = 'Please enter email and password';
    return;
  }
  await loginCustomer(email, password);
});

async function registerCustomer(customerData) {
  try {
    signupMessage.textContent = 'Creating your account...';
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(customerData)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Registration failed');

    currentCustomer = data.customer;
    closeSignupModal();
    updateAuthUI();
    await loadCart();
    showToast('Account created successfully!');
  } catch (error) {
    console.error('Registration Error:', error);
    signupMessage.textContent = error.message;
  }
}

signupForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const full_name = signupName.value.trim();
  const email = signupEmail.value.trim();
  const phone = signupPhone.value.trim();
  const address = signupAddress.value.trim();
  const password = signupPassword.value;
  const confirmPassword = signupConfirmPassword.value;

  if (!full_name || !email || !password) {
    signupMessage.textContent = 'Please complete all required fields.';
    return;
  }
  if (password !== confirmPassword) {
    signupMessage.textContent = 'Passwords do not match.';
    return;
  }
  if (password.length < 6) {
    signupMessage.textContent = 'Password must be at least 6 characters.';
    return;
  }

  await registerCustomer({ full_name, email, phone, address, password });
});

async function updateCustomerProfile(profileData) {
  try {
    profileMessage.textContent = 'Updating profile...';
    const response = await fetch('/api/auth/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(profileData)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Profile update failed');

    currentCustomer = data.customer || {
      ...currentCustomer,
      full_name: profileData.full_name,
      email: profileData.email
    };
    closeProfileModal();
    updateAuthUI();
    showToast('Profile updated successfully!');
  } catch (error) {
    console.error('Profile Update Error:', error);
    profileMessage.textContent = error.message;
  }
}

profileForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const full_name = profileName.value.trim();
  const email = profileEmail.value.trim();
  const phone = profilePhone.value.trim();
  const address = profileAddress.value.trim();
  const password = profilePassword.value;

  if (!full_name || !email) {
    profileMessage.textContent = 'Name and email are required.';
    return;
  }

  const profileData = { full_name, email, phone, address };
  if (password) {
    if (password.length < 6) {
      profileMessage.textContent = 'New password must be at least 6 characters.';
      return;
    }
    profileData.password = password;
  }

  await updateCustomerProfile(profileData);
});

async function logoutCustomer() {
  try {
    const response = await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'same-origin'
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Logout failed');

    currentCustomer = null;
    cart = [];
    cartLoaded = false;
    updateAuthUI();
    updateCartCount();
    showToast('Logged out successfully');
  } catch (error) {
    console.error('Logout Error:', error);
    showToast(error.message);
  }
}

async function checkAuthStatus() {
  try {
    const response = await fetch('/api/auth/me', {
      method: 'GET',
      credentials: 'same-origin'
    });

    if (!response.ok) {
      currentCustomer = null;
      cart = [];
      cartLoaded = false;
      updateAuthUI();
      updateCartCount();
      return;
    }

    const data = await response.json();
    currentCustomer = data.customer;
    updateAuthUI();
    await loadCart();
  } catch (error) {
    console.error('Authentication Check Error:', error);
    currentCustomer = null;
    cart = [];
    cartLoaded = false;
    updateAuthUI();
    updateCartCount();
  }
}

// ============================================
// 12. Products & Cart Rendering
// ============================================

async function loadProducts() {
  try {
    resultCount.textContent = 'Loading products...';
    const response = await fetch('/api/products');
    if (!response.ok) throw new Error('Failed to load products from server');

    const data = await response.json();
    products = data.map((p) => ({
      id: Number(p.product_id),
      name: p.product_name,
      description: p.description || '',
      price: Number(p.price),
      stock: Number(p.stock_quantity),
      category: p.category_name || '',
      brand: p.brand_name || '',
      image: (() => {
        const name = (p.product_name || '').toLowerCase();

        if (name.includes('iphone')) return 'images/smartphones/iphone-16.svg';
        if (name.includes('samsung') || name.includes('galaxy s')) return 'images/smartphones/samsung-s25.svg';
        if (name.includes('redmi')) return 'images/smartphones/redmi-note.svg';

        if (name.includes('dell')) return 'images/laptops/dell-xps.svg';
        if (name.includes('hp')) return 'images/laptops/hp-pavilion.svg';
        if (name.includes('lenovo')) return 'images/laptops/lenovo-thinkpad.svg';
        if (name.includes('macbook') || name.includes('ipad') || name.includes('tablet')) return 'images/laptops/lenovo-thinkpad.svg';

        if (name.includes('headphone')) return 'images/headphones/jbl-tune-770nc.svg';
        if (name.includes('sony wh')) return 'images/headphones/sony-wh1000xm5.svg';
        if (name.includes('keyboard')) return 'images/keyboards/logitech-mx-keys.svg';
        if (name.includes('monitor')) return 'images/monitors/lg-ultragear.svg';
        if (name.includes('watch')) return 'images/watches/apple-watch-series-10.svg';
        if (name.includes('speaker')) return 'images/speakers/jbl-flip-6.svg';
        if (name.includes('controller')) return 'images/gaming/dualsense-controller.svg';

        return 'images/product-placeholder.svg';
      })()
    }));

    const categories = [...new Set(products.map((p) => p.category))];
    categoryFilter.innerHTML = '<option value="">All categories</option>';
    categories.forEach((category) => {
      const option = document.createElement('option');
      option.value = category;
      option.textContent = category;
      categoryFilter.appendChild(option);
    });

    renderProducts();
  } catch (error) {
    console.error('Products Loading Error:', error);
    resultCount.textContent = 'Unable to load products. Please check the server.';
  }
}

function renderProducts() {
  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;

  const filtered = products.filter((p) => (
    (
      p.name.toLowerCase().includes(term) ||
      p.brand.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term)
    ) &&
    (!category || p.category === category)
  ));

  resultCount.textContent =
    `${filtered.length} product${filtered.length === 1 ? '' : 's'} found`;

  grid.innerHTML = filtered.map((p) => `
    <article class="product-card">
      <img
        class="product-image"
        src="${escapeHtml(p.image)}"
        alt="${escapeHtml(p.name)}"
        loading="lazy"
        onerror="this.style.display='none'"
      >
      <div class="product-info">
        <span class="product-category">${escapeHtml(p.category)}</span>
        <h3>${escapeHtml(p.name)}</h3>
        <span class="product-brand">${escapeHtml(p.brand)}</span>
        <p class="product-desc">${escapeHtml(p.description)}</p>
        <div class="product-bottom">
          <span class="price">${money(p.price)}</span>
          <span class="stock ${p.stock === 0 ? 'out' : ''}">
            ${p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'}
          </span>
        </div>
        <button
          class="add-button"
          data-id="${p.id}"
          ${p.stock === 0 ? 'disabled' : ''}
        >
          Add to cart
        </button>
      </div>
    </article>
  `).join('');
}

grid.addEventListener('click', async (event) => {
  const button = event.target.closest('.add-button');
  if (!button) return;

  if (!currentCustomer) {
    showToast('Please login first');
    openLoginModal();
    return;
  }

  const id = Number(button.dataset.id);
  const product = products.find((p) => p.id === id);
  if (!product) return;

  button.disabled = true;
  try {
    const response = await fetch('/api/cart/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ product_id: id, quantity: 1 })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to add product');

    await loadCart();
    showToast('Product added to cart');
  } catch (error) {
    console.error('Add to Cart Error:', error);
    showToast(error.message);
  } finally {
    button.disabled = false;
  }
});

function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <h3>Your cart is empty</h3>
        <p>Add some products to start shopping.</p>
      </div>
    `;
    cartTotal.textContent = money(0);
    return;
  }

  let total = 0;
  cartItems.innerHTML = cart.map((item) => {
    const quantity = Number(item.quantity);
    const price = Number(item.price);
    const subtotal = Number(item.subtotal) || price * quantity;
    const stock = Number(item.stock_quantity);
    total += subtotal;

    return `
      <div class="cart-item">
        <div>
          <h3>${escapeHtml(item.product_name)}</h3>
          <div class="cart-item-price">Unit price: ${money(price)}</div>
          <div class="cart-item-actions">
            <button class="quantity-button" data-action="minus" data-id="${item.cart_item_id}">−</button>
            <span class="quantity-value">${quantity}</span>
            <button class="quantity-button" data-action="plus" data-id="${item.cart_item_id}" ${quantity >= stock ? 'disabled' : ''}>+</button>
            <button class="remove-button" data-action="remove" data-id="${item.cart_item_id}">Remove</button>
          </div>
        </div>
        <div class="cart-item-subtotal">${money(subtotal)}</div>
      </div>
    `;
  }).join('');

  cartTotal.textContent = money(total);
}

cartButton.addEventListener('click', async () => {
  if (!currentCustomer) {
    showToast('Please login to view your cart');
    openLoginModal();
    return;
  }
  await loadCart();
  renderCart();
  cartOverlay.classList.add('active');
});

closeCart.addEventListener('click', () => cartOverlay.classList.remove('active'));
continueShopping.addEventListener('click', () => cartOverlay.classList.remove('active'));
cartOverlay.addEventListener('click', (event) => {
  if (event.target === cartOverlay) cartOverlay.classList.remove('active');
});

async function updateCartItem(cartItemId, quantity) {
  try {
    const response = await fetch('/api/cart/update', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ cart_item_id: cartItemId, quantity })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to update cart');

    await loadCart();
    renderCart();
    showToast('Cart updated successfully');
  } catch (error) {
    console.error('Update Cart Error:', error);
    showToast(error.message);
  }
}

async function removeCartItem(cartItemId) {
  try {
    const response = await fetch(`/api/cart/remove/${cartItemId}`, {
      method: 'DELETE',
      credentials: 'same-origin'
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to remove product');

    await loadCart();
    renderCart();
    showToast('Product removed from cart');
  } catch (error) {
    console.error('Remove Cart Error:', error);
    showToast(error.message);
  }
}

cartItems.addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const cartItemId = Number(button.dataset.id);
  const action = button.dataset.action;
  const item = cart.find((i) => Number(i.cart_item_id) === cartItemId);
  if (!item) return;

  const quantity = Number(item.quantity);
  const stock = Number(item.stock_quantity);
  button.disabled = true;

  if (action === 'plus') {
    if (quantity >= stock) {
      showToast('Maximum available stock reached');
      button.disabled = false;
      return;
    }
    await updateCartItem(cartItemId, quantity + 1);
  } else if (action === 'minus') {
    if (quantity > 1) await updateCartItem(cartItemId, quantity - 1);
    else await removeCartItem(cartItemId);
  } else if (action === 'remove') {
    await removeCartItem(cartItemId);
  }
});

checkoutButton.addEventListener('click', async () => {
  if (checkoutButton.disabled) return;
  if (!currentCustomer) {
    showToast('Please login before checkout');
    return;
  }
  if (!cart || cart.length === 0) {
    showToast('Your cart is empty');
    return;
  }

  try {
    checkoutButton.disabled = true;
    checkoutButton.textContent = 'Processing...';

    const payload = {
      promo_code: checkoutPromoCode?.value.trim() || '',
      payment_method: checkoutPaymentMethod?.value || 'COD',
      shipping_address: checkoutAddress?.value.trim() || '',
      expected_items: cart.map((item) => ({
        product_id: Number(item.product_id),
        quantity: Number(item.quantity)
      }))
    };

    const response = await fetch('/api/orders/checkout', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || data.message || 'Checkout failed');
    }

    if (checkoutPromoCode) checkoutPromoCode.value = '';
    if (checkoutAddress) checkoutAddress.value = '';

    showToast(`Order #${data.order_id} placed! Total: ${money(data.total_amount)}`);
    await loadCart();
    await loadProducts();
    renderCart();
    cartOverlay.classList.remove('active');
  } catch (error) {
    console.error('Checkout Error:', error);
    showToast(error.message);
  } finally {
    checkoutButton.disabled = false;
    checkoutButton.textContent = 'Proceed to Checkout';
  }
});

// ============================================
// 13. Admin Dashboard Logic (A1 - A5)
// ============================================

function switchAdminAuthView(mode) {
  const isLogin = mode === 'login';
  adminLoginTabBtn?.classList.toggle('active', isLogin);
  adminRegisterTabBtn?.classList.toggle('active', !isLogin);
  if (adminLoginForm) adminLoginForm.style.display = isLogin ? 'grid' : 'none';
  if (adminRegisterForm) adminRegisterForm.style.display = isLogin ? 'none' : 'grid';
  if (adminLoginMessage) adminLoginMessage.textContent = '';
  if (adminRegisterMessage) adminRegisterMessage.textContent = '';
}

adminLoginTabBtn?.addEventListener('click', () => switchAdminAuthView('login'));
adminRegisterTabBtn?.addEventListener('click', () => switchAdminAuthView('register'));

function openAdminModal() {
  switchAdminAuthView('login');
  adminOverlay?.classList.add('active');
  checkAdminSession();
}

function closeAdminModal() {
  adminOverlay?.classList.remove('active');
}

adminButton?.addEventListener('click', openAdminModal);
closeAdmin?.addEventListener('click', closeAdminModal);
adminOverlay?.addEventListener('click', (event) => {
  if (event.target === adminOverlay) closeAdminModal();
});

async function checkAdminSession() {
  try {
    const res = await fetch('/api/admin/auth/me', { credentials: 'same-origin' });
    if (!res.ok) {
      currentAdmin = null;
      renderAdminAuthState();
      return;
    }
    const data = await res.json();
    currentAdmin = data.admin;
    renderAdminAuthState();
    await refreshAllAdminTabs();
  } catch {
    currentAdmin = null;
    renderAdminAuthState();
  }
}

function renderAdminAuthState() {
  if (currentAdmin) {
    adminStatusText.textContent = `Signed in as Admin: ${currentAdmin.full_name} (${currentAdmin.email})`;
    adminLoginPanel.style.display = 'none';
    adminWorkspace.style.display = 'block';
    adminLogoutBtn.style.display = 'inline-block';
  } else {
    adminStatusText.textContent = 'Not logged in as admin';
    adminLoginPanel.style.display = 'block';
    adminWorkspace.style.display = 'none';
    adminLogoutBtn.style.display = 'none';
  }
}

adminLoginForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  adminLoginMessage.textContent = 'Signing in...';
  try {
    const res = await fetch('/api/admin/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({
        email: adminEmail.value.trim(),
        password: adminPassword.value
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Admin login failed');

    currentAdmin = data.admin;
    adminLoginMessage.textContent = '';
    adminLoginForm.reset();
    renderAdminAuthState();
    await refreshAllAdminTabs();
    showToast(`Admin logged in: ${currentAdmin.full_name}`);
  } catch (error) {
    adminLoginMessage.textContent = error.message;
  }
});

adminRegisterForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  adminRegisterMessage.textContent = 'Creating admin account...';
  try {
    const res = await fetch('/api/admin/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({
        full_name: adminRegName.value.trim(),
        email: adminRegEmail.value.trim(),
        password: adminRegPassword.value
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to create admin account');

    currentAdmin = data.admin;
    adminRegisterMessage.textContent = '';
    adminRegisterForm.reset();
    renderAdminAuthState();
    await refreshAllAdminTabs();
    showToast(`Admin account created: ${currentAdmin.full_name}`);
  } catch (error) {
    adminRegisterMessage.textContent = error.message;
  }
});

adminLogoutBtn?.addEventListener('click', async () => {
  try {
    await fetch('/api/admin/auth/logout', {
      method: 'POST',
      credentials: 'same-origin'
    });
  } finally {
    currentAdmin = null;
    renderAdminAuthState();
    showToast('Admin logged out');
  }
});

document.querySelectorAll('#adminWorkspace .admin-tab').forEach((tabBtn) => {
  tabBtn.addEventListener('click', async () => {
    const target = tabBtn.dataset.tab;
    document.querySelectorAll('#adminWorkspace .admin-tab').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.admin-tab-panel').forEach((p) => p.classList.remove('active'));
    tabBtn.classList.add('active');
    document.getElementById(`adminTab-${target}`)?.classList.add('active');

    if (currentAdmin) {
      if (target === 'products') await loadAdminProductsTab();
      else if (target === 'stock') await loadAdminStockTab();
      else if (target === 'promos') await loadAdminPromosTab();
      else if (target === 'reports') await loadAdminReportsTab();
    }
  });
});

async function refreshAllAdminTabs() {
  await loadAdminProductsTab();
  await loadAdminStockTab();
  await loadAdminPromosTab();
  await loadAdminReportsTab();
}

// --- A1: Products ---
function mergeWithDefaults(apiItems, defaults, idKey, nameKey) {
  const apiList = Array.isArray(apiItems) ? apiItems : [];
  const merged = defaults.map((def) => {
    const found = apiList.find(
      (item) => String(item[nameKey] || '').toLowerCase() === String(def[nameKey]).toLowerCase()
    );
    return found || def;
  });

  for (const item of apiList) {
    const exists = merged.some(
      (m) => String(m[nameKey] || '').toLowerCase() === String(item[nameKey] || '').toLowerCase()
    );
    if (!exists) merged.push(item);
  }
  return merged;
}

async function loadAdminProductsTab() {
  const [catRes, brandRes, prodRes] = await Promise.all([
    fetch('/api/admin/categories', { credentials: 'same-origin' }),
    fetch('/api/admin/brands', { credentials: 'same-origin' }),
    fetch('/api/admin/products', { credentials: 'same-origin' })
  ]);

  const rawCats = catRes.ok ? await catRes.json() : [];
  const rawBrands = brandRes.ok ? await brandRes.json() : [];
  if (prodRes.ok) adminProductsData = await prodRes.json();

  adminCategories = mergeWithDefaults(rawCats, DEFAULT_CATEGORIES, 'category_id', 'category_name');
  adminBrands = mergeWithDefaults(rawBrands, DEFAULT_BRANDS, 'brand_id', 'brand_name');

  admProdCategory.innerHTML = adminCategories
    .map((c) => `<option value="${escapeHtml(c.category_id)}">${escapeHtml(c.category_name)}</option>`)
    .join('');

  admProdBrand.innerHTML = adminBrands
    .map((b) => `<option value="${escapeHtml(b.brand_id)}">${escapeHtml(b.brand_name)}</option>`)
    .join('');

  adminProductsList.innerHTML = `
    <table class="admin-table">
      <thead>
        <tr>
          <th>ID</th><th>Name</th><th>Category</th><th>Brand</th><th>Price</th><th>Stock</th><th>Status</th><th>Action</th>
        </tr>
      </thead>
      <tbody>
        ${adminProductsData.map((p) => `
          <tr>
            <td>${p.product_id}</td>
            <td>${escapeHtml(p.product_name)}</td>
            <td>${escapeHtml(p.category_name)}</td>
            <td>${escapeHtml(p.brand_name)}</td>
            <td>${money(p.price)}</td>
            <td>${p.stock_quantity}</td>
            <td>${p.is_active ? 'Active' : 'Inactive'}</td>
            <td><button type="button" class="mini-btn" data-edit-product="${p.product_id}">Edit</button></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

adminProductsList?.addEventListener('click', (event) => {
  const btn = event.target.closest('button[data-edit-product]');
  if (!btn) return;
  const id = Number(btn.dataset.editProduct);
  const p = adminProductsData.find((x) => Number(x.product_id) === id);
  if (!p) return;

  editProductId.value = p.product_id;
  admProdName.value = p.product_name;
  admProdPrice.value = p.price;
  admProdStock.value = p.stock_quantity;
  admProdStock.disabled = true;
  admProdReorder.value = p.reorder_level ?? 5;
  admProdCategory.value = p.category_id;
  admProdBrand.value = p.brand_id;
  admProdActive.value = p.is_active ? '1' : '0';
  admProdDesc.value = p.description || '';
});

function resetAdminProductForm() {
  editProductId.value = '';
  adminProductForm.reset();
  admProdStock.disabled = false;
  admProdStock.value = 10;
  admProdReorder.value = 5;
  admProdActive.value = '1';
}

resetProductFormBtn?.addEventListener('click', resetAdminProductForm);

adminProductForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const id = editProductId.value ? Number(editProductId.value) : null;

  const rawCatVal = admProdCategory.value;
  const rawBrandVal = admProdBrand.value;

  const payload = {
    product_name: admProdName.value.trim(),
    description: admProdDesc.value.trim(),
    price: Number(admProdPrice.value),
    stock_quantity: Number(admProdStock.value),
    reorder_level: Number(admProdReorder.value),
    category_id: Number.isInteger(Number(rawCatVal)) && Number(rawCatVal) > 0 ? Number(rawCatVal) : rawCatVal,
    brand_id: Number.isInteger(Number(rawBrandVal)) && Number(rawBrandVal) > 0 ? Number(rawBrandVal) : rawBrandVal,
    is_active: Number(admProdActive.value)
  };

  try {
    const url = id ? `/api/admin/products/${id}` : '/api/admin/products';
    const method = id ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to save product');

    showToast(id ? 'Product updated' : 'Product created');
    resetAdminProductForm();
    await loadAdminProductsTab();
    await loadProducts();
  } catch (error) {
    showToast(error.message);
  }
});

// --- A2 & A3: Stock & Supplier Orders ---
async function loadAdminStockTab() {
  const [stockRes, ordersRes] = await Promise.all([
    fetch('/api/admin/stock', { credentials: 'same-origin' }),
    fetch('/api/admin/supplier-orders', { credentials: 'same-origin' })
  ]);

  if (stockRes.ok) {
    const stockData = await stockRes.json();
    adminSupplierProducts = stockData.supplierProducts || [];

    adminStockList.innerHTML = `
      <table class="admin-table">
        <thead>
          <tr>
            <th>ID</th><th>Product</th><th>Stock</th><th>Reorder Level</th><th>State</th>
          </tr>
        </thead>
        <tbody>
          ${(stockData.products || []).map((p) => `
            <tr>
              <td>${p.product_id}</td>
              <td>${escapeHtml(p.product_name)}</td>
              <td>${p.stock_quantity}</td>
              <td>${p.reorder_level}</td>
              <td>${p.is_low_stock ? '<strong style="color:#c0392b;">Low Stock</strong>' : 'OK'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;

    supOrderSupplier.innerHTML = (stockData.suppliers || [])
      .map((s) => `<option value="${s.supplier_id}">${escapeHtml(s.supplier_name)}</option>`)
      .join('');

    supOrderProduct.innerHTML = (stockData.products || [])
      .map((p) => `<option value="${p.product_id}">${escapeHtml(p.product_name)} (Stock: ${p.stock_quantity})</option>`)
      .join('');

    syncSupplierUnitCost();
  }

  if (ordersRes.ok) {
    const orders = await ordersRes.json();
    adminSupplierOrdersList.innerHTML = orders.length === 0
      ? '<p>No supplier orders yet.</p>'
      : orders.map((o) => {
        const hasPending = (o.items || []).some(
          (i) => Number(i.quantity_received) < Number(i.quantity_ordered)
        ) && o.status !== 'Cancelled';

        return `
          <div class="order-card">
            <div class="order-card-header">
              <h3>Supplier Order #${o.supplier_order_id} — ${escapeHtml(o.supplier_name)}</h3>
              <span class="order-status">${escapeHtml(o.status)}</span>
            </div>
            <p class="order-info">Total: ${money(o.total_amount)} | Expected: ${o.expected_date ? new Date(o.expected_date).toLocaleDateString() : 'N/A'}</p>
            <div class="order-items">
              ${(o.items || []).map((i) => `
                <div class="order-item">
                  <span>${escapeHtml(i.product_name)} — Ordered: ${i.quantity_ordered}, Received: ${i.quantity_received}</span>
                  <strong>Cost: ${money(i.unit_cost)}</strong>
                </div>
              `).join('')}
            </div>
            ${hasPending ? `
              <div style="margin-top:10px;">
                <button type="button" class="mini-btn" data-receive-order="${o.supplier_order_id}">Confirm Remaining Receipt (A3)</button>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');
  }
}

function syncSupplierUnitCost() {
  const sid = Number(supOrderSupplier?.value);
  const pid = Number(supOrderProduct?.value);
  const match = adminSupplierProducts.find(
    (sp) => Number(sp.supplier_id) === sid && Number(sp.product_id) === pid
  );
  if (match && supOrderCost) {
    supOrderCost.value = match.supplier_price;
  }
}

supOrderSupplier?.addEventListener('change', syncSupplierUnitCost);
supOrderProduct?.addEventListener('change', syncSupplierUnitCost);

supplierOrderForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const res = await fetch('/api/admin/supplier-orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({
        supplier_id: Number(supOrderSupplier.value),
        expected_date: supOrderExpected.value || null,
        items: [{
          product_id: Number(supOrderProduct.value),
          quantity_ordered: Number(supOrderQty.value),
          unit_cost: Number(supOrderCost.value)
        }]
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to create supplier order');

    showToast(`Supplier Order #${data.supplier_order_id} created`);
    await loadAdminStockTab();
    await loadAdminReportsTab();
  } catch (error) {
    showToast(error.message);
  }
});

adminSupplierOrdersList?.addEventListener('click', async (event) => {
  const btn = event.target.closest('button[data-receive-order]');
  if (!btn) return;
  const orderId = Number(btn.dataset.receiveOrder);
  btn.disabled = true;

  try {
    const res = await fetch(`/api/admin/supplier-orders/${orderId}/receive`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ notes: 'Confirmed via Admin UI' })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to confirm receipt');

    showToast('Receipt confirmed & stock updated');
    await loadAdminStockTab();
    await loadAdminProductsTab();
    await loadProducts();
    await loadAdminReportsTab();
  } catch (error) {
    showToast(error.message);
  } finally {
    btn.disabled = false;
  }
});

// --- A4: Promo Codes ---
async function loadAdminPromosTab() {
  const res = await fetch('/api/admin/promo-codes', { credentials: 'same-origin' });
  if (!res.ok) return;
  const promos = await res.json();

  adminPromosList.innerHTML = `
    <table class="admin-table">
      <thead>
        <tr>
          <th>Code</th><th>Type</th><th>Value</th><th>Used / Limit</th><th>Active</th><th>Action</th>
        </tr>
      </thead>
      <tbody>
        ${promos.map((p) => `
          <tr>
            <td><strong>${escapeHtml(p.code)}</strong></td>
            <td>${escapeHtml(p.discount_type)}</td>
            <td>${p.discount_type === 'Percentage' ? `${p.discount_value}%` : money(p.discount_value)}</td>
            <td>${p.times_used} / ${p.usage_limit ?? '∞'}</td>
            <td>${p.is_active ? 'Active' : 'Inactive'}</td>
            <td><button type="button" class="mini-btn" data-toggle-promo="${p.promo_code_id}">Toggle</button></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

promoCodeForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  try {
    const res = await fetch('/api/admin/promo-codes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({
        code: promoCodeInput.value.trim(),
        discount_type: promoTypeInput.value,
        discount_value: Number(promoValueInput.value),
        usage_limit: promoLimitInput.value ? Number(promoLimitInput.value) : null,
        start_date: promoStartInput.value,
        end_date: promoEndInput.value,
        is_active: 1
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to create promo code');

    showToast('Promo code created');
    promoCodeForm.reset();
    await loadAdminPromosTab();
    await loadAdminReportsTab();
  } catch (error) {
    showToast(error.message);
  }
});

adminPromosList?.addEventListener('click', async (event) => {
  const btn = event.target.closest('button[data-toggle-promo]');
  if (!btn) return;
  const promoId = Number(btn.dataset.togglePromo);

  try {
    const res = await fetch(`/api/admin/promo-codes/${promoId}/toggle`, {
      method: 'PATCH',
      credentials: 'same-origin'
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to toggle promo code');

    showToast('Promo code updated');
    await loadAdminPromosTab();
  } catch (error) {
    showToast(error.message);
  }
});

// --- A5: Reports ---
function renderSimpleTable(title, rows, columns) {
  if (!rows || rows.length === 0) {
    return `<h3 class="admin-section-title">${escapeHtml(title)}</h3><p>No records found.</p>`;
  }
  return `
    <h3 class="admin-section-title">${escapeHtml(title)}</h3>
    <div class="admin-table-wrap">
      <table class="admin-table">
        <thead>
          <tr>${columns.map((c) => `<th>${escapeHtml(c.label)}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${rows.map((r) => `
            <tr>${columns.map((c) => `<td>${escapeHtml(c.format ? c.format(r[c.key], r) : r[c.key])}</td>`).join('')}</tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

async function loadAdminReportsTab() {
  const res = await fetch('/api/admin/reports', { credentials: 'same-origin' });
  if (!res.ok) return;
  const r = await res.json();

  adminReportsContent.innerHTML =
    renderSimpleTable('Sales Report (vw_sales_report)', r.salesReport, [
      { key: 'order_id', label: 'Order #' },
      { key: 'customer_name', label: 'Customer' },
      { key: 'order_status', label: 'Status' },
      { key: 'subtotal', label: 'Subtotal', format: (v) => money(v) },
      { key: 'discount_amount', label: 'Discount', format: (v) => money(v) },
      { key: 'total_amount', label: 'Total', format: (v) => money(v) },
      { key: 'payment_method', label: 'Payment' },
      { key: 'payment_status', label: 'Pay Status' }
    ]) +
    renderSimpleTable('Top Customers (vw_top_customers)', r.topCustomers, [
      { key: 'customer_id', label: 'ID' },
      { key: 'full_name', label: 'Customer' },
      { key: 'total_orders', label: 'Orders' },
      { key: 'total_spent', label: 'Total Spent', format: (v) => money(v) }
    ]) +
    renderSimpleTable('Best Sellers (vw_best_sellers)', r.bestSellers, [
      { key: 'product_id', label: 'ID' },
      { key: 'product_name', label: 'Product' },
      { key: 'total_sold', label: 'Units Sold' },
      { key: 'total_revenue', label: 'Revenue', format: (v) => money(v) }
    ]) +
    renderSimpleTable('Pending Supplier Orders (vw_pending_supplier_orders)', r.pendingSupplierOrders, [
      { key: 'supplier_order_id', label: 'Order #' },
      { key: 'supplier_name', label: 'Supplier' },
      { key: 'status', label: 'Status' },
      { key: 'total_amount', label: 'Amount', format: (v) => money(v) }
    ]) +
    renderSimpleTable('Promo Usage Report (vw_promo_usage_report)', r.promoUsageReport, [
      { key: 'code', label: 'Code' },
      { key: 'discount_type', label: 'Type' },
      { key: 'discount_value', label: 'Value' },
      { key: 'times_used', label: 'Used' },
      { key: 'usage_limit', label: 'Limit', format: (v) => v ?? '∞' },
      { key: 'actual_usage_count', label: 'Actual Logs' }
    ]);
}

// ============================================
// 14. Search, Filter & App Bootstrap
// ============================================

searchInput.addEventListener('input', renderProducts);
categoryFilter.addEventListener('change', renderProducts);

async function initializeApp() {
  currentCustomer = null;
  cart = [];
  cartLoaded = false;

  updateAuthUI();
  updateCartCount();
  loadProducts();
  await checkAuthStatus();
}

initializeApp();

let appliedDiscountAmount = 0;

function getCartSubtotal() {
  return cart.reduce((sum, item) => {
    const qty = Number(item.quantity);
    const price = Number(item.price);
    return sum + (Number(item.subtotal) || price * qty);
  }, 0);
}

function refreshCheckoutSummary() {
  const subtotal = getCartSubtotal();
  if (subtotal <= 0) {
    appliedDiscountAmount = 0;
  } else if (appliedDiscountAmount > subtotal) {
    appliedDiscountAmount = subtotal;
  }
  const finalTotal = Math.max(0, subtotal - appliedDiscountAmount);
  cartTotal.textContent = `${money(finalTotal)} (Subtotal: ${money(subtotal)}${
    appliedDiscountAmount > 0 ? ` | Discount: -${money(appliedDiscountAmount)}` : ''
  })`;
}

async function applyPromoCode() {
  if (!currentCustomer) {
    showToast('Please login first');
    openLoginModal();
    return;
  }

  const code = checkoutPromoCode?.value.trim() || '';
  const subtotal = getCartSubtotal();

  if (!code) {
    appliedDiscountAmount = 0;
    refreshCheckoutSummary();
    showToast('Enter a promo code first');
    return;
  }

  try {
    const response = await fetch('/api/promo/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ promo_code: code, subtotal })
    });
    const data = await response.json();
    if (!response.ok) {
      appliedDiscountAmount = 0;
      refreshCheckoutSummary();
      throw new Error(data.message || 'Invalid promo code');
    }

    appliedDiscountAmount = Number(data.discount_amount) || 0;
    refreshCheckoutSummary();
    showToast(`Promo ${data.code} applied (-${money(appliedDiscountAmount)})`);
  } catch (error) {
    showToast(error.message);
  }
}

document.getElementById('applyPromoButton')?.addEventListener('click', applyPromoCode);
checkoutPromoCode?.addEventListener('change', () => {
  if (!checkoutPromoCode.value.trim()) {
    appliedDiscountAmount = 0;
    refreshCheckoutSummary();
  }
});