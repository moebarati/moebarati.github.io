(() => {
  const cv = document.querySelector('.moe-cv');
  if (!cv) return;

  const desktopMenu = cv.querySelector('.cv-index');
  const mobileMenu = cv.querySelector('.mobile-index');
  const siteHeader = document.querySelector('.moe-header');
  const mobileSummary = mobileMenu.querySelector('summary');
  const currentSection = cv.querySelector('#current-section');
  const desktopLinks = [...desktopMenu.querySelectorAll('a')];
  const mobileLinks = [...mobileMenu.querySelectorAll('a')];
  const headings = desktopLinks.map(link => document.getElementById(link.hash.slice(1)));
  const experience = cv.querySelector('#moe-experience');
  const experienceDisclosures = [...experience.querySelectorAll('.cv-disclosure')];
  const controls = experience.querySelector('.cv-experience-controls');

  let activeIndex = -1;
  let menuHeight = 0;
  let pendingNavigation;
  let printState;

  function currentTarget() {
    let id = window.location.hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      return null;
    }
    const target = document.getElementById(id);
    return cv.contains(target) ? target : null;
  }

  function updateCurrentSection() {
    const menuBottom = siteHeader.offsetHeight + menuHeight;
    const line = menuBottom + 25;
    let next = 0;
    for (let index = 1; index < headings.length; index += 1) {
      if (headings[index].getBoundingClientRect().top > line) break;
      next = index;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) {
      // The page can run out of scroll before the linked section reaches the menu.
      const target = currentTarget();
      const section = target?.closest('.cv-section');
      const linkedIndex = headings.indexOf(section?.querySelector('h2'));
      next = linkedIndex >= next && target.getBoundingClientRect().top >= menuBottom
        ? linkedIndex
        : headings.length - 1;
    }
    if (next === activeIndex) return;

    if (activeIndex >= 0) {
      desktopLinks[activeIndex].removeAttribute('aria-current');
      mobileLinks[activeIndex].removeAttribute('aria-current');
    }
    desktopLinks[next].setAttribute('aria-current', 'location');
    mobileLinks[next].setAttribute('aria-current', 'location');
    currentSection.textContent = mobileLinks[next].textContent;
    activeIndex = next;
  }

  function updateMenuHeight() {
    menuHeight = desktopMenu.offsetHeight || mobileMenu.offsetHeight;
    cv.style.setProperty('--cv-nav-height', menuHeight + 'px');
    updateCurrentSection();
  }

  function revealFragment(focusTarget = false) {
    cancelAnimationFrame(pendingNavigation);
    const target = currentTarget();
    if (!target) return;
    const destination = target.matches('.cv-legacy-anchor') ? target.nextElementSibling : target;
    const previousFocus = document.activeElement;

    const disclosures = [];
    let disclosure = target.closest('.cv-disclosure');
    // The former educational-leadership anchor is on the entry wrapper.
    if (target.matches('.cv-entry')) disclosure = target.querySelector(':scope > .cv-disclosure');
    while (disclosure) {
      disclosures.push(disclosure);
      disclosure = disclosure.parentElement.closest('.cv-disclosure');
    }
    disclosures.reverse().forEach(detail => { detail.open = true; });

    // Let native disclosures and the sticky menus reflow before aligning the target.
    pendingNavigation = requestAnimationFrame(() => {
      updateMenuHeight();
      const focus = document.activeElement;
      if (focus !== previousFocus && focus !== destination && focus !== document.body) return;
      destination.scrollIntoView({ block: 'start' });
      if (focusTarget || focus === document.body) destination.focus({ preventScroll: true });
      updateCurrentSection();
    });
  }

  controls.hidden = false;
  controls.addEventListener('click', event => {
    const control = event.target.closest('[data-cv-expansion]');
    if (!control) return;
    experienceDisclosures.forEach(detail => { detail.open = control.dataset.cvExpansion === 'expand'; });
  });

  cv.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link || !link.hash) return;
    event.preventDefault();
    if (mobileMenu.contains(link)) mobileMenu.open = false;
    if (window.location.hash !== link.hash) history.pushState(null, '', link.hash);
    revealFragment(true);
  });

  document.addEventListener('pointerdown', event => {
    if (mobileMenu.open && !mobileMenu.contains(event.target)) mobileMenu.open = false;
  });
  mobileMenu.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !mobileMenu.open) return;
    mobileMenu.open = false;
    mobileSummary.focus();
  });

  window.addEventListener('beforeprint', () => {
    if (printState) return;
    printState = new Map([...cv.querySelectorAll('.cv-disclosure')].map(detail => [detail, detail.open]));
    printState.forEach((_, detail) => { detail.open = true; });
  });
  window.addEventListener('afterprint', () => {
    if (!printState) return;
    printState.forEach((wasOpen, detail) => { detail.open = wasOpen; });
    printState = undefined;
    updateMenuHeight();
  });

  const menuObserver = new ResizeObserver(updateMenuHeight);
  menuObserver.observe(desktopMenu);
  menuObserver.observe(mobileSummary);
  menuObserver.observe(siteHeader);
  const contentObserver = new ResizeObserver(updateCurrentSection);
  contentObserver.observe(cv.querySelector('.cv-content'));
  window.addEventListener('scroll', updateCurrentSection, { passive: true });
  window.addEventListener('hashchange', () => revealFragment());
  window.addEventListener('pageshow', event => {
    if (event.persisted) revealFragment();
  });
  updateMenuHeight();
  revealFragment();
})();
