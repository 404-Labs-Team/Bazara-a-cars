(function () {
  "use strict";

  const categories = window.AUTO_PARTS_CATEGORIES;
  const manufacturers = window.AUTO_PARTS_MANUFACTURERS;
  const parts = window.AUTO_PARTS;
  const dictionary = {
    ar: {
      allCategories: "كل الفئات",
      allManufacturers: "كل الشركات",
      part: "قطعة",
      parts: "قطع",
      compatible: "متوافق",
      explore: "استكشف القطعة",
      priceSuffix: "ر.س",
      search: "ابحث عن قطعة أو فئة أو شركة...",
      newsletterSuccess: "تم تسجيل بريدك في النسخة التجريبية.",
      close: "إغلاق",
      footerTitle: "AutoParts Pro"
    },
    en: {
      allCategories: "All categories",
      allManufacturers: "All manufacturers",
      part: "part",
      parts: "parts",
      compatible: "Verified fit",
      explore: "Explore part",
      priceSuffix: "SAR",
      search: "Search parts, categories, or manufacturers...",
      newsletterSuccess: "Your email is on the demo list.",
      close: "Close",
      footerTitle: "AutoParts Pro"
    }
  };

  const state = {
    language: localStorage.getItem("autoparts-language") === "en" ? "en" : "ar",
    category: "all",
    manufacturer: "all",
    query: ""
  };

  const $ = (selector) => document.querySelector(selector);
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  function applyLanguage(language) {
    state.language = language;
    localStorage.setItem("autoparts-language", language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = language === "ar" ? "اسم المتجر | قطع غيار السيارات" : "AutoParts Pro | Automotive Parts";
    document.querySelectorAll("[data-ar][data-en]").forEach((element) => {
      element.textContent = element.dataset[language];
    });
    const search = $("#part-search");
    const newsletter = $("#newsletter-email");
    const languageLabel = $("#language-label");
    if (search) search.placeholder = dictionary[language].search;
    if (newsletter) newsletter.placeholder = language === "ar" ? "بريدك الإلكتروني" : "Your email address";
    if (languageLabel) languageLabel.textContent = language === "ar" ? "EN" : "ع";
    document.querySelectorAll(".language-toggle").forEach((button) => {
      button.setAttribute("aria-label", language === "ar" ? "Switch to English" : "التبديل إلى العربية");
    });
    document.querySelectorAll(".menu-toggle").forEach((button) => {
      button.setAttribute("aria-label", language === "ar" ? "فتح القائمة" : "Open menu");
    });
    renderCategories();
    renderManufacturerFilters();
    renderCategoryFilters();
    renderProducts();
  }

  function renderCategories() {
    const target = $("#category-grid");
    if (!target) return;
    target.innerHTML = categories.map((category, index) => {
      const count = parts.filter((part) => part.category === category.id).length;
      return `<button class="category-card ${state.category === category.id ? "is-selected" : ""}" type="button" data-category-select="${category.id}">
        <span class="category-number">0${index + 1} <i>/ 05</i></span>
        <span class="category-symbol" aria-hidden="true">${category.icon}</span>
        <strong>${category[state.language]}</strong>
        <small>${state.language === "ar" ? category.detailAr : category.detailEn}</small>
        <span class="category-bottom"><span>${String(count).padStart(2, "0")} ${dictionary[state.language].parts}</span><b>←</b></span>
      </button>`;
    }).join("");
    target.querySelectorAll("[data-category-select]").forEach((button) => {
      button.addEventListener("click", () => {
        state.category = state.category === button.dataset.categorySelect ? "all" : button.dataset.categorySelect;
        renderCategories();
        renderCategoryFilters();
        renderProducts();
        $("#featured").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderManufacturerFilters() {
    const target = $("#manufacturer-list");
    if (!target) return;
    const allText = dictionary[state.language].allManufacturers;
    target.innerHTML = `<button type="button" class="manufacturer-chip ${state.manufacturer === "all" ? "active" : ""}" data-manufacturer="all">${allText}</button>` +
      manufacturers.map((name) => `<button type="button" class="manufacturer-chip ${state.manufacturer === name ? "active" : ""}" data-manufacturer="${name}">${name}</button>`).join("");
    target.querySelectorAll("[data-manufacturer]").forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.dataset.manufacturer;
        state.manufacturer = state.manufacturer === selected ? "all" : selected;
        renderManufacturerFilters();
        renderProducts();
      });
    });
  }

  function renderCategoryFilters() {
    const target = $("#category-filters");
    if (!target) return;
    const allText = dictionary[state.language].allCategories;
    target.innerHTML = `<button type="button" class="filter-chip ${state.category === "all" ? "active" : ""}" data-category-filter="all">${allText}</button>` +
      categories.map((category) => `<button type="button" class="filter-chip ${state.category === category.id ? "active" : ""}" data-category-filter="${category.id}">${category[state.language]}</button>`).join("");
    target.querySelectorAll("[data-category-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.dataset.categoryFilter;
        state.category = state.category === selected ? "all" : selected;
        renderCategories();
        renderCategoryFilters();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const grid = $("#product-grid");
    if (!grid) return;
    const query = state.query.trim().toLocaleLowerCase();
    const matches = parts.filter((part) => {
      const category = categories.find((item) => item.id === part.category);
      const searchable = [
        part.name.ar, part.name.en, part.description.ar, part.description.en,
        part.category, category.ar, category.en, ...part.manufacturers
      ].join(" ").toLocaleLowerCase();
      return (state.category === "all" || part.category === state.category) &&
        (state.manufacturer === "all" || part.manufacturers.includes(state.manufacturer)) &&
        (!query || searchable.includes(query));
    });
    grid.innerHTML = matches.map((part) => {
      const category = categories.find((item) => item.id === part.category);
      const name = escapeHtml(part.name[state.language]);
      const description = escapeHtml(part.description[state.language]);
      const categoryName = escapeHtml(category[state.language]);
      const manufacturersText = escapeHtml(part.manufacturers.join(" · "));
      const badge = part.badge ? `<span class="product-badge">${escapeHtml(part.badge[state.language])}</span>` : "";
      return `<article class="product-card">
        <button class="product-image-button" type="button" data-part-id="${part.id}" aria-label="${dictionary[state.language].explore}: ${name}">
          <img src="${escapeHtml(part.image)}" alt="${name}" loading="lazy">
          <span class="product-category">${categoryName}</span>${badge}
          <span class="image-arrow" aria-hidden="true">↗</span>
        </button>
        <div class="product-info">
          <div class="product-brand-row"><span>${manufacturersText}</span><span class="fit-badge">✓ ${dictionary[state.language].compatible}</span></div>
          <h3>${name}</h3>
          <p>${description}</p>
          <div class="product-bottom"><span class="price">${part.price.toLocaleString(state.language === "ar" ? "ar-SA" : "en-US")} <small>${dictionary[state.language].priceSuffix}</small></span><button class="circle-arrow" type="button" data-part-id="${part.id}" aria-label="${dictionary[state.language].explore}: ${name}">←</button></div>
        </div>
      </article>`;
    }).join("");

    $("#results-count").textContent = `${matches.length.toString().padStart(2, "0")} ${matches.length === 1 ? dictionary[state.language].part : dictionary[state.language].parts}`;
    $("#active-manufacturer").textContent = state.manufacturer === "all" ? "" : state.manufacturer;
    $("#empty-state").hidden = matches.length > 0;
    $("#clear-filters").hidden = state.category === "all" && state.manufacturer === "all" && !state.query;
    grid.hidden = matches.length === 0;
    grid.querySelectorAll("[data-part-id]").forEach((button) => {
      button.addEventListener("click", () => openPart(Number(button.dataset.partId)));
    });
  }

  function openPart(id) {
    const part = parts.find((item) => item.id === id);
    if (!part) return;
    const category = categories.find((item) => item.id === part.category);
    $("#dialog-image").src = part.image;
    $("#dialog-image").alt = part.name[state.language];
    $("#dialog-category").textContent = category[state.language];
    $("#dialog-title").textContent = part.name[state.language];
    $("#dialog-description").textContent = part.description[state.language];
    $("#dialog-brands").textContent = part.manufacturers.join(" · ");
    $("#dialog-price").textContent = `${part.price.toLocaleString(state.language === "ar" ? "ar-SA" : "en-US")} ${dictionary[state.language].priceSuffix}`;
    $("#part-dialog").showModal();
  }

  document.querySelectorAll(".language-toggle").forEach((button) => {
    button.addEventListener("click", () => applyLanguage(state.language === "ar" ? "en" : "ar"));
  });

  $("#part-search").addEventListener("input", (event) => {
    state.query = event.target.value;
    renderProducts();
  });

  function resetFilters() {
    state.category = "all";
    state.manufacturer = "all";
    state.query = "";
    $("#part-search").value = "";
    renderCategories();
    renderCategoryFilters();
    renderManufacturerFilters();
    renderProducts();
  }

  $("#clear-filters").addEventListener("click", resetFilters);
  $("#empty-reset").addEventListener("click", resetFilters);
  $("#dialog-close").addEventListener("click", () => $("#part-dialog").close());
  $("#part-dialog").addEventListener("click", (event) => {
    if (event.target === $("#part-dialog")) $("#part-dialog").close();
  });

  $(".menu-toggle").addEventListener("click", (event) => {
    const button = event.currentTarget;
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    $("#main-nav").classList.toggle("is-open", !expanded);
  });
  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      $("#main-nav").classList.remove("is-open");
      $(".menu-toggle").setAttribute("aria-expanded", "false");
    });
  });

  $("#newsletter-form").addEventListener("submit", (event) => {
    event.preventDefault();
    $("#newsletter-feedback").textContent = dictionary[state.language].newsletterSuccess;
    event.currentTarget.reset();
  });

  $("#year").textContent = new Date().getFullYear();
  applyLanguage(state.language);
})();
