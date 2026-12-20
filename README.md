# Signal

A personal daily news reader with live articles on AI, quantum computing, robotics, space, and computing hardware. Anyone with the production URL can read the news. Saved articles and keywords live only in the current browser. The server does not receive bookmarks or keywords.

## Deployment

Vercel tracks the main branch of D4450/signal-daily-dev. Push to main to update production. Changes to the UI go in ui/, artwork in public/, and the RSS source list in lib/feeds.js. Do not edit dist/ directly.

## Development

Use Node.js 24. Run npm ci, npm test, then npm run build. Use the Vercel CLI with vercel dev for the local API and page. Keep all environment files out of Git.

## Refresh and storage

Vercel Cron requests /api/refresh every day at 03:30 UTC (09:00 IST). Hobby plans may run the job during the scheduled hour. The browser also checks after 09:00 IST, every 30 minutes while open, and when returning to a stale tab. GET requires Vercel's CRON_SECRET. Manual refresh uses POST with the X-Signal header set to refresh and reuses successful results for five minutes. The read-only /api/feed serves the latest articles.

The production project is connected to a private Vercel Blob store. BLOB_READ_WRITE_TOKEN and CRON_SECRET must stay in Vercel. Failed fetches retain the last good briefing. A dated snapshot is bundled as a fallback. Use a separate store to test writes in development.
