(() => {
  const gallery = document.querySelector(".portfolio-index");
  const filters = gallery?.querySelector(".portfolio-filters");
  if (!filters) return;

  const buttons = Array.from(filters.querySelectorAll("[data-portfolio-filter]"));
  const cards = Array.from(gallery.querySelectorAll(".portfolio-card"));
  const count = gallery.querySelector(".portfolio-result-count");

  function applyFilter() {
    const requested = location.hash.slice(1);
    const active = buttons.find(button => button.dataset.portfolioFilter === requested) || buttons[0];
    const category = active.dataset.portfolioFilter;

    buttons.forEach(button => button.setAttribute("aria-pressed", String(button === active)));
    let visible = 0;
    for (const card of cards) {
      card.hidden = category !== "" && !card.dataset.portfolioCategories.split(" ").includes(category);
      if (!card.hidden) visible += 1;
    }
    const message = visible === 1 ? "1 project" : `${visible} projects`;
    if (count.textContent !== message) count.textContent = message;
  }

  filters.hidden = false;
  applyFilter();
  count.hidden = false;

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-portfolio-filter]");
    if (!button || button.getAttribute("aria-pressed") === "true") return;

    const url = new URL(location.href);
    url.hash = button.dataset.portfolioFilter;
    history.pushState(null, "", url);
    applyFilter();
  });
  window.addEventListener("popstate", applyFilter);
  window.addEventListener("hashchange", applyFilter);

  const dialog = gallery.querySelector(".portfolio-project-preview");
  if (typeof dialog?.showModal !== "function") return;

  const content = dialog.querySelector(".portfolio-preview-content");
  let trigger;
  gallery.querySelectorAll("[data-portfolio-preview]").forEach(link => link.setAttribute("aria-haspopup", "dialog"));

  gallery.addEventListener("click", event => {
    const link = event.target.closest("a[data-portfolio-preview]");
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const template = document.getElementById(link.dataset.portfolioPreview);
    if (!template) return;

    event.preventDefault();
    content.replaceChildren(template.content.cloneNode(true));
    trigger = link;
    dialog.showModal();
    dialog.scrollTop = 0;
  });

  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;

    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
      dialog.close();
    }
  });

  dialog.addEventListener("close", () => {
    content.replaceChildren();
    if (!trigger?.closest("[hidden]")) trigger?.focus({ preventScroll: true });
    trigger = undefined;
  });
})();
