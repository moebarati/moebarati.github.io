const controls = document.querySelector('[data-photo-reactions]');

if (controls) {
  const buttons = [...controls.querySelectorAll('[data-photo-reaction]')];
  const notice = controls.querySelector('[role="status"]');
  const labels = { heart: 'Heart', 'thumbs-up': 'Thumbs up' };
  const visitorKey = 'moe-photography-visitor';
  let visitor = crypto.randomUUID();
  try {
    visitor = localStorage.getItem(visitorKey) || visitor;
    localStorage.setItem(visitorKey, visitor);
  } catch {
    // Keep reactions usable when the browser blocks persistent storage.
  }

  let photo;

  function render(disabled) {
    for (const button of buttons) {
      const kind = button.dataset.photoReaction;
      const count = photo.state ? photo.state.counts[kind] ?? 0 : null;
      button.disabled = disabled;
      button.setAttribute('aria-pressed', String(photo.state?.selected.includes(kind) ?? false));
      button.setAttribute('aria-label', count === null ? labels[kind] : `${labels[kind]}, ${count} ${count === 1 ? 'reaction' : 'reactions'}`);
      button.querySelector('[data-reaction-count]').textContent = count ?? '–';
    }
  }

  async function request(current, change) {
    const endpoint = new URL(`/photo-reactions/${current.id}`, controls.dataset.photoReactions);
    const options = { signal: current.signal };
    if (change) {
      options.method = 'POST';
      options.headers = { 'Content-Type': 'application/json' };
      options.body = JSON.stringify({ id: visitor, ...change });
    } else {
      endpoint.searchParams.set('visitor', visitor);
    }
    const result = await fetch(endpoint, options);
    if (!result.ok) throw new Error('Photo reactions are temporarily unavailable.');
    const data = await result.json();
    if (!data.counts || !Array.isArray(data.selected)) throw new Error('Invalid reaction response.');
    return data;
  }

  controls.addEventListener('photo-preview', async ({ detail }) => {
    const current = { ...detail, state: null };
    photo = current;
    notice.textContent = '';
    controls.hidden = false;
    render(true);
    try {
      const state = await request(current);
      if (current.signal.aborted || photo !== current) return;
      current.state = state;
      render(false);
    } catch {
      if (!current.signal.aborted && photo === current) notice.textContent = 'Photo reactions are temporarily unavailable.';
    }
  });

  controls.addEventListener('click', async event => {
    const button = event.target.closest('[data-photo-reaction]');
    if (!button || button.disabled || !photo?.state) return;
    const current = photo;
    const kind = button.dataset.photoReaction;
    const active = !current.state.selected.includes(kind);
    notice.textContent = '';
    render(true);
    try {
      const state = await request(current, { kind, active });
      if (!current.signal.aborted && photo === current) current.state = state;
    } catch {
      if (!current.signal.aborted && photo === current) notice.textContent = 'Could not save your reaction. Try again.';
    } finally {
      if (!current.signal.aborted && photo === current) render(false);
    }
  });
}
