(() => {
  const gallery = document.querySelector(".portfolio-index");
  const filters = gallery?.querySelector(".portfolio-filters");
  if (!filters) return;

  const galleryPath = gallery.dataset.portfolioUrl;
  const buttons = Array.from(filters.querySelectorAll("[data-portfolio-filter]"));
  const cards = Array.from(gallery.querySelectorAll(".portfolio-card"));
  const links = Array.from(gallery.querySelectorAll("[data-portfolio-preview]"));
  const count = gallery.querySelector(".portfolio-result-count");
  const view = gallery.querySelector(".portfolio-gallery-view");
  const fallback = gallery.querySelector(".portfolio-direct-project");
  const directContent = fallback?.querySelector(".portfolio-project-content");
  const dialog = gallery.querySelector(".portfolio-project-preview");
  const canOpen = typeof dialog?.showModal === "function";
  const content = dialog?.querySelector(".portfolio-preview-content");
  const closeButton = dialog?.querySelector(".portfolio-preview-close");
  let activeLink;

  // Keep bookmarked filters useful after splitting the old category names.
  const legacyFilters = new Map([
    ["business-and-entrepreneurship", "entrepreneurship"],
    ["management-and-organisational-development", "management"],
    ["technology-and-research", "research"],
    ["technology-and-innovation", "technology"]
  ]);

  function applyFilter(category) {
    const filter = legacyFilters.get(category) ?? category;
    const active = buttons.find(button => button.dataset.portfolioFilter === filter) || buttons[0];
    const selected = active.dataset.portfolioFilter;
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button === active)));

    let visible = 0;
    for (const card of cards) {
      card.hidden = selected !== "" && !card.dataset.portfolioCategories.split(" ").includes(selected);
      if (!card.hidden) visible += 1;
    }
    const message = visible === 1 ? "1 project" : `${visible} projects`;
    if (count.textContent !== message) count.textContent = message;
  }

  function clearProject() {
    content.querySelectorAll("audio, video").forEach(media => media.pause());
    content.replaceChildren();
  }

  function syncLocation() {
    const fragment = location.hash.slice(1);
    const projectLink = canOpen && links.find(link => link.pathname === location.pathname);
    applyFilter(projectLink ? history.state?.portfolioFilter : fragment);
    if (!canOpen) return;

    if (projectLink) {
      if (projectLink !== activeLink) {
        clearProject();
        const project = projectLink.hasAttribute("data-direct-project")
          ? directContent
          : document.getElementById(projectLink.dataset.portfolioPreview)?.content.cloneNode(true);
        if (!project) return;
        content.append(project);
        activeLink = projectLink;
        if (!dialog.open) dialog.showModal();
        dialog.scrollTop = 0;
        const title = content.querySelector("#portfolio-project-title").textContent;
        document.title = `${title} · ${gallery.dataset.siteName}`;
      }
      const target = fragment && document.getElementById(fragment);
      if (target && content.contains(target)) {
        target.scrollIntoView({ block: "start" });
        target.focus({ preventScroll: true });
      }
      return;
    }

    document.title = `Professional Portfolio · ${gallery.dataset.siteName}`;
    if (dialog.open) {
      dialog.close();
      clearProject();
      if (!activeLink?.closest("[hidden]")) activeLink?.focus({ preventScroll: true });
      activeLink = undefined;
    }
  }

  function closeProject() {
    if (history.state?.portfolioFromGallery) {
      history.back();
    } else {
      history.replaceState(null, "", galleryPath);
      syncLocation();
    }
  }

  filters.hidden = false;
  count.hidden = false;
  gallery.addEventListener("play", event => {
    const playing = event.target;
    const project = playing.closest(".portfolio-project-content");
    project?.querySelectorAll("audio, video").forEach(media => {
      if (media !== playing) media.pause();
    });
  }, true);
  if (canOpen) {
    if (fallback) {
      fallback.hidden = true;
      directContent.remove();
    }
    view.hidden = false;

    links.forEach(link => link.setAttribute("aria-haspopup", "dialog"));
    gallery.addEventListener("click", event => {
      const link = event.target.closest("a[data-portfolio-preview]");
      if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      history.pushState({
        portfolioFromGallery: true,
        portfolioFilter: location.hash.slice(1)
      }, "", link.href);
      syncLocation();
    });

    closeButton.addEventListener("click", closeProject);
    dialog.addEventListener("cancel", event => {
      event.preventDefault();
      closeProject();
    });
    dialog.addEventListener("click", event => {
      if (event.target === dialog) closeProject();
    });
  }

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-portfolio-filter]");
    if (!button || button.getAttribute("aria-pressed") === "true") return;

    const url = new URL(galleryPath, location.href);
    url.hash = button.dataset.portfolioFilter;
    history.pushState(null, "", url);
    syncLocation();
  });
  window.addEventListener("popstate", syncLocation);
  window.addEventListener("hashchange", syncLocation);
  syncLocation();
})();
