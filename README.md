# Signal

A personal daily news reader with live articles on AI, quantum computing, robotics, space, and computing hardware. Anyone with the production URL can read the news. Saved articles and keywords live only in the current browser. The server does not receive bookmarks or keywords.

## Deployment

Vercel tracks the main branch of D4450/signal-daily-dev. Push to main to update production. Changes to the UI go in ui/, artwork in public/, and the RSS source list in lib/feeds.js. Do not edit dist/ directly.

## Development

Use Node.js 24. Run npm ci, npm test, then npm run build. Use the Vercel CLI with vercel dev for the local API and page. Keep all environment files out of Git.

## Refresh and storage

Vercel Cron requests /api/refresh every day at 03:30 UTC (09:00 IST). Hobby plans may run the job during the scheduled hour. The browser also checks after 09:00 IST, every 30 minutes while open, and when returning to a stale tab. GET requires Vercel's CRON_SECRET. Manual refresh uses POST with the X-Signal header set to refresh and reuses successful results for five minutes. The read-only /api/feed serves the latest articles.

The production project is connected to a private Vercel Blob store. BLOB_READ_WRITE_TOKEN and CRON_SECRET must stay in Vercel. Failed fetches retain the last good briefing. A dated snapshot is bundled as a fallback. Use a separate store to test writes in development.

## News and new releases

The News tab reads publisher RSS feeds configured in lib/feeds.js. New releases (#releases) is built separately by lib/releases.js. It combines OpenRouter catalog listings, recent trending Hugging Face model cards, AI preprints featured by Hugging Face Daily Papers, quantum computing preprints from arXiv, and stable GitHub releases from selected AI, robotics and quantum projects. Listing dates indicate catalog availability. Papers link to their original arXiv abstract. Release cards link directly to the versioned notes.

The All view balances models, papers and tools. Type filters show recent items first, with keyword matches prioritized. Releases expire after 30 days. Check Sources for the status of each feed. On partial failure the cache retains previous results. The private Blob store contains only feed data. Visitor interests and saved items remain in browser storage.

## Phone and desktop controls

Swipe vertically in the story area or use the previous and next buttons. On desktop, the arrow keys and Page Up or Page Down also work. The list button switches to a scrollable index. Filter topics by scrolling horizontally. The Sources button is the database icon in the top bar on mobile. Use the share button to open the native share sheet or copy a direct publisher link. Reduced motion settings disable the entrance animations.
