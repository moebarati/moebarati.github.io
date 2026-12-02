# Working Knowledge feedback

The public article pages load reactions and comments when `feedback_origin` in
the site configuration is set to the deployed Worker's HTTPS origin.

## Set up the Worker

1. Create a Cloudflare D1 database. Copy `wrangler.example.toml` to
   `wrangler.toml` and set the database ID and moderation URL.
2. Apply `schema.sql` with
   `npx wrangler d1 execute working-knowledge-feedback --remote --file=schema.sql`.
3. Set up a sending domain in Cloudflare Email Service and verify the owner's
   notification address. Set `EMAIL_FROM`, `EMAIL_TO`, `RATE_KEY`, and
   `MODERATION_KEY` with `wrangler secret put`. Use independent random secrets
   for the two keys. Keep real credentials and addresses out of the repository.
4. Deploy with `npx wrangler deploy`. Once the backend serves the expected
   response, set `feedback_origin` in the GitHub Pages site's `_config.yml`
   and verify the form on an article.

New comments appear in the Worker's `/moderation` page and become public after
approval. The Worker emails the owner when a new item is queued. It retries
undelivered alerts hourly while comments await review and sends a reaction
digest at 08:00 Europe/Brussels on days with new reactions.

When publishing a new article, add its slug to the Worker’s article list so
the feedback endpoint can serve it.
