# Signal

A personal daily news reader with live articles on AI, quantum computing, AI chips, data centers, AI research, AI engineering, robotics, space and computing hardware. Anyone with the production URL can read the news. Saved articles and keywords live only in the current browser. The server does not receive bookmarks or keywords.

## Deployment

Vercel tracks the main branch of D4450/signal-daily-dev. Push to main to update production. Changes to the UI go in ui/, artwork in public/, and the RSS source list in lib/feeds.js. Do not edit dist/ directly.

## Development

Use Node.js 24. Run npm ci, npm test, then npm run build. Use the Vercel CLI with vercel dev for the local API and page. Keep all environment files out of Git.

## Refresh and storage

Vercel Cron requests /api/refresh every day at 03:30 UTC (09:00 IST). Hobby plans may run the job during the scheduled hour. The browser also checks after 09:00 IST, every 30 minutes while open, and when returning to a stale tab. GET requires Vercel's CRON_SECRET. Manual refresh uses POST with the X-Signal header set to refresh and reuses successful results for five minutes. The read-only /api/feed serves the latest articles.

The production project is connected to a private Vercel Blob store. BLOB_READ_WRITE_TOKEN and CRON_SECRET must stay in Vercel. Failed fetches retain the last good briefing. A dated snapshot is bundled as a fallback. Use a separate store to test writes in development.

## News and new releases

News uses publisher feeds configured in lib/feeds.js. The server orders stories using recency, subject expertise, independent reporting, and first-party announcements in lib/order.js. These are editorial heuristics. They do not establish factual accuracy. The client boosts matching keywords and spaces out similar sources and topics.

New releases (#releases) is built separately by lib/releases.js. It combines OpenRouter listings, trending Hugging Face model cards, preprints featured by Hugging Face Daily Papers, arXiv submissions in four technical fields and stable GitHub releases. Listing dates indicate catalog availability. Preprints use original submission dates. The All view balances models, papers and tools.

The date menu filters by publication date in Asia/Kolkata. Today starts at midnight, This week starts Monday and This month starts on the first. Filters apply to News, New releases and Saved. Check Sources to see individual feed health. Feed history accumulates as publishers are checked, with up to 31 days retained. It is not a comprehensive historical archive.

## Reading

Select a headline or picture for the Signal reader. The feed API omits the text blocks. The reader requests /api/read by story ID. The server uses syndicated text or a permitted public article container from a fixed list of publisher origins. When only excerpts, abstracts or release notes are available, the reader identifies them. The original page is linked separately. Direct links depend on the item remaining in the current feed. Bookmarks keep the local summary after it expires.

The scroll view is the default. The swipe view supports vertical swipes, previous and next buttons, arrow keys and Page Up or Page Down. Scroll the topic strip horizontally. Use the D button to change interests. Use Aa to adjust text size. Reduced motion settings disable animations.

The server stores the rolling briefing in a compressed private Blob. It reads the previous JSON format as a fallback until the first successful refresh.
