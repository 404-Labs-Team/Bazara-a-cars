(function () {
  "use strict";

  const store = window.Storefront;
  const target = document.querySelector("#page-content");

  function render() {
    const items = store.getCart();
    const subtotal = items.reduce((sum, item) => sum + store.partById(item.id).price * item.quantity, 0);
    if (!items.length) {
      target.innerHTML = `<div class="page-heading"><div><span class="section-kicker">YOUR SELECTION</span><h1>${store.escapeHtml(store.t("cartTitle"))}</h1></div></div><div class="empty-state"><span class="empty-search">▣</span><h2>${store.escapeHtml(store.t("emptyCart"))}</h2><a class="button button-red" href="/pages/parts.html">${store.escapeHtml(store.t("continueShopping"))}<span>←</span></a></div>`;
      store.updateCartCount();
      return;
    }

    const rows = items.map((item) => {
      const part = store.partById(item.id);
      const detailsUrl = `../index.html?route=${encodeURIComponent(`/parts/${part.id}`)}`;
      return `<article class="cart-row"><a class="cart-thumb" href="${detailsUrl}"><img src="../${store.escapeHtml(part.image)}" alt="${store.escapeHtml(store.localized(part.name))}"></a><div class="cart-item-info"><a href="${detailsUrl}"><h2>${store.escapeHtml(store.localized(part.name))}</h2></a><p>${store.escapeHtml(part.partNumber)} · ${store.escapeHtml(part.manufacturers.join(" / "))}</p><div class="cart-quality"><span class="quality-type-badge type-${store.escapeHtml(part.partType.toLowerCase())}">${store.escapeHtml(store.qualityTypeLabel(part.partType))}</span><span class="grade-badge grade-${part.grade}">${store.escapeHtml(store.gradeLabel(part.grade))}</span></div><strong>${store.money(part.price)}</strong></div><div class="quantity-control"><button type="button" data-quantity="-1" data-id="${part.id}" aria-label="Decrease">−</button><span>${item.quantity}</span><button type="button" data-quantity="1" data-id="${part.id}" aria-label="Increase">+</button></div><strong class="cart-line-total">${store.money(part.price * item.quantity)}</strong><button class="remove-button" type="button" data-remove="${part.id}">${store.escapeHtml(store.t("remove"))} ×</button></article>`;
    }).join("");

    target.innerHTML = `<div class="page-heading"><div><span class="section-kicker">YOUR SELECTION</span><h1>${store.escapeHtml(store.t("cartTitle"))}</h1></div></div><div class="cart-layout"><section class="cart-list">${rows}<a class="text-link continue-link" href="/pages/parts.html">← ${store.escapeHtml(store.t("continueShopping"))}</a></section><aside class="summary-card"><h2>${store.escapeHtml(store.t("orderSummary"))}</h2><div class="summary-line"><span>${store.escapeHtml(store.t("subtotal"))}</span><strong>${store.money(subtotal)}</strong></div><div class="summary-line"><span>${store.escapeHtml(store.t("shipping"))}</span><strong>${store.escapeHtml(store.t("free"))}</strong></div><div class="summary-line summary-total"><span>${store.escapeHtml(store.t("total"))}</span><strong>${store.money(subtotal)}</strong></div><a class="button button-red summary-button" href="../index.html?route=%2Fcheckout">${store.escapeHtml(store.t("checkout"))}<span>←</span></a></aside></div>`;
    store.updateCartCount();
  }

  document.addEventListener("click", (event) => {
    const quantity = event.target.closest("[data-quantity]");
    const remove = event.target.closest("[data-remove]");
    if (!quantity && !remove) return;
    let items = store.getCart();
    if (remove) {
      items = items.filter((item) => item.id !== Number(remove.dataset.remove));
    } else {
      const id = Number(quantity.dataset.id);
      const entry = items.find((item) => item.id === id);
      const part = store.partById(id);
      if (entry && part) {
        entry.quantity += Number(quantity.dataset.quantity);
        if (entry.quantity < 1) items = items.filter((item) => item.id !== id);
        else entry.quantity = Math.min(entry.quantity, part.stock);
      }
    }
    localStorage.setItem("autoparts-cart", JSON.stringify(items));
    render();
  });

  document.addEventListener("storefront-language-change", render);
  render();
})();
