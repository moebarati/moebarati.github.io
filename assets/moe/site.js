const header = document.querySelector(".moe-header");
const mainMenu = header.querySelector(".moe-menu");
const root = document.documentElement;

function updateHeaderHeight() {
  root.style.setProperty("--site-header-height", header.offsetHeight + "px");
}

updateHeaderHeight();
new ResizeObserver(updateHeaderHeight).observe(header);

document.addEventListener("pointerdown", event => {
  if (mainMenu.open && !mainMenu.contains(event.target)) mainMenu.open = false;
});
mainMenu.addEventListener("click", event => {
  if (event.target.closest("a[href]")) mainMenu.open = false;
});
mainMenu.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !mainMenu.open) return;
  mainMenu.open = false;
  mainMenu.querySelector("summary").focus();
});

const viewer = document.querySelector(".moe-file-viewer");
const canPreview = typeof viewer.showModal === "function";
const canonical = document.querySelector('link[rel="canonical"]')?.href;
const canonicalOrigin = canonical ? new URL(canonical).origin : location.origin;
const pdfTypes = /\.pdf$/i;
const imageTypes = /\.(?:avif|bmp|gif|ico|jpe?g|png|svg|webp)$/i;

function configureLink(link) {
  const url = new URL(link.href, location.href);
  if (!/^https?:$/.test(url.protocol)) return;

  if (url.origin !== location.origin && url.origin !== canonicalOrigin) {
    link.target = "_blank";
    link.relList.add("noopener");
  } else if (canPreview && !link.hasAttribute("download") && !link.target &&
      (pdfTypes.test(url.pathname) || imageTypes.test(url.pathname))) {
    link.setAttribute("aria-haspopup", "dialog");
    link.dataset.filePreview = pdfTypes.test(url.pathname) ? "pdf" : "image";
  }
}

document.querySelectorAll("a[href]").forEach(configureLink);

// Portfolio panels clone their project links when opened.
new MutationObserver(records => {
  for (const record of records) {
    for (const node of record.addedNodes) {
      if (!(node instanceof Element)) continue;
      if (node.matches("a[href]")) configureLink(node);
      node.querySelectorAll("a[href]").forEach(configureLink);
    }
  }
}).observe(document.querySelector(".moe-pages"), { childList: true, subtree: true });

if (canPreview) {
  const title = viewer.querySelector("h2");
  const download = viewer.querySelector(".file-viewer-download");
  const status = viewer.querySelector(".file-viewer-status");
  const body = viewer.querySelector(".file-viewer-body");
  const figure = viewer.querySelector(".file-viewer-image");
  const image = figure.querySelector("img");
  const caption = figure.querySelector("figcaption");
  const imageNavigation = viewer.querySelector(".file-viewer-image-navigation");
  const imagePosition = imageNavigation.querySelector('[role="status"]');
  const photoReactions = viewer.querySelector('[data-photo-reactions]');
  const pdfModule = new URL("pdf-preview.js", import.meta.url);
  pdfModule.search = new URL(import.meta.url).search;
  let trigger;
  let session;
  let galleryImages = [];
  let imageIndex = 0;

  async function showFile(link) {
    session?.abort();
    session = new AbortController();
    const { signal } = session;
    title.textContent = link.dataset.fileTitle || link.getAttribute("aria-label") || link.textContent.trim();
    title.hidden = link.closest("[data-hide-image-titles]") !== null;
    download.href = link.href;
    download.textContent = link.dataset.photoId && !link.hasAttribute("data-photo-copy") ? "Download original" : "Download";
    if (link.dataset.photoId) {
      viewer.classList.add("moe-photo-viewer");
      photoReactions?.dispatchEvent(new CustomEvent("photo-preview", { detail: { id: link.dataset.photoId, signal } }));
    }
    status.textContent = "Loading preview…";
    figure.hidden = true;
    body.scrollTop = 0;

    try {
      if (link.dataset.filePreview === "image") {
        image.alt = link.querySelector("img")?.alt || title.textContent;
        caption.textContent = link.closest("figure")?.querySelector("figcaption")?.textContent || "";
        image.src = link.href;
        await image.decode();
        if (signal.aborted) return;
        figure.hidden = false;
        status.textContent = "";
      } else {
        const { previewPdf } = await import(pdfModule.href);
        if (!signal.aborted) await previewPdf(viewer, link, signal);
      }
    } catch {
      if (!signal.aborted) status.textContent = "Preview unavailable. Use Download to open the file.";
    }
  }

  function moveImage(step) {
    imageIndex = (imageIndex + step + galleryImages.length) % galleryImages.length;
    imagePosition.textContent = (imageIndex + 1) + " of " + galleryImages.length;
    showFile(galleryImages[imageIndex]);
  }

  document.addEventListener("click", event => {
    const link = event.target.closest("a[data-file-preview]");
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    trigger = link;
    const gallery = link.dataset.filePreview === "image" && link.closest("[data-image-gallery]");
    galleryImages = gallery ? [...gallery.querySelectorAll('a[data-file-preview="image"]')] : [];
    imageNavigation.hidden = galleryImages.length < 2;
    if (imageNavigation.hidden) {
      showFile(link);
    } else {
      imageIndex = galleryImages.indexOf(link);
      moveImage(0);
    }
    viewer.showModal();
    body.scrollTop = 0;
  });

  imageNavigation.addEventListener("click", event => {
    const button = event.target.closest("[data-image-step]");
    if (button) moveImage(Number(button.dataset.imageStep));
  });

  viewer.addEventListener("keydown", event => {
    if (imageNavigation.hidden || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    moveImage(event.key === "ArrowLeft" ? -1 : 1);
  });

  viewer.addEventListener("close", () => {
    session?.abort();
    figure.hidden = true;
    image.removeAttribute("src");
    imageNavigation.hidden = true;
    if (photoReactions) photoReactions.hidden = true;
    viewer.classList.remove("moe-photo-viewer");
    galleryImages = [];
    trigger?.focus({ preventScroll: true });
  });
}
