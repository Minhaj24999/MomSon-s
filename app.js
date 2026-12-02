/* ==========================================================
   MomSon's (মমসন্স) - JAVASCRIPT APPLICATION LOGIC
   With Accurately Researched Products, BD Market Prices,
   0-2 Years Early Learning Items & Dynamic Image Sync
   ========================================================== */

// 1. COMPREHENSIVE PRODUCT CATALOG (15 Researched Products)
const defaultProducts = [
  // --- ফিডার ও এক্সেসরিজ ---
  {
    id: 1,
    name: "অ্যান্টি-কোলিক ভেন্টিলেশন সিলিকন বেবি ফিডার (২৪০ মি.লি.)",
    englishName: "Anti-Colic Ventilation Silicone Baby Feeding Bottle 240ml",
    category: "feeders-accessories",
    categoryLabel: "ফিডার ও এক্সেসরিজ",
    price: 550,
    oldPrice: 650,
    rating: 4.9,
    reviewsCount: 168,
    badge: "সেরা বিক্রিত",
    badgeType: "bestseller",
    featureTag: "BPA ফ্রি ও সফট সিলিকন নিপল",
    image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&q=80",
    description: "নবজাতক ও ০-২ বছরের শিশুর জন্য শতভাগ নিরাপদ অ্যান্টি-কোলিক ভেন্টিলেশন সিস্টেমযুক্ত ফিডার। এটি শিশুর পেটে বাতাস ঢোকা প্রতিরোধ করে, ফলে পেটে গ্যাস বা পেট ফাঁপার অস্বস্তি হয় না।"
  },
  {
    id: 2,
    name: "ফুড গ্রেড বেবি ফ্রুট নিবলার পেসিফায়ার ও সিলিকন টিথার",
    englishName: "Baby Food & Fruit Feeder Pacifier with Soft Silicone Teether",
    category: "feeders-accessories",
    categoryLabel: "ফিডার ও এক্সেসরিজ",
    price: 220,
    oldPrice: 280,
    rating: 4.8,
    reviewsCount: 94,
    badge: "জনপ্রিয়",
    badgeType: "bestseller",
    featureTag: "নিরাপদে ফলের রস খাওয়ার চুষনি",
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=600&q=80",
    description: "শিশুকে নিরাপদে আপেল, কলা ও আঙুরের রস চুষে খাওয়ানোর সেরা মাধ্যম। খাবার গলায় আটকে যাওয়ার ঝুঁকি ছাড়াই শিশু আনন্দের সাথে ফল খেতে পারে।"
  },
  {
    id: 3,
    name: "সিলিকন সাকশন বেবি ফিডিং বাটি ও সফট ট্রেনিং চামচ সেট",
    englishName: "Silicone Suction Baby Feeding Bowl with Soft Flexible Spoon Set",
    category: "feeders-accessories",
    categoryLabel: "ফিডার ও এক্সেসরিজ",
    price: 390,
    oldPrice: 490,
    rating: 4.9,
    reviewsCount: 72,
    badge: "অ্যান্টি-স্পিল",
    badgeType: "organic",
    featureTag: "টেবিলে শক্তভাবে লেগে থাকে, খাবার পড়ে না",
    image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&w=600&q=80",
    description: "টেবিল বা হাই-চেয়ারে শক্তভাবে আটকে থাকে ফলে বাচ্চা বাটি উল্টে ফেলতে পারে না। নরম সিলিকন চামচ শিশুর কোমল মাড়ির জন্য সম্পূর্ণ নিরাপদ ও ফ্লেক্সিবল।"
  },

  // --- গর্ভবতী মায়ের পুষ্টি ---
  {
    id: 4,
    name: "গর্ভবতী মায়ের প্রিমিয়াম নাটস ও সুপার সিডস মিক্স (৫০০ গ্রাম)",
    englishName: "Premium Nuts & Super Seeds Nutrition Mix for Pregnant Mothers",
    category: "pregnant-mother",
    categoryLabel: "গর্ভবতী মায়ের পুষ্টি",
    price: 980,
    oldPrice: 1150,
    rating: 5.0,
    reviewsCount: 145,
    badge: "১০০% অর্গানিক",
    badgeType: "organic",
    featureTag: "কাজু, কাঠবাদাম, আখরোট, চিয়া ও ফ্ল্যাক্স সিডস",
    image: "https://images.unsplash.com/photo-1536591375315-1b836814d68a?auto=format&fit=crop&w=600&q=80",
    description: "গর্ভাবস্থায় রক্তশূন্যতা দূর করতে, রক্তের হিমোগ্লোবিন বাড়াতে এবং গর্ভস্থ শিশুর মেধা ও স্নায়ুবিকাশে চিকিৎসকদের সর্বাধিক প্রস্তাবিত নাটস ও সিডস মিক্স।"
  },
  {
    id: 5,
    name: "মাদার্স নিউট্রিশনাল প্রোটিন ও ক্যালসিয়াম মিল্ক সাপ্লিমেন্ট (৪০০ গ্রাম)",
    englishName: "Nutritional Protein, Calcium & DHA Health Drink for Mothers",
    category: "pregnant-mother",
    categoryLabel: "গর্ভবতী মায়ের পুষ্টি",
    price: 1190,
    oldPrice: 1390,
    rating: 4.9,
    reviewsCount: 112,
    badge: "ডক্টর রেকমেন্ডেড",
    badgeType: "bestseller",
    featureTag: "DHA, ক্যালসিয়াম ও ফলিক এসিড সমৃদ্ধ",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80",
    description: "গর্ভকালীন ও বুকের দুধ খাওয়ানোর সময়ে মায়ের হাড়ের ক্ষয় রোধ, অবসাদ দূরীকরণ এবং শিশুর সার্বিক পুষ্টি চাহিদা পূরণে প্রস্তুত সুস্বাদু পুষ্টিকর মিল্ক ড্রিংক।"
  },
  {
    id: 6,
    name: "হাই ফাইবার প্রিমিয়াম আজওয়া খেজুর ও ডুমুর পেস্ট (৩৫০ গ্রাম)",
    englishName: "Organic Ajwa Date & Dried Fig Fiber Paste for Mothers",
    category: "pregnant-mother",
    categoryLabel: "গর্ভবতী মায়ের পুষ্টি",
    price: 650,
    oldPrice: 780,
    rating: 4.8,
    reviewsCount: 88,
    badge: "প্রাকৃতিক এনার্জি",
    badgeType: "organic",
    featureTag: "কোষ্ঠকাঠিন্য প্রতিরোধ ও স্বাভাবিক প্রসব শক্তি",
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=600&q=80",
    description: "গর্ভাবস্থার কোষ্ঠকাঠিন্য প্রতিরোধে এবং শরীরে প্রাকৃতিক শক্তি সঞ্চার করতে ১০০% খাঁটি খেজুর ও ডুমুরের পুষ্টিকর মিশ্রণ। কোনো প্রিজারভেটিভ বা চিনি নেই।"
  },

  // --- ০-২ বছরের বেবি ফুড ---
  {
    id: 7,
    name: "অর্গানিক বেবি ওটস ও হোলগ্রেইন সিরিয়াল পোরিজ (৬ মাস+)",
    englishName: "Organic Whole Grain Baby Oatmeal Porridge 400g",
    category: "baby-food",
    categoryLabel: "বেবি ফুড (০-২ বছর)",
    price: 620,
    oldPrice: 750,
    rating: 4.9,
    reviewsCount: 130,
    badge: "নো সুগার",
    badgeType: "organic",
    featureTag: "সহজপাচ্য, চিনি ও লবণমুক্ত খাঁটি ওটস",
    image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=600&q=80",
    description: "শিশুর প্রথম বাড়তি খাবার হিসেবে পুষ্টিবিদদের এক নম্বর পছন্দ। মিহি ও নরম ওটস যা শিশুর পেটে কোনো গ্যাস তৈরি করে না এবং সুস্থ ওজন বাড়ায়।"
  },
  {
    id: 8,
    name: "অঙ্কুরিত ডাল ও চালের পুষ্টিকর বেবি খিচুড়ি মিক্স (৪০০ গ্রাম)",
    englishName: "Sprouted Grain & Lentil Nutritious Baby Khichuri Mix",
    category: "baby-food",
    categoryLabel: "বেবি ফুড (০-২ বছর)",
    price: 340,
    oldPrice: 420,
    rating: 4.8,
    reviewsCount: 95,
    badge: "পুষ্টিবিদ অনুমোদিত",
    badgeType: "organic",
    featureTag: "প্রোটিন, আয়রন ও জিংক সমৃদ্ধ খিচুড়ি",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
    description: "অঙ্কুরিত মুগ ডাল, বাসমতি চাল ও শাকসবজির প্রাকৃতিক নির্যাস সমৃদ্ধ পুষ্টিকর খিচুড়ি মিক্স। খুব সহজে ৫ মিনিটে সুস্বাদু নরম খাবার রান্না করা যায়।"
  },
  {
    id: 9,
    name: "১০০% অর্গানিক ফ্রুট পিউরি প্যাক (আপেল, কলা ও বেরি - ৩টি পাউচ)",
    englishName: "Organic Mixed Fruit Puree Pouches for Babies 3x100g",
    category: "baby-food",
    categoryLabel: "বেবি ফুড (০-২ বছর)",
    price: 480,
    oldPrice: 590,
    rating: 4.7,
    reviewsCount: 82,
    badge: "রেডি টু ইট",
    badgeType: "bestseller",
    featureTag: "তাজা ফলের স্মুথ পিউরি, রাসায়নিকমুক্ত",
    image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=600&q=80",
    description: "কোনো ক্ষতিকর প্রিজারভেটিভ বা সুগার ছাড়া ১০০% খাঁটি আপেল, কলা ও বেরির প্রাকৃতিক পিউরি। শিশুকে সহজে মুখে বা বাটিতে নিয়ে খাওয়ানো যায়।"
  },

  // --- ০-২ বছরের শিক্ষা উপকরণ ---
  {
    id: 10,
    name: "বেবি সফট টাচ অ্যান্ড ফিল ক্লথ লার্নিং বুক (রঙ, প্রাণী ও বর্ণ)",
    englishName: "Baby Soft Touch & Feel Crinkle Cloth Learning Book",
    category: "early-learning",
    categoryLabel: "শিক্ষা উপকরণ (০-২ বছর)",
    price: 320,
    oldPrice: 420,
    rating: 5.0,
    reviewsCount: 110,
    badge: "ব্রেন ডেভেলপমেন্ট",
    badgeType: "bestseller",
    featureTag: "ছেঁড়ে না, ওয়াশেবল ও ক্রাঙ্কল সাউন্ড করে",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
    description: "০ থেকে ২ বছরের শিশুর জন্য শতভাগ নিরাপদ কাপড়ের বই। এটি মুখে দিলেও ছিঁড়বে না, পানিতে ধোয়া যায় এবং পাতা স্পর্শ করলে শব্দ হয় যা বাচ্চার কৌতূহল ও মেধা জাগায়।"
  },
  {
    id: 11,
    name: "হাই-কনট্রাস্ট ব্ল্যাক অ্যান্ড হোয়াইট বেবি সেন্সরি ফ্ল্যাশকার্ড (২০টি)",
    englishName: "High-Contrast Visual Sensory Flashcards for Newborns 0-12M",
    category: "early-learning",
    categoryLabel: "শিক্ষা উপকরণ (০-২ বছর)",
    price: 270,
    oldPrice: 350,
    rating: 4.9,
    reviewsCount: 78,
    badge: "০-১২ মাস স্পেশাল",
    badgeType: "organic",
    featureTag: "শিশুর চোখের দৃষ্টি ও ভিজ্যুয়াল ফোকাস বৃদ্ধি",
    image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&w=600&q=80",
    description: "নবজাতক শিশুদের চোখের রেটিনা ও মস্তিষ্কের ভিজ্যুয়াল স্নায়ু উদ্দীপিত করতে সাদা-কালো ও গাঢ় নকশার শিক্ষণীয় ফ্ল্যাশকার্ড।"
  },
  {
    id: 12,
    name: "মন্টেসরি ন্যাচারাল কাঠের গ্রিপ র্যাটল ও সেন্সরি লার্নিং টয়",
    englishName: "Montessori Natural Wooden Grip Rattle & Teether Toy",
    category: "early-learning",
    categoryLabel: "শিক্ষা উপকরণ (০-২ বছর)",
    price: 280,
    oldPrice: 350,
    rating: 4.8,
    reviewsCount: 65,
    badge: "মন্টেসরি মেথড",
    badgeType: "organic",
    featureTag: "রং ও কেমিক্যালমুক্ত প্রাকৃতিক মসৃণ কাঠ",
    image: "https://images.unsplash.com/photo-1596464716127-f2a8298223ef?auto=format&fit=crop&w=600&q=80",
    description: "শিশুর হাতের আঙুলের গ্রিপিং পাওয়ার এবং চোখ-হাতের সমন্বয় (Hand-Eye Coordination) বৃদ্ধির জন্য প্রাকৃতিক মসৃণ কাঠের তৈরি নিরাপদ খেলনা।"
  },
  {
    id: 13,
    name: "সফট সিলিকন লার্নিং অ্যান্ড স্ট্যাকিং সেন্সরি ব্লকস (১২ পিস সেট)",
    englishName: "Soft Silicone Stacking & Squeeze Building Blocks for Toddlers",
    category: "early-learning",
    categoryLabel: "শিক্ষা উপকরণ (০-২ বছর)",
    price: 520,
    oldPrice: 650,
    rating: 4.9,
    reviewsCount: 89,
    badge: "টিথিং সেফ",
    badgeType: "bestseller",
    featureTag: "সংখ্যা, প্রাণী ও রঙের এমবসড ডিজাইন",
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=600&q=80",
    description: "নরম ফুড-গ্রেড সিলিকন দিয়ে তৈরি স্ট্যাকিং ব্লক যা মুখে কামড়ালেও নরম থাকে। এতে রয়েছে সংখ্যা ও পশুপাখির এমবসড ছবি যা শিশুর প্রাথমিক শিক্ষার সূচনা করে।"
  },

  // --- ভিটামিন ও হেলথ সাপ্লিমেন্ট ---
  {
    id: 14,
    name: "শিশুদের ভিটামিন D3 ও গ্রোথ সাপোর্ট ড্রপ (৩০ মি.লি.)",
    englishName: "Pediatric Vitamin D3 & Bone Immunity Drops 30ml",
    category: "supplements",
    categoryLabel: "ভিটামিন ও সাপ্লিমেন্ট",
    price: 520,
    oldPrice: 600,
    rating: 4.9,
    reviewsCount: 175,
    badge: "চিকিৎসক প্রস্তাবিত",
    badgeType: "bestseller",
    featureTag: "হাড়, দাঁত ও রোগপ্রতিরোধ ক্ষমতা বৃদ্ধি",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80",
    description: "নবজাতক ও ১-২ বছরের শিশুদের মজবুত হাড়ের গঠন, দাঁত ওঠার সময় ক্যালসিয়াম শোষণ এবং শক্তিশালী ইমিউনিটি তৈরিতে প্রস্তুত পিওর ভিটামিন ডি৩ ড্রপ।"
  },
  {
    id: 15,
    name: "কোল্ড-প্রেসড এক্সট্রা ভার্জিন বেবি নারিকেল তেল (২০০ মি.লি.)",
    englishName: "Pure Cold-Pressed Extra Virgin Baby Massage Coconut Oil",
    category: "supplements",
    categoryLabel: "ভিটামিন ও সাপ্লিমেন্ট",
    price: 380,
    oldPrice: 450,
    rating: 5.0,
    reviewsCount: 140,
    badge: "১০০% ভেষজ",
    badgeType: "organic",
    featureTag: "শিশুর কোমল ত্বক পরিচর্যা ও ম্যাসাজ তেল",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80",
    description: "রাসায়নিক ও তাপমুক্ত পদ্ধতিতে প্রস্তুত ১০০% খাঁটি ভার্জিন নারিকেল তেল। শিশুর ত্বকের শুষ্কতা, ডায়াপার র‍্যাশ এবং নরম মাথার ত্বক পরিচর্যায় অনন্য।"
  }
];

// Always ensure the updated catalog is loaded (versioning safeguard)
const CATALOG_VERSION = "momsons_v2";
let storedVersion = localStorage.getItem('moms_sons_cat_ver');
let products = [];

if (storedVersion !== CATALOG_VERSION) {
  // Update to new catalog with early learning items & researched images
  products = [...defaultProducts];
  localStorage.setItem('moms_sons_products', JSON.stringify(products));
  localStorage.setItem('moms_sons_cat_ver', CATALOG_VERSION);
} else {
  let stored = localStorage.getItem('moms_sons_products');
  try {
    products = stored ? JSON.parse(stored) : [...defaultProducts];
  } catch (e) {
    products = [...defaultProducts];
  }
}

// 2. STATE MANAGEMENT
let cart = JSON.parse(localStorage.getItem('moms_sons_cart')) || [];
let activeCategory = 'all';
const FREE_SHIPPING_THRESHOLD = 1500;
let deliveryCharge = 60; // Default Inside Dhaka
const COMPANY_PHONE = "8801936743699"; // MomSon's Official Number

// 3. DOM ELEMENTS
const productsGrid = document.getElementById('productsGrid');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const mobileCartTrigger = document.getElementById('mobileCartTrigger');
const continueShoppingBtn = document.getElementById('continueShoppingBtn');
const proceedCheckoutBtn = document.getElementById('proceedCheckoutBtn');

const cartCount = document.getElementById('cartCount');
const mobileCartBadge = document.getElementById('mobileCartBadge');
const cartDrawerCount = document.getElementById('cartDrawerCount');
const cartHeaderTotal = document.getElementById('cartHeaderTotal');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartDeliveryCharge = document.getElementById('cartDeliveryCharge');
const cartGrandTotal = document.getElementById('cartGrandTotal');
const cartItemsContainer = document.getElementById('cartItemsContainer');

const freeShippingNotice = document.getElementById('freeShippingNotice');
const shippingProgressBar = document.getElementById('shippingProgressBar');

const checkoutModalOverlay = document.getElementById('checkoutModalOverlay');
const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
const orderForm = document.getElementById('orderForm');
const custCity = document.getElementById('custCity');
const checkoutSummaryItems = document.getElementById('checkoutSummaryItems');
const checkoutFinalAmount = document.getElementById('checkoutFinalAmount');
const orderViaWhatsAppBtn = document.getElementById('orderViaWhatsAppBtn');

const quickViewOverlay = document.getElementById('quickViewOverlay');
const quickViewContent = document.getElementById('quickViewContent');

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const categoryNav = document.getElementById('categoryNav');

// Payment Method Elements
const digitalPayInfo = document.getElementById('digitalPayInfo');
const payInstructionText = document.getElementById('payInstructionText');
const trxPhoneInput = document.getElementById('trxPhone');
const trxIdInput = document.getElementById('trxId');

// 4. INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(products);
  updateCartUI();
  setupEventListeners();
  setupPaymentMethodToggles();
});

// 5. RENDER PRODUCTS
function renderProducts(productList) {
  if (!productsGrid) return;

  if (productList.length === 0) {
    productsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem 1rem;">
        <i class="fa-solid fa-box-open" style="font-size: 3rem; color: #cbd5e1; margin-bottom: 1rem;"></i>
        <h3 style="color: #334155;">কোনো পণ্য পাওয়া যায়নি!</h3>
        <p style="color: #64748b; font-size: 0.95rem;">অনুগ্রহ করে ভিন্ন কোনো নাম লিখে খুঁজুন বা ক্যাটাগরি পরিবর্তন করুন।</p>
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = productList.map(item => `
    <article class="product-card">
      <div class="product-img-wrap">
        <span class="product-badge ${item.badgeType || 'bestseller'}">${item.badge || 'জনপ্রিয়'}</span>
        <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&q=80'">
        <button class="quick-view-btn" onclick="openQuickView(${item.id})">
          <i class="fa-solid fa-eye"></i> বিস্তারিত দেখুন
        </button>
      </div>

      <div class="product-body">
        <div class="product-meta">
          <span>${item.categoryLabel || 'মা ও শিশু'}</span>
          <div class="product-rating">
            <i class="fa-solid fa-star"></i>
            <span>${item.rating || '5.0'} (${item.reviewsCount || 45})</span>
          </div>
        </div>

        <h3 class="product-title" title="${item.name}">${item.name}</h3>
        <p class="product-feature-tag"><i class="fa-solid fa-circle-check"></i> ${item.featureTag || 'প্রিমিয়াম কোয়ালিটি'}</p>

        <div class="product-price-row">
          <span class="current-price">৳ ${item.price}</span>
          <span class="old-price">${item.oldPrice ? '৳ ' + item.oldPrice : ''}</span>
        </div>

        <div class="product-card-actions">
          <button class="add-to-cart-btn" onclick="addToCart(${item.id})">
            <i class="fa-solid fa-cart-plus"></i> কার্টে নিন
          </button>
          <button class="direct-wa-btn" title="হোয়াটসঅ্যাপে অর্ডার করুন" onclick="orderItemDirectWhatsApp(${item.id})">
            <i class="fa-brands fa-whatsapp"></i>
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

// 6. FILTERING & SEARCH
function filterCategory(cat) {
  activeCategory = cat;

  // Update pill buttons
  document.querySelectorAll('.pill-btn').forEach(btn => {
    if (btn.dataset.filter === cat) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Update nav menu active state
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.dataset.category === cat) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  if (cat === 'all') {
    renderProducts(products);
  } else {
    const filtered = products.filter(p => p.category === cat);
    renderProducts(filtered);
  }
}

// Global category click trigger for inline onclicks
window.filterByCat = function(categoryName) {
  filterCategory(categoryName);
  const prodSec = document.getElementById('products-section');
  if (prodSec) {
    prodSec.scrollIntoView({ behavior: 'smooth' });
  }
};

function handleSearch() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    filterCategory('all');
    return;
  }

  const results = products.filter(p => 
    p.name.toLowerCase().includes(query) ||
    (p.englishName && p.englishName.toLowerCase().includes(query)) ||
    (p.description && p.description.toLowerCase().includes(query)) ||
    (p.categoryLabel && p.categoryLabel.toLowerCase().includes(query))
  );

  renderProducts(results);
}

// 7. CART SYSTEM
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1
    });
  }

  saveCart();
  updateCartUI();
  showToast(`"${product.name.slice(0, 20)}..." কার্টে যোগ হয়েছে!`);
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartUI();
  showToast("পণ্যটি কার্ট থেকে সরানো হয়েছে।");
}

function saveCart() {
  localStorage.setItem('moms_sons_cart', JSON.stringify(cart));
}

function calculateSubtotal() {
  return cart.reduce((total, item) => total + (item.price * item.qty), 0);
}

function updateCartUI() {
  const totalCount = cart.reduce((count, item) => count + item.qty, 0);
  const subtotal = calculateSubtotal();

  // Badges
  if (cartCount) cartCount.textContent = totalCount;
  if (mobileCartBadge) mobileCartBadge.textContent = totalCount;
  if (cartDrawerCount) cartDrawerCount.textContent = totalCount;
  if (cartHeaderTotal) cartHeaderTotal.textContent = `৳ ${subtotal}`;

  // Subtotal & Grand Total
  if (cartSubtotal) cartSubtotal.textContent = `৳ ${subtotal}`;
  
  // Delivery rule
  const finalDelivery = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : deliveryCharge;
  if (cartDeliveryCharge) {
    cartDeliveryCharge.textContent = finalDelivery === 0 ? "ফ্রি ডেলিভারি" : `৳ ${finalDelivery}`;
  }
  
  const grandTotal = subtotal === 0 ? 0 : subtotal + finalDelivery;
  if (cartGrandTotal) cartGrandTotal.textContent = `৳ ${grandTotal}`;

  // Free shipping progress bar
  if (shippingProgressBar && freeShippingNotice) {
    if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      shippingProgressBar.style.width = '100%';
      freeShippingNotice.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #10b981;"></i> অভিনন্দন! আপনি <strong>ফ্রি ডেলিভারি</strong> পাচ্ছেন!`;
    } else {
      const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
      const progressPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
      shippingProgressBar.style.width = `${progressPercent}%`;
      freeShippingNotice.innerHTML = `<i class="fa-solid fa-truck-fast"></i> আর <strong>৳ ${remaining}</strong> টাকার কেনাকাটায় ফ্রি ডেলিভারি!`;
    }
  }

  // Render items in drawer
  renderCartDrawerItems();
}

function renderCartDrawerItems() {
  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty-state">
        <i class="fa-solid fa-basket-shopping"></i>
        <h4>আপনার শপিং ব্যাগ খালি!</h4>
        <p>মা ও শিশুর প্রয়োজনীয় খাদ্য ও প্রোডাক্টগুলো বেছে নিন।</p>
        <button class="btn btn-primary" onclick="closeCart(); location.href='#products-section';">
          পণ্য পছন্দ করুন
        </button>
      </div>
    `;
    if (proceedCheckoutBtn) proceedCheckoutBtn.disabled = true;
    return;
  }

  if (proceedCheckoutBtn) proceedCheckoutBtn.disabled = false;

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src='https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=200&q=80'">
      <div class="cart-item-info">
        <h4 class="cart-item-title">${item.name}</h4>
        <div class="cart-item-price">৳ ${item.price} × ${item.qty} = ৳ ${item.price * item.qty}</div>
        <div class="cart-item-controls">
          <div class="quantity-control">
            <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
          </div>
          <button class="remove-item-btn" onclick="removeFromCart(${item.id})" title="মুছে ফেলুন">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// 8. DRAWER CONTROLS
function openCart() {
  if (cartDrawer && cartOverlay) {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeCart() {
  if (cartDrawer && cartOverlay) {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// 9. QUICK VIEW MODAL
window.openQuickView = function(productId) {
  const item = products.find(p => p.id === productId);
  if (!item || !quickViewContent || !quickViewOverlay) return;

  quickViewContent.innerHTML = `
    <button class="close-quick-view" onclick="closeQuickView()"><i class="fa-solid fa-xmark"></i></button>
    <img src="${item.image}" alt="${item.name}" class="quick-view-img" onerror="this.src='https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&q=80'">
    <div class="quick-view-details">
      <span class="qv-category">${item.categoryLabel || 'মা ও শিশু'}</span>
      <h2 class="qv-title">${item.name}</h2>
      <div class="qv-rating">
        <i class="fa-solid fa-star"></i> ${item.rating || '5.0'} (${item.reviewsCount || 40} জন গ্রাহকের রিভিউ)
      </div>
      <p class="qv-desc">${item.description}</p>
      
      <div class="qv-price-box">
        <span class="qv-current-price">৳ ${item.price}</span>
        ${item.oldPrice ? `<span class="qv-old-price">৳ ${item.oldPrice}</span>` : ''}
      </div>

      <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
        <button class="btn btn-primary" onclick="addToCart(${item.id}); closeQuickView(); openCart();">
          <i class="fa-solid fa-bag-shopping"></i> কার্টে যোগ করে অর্ডার করুন
        </button>
        <button class="btn btn-whatsapp" onclick="orderItemDirectWhatsApp(${item.id})">
          <i class="fa-brands fa-whatsapp"></i> হোয়াটসঅ্যাপে অর্ডার
        </button>
      </div>
    </div>
  `;

  quickViewOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
};

function closeQuickView() {
  if (quickViewOverlay) {
    quickViewOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// 10. PAYMENT METHOD TOGGLE LOGIC
function setupPaymentMethodToggles() {
  const payRadios = document.querySelectorAll('input[name="payMethod"]');
  payRadios.forEach(radio => {
    radio.addEventListener('change', () => {
      document.querySelectorAll('.pay-option').forEach(opt => opt.classList.remove('selected'));
      const parentLabel = radio.closest('.pay-option');
      if (parentLabel) parentLabel.classList.add('selected');

      const val = radio.value;
      if (val === 'cod') {
        if (digitalPayInfo) digitalPayInfo.style.display = 'none';
        if (trxPhoneInput) trxPhoneInput.required = false;
        if (trxIdInput) trxIdInput.required = false;
      } else if (val === 'bkash') {
        if (digitalPayInfo) digitalPayInfo.style.display = 'block';
        if (payInstructionText) {
          payInstructionText.innerHTML = `<i class="fa-solid fa-mobile-screen-button" style="color: #d12053;"></i> বিকাশ নম্বর: <strong>+8801936743699</strong> এ টাকা Send Money করে নিচে TrxID ও নম্বর লিখুন।`;
        }
        if (trxPhoneInput) trxPhoneInput.required = true;
        if (trxIdInput) trxIdInput.required = true;
      } else if (val === 'nagad') {
        if (digitalPayInfo) digitalPayInfo.style.display = 'block';
        if (payInstructionText) {
          payInstructionText.innerHTML = `<i class="fa-solid fa-mobile-screen-button" style="color: #f7941d;"></i> নগদ নম্বর: <strong>+8801936743699</strong> এ টাকা Send Money করে নিচে TrxID ও নম্বর লিখুন।`;
        }
        if (trxPhoneInput) trxPhoneInput.required = true;
        if (trxIdInput) trxIdInput.required = true;
      }
    });
  });
}

// 11. CHECKOUT MODAL & ORDER PROCESS
function openCheckout() {
  if (cart.length === 0) {
    showToast("আপনার কার্টে কোনো পণ্য নেই!");
    return;
  }
  closeCart();
  renderCheckoutSummary();
  if (checkoutModalOverlay) {
    checkoutModalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeCheckout() {
  if (checkoutModalOverlay) {
    checkoutModalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function renderCheckoutSummary() {
  if (!checkoutSummaryItems) return;

  const subtotal = calculateSubtotal();
  const isInsideDhaka = custCity.value === 'inside-dhaka';
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : (isInsideDhaka ? 60 : 120);
  const total = subtotal + shippingFee;

  checkoutSummaryItems.innerHTML = cart.map(i => `
    <div class="checkout-summary-item">
      <span>${i.name} (×${i.qty})</span>
      <strong>৳ ${i.price * i.qty}</strong>
    </div>
  `).join('') + `
    <div class="checkout-summary-item" style="border-top: 1px solid #e2e8f0; padding-top: 0.4rem; margin-top: 0.4rem;">
      <span>ডেলিভারি চার্জ (${isInsideDhaka ? 'ঢাকা' : 'ঢাকার বাইরে'})</span>
      <strong>${shippingFee === 0 ? 'ফ্রি' : '৳ ' + shippingFee}</strong>
    </div>
  `;

  if (checkoutFinalAmount) {
    checkoutFinalAmount.textContent = `৳ ${total}`;
  }
}

// Handle Order Submission
if (orderForm) {
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const address = document.getElementById('custAddress').value.trim();
    const city = document.getElementById('custCity').options[document.getElementById('custCity').selectedIndex].text;
    const notes = document.getElementById('custNotes').value.trim();

    // Payment Info
    const payRadio = document.querySelector('input[name="payMethod"]:checked');
    const payMethod = payRadio ? payRadio.value : 'cod';
    const trxPhone = trxPhoneInput ? trxPhoneInput.value.trim() : '';
    const trxId = trxIdInput ? trxIdInput.value.trim() : '';

    const subtotal = calculateSubtotal();
    const isInsideDhaka = document.getElementById('custCity').value === 'inside-dhaka';
    const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : (isInsideDhaka ? 60 : 120);
    const total = subtotal + shippingFee;

    const orderId = 'MS-' + Math.floor(100000 + Math.random() * 900000);

    const newOrder = {
      id: orderId,
      customerName: name,
      phone: phone,
      address: address,
      city: city,
      notes: notes,
      items: [...cart],
      subtotal: subtotal,
      shippingFee: shippingFee,
      total: total,
      paymentMethod: payMethod.toUpperCase(),
      trxPhone: trxPhone,
      trxId: trxId,
      status: 'পেন্ডিং',
      createdAt: new Date().toISOString(),
      dateFormatted: new Date().toLocaleDateString('bn-BD', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    };

    // Save order to LocalStorage for Admin Dashboard
    const currentOrders = JSON.parse(localStorage.getItem('moms_sons_orders')) || [];
    currentOrders.unshift(newOrder);
    localStorage.setItem('moms_sons_orders', JSON.stringify(currentOrders));

    // Confirmation Alert
    const payMethodTitle = payMethod === 'cod' ? 'ক্যাশ অন ডেলিভারি' : (payMethod === 'bkash' ? 'বিকাশ (TrxID: ' + trxId + ')' : 'নগদ (TrxID: ' + trxId + ')');
    
    alert(`ধন্যবাদ ${name}!\n\nMomSon's এ আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে।\nঅর্ডার আইডি: ${orderId}\nমোট প্রদেয় টাকা: ৳ ${total}\nপেমেন্ট মেথড: ${payMethodTitle}\n\nআমাদের প্রতিনিধি শীঘ্রই ${phone} নম্বরে যোগাযোগ করে ডেলিভারি নিশ্চিত করবেন।`);

    // Reset Cart
    cart = [];
    saveCart();
    updateCartUI();
    closeCheckout();
    orderForm.reset();
  });
}

// Order via WhatsApp (MomSon's Direct link)
function sendWhatsAppCheckout() {
  if (cart.length === 0) {
    showToast("আপনার কার্টে কোনো পণ্য নেই!");
    return;
  }

  const name = document.getElementById('custName').value.trim() || 'গ্রাহক';
  const phone = document.getElementById('custPhone').value.trim() || 'প্রযোজ্য নয়';
  const address = document.getElementById('custAddress').value.trim() || 'অনুরোধে পাঠানো হবে';
  const city = document.getElementById('custCity').options[document.getElementById('custCity').selectedIndex].text;
  
  const payRadio = document.querySelector('input[name="payMethod"]:checked');
  const payMethod = payRadio ? payRadio.value : 'cod';
  const trxPhone = trxPhoneInput ? trxPhoneInput.value.trim() : '';
  const trxId = trxIdInput ? trxIdInput.value.trim() : '';

  const subtotal = calculateSubtotal();
  const isInsideDhaka = document.getElementById('custCity').value === 'inside-dhaka';
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : (isInsideDhaka ? 60 : 120);
  const total = subtotal + shippingFee;

  let itemList = "";
  cart.forEach((i, idx) => {
    itemList += `${idx + 1}. ${i.name} - ${i.qty} টি (৳${i.price * i.qty})\n`;
  });

  let payDetails = "";
  if (payMethod === 'cod') {
    payDetails = "ক্যাশ অন ডেলিভারি";
  } else if (payMethod === 'bkash') {
    payDetails = `বিকাশ (নম্বর: ${trxPhone || 'দেওয়া হয়নি'}, TrxID: ${trxId || 'যাচাইযোগ্য'})`;
  } else {
    payDetails = `নগদ (নম্বর: ${trxPhone || 'দেওয়া হয়নি'}, TrxID: ${trxId || 'যাচাইযোগ্য'})`;
  }

  const msg = `*নতুন অর্ডার - MomSon's*\n` +
              `-----------------------------\n` +
              `*গ্রাহকের নাম:* ${name}\n` +
              `*মোবাইল:* ${phone}\n` +
              `*ঠিকানা:* ${address}\n` +
              `*এরিয়া:* ${city}\n\n` +
              `*অর্ডারকৃত পণ্যসমূহ:*\n${itemList}\n` +
              `-----------------------------\n` +
              `*সাবটোটাল:* ৳ ${subtotal}\n` +
              `*ডেলিভারি চার্জ:* ${shippingFee === 0 ? 'ফ্রি' : '৳ ' + shippingFee}\n` +
              `*সর্বমোট প্রদেয়:* ৳ ${total}\n` +
              `*পেমেন্ট মেথড:* ${payDetails}`;

  const encodedMsg = encodeURIComponent(msg);
  window.open(`https://wa.me/${COMPANY_PHONE}?text=${encodedMsg}`, '_blank');
}

// Single item direct WhatsApp order
window.orderItemDirectWhatsApp = function(productId) {
  const item = products.find(p => p.id === productId);
  if (!item) return;

  const msg = `হ্যালো MomSon's,\nআমি এই পণ্যটি অর্ডার করতে আগ্রহী:\n\n*পণ্য:* ${item.name}\n*মূল্য:* ৳ ${item.price}\n\nদয়া করে অর্ডার সম্পন্ন করার প্রক্রিয়াটি জানান।`;
  window.open(`https://wa.me/${COMPANY_PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
};

// 12. TOAST NOTIFICATIONS
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// 13. EVENT LISTENERS
function setupEventListeners() {
  // Cart Drawer
  if (openCartBtn) openCartBtn.addEventListener('click', openCart);
  if (mobileCartTrigger) mobileCartTrigger.addEventListener('click', openCart);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
  if (continueShoppingBtn) continueShoppingBtn.addEventListener('click', closeCart);

  // Checkout Modal
  if (proceedCheckoutBtn) proceedCheckoutBtn.addEventListener('click', openCheckout);
  if (closeCheckoutBtn) closeCheckoutBtn.addEventListener('click', closeCheckout);
  if (checkoutModalOverlay) {
    checkoutModalOverlay.addEventListener('click', (e) => {
      if (e.target === checkoutModalOverlay) closeCheckout();
    });
  }
  if (custCity) {
    custCity.addEventListener('change', () => {
      deliveryCharge = custCity.value === 'inside-dhaka' ? 60 : 120;
      updateCartUI();
      renderCheckoutSummary();
    });
  }
  if (orderViaWhatsAppBtn) {
    orderViaWhatsAppBtn.addEventListener('click', sendWhatsAppCheckout);
  }

  // Quick View Overlay click outside
  if (quickViewOverlay) {
    quickViewOverlay.addEventListener('click', (e) => {
      if (e.target === quickViewOverlay) closeQuickView();
    });
  }

  // Search
  if (searchBtn) searchBtn.addEventListener('click', handleSearch);
  if (searchInput) {
    searchInput.addEventListener('keyup', (e) => {
      if (e.key === 'Enter') handleSearch();
    });
  }

  // Filter Pill buttons
  document.querySelectorAll('.pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      filterCategory(btn.dataset.filter);
    });
  });

  // Category Nav links
  document.querySelectorAll('.nav-link[data-category]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      filterCategory(link.dataset.category);
      const prodSec = document.getElementById('products-section');
      if (prodSec) prodSec.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Mobile Menu Toggle
  if (mobileMenuBtn && categoryNav) {
    mobileMenuBtn.addEventListener('click', () => {
      categoryNav.classList.toggle('mobile-open');
    });
  }
}
