/* ==========================================================
   MOMS SONS (মম সন্স) - ADMIN DASHBOARD LOGIC
   Manages Products, Orders, Payments & Metrics
   ========================================================== */

// 1. STATE & AUTH
let isAuthenticated = sessionStorage.getItem('moms_sons_admin_auth') === 'true';

// 2. DOM ELEMENTS
const loginScreen = document.getElementById('loginScreen');
const adminApp = document.getElementById('adminApp');
const adminLoginForm = document.getElementById('adminLoginForm');
const logoutBtn = document.getElementById('logoutBtn');

const navTabs = document.querySelectorAll('.nav-tab');
const tabPanes = document.querySelectorAll('.tab-pane');
const pageTitle = document.getElementById('pageTitle');
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');

// Metrics
const statTotalRevenue = document.getElementById('statTotalRevenue');
const statTotalOrders = document.getElementById('statTotalOrders');
const statPendingOrders = document.getElementById('statPendingOrders');
const statTotalProducts = document.getElementById('statTotalProducts');
const pendingOrdersBadge = document.getElementById('pendingOrdersBadge');
const recentOrdersTbody = document.getElementById('recentOrdersTbody');

// Orders
const allOrdersTbody = document.getElementById('allOrdersTbody');
const orderSearchInput = document.getElementById('orderSearchInput');
const orderStatusFilter = document.getElementById('orderStatusFilter');
const refreshOrdersBtn = document.getElementById('refreshOrdersBtn');

// Products
const adminProductsTbody = document.getElementById('adminProductsTbody');
const openAddProductModalBtn = document.getElementById('openAddProductModalBtn');
const productModalOverlay = document.getElementById('productModalOverlay');
const closeProductModal = document.getElementById('closeProductModal');
const cancelProductBtn = document.getElementById('cancelProductBtn');
const productForm = document.getElementById('productForm');
const productModalTitle = document.getElementById('productModalTitle');
const editProductId = document.getElementById('editProductId');

// Settings
const adminSettingsForm = document.getElementById('adminSettingsForm');
const settingBkashNumber = document.getElementById('settingBkashNumber');
const settingNagadNumber = document.getElementById('settingNagadNumber');
const settingDeliveryInside = document.getElementById('settingDeliveryInside');
const settingDeliveryOutside = document.getElementById('settingDeliveryOutside');
const settingFreeDeliveryThreshold = document.getElementById('settingFreeDeliveryThreshold');

// 3. INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  setupEventListeners();
  loadSettings();
  if (isAuthenticated) {
    refreshAllData();
  }
});

// AUTHENTICATION
function checkAuth() {
  if (isAuthenticated) {
    loginScreen.style.display = 'none';
    adminApp.style.display = 'flex';
  } else {
    loginScreen.style.display = 'flex';
    adminApp.style.display = 'none';
  }
}

if (adminLoginForm) {
  adminLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('adminUsername').value.trim();
    const pass = document.getElementById('adminPassword').value.trim();

    if (user === 'admin' && pass === 'admin123') {
      sessionStorage.setItem('moms_sons_admin_auth', 'true');
      isAuthenticated = true;
      checkAuth();
      refreshAllData();
    } else {
      alert('ভুল ইউজারনেম অথবা পাসওয়ার্ড! ডিফল্ট ইউজার: admin | পাসওয়ার্ড: admin123');
    }
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    if (confirm('আপনি কি নিশ্চিতভাবে লগআউট করতে চান?')) {
      sessionStorage.removeItem('moms_sons_admin_auth');
      isAuthenticated = false;
      checkAuth();
    }
  });
}

// 4. TAB SWITCHING
function switchTab(tabId) {
  navTabs.forEach(tab => {
    if (tab.dataset.tab === tabId) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });

  tabPanes.forEach(pane => {
    if (pane.id === `tab-${tabId}`) {
      pane.classList.add('active');
    } else {
      pane.classList.remove('active');
    }
  });

  // Update title
  const titles = {
    dashboard: 'ড্যাশবোর্ড ওভারভিউ',
    orders: 'অর্ডার ব্যবস্থাপনা',
    products: 'পণ্য ব্যবস্থাপনা',
    settings: 'পেমেন্ট ও ডেলিভারি কনফিগারেশন'
  };
  if (pageTitle) pageTitle.textContent = titles[tabId] || 'ড্যাশবোর্ড';

  // Close mobile sidebar if open
  if (sidebar) sidebar.classList.remove('open');

  if (tabId === 'dashboard' || tabId === 'orders') {
    renderOrders();
  } else if (tabId === 'products') {
    renderAdminProducts();
  }
}

window.switchTab = switchTab;

// 5. DATA HELPERS
function getOrders() {
  return JSON.parse(localStorage.getItem('moms_sons_orders')) || [];
}

function saveOrders(orders) {
  localStorage.setItem('moms_sons_orders', JSON.stringify(orders));
}

function getProducts() {
  return JSON.parse(localStorage.getItem('moms_sons_products')) || [];
}

function saveProducts(products) {
  localStorage.setItem('moms_sons_products', JSON.stringify(products));
}

// 6. METRICS & OVERVIEW
function refreshAllData() {
  const orders = getOrders();
  const products = getProducts();

  // Revenue (excluding cancelled orders)
  const validOrders = orders.filter(o => o.status !== 'বাতিল');
  const totalRevenue = validOrders.reduce((sum, o) => sum + (o.total || 0), 0);
  const pendingCount = orders.filter(o => o.status === 'পেন্ডিং').length;

  if (statTotalRevenue) statTotalRevenue.textContent = `৳ ${totalRevenue.toLocaleString()}`;
  if (statTotalOrders) statTotalOrders.textContent = orders.length;
  if (statPendingOrders) statPendingOrders.textContent = pendingCount;
  if (statTotalProducts) statTotalProducts.textContent = products.length;
  if (pendingOrdersBadge) pendingOrdersBadge.textContent = pendingCount;

  renderRecentOrders(orders);
  renderOrders();
  renderAdminProducts();
}

function renderRecentOrders(orders) {
  if (!recentOrdersTbody) return;

  const recent = orders.slice(0, 5);
  if (recent.length === 0) {
    recentOrdersTbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: #94a3b8; padding: 2rem;">এখনও কোনো অর্ডার আসেনি।</td></tr>`;
    return;
  }

  recentOrdersTbody.innerHTML = recent.map(o => `
    <tr>
      <td><strong>${o.id}</strong></td>
      <td>
        <strong>${o.customerName}</strong><br>
        <small style="color: #64748b;">${o.phone}</small>
      </td>
      <td>${o.city || 'ঢাকা'}</td>
      <td><strong style="color: #f43f5e;">৳ ${o.total}</strong></td>
      <td><span class="pay-tag">${o.paymentMethod || 'COD'}</span></td>
      <td><span class="status-badge ${o.status}">${o.status}</span></td>
    </tr>
  `).join('');
}

// 7. ORDERS MANAGEMENT TAB
function renderOrders() {
  if (!allOrdersTbody) return;

  let orders = getOrders();
  const query = orderSearchInput ? orderSearchInput.value.trim().toLowerCase() : '';
  const filter = orderStatusFilter ? orderStatusFilter.value : 'all';

  if (filter !== 'all') {
    orders = orders.filter(o => o.status === filter);
  }

  if (query) {
    orders = orders.filter(o => 
      o.id.toLowerCase().includes(query) ||
      o.customerName.toLowerCase().includes(query) ||
      o.phone.includes(query) ||
      (o.address && o.address.toLowerCase().includes(query))
    );
  }

  if (orders.length === 0) {
    allOrdersTbody.innerHTML = `<tr><td colspan="8" style="text-align: center; color: #94a3b8; padding: 2.5rem;">কোনো অর্ডার পাওয়া যায়নি।</td></tr>`;
    return;
  }

  allOrdersTbody.innerHTML = orders.map(o => {
    const itemsSummary = (o.items || []).map(i => `${i.name} (×${i.qty})`).join(', ');
    const paymentDetail = o.paymentMethod === 'COD' 
      ? 'ক্যাশ অন ডেলিভারি'
      : `<strong>${o.paymentMethod}</strong><br><small>নম্বর: ${o.trxPhone || '-'}<br>TrxID: ${o.trxId || '-'}</small>`;

    return `
      <tr>
        <td>
          <strong>${o.id}</strong><br>
          <small style="color: #64748b;">${o.dateFormatted || ''}</small>
        </td>
        <td>
          <strong>${o.customerName}</strong><br>
          <a href="tel:${o.phone}" style="color: #0d9488; font-weight: 600;"><i class="fa-solid fa-phone"></i> ${o.phone}</a><br>
          <a href="https://wa.me/88${o.phone}" target="_blank" style="color: #25d366; font-size: 0.8rem;"><i class="fa-brands fa-whatsapp"></i> মেসেজ দিন</a>
        </td>
        <td>
          <span style="font-weight: 600;">${o.city || ''}</span><br>
          <small style="color: #475569;">${o.address || ''}</small>
          ${o.notes ? `<br><small style="color: #b45309; font-style: italic;">নোট: ${o.notes}</small>` : ''}
        </td>
        <td style="max-width: 200px; font-size: 0.82rem;">${itemsSummary}</td>
        <td><strong style="color: #f43f5e; font-size: 1rem;">৳ ${o.total}</strong></td>
        <td>${paymentDetail}</td>
        <td>
          <select class="status-select" onchange="changeOrderStatus('${o.id}', this.value)">
            <option value="পেন্ডিং" ${o.status === 'পেন্ডিং' ? 'selected' : ''}>পেন্ডিং</option>
            <option value="কনফার্মড" ${o.status === 'কনফার্মড' ? 'selected' : ''}>কনফার্মড</option>
            <option value="শিপড" ${o.status === 'শিপড' ? 'selected' : ''}>শিপড</option>
            <option value="ডেলিভার্ড" ${o.status === 'ডেলিভার্ড' ? 'selected' : ''}>ডেলিভার্ড</option>
            <option value="বাতিল" ${o.status === 'বাতিল' ? 'selected' : ''}>বাতিল</option>
          </select>
        </td>
        <td>
          <button class="action-btn-del" onclick="deleteOrder('${o.id}')" title="অর্ডার ডিলিট করুন">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

window.changeOrderStatus = function(orderId, newStatus) {
  const orders = getOrders();
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    saveOrders(orders);
    refreshAllData();
  }
};

window.deleteOrder = function(orderId) {
  if (confirm(`আপনি কি নিশ্চিতভাবে অর্ডার #${orderId} মুছে ফেলতে চান?`)) {
    let orders = getOrders();
    orders = orders.filter(o => o.id !== orderId);
    saveOrders(orders);
    refreshAllData();
  }
};

// 8. PRODUCTS MANAGEMENT TAB
function renderAdminProducts() {
  if (!adminProductsTbody) return;

  const products = getProducts();

  if (products.length === 0) {
    adminProductsTbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: #94a3b8; padding: 2.5rem;">কোনো প্রোডাক্ট পাওয়া যায়নি।</td></tr>`;
    return;
  }

  adminProductsTbody.innerHTML = products.map(p => `
    <tr>
      <td><img src="${p.image}" alt="${p.name}" class="table-img" onerror="this.src='https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=100&q=80'"></td>
      <td>
        <strong>${p.name}</strong><br>
        <small style="color: #64748b;">${p.englishName || ''}</small>
      </td>
      <td>${p.categoryLabel || p.category}</td>
      <td><strong style="color: #f43f5e;">৳ ${p.price}</strong></td>
      <td>${p.oldPrice ? '৳ ' + p.oldPrice : '-'}</td>
      <td><span class="status-badge পেন্ডিং">${p.badge || 'সাধারণ'}</span></td>
      <td>
        <button class="action-btn-edit" onclick="openEditProductModal(${p.id})" title="এডিট করুন">
          <i class="fa-solid fa-pen-to-square"></i>
        </button>
        <button class="action-btn-del" onclick="deleteProduct(${p.id})" title="মুছে ফেলুন">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </td>
    </tr>
  `).join('');
}

// Product Modal Handlers
function openAddModal() {
  productForm.reset();
  editProductId.value = '';
  productModalTitle.textContent = 'নতুন পণ্য যোগ করুন';
  productModalOverlay.classList.add('active');
}

window.openEditProductModal = function(id) {
  const products = getProducts();
  const product = products.find(p => p.id === id);
  if (!product) return;

  editProductId.value = product.id;
  document.getElementById('prodName').value = product.name;
  document.getElementById('prodEnglishName').value = product.englishName || '';
  document.getElementById('prodCategory').value = product.category;
  document.getElementById('prodBadge').value = product.badge || '';
  document.getElementById('prodPrice').value = product.price;
  document.getElementById('prodOldPrice').value = product.oldPrice || '';
  document.getElementById('prodImage').value = product.image;
  document.getElementById('prodFeatureTag').value = product.featureTag || '';
  document.getElementById('prodDescription').value = product.description;

  productModalTitle.textContent = 'পণ্য সম্পাদনা করুন';
  productModalOverlay.classList.add('active');
};

function closeModal() {
  productModalOverlay.classList.remove('active');
}

if (productForm) {
  productForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const idVal = editProductId.value;
    const catSelect = document.getElementById('prodCategory');
    const categoryLabel = catSelect.options[catSelect.selectedIndex].text;

    const productData = {
      name: document.getElementById('prodName').value.trim(),
      englishName: document.getElementById('prodEnglishName').value.trim(),
      category: catSelect.value,
      categoryLabel: categoryLabel,
      badge: document.getElementById('prodBadge').value.trim() || 'জনপ্রিয়',
      badgeType: 'bestseller',
      price: Number(document.getElementById('prodPrice').value),
      oldPrice: document.getElementById('prodOldPrice').value ? Number(document.getElementById('prodOldPrice').value) : null,
      image: document.getElementById('prodImage').value.trim(),
      featureTag: document.getElementById('prodFeatureTag').value.trim() || 'নিরাপদ ও পুষ্টিকর',
      description: document.getElementById('prodDescription').value.trim(),
      rating: 5.0,
      reviewsCount: 1
    };

    let products = getProducts();

    if (idVal) {
      // Edit mode
      const idx = products.findIndex(p => p.id === Number(idVal));
      if (idx !== -1) {
        products[idx] = { ...products[idx], ...productData };
      }
    } else {
      // Add mode
      const newId = Date.now();
      products.unshift({ id: newId, ...productData });
    }

    saveProducts(products);
    closeModal();
    refreshAllData();
    alert('পণ্যটি সফলভাবে সংরক্ষিত হয়েছে এবং লাইভ স্টোরে যুক্ত হয়েছে!');
  });
}

window.deleteProduct = function(id) {
  if (confirm('আপনি কি নিশ্চিতভাবে এই পণ্যটি ক্যাটালগ থেকে মুছে ফেলতে চান?')) {
    let products = getProducts();
    products = products.filter(p => p.id !== id);
    saveProducts(products);
    refreshAllData();
  }
};

// 9. SETTINGS MANAGEMENT
function loadSettings() {
  const settings = JSON.parse(localStorage.getItem('moms_sons_settings')) || {
    bkash: '+8801936743699',
    nagad: '+8801936743699',
    deliveryInside: 60,
    deliveryOutside: 120,
    freeDeliveryThreshold: 1500
  };

  if (settingBkashNumber) settingBkashNumber.value = settings.bkash;
  if (settingNagadNumber) settingNagadNumber.value = settings.nagad;
  if (settingDeliveryInside) settingDeliveryInside.value = settings.deliveryInside;
  if (settingDeliveryOutside) settingDeliveryOutside.value = settings.deliveryOutside;
  if (settingFreeDeliveryThreshold) settingFreeDeliveryThreshold.value = settings.freeDeliveryThreshold;
}

if (adminSettingsForm) {
  adminSettingsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const settings = {
      bkash: settingBkashNumber.value.trim(),
      nagad: settingNagadNumber.value.trim(),
      deliveryInside: Number(settingDeliveryInside.value),
      deliveryOutside: Number(settingDeliveryOutside.value),
      freeDeliveryThreshold: Number(settingFreeDeliveryThreshold.value)
    };
    localStorage.setItem('moms_sons_settings', JSON.stringify(settings));
    alert('সেটিংস সফলভাবে সংরক্ষিত হয়েছে!');
  });
}

// 10. SETUP EVENT LISTENERS
function setupEventListeners() {
  // Nav tabs
  navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      switchTab(tab.dataset.tab);
    });
  });

  // Mobile menu
  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  // Filters & Search
  if (orderSearchInput) {
    orderSearchInput.addEventListener('input', renderOrders);
  }
  if (orderStatusFilter) {
    orderStatusFilter.addEventListener('change', renderOrders);
  }
  if (refreshOrdersBtn) {
    refreshOrdersBtn.addEventListener('click', refreshAllData);
  }

  // Product modal
  if (openAddProductModalBtn) {
    openAddProductModalBtn.addEventListener('click', openAddModal);
  }
  if (closeProductModal) {
    closeProductModal.addEventListener('click', closeModal);
  }
  if (cancelProductBtn) {
    cancelProductBtn.addEventListener('click', closeModal);
  }
  if (productModalOverlay) {
    productModalOverlay.addEventListener('click', (e) => {
      if (e.target === productModalOverlay) closeModal();
    });
  }
}
