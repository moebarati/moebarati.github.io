for (const carousel of document.querySelectorAll("[data-recommendation-carousel]")) {
  const controls = carousel.querySelector("[data-recommendation-controls]");
  if (controls) enhanceRecommendationCarousel(carousel, controls);
}

function enhanceRecommendationCarousel(carousel, controls) {
  const stage = carousel.querySelector("[data-recommendation-slides]");
  const frame = stage.parentElement;
  const slides = [...stage.querySelectorAll("[data-recommendation-slide]")];
  const positions = [...controls.querySelectorAll("[data-recommendation-position]")];
  const rotation = controls.querySelector("[data-recommendation-rotation]");
  const announcement = carousel.querySelector("[data-recommendation-announcement]");
  const canObserve = "IntersectionObserver" in window;
  const interval = 8000;

  let current = 0;
  let playing = true;
  let hovering = false;
  let inView = !canObserve;
  let timer;
  let gesture;
  let playingOnPress;

  function show(index, announce = false) {
    const previous = current;
    current = (index + slides.length) % slides.length;
    const changed = current !== previous;
    if (changed) stage.dataset.direction = index < previous ? "previous" : "next";
    slides.forEach((slide, position) => {
      const active = position === current;
      slide.toggleAttribute("data-current", active);
      slide.toggleAttribute("data-exiting", changed && position === previous);
      slide.setAttribute("aria-hidden", String(!active));
      slide.inert = !active;
      if (active) positions[position].setAttribute("aria-current", "true");
      else positions[position].removeAttribute("aria-current");
    });
    if (announce) {
      const quote = slides[current].querySelector("blockquote").textContent.trim();
      const author = slides[current].querySelector("figcaption strong").textContent.trim();
      announcement.textContent = `Recommendation ${current + 1} of ${slides.length}. ${quote} ${author}.`;
    }
  }

  function schedule() {
    window.clearTimeout(timer);
    if (!playing || hovering || !inView || document.hidden) return;
    timer = window.setTimeout(() => {
      show(current + 1);
      schedule();
    }, interval);
  }

  function setPlaying(value) {
    playing = value;
    rotation.toggleAttribute("data-paused", !playing);
    rotation.setAttribute("aria-label", `${playing ? "Pause" : "Resume"} automatic recommendation rotation`);
    schedule();
  }

  function select(index) {
    setPlaying(false);
    show(index, true);
  }

  carousel.setAttribute("aria-roledescription", "carousel");
  slides.forEach((slide, index) => {
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", `${index + 1} of ${slides.length}`);
  });
  show(0);
  slides.forEach(slide => { slide.hidden = false; });
  controls.hidden = false;
  setPlaying(playing);

  if (canObserve) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    }).observe(stage);
  }

  // Start hover pausing from pointer movement so scrolling into view under a
  // stationary pointer does not stop the first rotation.
  frame.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || hovering) return;
    hovering = true;
    schedule();
  });
  frame.addEventListener("pointerleave", event => {
    if (event.pointerType !== "mouse") return;
    hovering = false;
    schedule();
  });
  controls.addEventListener("focusin", () => setPlaying(false));
  frame.addEventListener("pointerdown", event => {
    if (!rotation.contains(event.target)) setPlaying(false);
  });
  document.addEventListener("visibilitychange", schedule);

  // Pointer focus can pause rotation before the click reaches the Pause button.
  rotation.addEventListener("pointerdown", () => { playingOnPress = playing; });
  rotation.addEventListener("pointercancel", () => { playingOnPress = undefined; });
  rotation.addEventListener("click", event => {
    const previous = event.detail ? playingOnPress ?? playing : playing;
    playingOnPress = undefined;
    if (!previous) hovering = false;
    setPlaying(!previous);
  });

  controls.addEventListener("click", event => {
    const step = event.target.closest("[data-recommendation-step]");
    const position = event.target.closest("[data-recommendation-position]");
    if (step) select(current + Number(step.dataset.recommendationStep));
    if (position) select(Number(position.dataset.recommendationPosition));
  });
  controls.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    select(current + (event.key === "ArrowLeft" ? -1 : 1));
  });

  stage.addEventListener("pointerdown", event => {
    if (event.pointerType === "mouse" || !event.isPrimary) return;
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener("pointerup", event => {
    if (gesture?.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    gesture = undefined;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) select(current + (dx < 0 ? 1 : -1));
  });
  stage.addEventListener("pointercancel", () => { gesture = undefined; });
}
