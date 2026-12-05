(() => {
  const cv = document.querySelector('.moe-cv');
  if (!cv) return;

  const desktopMenu = cv.querySelector('.cv-index');
  const mobileMenu = cv.querySelector('.mobile-index');
  const mobileSummary = mobileMenu.querySelector('summary');
  const currentSection = cv.querySelector('#current-section');
  const desktopLinks = [...desktopMenu.querySelectorAll('a')];
  const mobileLinks = [...mobileMenu.querySelectorAll('a')];
  const headings = desktopLinks.map(link => document.getElementById(link.hash.slice(1)));

  let activeIndex = -1;
  let menuHeight = 0;

  function updateCurrentSection() {
    const line = menuHeight + 25;
    let next = 0;
    for (let index = 1; index < headings.length; index += 1) {
      if (headings[index].getBoundingClientRect().top > line) break;
      next = index;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) {
      next = headings.length - 1;
    }
    if (next === activeIndex) return;

    if (activeIndex >= 0) {
      desktopLinks[activeIndex].removeAttribute('aria-current');
      mobileLinks[activeIndex].removeAttribute('aria-current');
    }
    desktopLinks[next].setAttribute('aria-current', 'location');
    mobileLinks[next].setAttribute('aria-current', 'location');
    currentSection.textContent = desktopLinks[next].textContent;
    activeIndex = next;
  }

  function updateMenuHeight() {
    menuHeight = desktopMenu.offsetHeight || mobileMenu.offsetHeight;
    cv.style.setProperty('--cv-nav-height', menuHeight + 'px');
    updateCurrentSection();
  }

  mobileMenu.querySelector('nav').addEventListener('click', event => {
    if (event.target.closest('a')) mobileMenu.open = false;
  });
  mobileMenu.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !mobileMenu.open) return;
    mobileMenu.open = false;
    mobileSummary.focus();
  });

  const observer = new ResizeObserver(updateMenuHeight);
  observer.observe(desktopMenu);
  observer.observe(mobileSummary);
  window.addEventListener('scroll', updateCurrentSection, { passive: true });
  updateMenuHeight();
})();
