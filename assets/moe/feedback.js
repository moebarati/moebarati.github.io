const section = document.querySelector('[data-feedback]');

if (section) {
  const origin = new URL(section.dataset.feedback);
  const article = encodeURIComponent(section.dataset.article);
  const endpoint = new URL('/feedback/' + article, origin);
  const controls = [...section.querySelectorAll('[data-reaction]')];
  const commentList = section.querySelector('.moe-feedback-comments');
  const form = section.querySelector('form');
  const status = section.querySelector('[role=status]');
  const submit = form.querySelector('[type=submit]');
  const storeKey = 'moe-feedback-reaction:' + article;

  function read(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function save(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch {
      // Private browser storage can be unavailable.
    }
  }

  const visitor = read('moe-feedback-visitor') || crypto.randomUUID();
  let selection = read(storeKey);
  let submissionId = null;
  save('moe-feedback-visitor', visitor);

  async function load(suffix = '', body) {
    const response = await fetch(endpoint.href + suffix, body ? {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    } : undefined);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Please try again.');
    return data;
  }

  function render({ counts, comments }) {
    for (const button of controls) {
      const count = counts[button.dataset.reaction] ?? 0;
      const label = button.firstChild.textContent.trim();
      button.querySelector('span').textContent = count ? ' · ' + count : '';
      button.setAttribute('aria-pressed', String(selection === button.dataset.reaction));
      button.setAttribute('aria-label', label + ', ' + count + (count === 1 ? ' reaction' : ' reactions'));
    }

    commentList.replaceChildren();
    for (const comment of comments) {
      const row = document.createElement('article');
      const name = document.createElement('strong');
      const date = document.createElement('time');
      const body = document.createElement('p');
      const day = new Date(comment.created_at);
      name.textContent = comment.name;
      date.dateTime = day.toISOString();
      date.textContent = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long' }).format(day);
      body.textContent = comment.body;
      row.append(name, date, body);
      commentList.append(row);
    }
  }

  function toggleReactions(disabled) {
    for (const button of controls) button.disabled = disabled;
  }

  for (const button of controls) {
    button.addEventListener('click', async () => {
      toggleReactions(true);
      status.textContent = '';
      try {
        const kind = selection === button.dataset.reaction ? null : button.dataset.reaction;
        const data = await load('/reaction', { id: visitor, kind });
        selection = kind;
        save(storeKey, kind);
        render(data);
      } catch (error) {
        status.textContent = error.message;
      } finally {
        toggleReactions(false);
      }
    });
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    submit.disabled = true;
    status.textContent = '';
    const values = Object.fromEntries(new FormData(form));
    submissionId ??= crypto.randomUUID();
    try {
      await load('/comment', { ...values, id: submissionId });
      form.reset();
      submissionId = null;
      status.textContent = 'Your comment is awaiting review.';
    } catch (error) {
      status.textContent = error.message;
    } finally {
      submit.disabled = false;
    }
  });

  section.hidden = false;
  load().then(render).then(() => toggleReactions(false)).catch(() => {
    status.textContent = 'Reactions and comments are temporarily unavailable.';
  });
}
