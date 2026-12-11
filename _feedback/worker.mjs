import { moderationPage, moderationScript } from './moderation.mjs';

const articles = new Set([
  'is-your-ontology-ready-for-ai',
  'provenance-when-ai-relies-on-semantic-assets',
  'when-human-oversight-is-only-on-paper',
  'the-dying-ontology',
  'designing-semantic-governance-for-change',
]);
const visitorId = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const reactions = new Set(['like', 'insightful']);
const hour = 3_600_000;
const encoder = new TextEncoder();

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function json(value, status = 200) {
  return Response.json(value, { status, headers: { 'Cache-Control': 'no-store' } });
}

function assert(value, status, message) {
  if (!value) throw new RequestError(status, message);
}

function cors(response, origin) {
  const headers = new Headers(response.headers);
  if (origin) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Vary', 'Origin');
    headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    headers.set('Access-Control-Allow-Headers', 'Content-Type');
  }
  return new Response(response.body, { status: response.status, headers });
}

function query(env, sql, ...parameters) {
  return env.DB.prepare(sql).bind(...parameters);
}

async function body(request) {
  assert(request.headers.get('Content-Type')?.split(';')[0] === 'application/json', 415, 'Expected JSON.');
  const reader = request.body?.getReader();
  assert(reader, 400, 'Missing request body.');
  const decoder = new TextDecoder();
  let length = 0;
  let text = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > 12_000) {
      await reader.cancel();
      throw new RequestError(413, 'This submission is too large.');
    }
    text += decoder.decode(value, { stream: true });
  }
  try {
    const result = JSON.parse(text + decoder.decode());
    assert(result && typeof result === 'object' && !Array.isArray(result), 400, 'Invalid request.');
    return result;
  } catch {
    throw new RequestError(400, 'Invalid request.');
  }
}

async function limited(env, request, action, maximum, now) {
  const window = Math.floor(now / hour);
  const ip = request.headers.get('CF-Connecting-IP') ?? 'local';
  const key = await crypto.subtle.importKey('raw', encoder.encode(env.RATE_KEY), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(`${window}:${ip}`));
  const token = Array.from(new Uint8Array(signature), b => b.toString(16).padStart(2, '0')).join('');
  const row = await query(env, `
    INSERT INTO rate_limits (key, hits, expires_at) VALUES (?1, 1, ?2)
    ON CONFLICT (key) DO UPDATE SET hits = hits + 1 WHERE hits < ?3
    RETURNING hits
  `, `${action}:${window}:${token}`, (window + 1) * hour, maximum).first();
  assert(row, 429, 'Too many submissions. Try again later.');
}

async function publicState(env, article) {
  const [counts, comments] = await env.DB.batch([
    query(env, 'SELECT kind, COUNT(*) AS count FROM reactions WHERE article = ? GROUP BY kind', article),
    query(env, `
      SELECT name, body, created_at FROM comments WHERE article = ? AND status = 'approved'
      ORDER BY created_at DESC, id DESC LIMIT 100
    `, article)
  ]);
  return { counts: Object.fromEntries(counts.results.map(row => [row.kind, row.count])), comments: comments.results };
}

async function gmailAccessToken(env) {
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({
      client_id: env.GMAIL_CLIENT_ID,
      client_secret: env.GMAIL_CLIENT_SECRET,
      refresh_token: env.GMAIL_REFRESH_TOKEN,
      grant_type: 'refresh_token'
    }),
    redirect: 'manual',
    signal: AbortSignal.timeout(10_000)
  });
  if (!response.ok) {
    await response.body?.cancel().catch(() => {});
    throw new Error(`Gmail access token refresh failed (HTTP ${response.status}).`);
  }
  const result = await response.json().catch(() => null);
  if (typeof result?.access_token !== 'string' || !result.access_token) {
    throw new Error('Gmail access token response did not contain a token.');
  }
  return result.access_token;
}

function gmailSender(env) {
  let token;
  return async (subject, text) => {
    const address = env.EMAIL_TO?.trim() ?? '';
    if (!/^[a-z0-9._+-]+@[a-z0-9.-]+$/i.test(address) ||
        !env.GMAIL_CLIENT_ID || !env.GMAIL_CLIENT_SECRET || !env.GMAIL_REFRESH_TOKEN) {
      throw new Error('Gmail notifications are not configured.');
    }

    const bytes = encoder.encode(text.replace(/\r?\n/g, '\r\n'));
    const body = btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(''));
    const message = [
      `From: ${address}`,
      `To: ${address}`,
      `Subject: ${subject}`,
      `Date: ${new Date().toUTCString()}`,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=UTF-8',
      'Content-Transfer-Encoding: base64',
      '',
      ...(body.match(/.{1,76}/g) ?? []),
      ''
    ].join('\r\n');
    const raw = btoa(message).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

    token ??= gmailAccessToken(env);
    const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
      method: 'POST',
      headers: { Authorization: `Bearer ${await token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ raw }),
      redirect: 'manual',
      signal: AbortSignal.timeout(10_000)
    });
    await response.body?.cancel().catch(() => {});
    if (!response.ok) throw new Error(`Gmail notification send failed (HTTP ${response.status}).`);
  };
}

function postUrl(env, article) {
  const path = articles.has(article) ? `/working-knowledge/${article}/` : '/means-and-ends/';
  return `${env.SITE_ORIGIN}${path}`;
}

async function notifyComment(env, sendEmail, id, moderationUrl, now) {
  const row = await query(env, `
    UPDATE comments SET email_claimed_at = ?1
    WHERE id = ?2 AND status = 'pending' AND email_sent_at IS NULL
      AND (email_claimed_at IS NULL OR email_claimed_at < ?3)
    RETURNING article
  `, now, id, now - 15 * 60_000).first();
  if (!row) return;
  try {
    await sendEmail('Means & Ends comment awaiting review', `Article: ${postUrl(env, row.article)}\nReview comments: ${moderationUrl}`);
    await query(env, 'UPDATE comments SET email_sent_at = ? WHERE id = ?', Date.now(), id).run();
  } catch (error) {
    await query(env, 'UPDATE comments SET email_claimed_at = NULL WHERE id = ? AND email_sent_at IS NULL', id).run();
    throw error;
  }
}

async function digest(env, sendEmail, now) {
  const state = await query(env, `
    UPDATE reaction_digest SET claimed_at = ?1 WHERE id = 1
      AND (claimed_at IS NULL OR claimed_at < ?2) RETURNING sent_through
  `, now, now - 15 * 60_000).first();
  if (!state) return;
  try {
    const { results } = await query(env, `
      SELECT article, kind, COUNT(*) AS count FROM reactions
      WHERE created_at > ? AND created_at <= ? GROUP BY article, kind ORDER BY article, kind
    `, state.sent_through, now).all();
    if (results.length) {
      const counts = results.map(row => `${row.count} ${row.kind} · ${postUrl(env, row.article)}`);
      await sendEmail('Means & Ends reaction digest', counts.join('\n'));
    }
    await query(env, 'UPDATE reaction_digest SET sent_through = ?, claimed_at = NULL WHERE id = 1', now).run();
  } catch (error) {
    await query(env, 'UPDATE reaction_digest SET claimed_at = NULL WHERE id = 1').run();
    throw error;
  }
}

async function authorise(request, env) {
  const value = request.headers.get('Authorization') ?? '';
  assert(value.startsWith('Bearer ') && value.length <= 160 && env.MODERATION_KEY, 401, 'Sign in to moderate.');
  const hash = input => crypto.subtle.digest('SHA-256', encoder.encode(input));
  const [expected, actual] = await Promise.all([hash(env.MODERATION_KEY), hash(value.slice(7))]);
  const match = typeof crypto.subtle.timingSafeEqual === 'function'
    ? crypto.subtle.timingSafeEqual(expected, actual)
    : new Uint8Array(expected).reduce((diff, byte, i) => diff | (byte ^ new Uint8Array(actual)[i]), 0) === 0;
  assert(match, 401, 'Sign in to moderate.');
}

async function moderation(request, env, path) {
  await authorise(request, env);
  if (request.method === 'GET' && path === '/admin/comments') {
    const { results } = await query(env, `
      SELECT id, article, name, body FROM comments WHERE status = 'pending' ORDER BY created_at, id LIMIT 100
    `).all();
    return json({ comments: results });
  }
  const id = path.split('/').at(-1);
  assert(request.method === 'POST' && path === `/admin/comments/${id}` && visitorId.test(id), 404, 'Not found.');
  const { decision } = await body(request);
  assert(decision === 'approved' || decision === 'rejected', 400, 'Choose approve or reject.');
  const row = await query(env, "UPDATE comments SET status = ? WHERE id = ? AND status = 'pending' RETURNING id", decision, id).first();
  assert(row, 409, 'This comment has already been reviewed.');
  return json({ success: true });
}

async function feedback(request, env, ctx, url) {
  const match = /^\/feedback\/([^/]+)(?:\/(reaction|comment))?$/.exec(url.pathname);
  assert(match && articles.has(match[1]), 404, 'Article not found.');
  const [, article, action] = match;
  if (request.method === 'GET' && !action) return json(await publicState(env, article));
  assert(request.method === 'POST' && action, 405, 'Method not allowed.');
  const values = await body(request);
  assert(visitorId.test(values.id), 400, 'Invalid submission ID.');
  const now = Date.now();
  if (action === 'reaction') {
    assert(values.kind === null || reactions.has(values.kind), 400, 'Unknown reaction.');
    await limited(env, request, action, 30, now);
    if (values.kind === null) {
      await query(env, 'DELETE FROM reactions WHERE article = ? AND visitor = ?', article, values.id).run();
    } else {
      await query(env, `
        INSERT INTO reactions (article, visitor, kind, created_at) VALUES (?, ?, ?, ?)
        ON CONFLICT (article, visitor) DO UPDATE SET kind = excluded.kind
      `, article, values.id, values.kind, now).run();
    }
    return json(await publicState(env, article));
  }

  const name = typeof values.name === 'string' ? values.name.trim() : '';
  const comment = typeof values.comment === 'string' ? values.comment.trim() : '';
  assert(name.length >= 1 && name.length <= 60 && comment.length >= 3 && comment.length <= 2000, 400, 'Enter a display name and a comment of 3 to 2,000 characters.');
  assert(!values.website, 400, 'Could not submit this comment.');
  const duplicate = await query(env, 'SELECT id FROM comments WHERE id = ?', values.id).first();
  if (duplicate) return json({ success: true }, 202);
  await limited(env, request, action, 4, now);
  const row = await query(env, `
    INSERT INTO comments (id, article, name, body, created_at)
    SELECT ?1, ?2, ?3, ?4, ?5 WHERE
      (SELECT COUNT(*) FROM comments WHERE created_at > ?6) < 50
    ON CONFLICT (id) DO NOTHING RETURNING id
  `, values.id, article, name, comment, now, now - hour).first();
  if (!row) {
    const raced = await query(env, 'SELECT id FROM comments WHERE id = ?', values.id).first();
    assert(raced, 429, 'The comment queue is busy. Try again later.');
  } else {
    ctx.waitUntil(notifyComment(env, gmailSender(env), row.id, new URL('/moderation', url).href, now));
  }
  return json({ success: true }, 202);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    const publicRoute = url.pathname.startsWith('/feedback/');
    try {
      if (publicRoute) {
        assert(origin === env.SITE_ORIGIN || (!origin && request.method === 'GET'), 403, 'This request must originate on the article page.');
        const response = request.method === 'OPTIONS' ? new Response(null, { status: 204 }) : await feedback(request, env, ctx, url);
        return cors(response, origin);
      }
      if (url.pathname.startsWith('/admin/')) {
        assert(!origin || origin === url.origin, 403, 'Invalid request origin.');
        return await moderation(request, env, url.pathname);
      }
      if (request.method === 'GET' && ['/moderation', '/moderation.js'].includes(url.pathname)) {
        const page = url.pathname === '/moderation';
        return new Response(page ? moderationPage : moderationScript, { headers: {
          'Content-Type': page ? 'text/html; charset=utf-8' : 'text/javascript; charset=utf-8',
          'Cache-Control': 'no-store',
          'Content-Security-Policy': "default-src 'self'; frame-ancestors 'none'; base-uri 'none'",
          'X-Content-Type-Options': 'nosniff',
          'Referrer-Policy': 'no-referrer',
        } });
      }
      return json({ error: 'Not found.' }, 404);
    } catch (error) {
      if (!(error instanceof RequestError)) console.error(error);
      const response = json({ error: error instanceof RequestError ? error.message : 'Could not complete the request.' }, error.status ?? 500);
      return publicRoute && origin === env.SITE_ORIGIN ? cors(response, origin) : response;
    }
  },
  async scheduled(controller, env) {
    const now = controller.scheduledTime;
    const { results } = await query(env, `
      SELECT id FROM comments WHERE status = 'pending' AND email_sent_at IS NULL
      ORDER BY created_at LIMIT 20
    `).all();
    const sendEmail = gmailSender(env);
    const jobs = results.map(row => notifyComment(env, sendEmail, row.id, env.MODERATION_URL, now));
    const localHour = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Brussels', hour: '2-digit', hourCycle: 'h23' }).format(now);
    if (localHour === '08') jobs.push(digest(env, sendEmail, now));
    jobs.push(query(env, 'DELETE FROM rate_limits WHERE expires_at < ?', now).run());
    const outcomes = await Promise.allSettled(jobs);
    const failed = outcomes.filter(outcome => outcome.status === 'rejected');
    if (failed.length) throw new AggregateError(failed.map(outcome => outcome.reason), 'Feedback tasks failed.');
  }
};
