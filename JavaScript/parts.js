(function () {
  "use strict";

  const store = window.Storefront;
  const manufacturers = [...new Set(store.parts.flatMap((part) => part.manufacturers))].sort();
  const grades = ["1", "2", "3"];
  const partTypes = ["OEM", "Commercial"];
  const partTypeBySlug = Object.fromEntries(partTypes.map((partType) => [partType.toLowerCase(), partType]));
  const gradeBySlug = Object.fromEntries(grades.map((grade) => [grade, grade]));
  const searchParams = new URLSearchParams(location.search);
  const filters = {
    type: searchParams.get("type") || "",
    brand: "",
    qualityType: partTypeBySlug[(searchParams.get("qualityType") || "").toLowerCase()] || "",
    grade: gradeBySlug[(searchParams.get("grade") || "").toLowerCase()] || "",
    query: searchParams.get("search") || ""
  };
  function clearIncompatibleGrade() {
    const incompatible = (filters.qualityType === "OEM" && filters.grade && filters.grade !== "1") ||
      (filters.qualityType === "Commercial" && filters.grade === "1");
    if (incompatible) filters.grade = "";
    return incompatible;
  }
  if (clearIncompatibleGrade()) {
    const params = new URLSearchParams(location.search);
    params.delete("grade");
    history.replaceState({}, "", `${location.pathname}${params.toString() ? `?${params}` : ""}`);
  }
  const target = document.querySelector("#page-content");

  function render() {
    const categoryName = (category) => category[store.language];
    const availableGrades = filters.qualityType === "OEM" ? ["1"] :
      filters.qualityType === "Commercial" ? ["2", "3"] : grades;
    const matches = store.parts.filter((part) => {
      const category = store.categories.find((entry) => entry.id === part.category);
      const searchable = [
        ...Object.values(part.name), ...Object.values(part.description), part.partNumber,
        part.category, category.ar, category.en, ...part.manufacturers
      ].join(" ").toLowerCase();
      return (!filters.type || part.category === filters.type) &&
        (!filters.brand || part.manufacturers.includes(filters.brand)) &&
        (!filters.qualityType || part.partType === filters.qualityType) &&
        (!filters.grade || String(part.grade) === filters.grade) &&
        (!filters.query || searchable.includes(filters.query.toLowerCase()));
    }).sort((a, b) => store.categories.findIndex((entry) => entry.id === a.category) - store.categories.findIndex((entry) => entry.id === b.category));
    const groups = store.categories.filter((category) => matches.some((part) => part.category === category.id));
    const content = matches.length
      ? groups.map((category) => `<section class="catalog-group"><div class="catalog-group-heading"><h2>${store.escapeHtml(categoryName(category))}</h2><span>${matches.filter((part) => part.category === category.id).length} ${store.escapeHtml(store.t("partCount"))}</span></div><div class="product-grid">${matches.filter((part) => part.category === category.id).map(store.partCard).join("")}</div></section>`).join("")
      : `<div class="empty-state"><span class="empty-search">⌕</span><h3>${store.escapeHtml(store.t("emptyResults"))}</h3><button class="button button-dark" type="button" data-clear-filters>${store.escapeHtml(store.t("clear"))}</button></div>`;

    target.innerHTML = `<div class="page-heading"><div><span class="section-kicker">PARTS / CATALOG</span><h1>${store.escapeHtml(store.t("parts"))}</h1><p>${matches.length} ${store.escapeHtml(store.t("results"))}</p></div><label class="catalog-search search-box"><span class="search-icon">⌕</span><input data-filter="query" type="search" value="${store.escapeHtml(filters.query)}" placeholder="${store.escapeHtml(store.t("search"))}"></label></div>
      <div class="catalog-layout"><aside class="filter-sidebar"><div class="filter-title"><h2>${store.escapeHtml(store.t("filter"))}</h2><button class="text-button" type="button" data-clear-filters>${store.escapeHtml(store.t("clear"))}</button></div>
        <label class="filter-field"><span>${store.escapeHtml(store.t("type"))}</span><select data-filter="type"><option value="">${store.escapeHtml(store.t("all"))}</option>${store.categories.map((category) => `<option value="${category.id}" ${filters.type === category.id ? "selected" : ""}>${store.escapeHtml(categoryName(category))}</option>`).join("")}</select></label>
        <label class="filter-field"><span>${store.escapeHtml(store.t("brand"))}</span><select data-filter="brand"><option value="">${store.escapeHtml(store.t("all"))}</option>${manufacturers.map((brand) => `<option value="${store.escapeHtml(brand)}" ${filters.brand === brand ? "selected" : ""}>${store.escapeHtml(brand)}</option>`).join("")}</select></label>
        <label class="filter-field"><span>${store.escapeHtml(store.t("qualityType"))}</span><select data-filter="qualityType"><option value="">${store.escapeHtml(store.t("all"))}</option>${partTypes.map((partType) => `<option value="${partType}" ${filters.qualityType === partType ? "selected" : ""}>${store.escapeHtml(store.qualityTypeLabel(partType))}</option>`).join("")}</select></label>
        <label class="filter-field"><span>${store.escapeHtml(store.t("grade"))}</span><select data-filter="grade"><option value="">${store.escapeHtml(store.t("all"))}</option>${availableGrades.map((grade) => `<option value="${grade}" ${filters.grade === grade ? "selected" : ""}>${store.escapeHtml(store.gradeLabel(Number(grade)))}</option>`).join("")}</select></label>
      </aside><div class="catalog-results">${content}</div></div>`;
  }

  function updateFilters() {
    const queryHadFocus = document.activeElement.matches('input[data-filter="query"]');
    const query = document.querySelector('[data-filter="query"]');
    const start = queryHadFocus ? query.selectionStart : null;
    const end = queryHadFocus ? query.selectionEnd : null;
    document.querySelectorAll("[data-filter]").forEach((input) => { filters[input.dataset.filter] = input.value; });
    clearIncompatibleGrade();
    const params = new URLSearchParams(location.search);
    if (filters.type) params.set("type", filters.type);
    else params.delete("type");
    if (filters.qualityType) params.set("qualityType", filters.qualityType.toLowerCase());
    else params.delete("qualityType");
    if (filters.grade) params.set("grade", filters.grade.toLowerCase().replace(/\s+/g, "-"));
    else params.delete("grade");
    if (filters.query) params.set("search", filters.query);
    else params.delete("search");
    history.replaceState({}, "", `${location.pathname}${params.toString() ? `?${params}` : ""}`);
    render();
    if (queryHadFocus) {
      const nextQuery = document.querySelector('[data-filter="query"]');
      nextQuery.focus();
      nextQuery.setSelectionRange(start, end);
    }
  }

  document.addEventListener("change", (event) => {
    if (event.target.matches("select[data-filter]")) updateFilters();
  });
  document.addEventListener("input", (event) => {
    if (event.target.matches('input[data-filter][type="search"]')) updateFilters();
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-clear-filters]")) return;
    Object.keys(filters).forEach((key) => { filters[key] = ""; });
    history.replaceState({}, "", "/pages/parts.html");
    render();
  });
  document.addEventListener("storefront-language-change", render);

  render();
})();
