# FactInfoLive growth log

## 2026-12-28 (morning run, first log entry)

### Numbers (Search Console)
- Last 28 days (28 Nov to 25 Dec): 193 impressions, 1 click.
- Last 3 months: home has the only page clicks (1 https, 1 http). 41 pages had impressions. No previous log to compare with.
- Largest query group is "factline" / "factline news" at positions 54-91 (not our brand; do not chase).
- Audit of 50 pages: no broken links or missing titles reported. Mobile layout shift (CLS) 0.18-0.61 and mobile performance 29-51 before today's fix.

### Changed (PR #35, live)
- Footer layout shift fixed (`min-h-screen` on main). Local mobile test: 0.34 to 0.00.
- Rewrote 4 unsourced template guides with linked sources: breaking-news checklist, AI citations, preprints, football stats. Data is in `server/services/seedRevisedGuides.ts`.
- Seed publish dates are now fixed (they moved on every restart before).
- Removed "reviewed by a person" bio text; "Last reviewed" label is now "Last updated".
- Shorter tool titles, fuller category descriptions, 3 new covers.
- IndexNow: 14 URLs submitted.
- No new article: the iPhone reverse image search article was already published today.

### Next
- Re-measure CLS/LCP on the live site (needs audit credits or PageSpeed by Ali). Then mobile LCP (about 5-9 s).
- AI Tools directory shows "Last Reviewed" dates: check whether they are true.
- Check other older sections for unsourced claims.
- Evening: backlink research and Gmail drafts.
- OpenSEO credits are nearly used up (21 after keyword check, less after scrapes). Search Console, URL inspection and IndexNow are free.

### Waiting for Ali
- Search Console "Request indexing" for the pages Google has not indexed.
- Decision: unpublish `why-verified-source-transparency-must-replace-algorithmic-feeds` (short opinion piece, no sources)?
