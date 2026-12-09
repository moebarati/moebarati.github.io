(() => {
  const dialog = document.querySelector(".portfolio-image-dialog");
  if (!dialog || typeof dialog.showModal !== "function") return;

  const portfolio = dialog.closest(".moe-portfolio");
  const image = document.createElement("img");
  const caption = dialog.querySelector("figcaption");
  const fullImageLink = dialog.querySelector(".portfolio-full-image-link");
  let trigger;

  portfolio.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-portfolio-image]");
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    const preview = link.querySelector("img");
    image.alt = preview.alt;
    caption.textContent = link.closest("figure")?.querySelector("figcaption")?.textContent || preview.alt;
    image.src = link.href;
    fullImageLink.href = link.href;
    caption.before(image);
    trigger = link;
    dialog.showModal();
  });

  dialog.addEventListener("close", () => {
    image.remove();
    trigger?.focus({ preventScroll: true });
  });
})();
