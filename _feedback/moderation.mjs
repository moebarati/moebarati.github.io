export const moderationPage = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Working Knowledge moderation</title>
<h1>Working Knowledge moderation</h1>
<form id="unlock">
  <label>Moderation key <input name="key" type="password" required></label>
  <button>View comments</button>
</form>
<p id="status" role="status"></p>
<section id="comments" aria-label="Comments to review"></section>
<script type="module" src="/moderation.js"></script>
</html>`;

export const moderationScript = `
const form = document.querySelector('#unlock');
const status = document.querySelector('#status');
const comments = document.querySelector('#comments');
let key = '';

async function request(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' }
  });
  if (!response.ok) throw new Error(response.status === 401 ? 'Check your moderation key.' : 'Could not update comments. Try again.');
  return response.json();
}

async function refresh() {
  const data = await request('/admin/comments');
  comments.replaceChildren();
  status.textContent = data.comments.length ? '' : 'No comments waiting for review.';
  for (const comment of data.comments) {
    const article = document.createElement('article');
    const heading = document.createElement('h2');
    const text = document.createElement('p');
    heading.textContent = comment.name + ' on ' + comment.article.replaceAll('-', ' ');
    text.textContent = comment.body;
    text.style.whiteSpace = 'pre-wrap';
    article.append(heading, text);
    for (const [label, decision] of [['Approve', 'approved'], ['Reject', 'rejected']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click', async () => {
        for (const control of article.querySelectorAll('button')) control.disabled = true;
        try {
          await request('/admin/comments/' + comment.id, { method: 'POST', body: JSON.stringify({ decision }) });
          await refresh();
        } catch (error) {
          status.textContent = error.message;
          for (const control of article.querySelectorAll('button')) control.disabled = false;
        }
      });
      article.append(button);
    }
    comments.append(article);
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  key = new FormData(form).get('key');
  form.reset();
  comments.replaceChildren();
  try {
    await refresh();
  } catch (error) {
    status.textContent = error.message;
  }
});
`;
