(() => {
  const list = document.querySelector('[data-recommendation-layout]');
  if (!list || !('ResizeObserver' in window)) return;

  const entries = [...list.children];

  function arrange() {
    const width = list.clientWidth;
    if (!width) return;

    const styles = getComputedStyle(list);
    if (styles.getPropertyValue('--recommendation-columns').trim() !== '2') {
      delete list.dataset.staggered;
      list.style.removeProperty('block-size');
      return;
    }

    list.dataset.staggered = '';
    const gap = Number.parseFloat(styles.getPropertyValue('--recommendation-gap'));
    const columnOffset = (width + gap) / 2;
    const heights = entries.map(entry => entry.getBoundingClientRect().height);
    const nextTop = [0, 0];
    const previousWasArt = [false, false];

    entries.forEach((entry, index) => {
      let column = nextTop[0] <= nextTop[1] ? 0 : 1;
      const artwork = entry.matches('.moe-recommendation-mosaic');
      if (artwork && previousWasArt[column]) column = 1 - column;

      entry.style.setProperty('--entry-inline-start', `${column * columnOffset}px`);
      entry.style.setProperty('--entry-block-start', `${nextTop[column]}px`);
      nextTop[column] += heights[index] + gap;
      previousWasArt[column] = artwork;
    });

    list.style.blockSize = `${Math.max(...nextTop) - gap}px`;
  }

  let pendingFrame = 0;
  const observer = new ResizeObserver(() => {
    if (pendingFrame) return;
    pendingFrame = requestAnimationFrame(() => {
      pendingFrame = 0;
      arrange();
    });
  });

  arrange();
  observer.observe(list);
  entries.forEach(entry => observer.observe(entry));
})();
