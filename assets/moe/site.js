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
  const figure = viewer.querySelector(".file-viewer-image");
  const image = figure.querySelector("img");
  const caption = figure.querySelector("figcaption");
  const pdfModule = new URL("pdf-preview.js", import.meta.url);
  pdfModule.search = new URL(import.meta.url).search;
  let trigger;
  let session;

  document.addEventListener("click", async event => {
    const link = event.target.closest("a[data-file-preview]");
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    trigger = link;
    session?.abort();
    session = new AbortController();
    const { signal } = session;
    title.textContent = link.dataset.fileTitle || link.getAttribute("aria-label") || link.textContent.trim();
    download.href = link.href;
    status.textContent = "Loading preview…";
    viewer.showModal();
    viewer.querySelector(".file-viewer-body").scrollTop = 0;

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
  });

  viewer.addEventListener("close", () => {
    session?.abort();
    figure.hidden = true;
    image.removeAttribute("src");
    trigger?.focus({ preventScroll: true });
  });
}
