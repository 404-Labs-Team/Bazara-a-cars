(function () {
  "use strict";

  const categories = window.AUTO_PARTS_CATEGORIES;
  const parts = window.AUTO_PARTS;
  const languageKey = "autoparts-language";
  const language = localStorage.getItem(languageKey) === "en" ? "en" : "ar";
  let currentLanguage = language;

  const copy = {
    ar: {
      home: "الرئيسية", parts: "قطع الغيار", account: "حسابي", cart: "السلة", search: "ابحث عن قطعة، رقمها أو الشركة...", browse: "تصفّح القطع",
      shopParts: "قطع غيار موثوقة. قيادة بلا تنازل.", intro: "اختر بين قطع الوكالة الأصلية والقطع التجارية بدرجات جودة مختلفة.",
      categories: "تصفّح حسب نوع القطعة", featured: "أضيفت مؤخراً", allParts: "عرض كل القطع", partCount: "قطعة",
      qualityBrowse: "تصفح حسب الدرجة", grade: "الدرجة", grade1: "الدرجة الأولى", grade2: "الدرجة الثانية", grade3: "الدرجة الثالثة",
      qualityType: "نوع الجودة", typeOEM: "وكالة / أصلي", typeCommercial: "تجاري",
      filter: "تصفية القطع", type: "نوع القطعة", brand: "الشركة / العلامة", all: "الكل", clear: "مسح الفلاتر", results: "نتيجة",
      partNumber: "رقم القطعة", compatible: "متوافقة مع", stock: "المخزون", available: "متوفر", outOfStock: "غير متوفر", quantity: "الكمية", addToCart: "أضف إلى السلة", preview3d: "معاينة ثلاثية الأبعاد قريباً",
      cartTitle: "سلة التسوق", emptyCart: "سلتك فارغة حالياً.", continueShopping: "تابع التسوق", remove: "إزالة", subtotal: "المجموع الفرعي", shipping: "التوصيل", free: "مجاني", total: "الإجمالي", checkout: "متابعة إلى الدفع",
      checkoutTitle: "إتمام الطلب", fullName: "الاسم الكامل", phone: "رقم الهاتف", cityAddress: "المدينة والعنوان", payment: "طريقة الدفع", cash: "الدفع عند الاستلام", bank: "تحويل بنكي", orderSummary: "ملخص الطلب", placeOrder: "تأكيد الطلب",
      confirmation: "تم استلام طلبك!", orderId: "رقم الطلب", backHome: "العودة للرئيسية", myOrders: "طلباتي", profileTitle: "الملف الشخصي", orderHistory: "الطلبات", noOrders: "لا توجد طلبات بعد.", statusPending: "قيد الانتظار", statusConfirmed: "مؤكد", statusShipped: "تم الشحن",
      login: "تسجيل الدخول", signup: "إنشاء حساب", name: "الاسم", emailPhone: "البريد الإلكتروني أو الهاتف", password: "كلمة المرور", noAccount: "ليس لديك حساب؟", haveAccount: "لديك حساب بالفعل؟", demoAuth: "واجهة تجريبية — لن يتم إرسال بياناتك إلى خادم.", signInDone: "تم تسجيل الدخول في النسخة التجريبية.", signUpDone: "تم حفظ بياناتك محلياً في هذه النسخة التجريبية.",
      notFound: "لم يتم العثور على القطعة.", emptyResults: "لا توجد قطع تطابق الفلاتر.", orderPlaced: "تم حفظ طلبك محلياً في هذه النسخة التجريبية.", signOut: "تسجيل الخروج", partsCount: "قطعة"
    },
    en: {
      home: "Home", parts: "Parts", account: "Account", cart: "Cart", search: "Search parts, number, or brand...", browse: "Browse parts",
      shopParts: "Trusted spare parts. No compromises.", intro: "Choose genuine OEM or commercial aftermarket parts across three quality grades.",
      categories: "Shop by part type", featured: "Recently added", allParts: "Shop all parts", partCount: "parts",
      qualityBrowse: "Browse by grade", grade: "Grade", grade1: "Grade 1", grade2: "Grade 2", grade3: "Grade 3",
      qualityType: "Quality type", typeOEM: "OEM", typeCommercial: "Commercial",
      filter: "Filter parts", type: "Part type", brand: "Company / brand", all: "All", clear: "Clear filters", results: "results",
      partNumber: "Part number", compatible: "Compatible vehicles", stock: "Stock", available: "In stock", outOfStock: "Out of stock", quantity: "Quantity", addToCart: "Add to cart", preview3d: "3D preview coming soon",
      cartTitle: "Your cart", emptyCart: "Your cart is empty.", continueShopping: "Continue shopping", remove: "Remove", subtotal: "Subtotal", shipping: "Shipping", free: "Free", total: "Total", checkout: "Proceed to checkout",
      checkoutTitle: "Checkout", fullName: "Full name", phone: "Phone number", cityAddress: "City and address", payment: "Payment method", cash: "Cash on delivery", bank: "Bank transfer", orderSummary: "Order summary", placeOrder: "Place order",
      confirmation: "Order received!", orderId: "Order ID", backHome: "Back home", myOrders: "My orders", profileTitle: "Your profile", orderHistory: "Orders", noOrders: "No orders yet.", statusPending: "Pending", statusConfirmed: "Confirmed", statusShipped: "Shipped",
      login: "Sign in", signup: "Create account", name: "Name", emailPhone: "Email or phone", password: "Password", noAccount: "New here?", haveAccount: "Already have an account?", demoAuth: "Demo only — your details are not sent to a server.", signInDone: "Signed in for this demo.", signUpDone: "Your details were saved locally for this demo.",
      notFound: "Part not found.", emptyResults: "No parts match those filters.", orderPlaced: "Your order was saved locally for this demo.", signOut: "Sign out", partsCount: "parts"
    }
  };

  const t = (key) => copy[currentLanguage][key] || key;
  const gradeLabel = (grade) => t(`grade${grade}`);
  const qualityTypeLabel = (partType) => t(partType === "OEM" ? "typeOEM" : "typeCommercial");
  const escapeHtml = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
  const localized = (value) => typeof value === "object" ? value[currentLanguage] : value;
  const money = (value) => `${Number(value).toLocaleString(currentLanguage === "ar" ? "ar-SA" : "en-US")} ${currentLanguage === "ar" ? "ر.س" : "SAR"}`;
  const partById = (id) => parts.find((part) => part.id === Number(id));

  class CartStore {
    constructor() {
      this.key = "autoparts-cart";
      this.items = this.read();
    }
    read() {
      try {
        const stored = JSON.parse(localStorage.getItem(this.key) || "[]");
        return Array.isArray(stored) ? stored.filter((item) => partById(item.id) && Number.isInteger(item.quantity) && item.quantity > 0) : [];
      } catch (error) {
        console.error("Could not read the saved cart.", error);
        return [];
      }
    }
    save() {
      localStorage.setItem(this.key, JSON.stringify(this.items));
    }
    add(id, quantity) {
      const part = partById(id);
      if (!part || part.stock < 1) return false;
      const amount = Math.max(1, Math.min(Number(quantity) || 1, part.stock));
      const existing = this.items.find((item) => item.id === part.id);
      if (existing) existing.quantity = Math.min(existing.quantity + amount, part.stock);
      else this.items.push({ id: part.id, quantity: amount });
      this.save();
      return true;
    }
    change(id, delta) {
      const item = this.items.find((entry) => entry.id === Number(id));
      const part = partById(id);
      if (!item || !part) return;
      item.quantity = Math.min(part.stock, item.quantity + delta);
      if (item.quantity < 1) this.remove(id);
      else this.save();
    }
    remove(id) {
      this.items = this.items.filter((item) => item.id !== Number(id));
      this.save();
    }
    clear() {
      this.items = [];
      this.save();
    }
    count() {
      return this.items.reduce((sum, item) => sum + item.quantity, 0);
    }
    subtotal() {
      return this.items.reduce((sum, item) => sum + partById(item.id).price * item.quantity, 0);
    }
  }

  const cart = new CartStore();
  const app = document.querySelector("#app");

  function navigate(path) {
    const hasStaticRoute = new URLSearchParams(window.location.search).has("route");
    const destination = hasStaticRoute ? `/index.html?route=${encodeURIComponent(path)}` : path;
    history.pushState({}, "", destination);
    render();
    window.scrollTo(0, 0);
  }

  function routePath() {
    const requestedPath = new URLSearchParams(window.location.search).get("route");
    return (requestedPath || window.location.pathname).replace(/\/+$/, "") || "/";
  }

  function categoryName(category) {
    return category ? category[currentLanguage] : "";
  }

  function partCard(part) {
    const detailsUrl = `/index.html?route=${encodeURIComponent(`/parts/${part.id}`)}`;
    return `<article class="product-card">
      <a class="product-image-button" href="${detailsUrl}" aria-label="${escapeHtml(localized(part.name))}">
        <img src="/${escapeHtml(part.image)}" alt="${escapeHtml(localized(part.name))}" loading="lazy">
        <span class="product-category">${escapeHtml(categoryName(categories.find((category) => category.id === part.category)))}</span>
        <span class="product-badge type-${escapeHtml(part.partType.toLowerCase())}">${escapeHtml(qualityTypeLabel(part.partType))}</span>
        <span class="image-arrow" aria-hidden="true">↗</span>
      </a>
      <div class="product-info">
        <div class="product-brand-row"><span>${escapeHtml(part.manufacturers.join(" · "))}</span><span class="fit-badge">✓ ${escapeHtml(t("available"))}</span></div>
        <div class="part-quality-line"><span class="grade-badge grade-${part.grade}">${escapeHtml(gradeLabel(part.grade))}</span></div>
        <h3><a href="${detailsUrl}">${escapeHtml(localized(part.name))}</a></h3>
        <p>${escapeHtml(localized(part.description))}</p>
        <div class="product-bottom"><span class="price">${money(part.price)}</span><a class="circle-arrow" href="${detailsUrl}" aria-label="${escapeHtml(t("browse"))}">←</a></div>
      </div>
    </article>`;
  }

  function header() {
    return `<header class="site-header"><div class="container header-content">
      <a class="brand" data-link href="/" aria-label="AutoParts Pro"><span class="brand-symbol">A</span><span class="brand-copy"><strong>AutoParts Pro</strong><small>SPARE PARTS / PERFORMANCE</small></span></a>
      <nav class="main-nav" id="main-nav"><a data-link href="/">${escapeHtml(t("home"))}</a><a data-link href="/pages/parts.html">${escapeHtml(t("parts"))}</a><a data-link href="/pages/my-orders.html">${escapeHtml(t("myOrders"))}</a></nav>
      <div class="header-actions">
        <button class="language-toggle" type="button" data-action="language" aria-label="Switch language"><span class="language-dot"></span><span>${currentLanguage === "ar" ? "EN" : "ع"}</span></button>
        <a class="account-link" data-link href="/pages/account.html"><span class="account-icon">↗</span><span>${escapeHtml(t("account"))}</span></a>
        <a class="account-link cart-link" data-link href="/pages/cart.html" aria-label="${escapeHtml(t("cart"))}"><span>▣</span><span>${escapeHtml(t("cart"))}</span><b class="cart-count">${cart.count()}</b></a>
        <button class="menu-toggle" type="button" data-action="menu" aria-label="Menu" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span></span></button>
      </div>
    </div></header>`;
  }

  function footer() {
    return `<footer class="site-footer"><div class="container footer-main">
      <div class="footer-brand"><a class="brand" data-link href="/"><span class="brand-symbol">A</span><span class="brand-copy"><strong>AutoParts Pro</strong><small>SPARE PARTS / PERFORMANCE</small></span></a><p>${escapeHtml(t("shopParts"))}</p></div>
      <div class="footer-links"><h3>${escapeHtml(t("browse"))}</h3><a data-link href="/pages/parts.html">${escapeHtml(t("allParts"))}</a><a data-link href="/pages/my-orders.html">${escapeHtml(t("myOrders"))}</a></div>
      <div class="footer-contact"><h3>AutoParts Pro</h3><span>Riyadh, Saudi Arabia</span></div>
      <div class="footer-stamp">BUILT<br><b>FOR</b><br>THE DRIVE<span>®</span></div>
    </div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} AUTOPARTS PRO</span><span>MADE FOR THE LONG WAY HOME.</span></div></footer>`;
  }

  function homePage() {
    const featured = parts.slice().sort((a, b) => b.id - a.id).slice(0, 4);
    return `<main>
      <section class="hero"><div class="hero-photo"></div><div class="container hero-content">
        <div class="eyebrow"><span class="red-dot"></span><span>PERFORMANCE PARTS / 2026</span></div>
        <h1>${escapeHtml(t("shopParts"))}</h1><p>${escapeHtml(t("intro"))}</p>
        <form class="home-search search-box" data-form="search"><span class="search-icon" aria-hidden="true">⌕</span><input name="query" type="search" placeholder="${escapeHtml(t("search"))}" aria-label="${escapeHtml(t("search"))}"><button class="button button-red" type="submit">${escapeHtml(t("browse"))}<span>←</span></button></form>
        <div class="hero-actions"><a class="button button-outline" data-link href="/pages/parts.html">${escapeHtml(t("allParts"))}</a></div>
        <div class="hero-footnote"><span>01 — 05</span><i></i><span>BUILT FOR THE DRIVE</span></div>
      </div><span class="hero-side-label">ROAD / TRACK / EVERYDAY</span></section>
      <section class="section section-categories" id="categories"><div class="container">
        <div class="section-heading"><div><span class="section-kicker">01 / DISCOVER</span><h2>${escapeHtml(t("categories"))}</h2></div><a class="text-link" data-link href="/pages/parts.html">${escapeHtml(t("allParts"))}<span>←</span></a></div>
        <div class="category-grid">${categories.map((category, index) => `<a class="category-card" data-link href="/pages/parts.html?type=${encodeURIComponent(category.id)}"><span class="category-number">0${index + 1} <i>/ 0${categories.length}</i></span><span class="category-symbol" aria-hidden="true">${category.icon}</span><strong>${escapeHtml(categoryName(category))}</strong><small>${escapeHtml(currentLanguage === "ar" ? category.detailAr : category.detailEn)}</small><span class="category-bottom"><span>${parts.filter((part) => part.category === category.id).length} ${escapeHtml(t("partCount"))}</span><b>←</b></span></a>`).join("")}</div>
      </div></section>
      <section class="section quality-section"><div class="container">
        <div class="section-heading"><div><span class="section-kicker">QUALITY / GRADE</span><h2>${escapeHtml(t("qualityBrowse"))}</h2></div></div>
        <div class="quality-shortcuts">${[1, 2, 3].map((grade) => `<a class="quality-shortcut" href="/pages/parts.html?grade=${grade}"><span class="grade-badge grade-${grade}">${escapeHtml(gradeLabel(grade))}</span><span>${escapeHtml(t("browse"))}</span><b aria-hidden="true">←</b></a>`).join("")}</div>
      </div></section>
      <section class="section featured-section" id="featured"><div class="container">
        <div class="section-heading"><div><span class="section-kicker">02 / THE SELECTION</span><h2>${escapeHtml(t("featured"))}</h2></div><a class="text-link" data-link href="/pages/parts.html">${escapeHtml(t("allParts"))}<span>←</span></a></div>
        <div class="product-grid">${featured.map(partCard).join("")}</div>
      </div></section>
    </main>`;
  }

  function partDetailsPage(id) {
    const part = partById(id);
    if (!part) return `<main class="page-main container"><div class="empty-state"><h2>${escapeHtml(t("notFound"))}</h2><a class="button button-dark" data-link href="/pages/parts.html">${escapeHtml(t("allParts"))}</a></div></main>`;
    const category = categories.find((item) => item.id === part.category);
    return `<main class="page-main container"><a class="back-link" data-link href="/pages/parts.html">← ${escapeHtml(t("allParts"))}</a><section class="detail-layout">
      <div class="detail-gallery"><div class="detail-main-image"><img src="/${escapeHtml(part.image)}" alt="${escapeHtml(localized(part.name))}"></div><div class="gallery-thumbs"><button class="gallery-thumb is-active" type="button" aria-label="Product image"><img src="/${escapeHtml(part.image)}" alt=""></button><div class="preview-3d">${escapeHtml(t("preview3d"))}</div></div></div>
      <div class="detail-info"><span class="section-kicker">${escapeHtml(categoryName(category))}</span><h1>${escapeHtml(localized(part.name))}</h1><p class="detail-description">${escapeHtml(localized(part.description))}</p><div class="detail-price">${money(part.price)}</div>
        <dl class="spec-list"><div><dt>${escapeHtml(t("partNumber"))}</dt><dd>${escapeHtml(part.partNumber)}</dd></div><div><dt>${escapeHtml(t("brand"))}</dt><dd>${escapeHtml(part.manufacturers.join(" · "))}</dd></div><div><dt>${escapeHtml(t("qualityType"))}</dt><dd><span class="quality-type-badge type-${escapeHtml(part.partType.toLowerCase())}">${escapeHtml(qualityTypeLabel(part.partType))}</span></dd></div><div><dt>${escapeHtml(t("grade"))}</dt><dd><span class="grade-badge grade-${part.grade}">${escapeHtml(gradeLabel(part.grade))}</span></dd></div><div><dt>${escapeHtml(t("compatible"))}</dt><dd>${escapeHtml(part.compatibleVehicles.join(", "))}</dd></div><div><dt>${escapeHtml(t("stock"))}</dt><dd>${part.stock > 0 ? `${escapeHtml(t("available"))} (${part.stock})` : escapeHtml(t("outOfStock"))}</dd></div></dl>
        <div class="detail-buy"><label>${escapeHtml(t("quantity"))}<input id="detail-quantity" type="number" min="1" max="${part.stock}" value="1" ${part.stock < 1 ? "disabled" : ""}></label><button class="button button-red" type="button" data-action="add-cart" data-id="${part.id}" ${part.stock < 1 ? "disabled" : ""}>${escapeHtml(t("addToCart"))}<span>←</span></button></div><p class="inline-feedback" id="add-feedback" role="status"></p>
      </div></section></main>`;
  }

  function checkoutPage() {
    if (!cart.items.length) return `<main class="page-main container"><div class="empty-state"><h2>${escapeHtml(t("emptyCart"))}</h2><a class="button button-red" data-link href="/pages/parts.html">${escapeHtml(t("continueShopping"))}</a></div></main>`;
    let profile = {};
    try { profile = JSON.parse(localStorage.getItem("autoparts-profile") || "{}"); } catch (error) { console.error("Could not read profile.", error); }
    return `<main class="page-main container"><div class="page-heading"><div><span class="section-kicker">ORDER / DETAILS</span><h1>${escapeHtml(t("checkoutTitle"))}</h1></div></div><div class="checkout-layout"><form class="checkout-form" data-form="checkout"><label class="form-field"><span>${escapeHtml(t("fullName"))}</span><input name="name" autocomplete="name" value="${escapeHtml(profile.name || "")}" required></label><label class="form-field"><span>${escapeHtml(t("phone"))}</span><input name="phone" type="tel" autocomplete="tel" value="${escapeHtml(profile.phone || "")}" required></label><label class="form-field"><span>${escapeHtml(t("cityAddress"))}</span><textarea name="address" rows="3" required></textarea></label><fieldset class="payment-options"><legend>${escapeHtml(t("payment"))}</legend><label><input type="radio" name="payment" value="Cash on Delivery" checked><span>${escapeHtml(t("cash"))}</span></label><label><input type="radio" name="payment" value="Bank Transfer"><span>${escapeHtml(t("bank"))}</span></label></fieldset><button class="button button-red" type="submit">${escapeHtml(t("placeOrder"))}<span>←</span></button></form><div class="checkout-summary"><h2>${escapeHtml(t("orderSummary"))}</h2>${cart.items.map((item) => { const part = partById(item.id); return `<div class="summary-line"><span>${escapeHtml(localized(part.name))} × ${item.quantity}</span><strong>${money(part.price * item.quantity)}</strong></div>`; }).join("")}<div class="summary-line"><span>${escapeHtml(t("shipping"))}</span><strong>${escapeHtml(t("free"))}</strong></div><div class="summary-line summary-total"><span>${escapeHtml(t("total"))}</span><strong>${money(cart.subtotal())}</strong></div></div></div></main>`;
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

  function confirmationPage(id) {
    const order = readOrders().find((entry) => entry.id === id);
    if (!order) return `<main class="page-main container"><div class="empty-state"><h2>${escapeHtml(t("notFound"))}</h2><a class="button button-dark" data-link href="/">${escapeHtml(t("backHome"))}</a></div></main>`;
    return `<main class="page-main container"><section class="confirmation-card"><span class="confirmation-check">✓</span><span class="section-kicker">ORDER / RECEIVED</span><h1>${escapeHtml(t("confirmation"))}</h1><p>${escapeHtml(t("orderId"))}: <strong>${escapeHtml(order.id)}</strong></p><p>${escapeHtml(t("orderPlaced"))}</p><div class="confirmation-items">${order.items.map((item) => { const part = partById(item.id); return `<div class="summary-line"><span>${escapeHtml(localized(part.name))} × ${item.quantity}</span><strong>${money(part.price * item.quantity)}</strong></div>`; }).join("")}<div class="summary-line summary-total"><span>${escapeHtml(t("total"))}</span><strong>${money(order.total)}</strong></div></div><div class="hero-actions centered-actions"><a class="button button-red" data-link href="/">${escapeHtml(t("backHome"))}<span>←</span></a><a class="button button-dark" href="/pages/my-orders.html">${escapeHtml(t("myOrders"))}</a></div></section></main>`;
  }

  function authPage(signup) {
    return `<main class="auth-layout container"><section class="auth-visual"><a class="brand" data-link href="/"><span class="brand-symbol">A</span><span class="brand-copy"><strong>AutoParts Pro</strong><small>SPARE PARTS / PERFORMANCE</small></span></a><div class="auth-visual-copy"><span class="section-kicker"><i></i> YOUR BUILD STARTS HERE</span><h1>${escapeHtml(t("shopParts"))}</h1><p>${escapeHtml(t("intro"))}</p></div></section><section class="auth-panel"><a class="back-link" data-link href="/">← ${escapeHtml(t("backHome"))}</a><div class="auth-form-wrap"><span class="section-kicker"><i></i> AUTOPARTS PRO</span><h2>${escapeHtml(signup ? t("signup") : t("login"))}</h2><p class="auth-lead">${escapeHtml(t("demoAuth"))}</p><form class="auth-form" data-form="${signup ? "signup" : "login"}">${signup ? `<label class="form-field"><span>${escapeHtml(t("name"))}</span><input name="name" autocomplete="name" required></label>` : ""}<label class="form-field"><span>${escapeHtml(t("emailPhone"))}</span><input name="identifier" autocomplete="username" required></label><label class="form-field"><span>${escapeHtml(t("password"))}</span><input name="password" type="password" autocomplete="${signup ? "new-password" : "current-password"}" minlength="8" required></label><button class="button button-red auth-submit" type="submit">${escapeHtml(signup ? t("signup") : t("login"))}<span>←</span></button><p class="auth-feedback" role="status"></p></form><div class="auth-switch"><span>${escapeHtml(signup ? t("haveAccount") : t("noAccount"))}</span><a href="${signup ? "/pages/login.html" : "/pages/signup.html"}">${escapeHtml(signup ? t("login") : t("signup"))}</a></div></div></section></main>`;
  }

  function render() {
    const path = routePath();
    let content;
    if (path === "/parts") {
      window.location.replace(`/pages/parts.html${window.location.search}`);
      return;
    }
    if (path === "/cart") {
      window.location.replace("/pages/cart.html");
      return;
    }
    if (path === "/profile") {
      window.location.replace("/pages/account.html");
      return;
    }
    if (path === "/my-orders") {
      window.location.replace("/pages/my-orders.html");
      return;
    }
    if (path === "/") content = homePage();
    else if (/^\/parts\/[^/]+$/.test(path)) content = partDetailsPage(path.split("/").pop());
    else if (path === "/checkout") content = checkoutPage();
    else if (/^\/order-confirmation\/[^/]+$/.test(path)) content = confirmationPage(decodeURIComponent(path.split("/").pop()));
    else if (path === "/login") {
      window.location.replace("/pages/login.html");
      return;
    } else if (path === "/signup") {
      window.location.replace("/pages/signup.html");
      return;
    }
    else content = homePage();
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
    document.title = `${path.startsWith("/parts/") ? escapeHtml(localized(partById(path.split("/").pop())?.name) || t("parts")) : "AutoParts Pro"} | ${currentLanguage === "ar" ? "قطع غيار السيارات" : "Spare Parts"}`;
    app.innerHTML = `${header()}${content}${footer()}`;
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-link]");
    if (link && link.origin === location.origin && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      if (link.pathname.startsWith("/pages/")) return;
      event.preventDefault();
      navigate(link.pathname + link.search);
      return;
    }
    const action = event.target.closest("[data-action]");
    if (!action) return;
    if (action.dataset.action === "language") {
      currentLanguage = currentLanguage === "ar" ? "en" : "ar";
      localStorage.setItem(languageKey, currentLanguage);
      render();
    } else if (action.dataset.action === "menu") {
      const nav = document.querySelector("#main-nav");
      const isOpen = nav.classList.toggle("is-open");
      action.setAttribute("aria-expanded", String(isOpen));
    } else if (action.dataset.action === "add-cart") {
      const quantity = Number(document.querySelector("#detail-quantity")?.value || 1);
      const added = cart.add(action.dataset.id, quantity);
      if (added) {
        render();
        const feedback = document.querySelector("#add-feedback");
        if (feedback) feedback.textContent = currentLanguage === "ar" ? "تمت إضافة القطعة إلى السلة." : "Part added to your cart.";
      }
    } else if (action.dataset.action === "quantity") {
      cart.change(action.dataset.id, Number(action.dataset.delta));
      render();
    } else if (action.dataset.action === "remove-cart") {
      cart.remove(action.dataset.id);
      render();
    }
  });

  document.addEventListener("submit", (event) => {
    const form = event.target;
    if (!form.matches("[data-form]")) return;
    event.preventDefault();
    const data = new FormData(form);
    if (form.dataset.form === "search") {
      const query = String(data.get("query") || "");
      window.location.href = `/pages/parts.html?search=${encodeURIComponent(query)}`;
    } else if (form.dataset.form === "login" || form.dataset.form === "signup") {
      const isSignup = form.dataset.form === "signup";
      const profile = {
        name: isSignup ? String(data.get("name")).trim() : "",
        identifier: String(data.get("identifier")).trim()
      };
      localStorage.setItem("autoparts-profile", JSON.stringify(profile));
      const feedback = form.querySelector(".auth-feedback");
      feedback.textContent = isSignup ? t("signUpDone") : t("signInDone");
      feedback.className = "auth-feedback success";
    } else if (form.dataset.form === "checkout") {
      const orderId = `AP-${Date.now().toString().slice(-8)}`;
      const orders = readOrders();
      const order = {
        id: orderId,
        items: cart.items.map((item) => ({ ...item })),
        total: cart.subtotal(),
        status: "Pending",
        customer: {
          name: String(data.get("name")).trim(),
          phone: String(data.get("phone")).trim(),
          address: String(data.get("address")).trim(),
          payment: String(data.get("payment"))
        },
        createdAt: new Date().toISOString()
      };
      orders.unshift(order);
      localStorage.setItem("autoparts-orders", JSON.stringify(orders));
      localStorage.setItem("autoparts-profile", JSON.stringify({ name: order.customer.name, phone: order.customer.phone, identifier: order.customer.phone }));
      cart.clear();
      navigate(`/order-confirmation/${encodeURIComponent(orderId)}`);
    }
  });

  window.addEventListener("popstate", render);
  render();
})();
