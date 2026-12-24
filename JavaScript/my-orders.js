(function () {
  "use strict";

  const store = window.Storefront;
  const target = document.querySelector("#page-content");

  function orderStatus(status) {
    if (status === "Shipped") return ["shipped", store.t("statusShipped")];
    if (status === "Confirmed") return ["confirmed", store.t("statusConfirmed")];
    return ["pending", store.t("statusPending")];
  }

  function render() {
    const orders = store.readOrders();
    const cards = orders.map((order) => {
      const [statusClass, statusLabel] = orderStatus(order.status);
      const items = order.items.map((item) => {
        const part = store.partById(item.id);
        return part ? `<p>${store.escapeHtml(store.localized(part.name))} × ${item.quantity} · ${store.escapeHtml(store.qualityTypeLabel(part.partType))} · ${store.escapeHtml(store.gradeLabel(part.grade))}</p>` : "";
      }).join("");
      return `<article class="order-card"><div class="order-card-head"><strong>${store.escapeHtml(store.t("orderId"))}: ${store.escapeHtml(order.id)}</strong><span class="status-badge status-${statusClass}">${store.escapeHtml(statusLabel)}</span></div><div class="order-card-items">${items}</div><strong>${store.money(order.total)}</strong></article>`;
    }).join("");
    target.innerHTML = `<div class="page-heading"><div><span class="section-kicker">YOUR ACCOUNT</span><h1>${store.escapeHtml(store.t("myOrders"))}</h1></div><a class="text-link" href="/pages/account.html">${store.escapeHtml(store.t("account"))}<span>←</span></a></div><section class="orders-section"><h2>${store.escapeHtml(store.t("orderHistory"))}</h2>${cards || `<div class="empty-state compact-empty"><p>${store.escapeHtml(store.t("noOrders"))}</p><a class="button button-dark" href="/pages/parts.html">${store.escapeHtml(store.t("browse"))}</a></div>`}</section>`;
  }

  document.addEventListener("storefront-language-change", render);
  render();
})();
