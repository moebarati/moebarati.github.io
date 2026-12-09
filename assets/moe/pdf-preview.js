const pdfLibrary = "https://cdn.jsdelivr.net/npm/pdfjs-dist@5.6.205/";

export async function previewPdf(viewer, link, signal) {
  const pdfjs = await import(pdfLibrary + "legacy/build/pdf.min.mjs");
  if (signal.aborted) return;
  pdfjs.GlobalWorkerOptions.workerSrc = pdfLibrary + "legacy/build/pdf.worker.min.mjs";

  const body = viewer.querySelector(".file-viewer-body");
  const status = viewer.querySelector(".file-viewer-status");
  const canvas = viewer.querySelector(".file-viewer-page");
  const pageText = viewer.querySelector(".file-viewer-page-text");
  const pagination = viewer.querySelector(".file-viewer-pdf-navigation");
  const pageNumber = pagination.querySelector("input");
  const pageCount = pagination.querySelector("span");
  const previous = pagination.querySelector('[data-page-step="-1"]');
  const next = pagination.querySelector('[data-page-step="1"]');
  const loadingTask = pdfjs.getDocument({
    url: link.href,
    cMapUrl: pdfLibrary + "cmaps/",
    cMapPacked: true,
    standardFontDataUrl: pdfLibrary + "standard_fonts/",
    wasmUrl: pdfLibrary + "wasm/",
    iccUrl: pdfLibrary + "iccs/",
    disableAutoFetch: true,
    disableStream: true
  });
  let renderTask;

  signal.addEventListener("abort", () => {
    renderTask?.cancel();
    loadingTask.destroy().catch(() => {});
    pagination.hidden = true;
    canvas.hidden = true;
    canvas.width = canvas.height = 1;
    pageText.textContent = "";
  }, { once: true });

  const pdf = await loadingTask.promise;
  if (signal.aborted) return;
  pageNumber.max = pdf.numPages;
  pageCount.textContent = "of " + pdf.numPages;
  pageText.lang = link.hreflang || "";
  pagination.hidden = pdf.numPages < 2;
  let currentPage = 1;
  let renderId = 0;

  async function showPage(number) {
    const id = ++renderId;
    currentPage = Math.min(pdf.numPages, Math.max(1, number));
    pageNumber.value = currentPage;
    previous.disabled = currentPage === 1;
    next.disabled = currentPage === pdf.numPages;
    renderTask?.cancel();
    canvas.hidden = true;
    pageText.textContent = "";
    status.textContent = "Loading page " + currentPage + "…";

    try {
      const page = await pdf.getPage(currentPage);
      if (signal.aborted || id !== renderId) return;
      const width = Math.min(960, Math.max(640, body.clientWidth));
      const scale = width * Math.min(devicePixelRatio || 1, 2) / page.getViewport({ scale: 1 }).width;
      const viewport = page.getViewport({ scale });
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      renderTask = page.render({ canvas, viewport });
      await renderTask.promise;
      if (signal.aborted || id !== renderId) return;
      canvas.hidden = false;
      body.scrollTop = 0;
      status.textContent = "";

      // Expose the page's text to assistive technology when the PDF contains it.
      const text = await page.getTextContent().catch(() => null);
      if (text && !signal.aborted && id === renderId) {
        pageText.textContent = text.items.map(item => item.str ? item.str + (item.hasEOL ? "\n" : " ") : "").join("");
      }
    } catch {
      if (!signal.aborted && id === renderId) status.textContent = "This page could not be previewed. Use Download to open the PDF.";
    }
  }

  previous.addEventListener("click", () => showPage(currentPage - 1), { signal });
  next.addEventListener("click", () => showPage(currentPage + 1), { signal });
  pageNumber.addEventListener("change", () => showPage(Math.trunc(pageNumber.valueAsNumber) || currentPage), { signal });
  await showPage(1);
}
