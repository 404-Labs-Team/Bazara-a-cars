(function () {
  "use strict";

  const categories = window.AUTO_PARTS_CATEGORIES;
  const parts = window.AUTO_PARTS;
  let language = localStorage.getItem("autoparts-language") === "en" ? "en" : "ar";

  const labels = {
    ar: {
      home: "الرئيسية", parts: "قطع الغيار", myOrders: "طلباتي", account: "حسابي", cart: "السلة",
      shopParts: "قطع غيار موثوقة. قيادة بلا تنازل.", browse: "تصفّح القطع", allParts: "عرض كل القطع",
      type: "نوع القطعة", brand: "الشركة / العلامة", qualityType: "نوع الجودة", typeOEM: "وكالة / أصلي", typeCommercial: "تجاري",
      grade: "الدرجة", grade1: "الدرجة الأولى", grade2: "الدرجة الثانية", grade3: "الدرجة الثالثة", all: "الكل",
      search: "ابحث عن قطعة، رقمها أو الشركة...", filter: "تصفية القطع", clear: "مسح الفلاتر", results: "نتيجة",
      emptyResults: "لا توجد قطع تطابق الفلاتر.",
      partCount: "قطعة", available: "متوفر", remove: "إزالة", cartTitle: "سلة التسوق",
      emptyCart: "سلتك فارغة حالياً.", continueShopping: "تابع التسوق", checkout: "متابعة إلى الدفع", orderSummary: "ملخص الطلب",
      subtotal: "المجموع الفرعي", shipping: "التوصيل", free: "مجاني", total: "الإجمالي",
      profileTitle: "الملف الشخصي", name: "الاسم", emailPhone: "البريد الإلكتروني أو الهاتف",
      noOrders: "لا توجد طلبات بعد.", orderHistory: "الطلبات", orderId: "رقم الطلب",
      statusPending: "قيد الانتظار", statusConfirmed: "مؤكد", statusShipped: "تم الشحن",
      signIn: "تسجيل الدخول", signOut: "تسجيل الخروج", signedOut: "لم تسجّل الدخول بعد.", loginToAccount: "تسجيل الدخول"
    },
    en: {
      home: "Home", parts: "Parts", myOrders: "My orders", account: "Account", cart: "Cart",
      shopParts: "Trusted spare parts. No compromises.", browse: "Browse parts", allParts: "Shop all parts",
      type: "Part type", brand: "Company / brand", qualityType: "Quality type", typeOEM: "OEM", typeCommercial: "Commercial",
      grade: "Grade", grade1: "Grade 1", grade2: "Grade 2", grade3: "Grade 3", all: "All",
      search: "Search parts, number, or brand...", filter: "Filter parts", clear: "Clear filters", results: "results",
      emptyResults: "No parts match those filters.",
      partCount: "parts", available: "In stock", remove: "Remove", cartTitle: "Your cart",
      emptyCart: "Your cart is empty.", continueShopping: "Continue shopping", checkout: "Proceed to checkout", orderSummary: "Order summary",
      subtotal: "Subtotal", shipping: "Shipping", free: "Free", total: "Total",
      profileTitle: "Your profile", name: "Name", emailPhone: "Email or phone",
      noOrders: "No orders yet.", orderHistory: "Orders", orderId: "Order ID",
      statusPending: "Pending", statusConfirmed: "Confirmed", statusShipped: "Shipped",
      signIn: "Sign in", signOut: "Sign out", signedOut: "You are not signed in yet.", loginToAccount: "Sign in"
    }
  };

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function getCart() {
    try {
      const entries = JSON.parse(localStorage.getItem("autoparts-cart") || "[]");
      return Array.isArray(entries) ? entries.filter((entry) => parts.some((part) => part.id === Number(entry.id)) && Number.isInteger(entry.quantity) && entry.quantity > 0) : [];
    } catch (error) {
      console.error("Could not read the saved cart.", error);
      return [];
    }
  }

  function cartCount() {
    return getCart().reduce((total, entry) => total + entry.quantity, 0);
  }

  function partById(id) {
    return parts.find((part) => part.id === Number(id));
  }

  function readOrders() {
    try {
      const orders = JSON.parse(localStorage.getItem("autoparts-orders") || "[]");
      return Array.isArray(orders) ? orders : [];
    } catch (error) {
      console.error("Could not read saved orders.", error);
      return [];
    }
  }

  function readProfile() {
    try {
      const profile = JSON.parse(localStorage.getItem("autoparts-profile") || "{}");
      return profile && typeof profile === "object" && !Array.isArray(profile) ? profile : {};
    } catch (error) {
      console.error("Could not read the saved profile.", error);
      return {};
    }
  }

  function money(value) {
    return `${Number(value).toLocaleString(language === "ar" ? "ar-SA" : "en-US")} ${language === "ar" ? "ر.س" : "SAR"}`;
  }

  function localized(value) {
    return typeof value === "object" ? value[language] : value;
  }

  function gradeLabel(grade) {
    return labels[language][`grade${grade}`] || `${labels[language].grade} ${grade}`;
  }

  function qualityTypeLabel(partType) {
    const key = partType === "OEM" ? "typeOEM" : "typeCommercial";
    return labels[language][key];
  }

  function partCard(part) {
    const category = categories.find((entry) => entry.id === part.category);
    const detailsUrl = `/index.html?route=${encodeURIComponent(`/parts/${part.id}`)}`;
    return `<article class="product-card">
      <a class="product-image-button" href="${detailsUrl}" aria-label="${escapeHtml(localized(part.name))}">
        <img src="../${escapeHtml(part.image)}" alt="${escapeHtml(localized(part.name))}" loading="lazy">
        <span class="product-category">${escapeHtml(category ? category[language] : "")}</span>
        <span class="product-badge type-${escapeHtml(part.partType.toLowerCase())}">${escapeHtml(qualityTypeLabel(part.partType))}</span>
        <span class="image-arrow" aria-hidden="true">↗</span>
      </a>
      <div class="product-info">
        <div class="product-brand-row"><span>${escapeHtml(part.manufacturers.join(" · "))}</span><span class="fit-badge">✓ ${escapeHtml(labels[language].available)}</span></div>
        <div class="part-quality-line"><span class="grade-badge grade-${part.grade}">${escapeHtml(gradeLabel(part.grade))}</span></div>
        <h3><a href="${detailsUrl}">${escapeHtml(localized(part.name))}</a></h3>
        <p>${escapeHtml(localized(part.description))}</p>
        <div class="product-bottom"><span class="price">${money(part.price)}</span><a class="circle-arrow" href="${detailsUrl}" aria-label="${escapeHtml(labels[language].browse)}">←</a></div>
      </div>
    </article>`;
  }

  function header() {
    return `<header class="site-header"><div class="container header-content">
      <a class="brand" href="/" aria-label="AutoParts Pro"><span class="brand-symbol">A</span><span class="brand-copy"><strong>AutoParts Pro</strong><small>SPARE PARTS / PERFORMANCE</small></span></a>
      <nav class="main-nav" id="main-nav"><a href="/">${escapeHtml(labels[language].home)}</a><a href="/pages/parts.html">${escapeHtml(labels[language].parts)}</a><a href="/pages/my-orders.html">${escapeHtml(labels[language].myOrders)}</a></nav>
      <div class="header-actions">
        <button class="language-toggle" type="button" data-action="language" aria-label="Switch language"><span class="language-dot"></span><span>${language === "ar" ? "EN" : "ع"}</span></button>
        <a class="account-link" href="/pages/account.html"><span class="account-icon">↗</span><span>${escapeHtml(labels[language].account)}</span></a>
        <a class="account-link cart-link" href="/pages/cart.html" aria-label="${escapeHtml(labels[language].cart)}"><span>▣</span><span>${escapeHtml(labels[language].cart)}</span><b class="cart-count">${cartCount()}</b></a>
        <button class="menu-toggle" type="button" data-action="menu" aria-label="Menu" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span></span></button>
      </div>
    </div></header>`;
  }

  function footer() {
    return `<footer class="site-footer"><div class="container footer-main">
      <div class="footer-brand"><a class="brand" href="/"><span class="brand-symbol">A</span><span class="brand-copy"><strong>AutoParts Pro</strong><small>SPARE PARTS / PERFORMANCE</small></span></a><p>${escapeHtml(labels[language].shopParts)}</p></div>
      <div class="footer-links"><h3>${escapeHtml(labels[language].browse)}</h3><a href="/pages/parts.html">${escapeHtml(labels[language].allParts)}</a><a href="/pages/my-orders.html">${escapeHtml(labels[language].myOrders)}</a></div>
      <div class="footer-contact"><h3>AutoParts Pro</h3><span>Riyadh, Saudi Arabia</span></div>
      <div class="footer-stamp">BUILT<br><b>FOR</b><br>THE DRIVE<span>®</span></div>
    </div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} AUTOPARTS PRO</span><span>MADE FOR THE LONG WAY HOME.</span></div></footer>`;
  }

  function mountShell() {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.querySelector("#site-header").innerHTML = header();
    document.querySelector("#site-footer").innerHTML = footer();
  }

  document.addEventListener("click", (event) => {
    const action = event.target.closest("[data-action]");
    if (!action) return;
    if (action.dataset.action === "language") {
      language = language === "ar" ? "en" : "ar";
      localStorage.setItem("autoparts-language", language);
      mountShell();
      document.dispatchEvent(new CustomEvent("storefront-language-change"));
    } else if (action.dataset.action === "menu") {
      const nav = document.querySelector("#main-nav");
      const isOpen = nav.classList.toggle("is-open");
      action.setAttribute("aria-expanded", String(isOpen));
    }
  });

  window.Storefront = {
    categories,
    parts,
    labels,
    t: (key) => labels[language][key] || key,
    get language() { return language; },
    escapeHtml,
    money,
    localized,
    gradeLabel,
    qualityTypeLabel,
    partById,
    partCard,
    getCart,
    readOrders,
    readProfile,
    updateCartCount() {
      const badge = document.querySelector(".cart-count");
      if (badge) badge.textContent = cartCount();
    }
  };

  mountShell();
})();
