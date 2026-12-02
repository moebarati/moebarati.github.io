CREATE TABLE IF NOT EXISTS comments (
  id TEXT PRIMARY KEY,
  article TEXT NOT NULL,
  name TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  email_sent_at INTEGER,
  email_claimed_at INTEGER
);
CREATE INDEX IF NOT EXISTS comments_article_status ON comments (article, status, created_at);
CREATE INDEX IF NOT EXISTS comments_moderation ON comments (status, created_at);

CREATE TABLE IF NOT EXISTS reactions (
  article TEXT NOT NULL,
  visitor TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('like', 'insightful')),
  created_at INTEGER NOT NULL,
  PRIMARY KEY (article, visitor)
);
CREATE INDEX IF NOT EXISTS reactions_created ON reactions (created_at);

CREATE TABLE IF NOT EXISTS rate_limits (
  key TEXT PRIMARY KEY,
  hits INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS reaction_digest (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  sent_through INTEGER NOT NULL,
  claimed_at INTEGER
);
INSERT OR IGNORE INTO reaction_digest (id, sent_through) VALUES (1, 0);
