(function () {
  "use strict";

  const store = window.Storefront;
  const target = document.querySelector("#page-content");

  function render() {
    const profile = store.readProfile();
    const displayName = profile.name || store.t("account");
    const contact = profile.identifier || profile.phone || "";
    target.innerHTML = `<div class="page-heading"><div><span class="section-kicker">YOUR ACCOUNT</span><h1>${store.escapeHtml(store.t("profileTitle"))}</h1></div></div><section class="account-info"><div class="profile-avatar">${store.escapeHtml(displayName.trim().charAt(0).toUpperCase() || "A")}</div><div class="account-info-copy"><h2>${store.escapeHtml(displayName)}</h2>${contact ? `<p>${store.escapeHtml(contact)}</p>` : `<p>${store.escapeHtml(store.t("signedOut"))}</p>`}</div><a class="text-link account-action" href="/pages/login.html" ${contact ? "data-sign-out" : ""}>${store.escapeHtml(contact ? store.t("signOut") : store.t("loginToAccount"))}</a></section><div class="account-links"><a class="button button-dark" href="/pages/my-orders.html">${store.escapeHtml(store.t("myOrders"))}<span>←</span></a><a class="button button-red" href="/pages/parts.html">${store.escapeHtml(store.t("browse"))}<span>←</span></a></div>`;
  }

  document.addEventListener("click", (event) => {
    const signOut = event.target.closest("[data-sign-out]");
    if (!signOut) return;
    event.preventDefault();
    localStorage.removeItem("autoparts-profile");
    window.location.assign(signOut.href);
  });

  document.addEventListener("storefront-language-change", render);
  render();
})();
