"use strict";

const carousel = document.querySelector("[data-works-carousel]");

if (carousel) {
  const panels = carousel.querySelector("[data-works-panels]");
  const slides = Array.from(panels.querySelectorAll("[data-works-section]"));

  if (slides.length > 1) {
    const categoryLinks = carousel.querySelectorAll("[data-works-target]");
    const controls = carousel.querySelector("[data-works-controls]");
    const position = controls.querySelector("[data-works-position]");
    let selectedIndex = 0;
    let touchStart = null;

    function showSlide(index) {
      selectedIndex = (index + slides.length) % slides.length;
      const selected = slides[selectedIndex];

      for (const slide of slides) slide.hidden = slide !== selected;
      for (const link of categoryLinks) {
        if (link.dataset.worksTarget === selected.dataset.worksSection) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      }

      position.textContent = (selectedIndex + 1) + " of " + slides.length;
    }

    function selectLinkedSlide(hash) {
      const index = slides.findIndex(slide => "#" + slide.id === hash);
      if (index >= 0) showSlide(index);
    }

    carousel.setAttribute("role", "region");
    carousel.setAttribute("aria-roledescription", "carousel");
    carousel.setAttribute("aria-label", "Browse selected works");
    controls.hidden = false;
    showSlide(0);
    selectLinkedSlide(window.location.hash);

    controls.querySelector("[data-works-previous]").addEventListener("click", () => showSlide(selectedIndex - 1));
    controls.querySelector("[data-works-next]").addEventListener("click", () => showSlide(selectedIndex + 1));

    for (const link of categoryLinks) {
      link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        selectLinkedSlide(link.hash);
      });
    }

    window.addEventListener("hashchange", () => selectLinkedSlide(window.location.hash));

    panels.addEventListener("pointerdown", event => {
      if (event.pointerType !== "touch" || !event.isPrimary || event.target.closest("a, button")) return;
      touchStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    });

    panels.addEventListener("pointerup", event => {
      if (touchStart?.id !== event.pointerId) return;
      const horizontal = event.clientX - touchStart.x;
      const vertical = event.clientY - touchStart.y;
      touchStart = null;

      if (Math.abs(horizontal) >= 48 && Math.abs(horizontal) > Math.abs(vertical)) {
        showSlide(selectedIndex + (horizontal < 0 ? 1 : -1));
      }
    });

    panels.addEventListener("pointercancel", () => { touchStart = null; });
  }
}
