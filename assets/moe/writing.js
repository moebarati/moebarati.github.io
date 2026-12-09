(() => {
  const writing = document.querySelector(".moe-writing");
  if (!writing) return;

  const panel = writing.querySelector(".moe-writing-panel");
  if (typeof panel.showModal !== "function") return;

  const covers = Array.from(writing.querySelectorAll("[data-publication]"));
  const coverView = writing.querySelector(".moe-writing-view");
  const direct = writing.querySelector(".moe-writing-direct");
  const directPublication = direct?.querySelector(".moe-publication");
  const panelBody = writing.querySelector(".moe-writing-panel-body");
  const close = panel.querySelector("button");
  const indexUrl = writing.dataset.writingUrl;
  const storageKey = "moe-writing-position";
  let activeCover;
  let initial = true;

  if (direct) {
    direct.hidden = true;
    directPublication.remove();
  }
  coverView.hidden = false;
  covers.forEach(cover => cover.setAttribute("aria-haspopup", "dialog"));

  function returnPosition() {
    const position = history.state?.writingPosition;
    if (position) return position;
    if (!initial || !document.referrer) return null;

    try {
      const referrer = new URL(document.referrer);
      const saved = JSON.parse(sessionStorage.getItem(storageKey));
      if (referrer.origin === location.origin && saved?.publication === location.pathname && saved.article === referrer.pathname) {
        return saved;
      }
    } catch {
      // The list also works when session storage is unavailable.
    }
    return null;
  }

  function updatePage() {
    const cover = covers.find(link => link.pathname === location.pathname);
    if (cover && cover !== activeCover) {
      const position = returnPosition();
      const publication = cover.hasAttribute("data-direct-publication")
        ? directPublication
        : document.getElementById(`publication-${cover.dataset.publication}`).content.cloneNode(true);
      panelBody.replaceChildren(publication);
      panel.setAttribute("aria-labelledby", `publication-title-${cover.dataset.publication}`);
      activeCover = cover;

      if (position) window.scrollTo(0, position.pageScroll);
      if (!panel.open) panel.showModal();
      panel.scrollTop = position?.panelScroll || 0;
      if (position) {
        const article = Array.from(panelBody.querySelectorAll(".moe-publication-entry")).find(link => link.pathname === position.article);
        article?.focus({ preventScroll: true });
      }
      document.title = `${panelBody.querySelector(".moe-title").textContent} · ${writing.dataset.siteName}`;
    } else if (!cover && panel.open) {
      panel.close();
      panelBody.replaceChildren();
      panel.removeAttribute("aria-labelledby");
      activeCover.focus({ preventScroll: true });
      activeCover = undefined;
      document.title = `Writing · ${writing.dataset.siteName}`;
    }
    initial = false;
  }

  function closePublication() {
    if (history.state?.writingFromIndex) {
      history.back();
    } else {
      history.replaceState(null, "", indexUrl);
      updatePage();
    }
  }

  writing.addEventListener("click", event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const cover = event.target.closest("[data-publication]");
    if (cover) {
      event.preventDefault();
      history.pushState({ writingFromIndex: true }, "", cover.href);
      updatePage();
      return;
    }

    const article = event.target.closest(".moe-publication-entry");
    if (!article || !panel.open) return;
    const position = {
      publication: location.pathname,
      article: article.pathname,
      pageScroll: window.scrollY,
      panelScroll: panel.scrollTop
    };
    history.replaceState({ ...history.state, writingPosition: position }, "");
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(position));
    } catch {
      // Standard links still work when session storage is unavailable.
    }
  });

  close.addEventListener("click", closePublication);
  panel.addEventListener("cancel", event => {
    event.preventDefault();
    closePublication();
  });
  panel.addEventListener("click", event => {
    if (event.target !== panel) return;
    const { left, top, right, bottom } = panel.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) closePublication();
  });
  window.addEventListener("popstate", updatePage);
  updatePage();
})();
