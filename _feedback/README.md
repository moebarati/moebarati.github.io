# Means & Ends feedback

The public article pages load reactions and comments when `feedback_origin` in
the site configuration is set to the deployed Worker's HTTPS origin.
The Worker and database keep their existing `working-knowledge-feedback` names.

## Set up the Worker

1. Create a Cloudflare D1 database. Copy `wrangler.example.toml` to
   `wrangler.toml` and set the database ID and moderation URL.
2. Apply `schema.sql` with
   `npx wrangler d1 execute working-knowledge-feedback --remote --file=schema.sql`.
3. Use a dedicated Google Cloud project to enable the Gmail API and create an
   OAuth client. For one owner, [Google Auth Platform Personal mode](https://support.google.com/cloud/answer/15544987#quick_setup)
   limits authorization to the app creator's Gmail account. Create a Desktop
   app client and authorize it with offline access and the
   `https://www.googleapis.com/auth/gmail.send` scope to obtain a refresh token.
   [Google's Desktop app OAuth guide](https://developers.google.com/identity/protocols/oauth2/native-app)
   describes the consent and token steps.
4. Set `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, `GMAIL_REFRESH_TOKEN`, and
   `EMAIL_TO` as Worker secrets. Use the same Gmail address that authorized the
   OAuth client for `EMAIL_TO`, which is both the sender and recipient. Also set
   `RATE_KEY` and `MODERATION_KEY` as separate random Worker secrets. Keep
   credentials and the email address out of the repository.
5. Deploy with `npx wrangler deploy`. Once the backend serves the expected
   response, set `feedback_origin` in the GitHub Pages site's `_config.yml`
   and verify the form on an article.

New comments appear in the Worker's `/moderation` page and become public after
approval. The Worker emails the owner when a new item is queued. It retries
undelivered alerts hourly while comments await review and sends a reaction
digest at 08:00 Europe/Brussels on days with new reactions.

When publishing a new article, add its slug to the Worker’s article list so
the feedback endpoint can serve it.
