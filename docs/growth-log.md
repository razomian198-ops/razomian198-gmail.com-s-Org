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

## 2026-12-28 (evening run)

### Numbers
- Search Console: same data window as the morning (to 25 Dec): 193 impressions, 1 click in 28 days.
- Audit, 50 pages: no broken links. 8 small notes (long titles, one short description).
- Lighthouse mobile, only 3 pages finished before credits ran out: /ai-tools perf 64, LCP 7.0 s, CLS 0.12; brain-myth article 70, 4.2 s, 0.04; /business-economy 56, 6.0 s, 0.14. SEO score 100 on all three.
- Index check: home, /ai-tools, domain lookup, text compare, image metadata, reverse image tools, brain-myth and iPhone articles are all indexed.
- OpenSEO credits: 0 (free credits do not refill). Search Console, URL inspection and IndexNow still work.

### Changed (PR #37, live)
- AI Tools directory: removed three sample reviews under made-up names, star ratings, review dates and "audited / verified" wording; neutral listing text.
- First-time admin setup is refused in production without SETUP_TOKEN (it was open to any visitor if no admin existed).
- Domain lookup handles subdomains and international names; text compare is lighter.
- Home and AI Tools titles shortened; index.html schema no longer points to factinfolive.org or claims news reporting.
- IndexNow: 5 URLs. 2 Gmail drafts (Carroll Community College, Rutgers library guides).

### Next
- Mobile LCP: most unused JavaScript is AdSense and Analytics; keep AdSense in the head during review. Look at font loading and the main bundle.
- Low-contrast grey text and small footer links (accessibility).
- "Fact Checks & Audits" label and other old "audit" wording elsewhere.
- More outreach only after Ali has sent or rejected these two drafts.

### Waiting for Ali
- Send (or delete) the two Gmail drafts.
- Open factinfolive.com/admin and confirm no unknown admin account exists.
- Optional: "Request indexing" for / and /ai-tools.

## 2026-12-28 (internal links, asked by Ali)
- Related guides and tools under every article are now real links, hand-picked in `src/data/relatedLinks.ts` (also in the crawler HTML). Add an entry there for each new article.
- Fixed: opening a related article did not change the address bar.
- Every article has an inbound related link except the unsourced opinion piece (decision still waiting).

## 2026-12-29 (morning run)

### Numbers (Search Console)
- Last 28 days (29 Nov to 26 Dec): 214 impressions, 1 click (previous window to 25 Dec: 193 and 1).
- Position 4-30 with impressions: "live esports data" 13.5 (/esports), "ai tool rankings" 21 (/ai-tools), "mfa required" 4.5 (MFA guide).
- 8 URLs inspected (home, tools, guides, summaries, latest news, brain, ICANN, MFA): all "Submitted and indexed".

### Health
- Audit (50 of 88 URLs, page limit): only 5 slightly long article titles.
- Local production build: all 84 sitemap URLs return 200, no duplicate titles, all 9 tool pages load without JavaScript errors.
- Live pages could not be fetched directly: the fetch permission prompt was not answered. Audit, URL inspection and Render deploy status were used instead.

### Changed
- Removed claims the site cannot back up ("Verified", "Peer-reviewed", "satellite telemetry", "editorial fellows and researchers") from category pages, section pages, About page, summaries and feed.
- MFA guide: new section answering what an "MFA required" message means (Microsoft Support sources).
- No new article: an existing page had a clearer need, and there is no keyword volume data (0 OpenSEO credits).

### Next
- Evening: check backlink drafts, tool improvements.
- /esports and some section pages can be empty of stories but are in the sitemap: consider noindex for empty sections (AdSense "low value" risk).
- Policy page still says "secondary corroboration is pending" and lists preferred sources: check against what the code does.

### Waiting for Ali
- Send or delete the two Gmail drafts.
- Confirm no unknown admin account at /admin.
- Unpublish the unsourced opinion piece? (yes/no)

## 2026-12-29 (evening run)

### Numbers
- Search Console: same window as the morning (29 Nov to 26 Dec): 214 impressions, 1 click.
- 10 URLs inspected: all "Submitted and indexed". /about-editorial-policy and /fact-checks were last crawled in mid November.
- Audit (50 of 88 URLs): no broken links; 5 slightly long titles. Lighthouse could not run (0 OpenSEO credits).

### Changed (PR #41, live, verified by audit)
- About, Privacy, Terms, Contact, AI Tools and section pages now send their own text or article list in the first HTML (before: heading plus the same 12 links). Privacy 390 to 1036 words, Terms 391 to 712, About 389 to 659.
- Privacy: added Google advertising cookie disclosures and opt-out links (AdSense help answer 1348695). Consent banner and policy page no longer claim things the code does not do.
- EXIF viewer no longer says "no metadata" for HEIC and other files it cannot read.
- IndexNow: 19 URLs.
- No new tool: search data shows no demand that justifies one yet.
- No new outreach: the two earlier drafts are still unsent.

### Next
- Sports and news sections with no stories: consider noindex (check live content first).
- Five long article titles. Mobile LCP.

### Waiting for Ali
- Send or delete the two Gmail drafts (Rutgers, Carroll).
- "Request indexing" for /about-editorial-policy, /privacy, /fact-checks.
- Should the About page name the person who runs the site? (yes/no, and the name to show)
- An old Render service (https-github.com-razomian198-ops-factinfolive) still exists with 8 Dec code: suspend it if it is not needed.
- When AdSense approves: turn on Google's consent message under Privacy & messaging for EEA/UK visitors.
- Confirm no unknown admin account at /admin. Unpublish the unsourced opinion piece?

## 2026-12-29 (follow-up, asked by Ali)
- Opinion piece stays published with a notice: own opinion, not confirmed, no cited sources. The 7 archived unsourced pieces stay archived (factual claims, not opinion).
- Ali suspended the old Render service and re-created the admin account; he reports no drafts.
- FOUND: the Supabase project (nandwfborgwwcixqnyhr) is INACTIVE, so backup and restore fail. The admin account and admin edits are lost on every deploy or restart until it is restored. Reader feedback also depends on it.

### 2026-12-29 (after Supabase restore)
- Found: restore had always failed on a fresh disk (ENOENT, `server/data` missing), then seed data was uploaded over the backup. The earlier backup contents were very likely overwritten on the 19:26 UTC restart.
- Fixed (#44): folder is created, uploads are disabled if restore fails. Restore confirmed in live logs at 19:31 UTC.
- About page now names Ali Raza.
- Waiting for Ali: create/log in to the admin account again and check it survives a restart.

## 2026-12-30 (morning run)

### Numbers (Search Console)
- Last 28 days (30 Nov to 27 Dec): 260 impressions, 1 click (previous window to 26 Dec: 214 and 1).
- About, Privacy and Fact Checks were re-crawled on 29 Dec.
- 21 article URLs checked: 14 not indexed. Discovered, not crawled: chatbot hallucination, prompt injection, phishing, Fact Check Explorer, lateral reading, AI image check, AI troubleshooting. Unknown: Wayback, AI text detectors, preprints. Crawled, not indexed (16 Nov): breaking-news checklist, football stats. Soft 404 (17-18 Nov, when the article API was blocked): IFCN, MCP.

### Found
- The rendered app had no links to any article from the home or section pages, and header/footer navigation was buttons. Only the first HTML and the sitemap pointed to articles.

### Changed (PR #46, live)
- Header, footer and section cards are real links; home lists the 9 newest articles.
- Clicking an article now updates address, title and canonical.
- Four long titles shortened (old wording only, admin edits are kept).
- Small contrast and footer tap-target fixes; plain wording when news feeds do not respond.
- Local Lighthouse (mobile, ads and fonts blocked): performance 94-96, SEO 100. This is not the live speed.
- IndexNow: 9 URLs.
- No new article: most existing ones are not indexed yet, and there is no keyword volume data (0 OpenSEO credits).

### Next
- In about a week, re-inspect the 14 URLs to see whether the links helped.
- Do not add several new articles until more of the existing ones are indexed.
- Evening: backlinks and tools.

### Waiting for Ali
- Search Console "Request indexing" (about 10 a day): MCP, IFCN, breaking-news checklist, Wayback, phishing, AI image check, lateral reading, AI detectors, hallucination, prompt injection; next day Fact Check Explorer, preprints, troubleshooting, football.

## 2026-12-30 (indexing requests, done from Ali's browser)
- "Request indexing" confirmed for 7: MCP, IFCN, breaking-news checklist, Wayback, phishing, AI image check, lateral reading.
- Daily quota reached on the 8th. Still to request (31 Dec or later): AI text detectors, chatbot hallucination, prompt injection, Fact Check Explorer, preprints, AI troubleshooting, football xG.

## 2026-12-30 (keyword volumes and backlinks)
Source: Google Ads volumes via DataForSEO (Firecrawl), monthly, English, worldwide, rounded. "Competition" in that data is ad competition, not SEO difficulty.

Existing pages with demand (improve these first): spot a phishing email 74,000; domain age checker 60,500; password strength checker 27,100; "what is MCP server" 27,100 (MCP article); what is MFA 18,100; EXIF viewer 14,800; "is this image AI generated" 12,100; reverse image search iPhone 9,900 + 5,400; reading time calculator 9,900; xG 8,100; AI detectors accurate 8,100.

Topics with demand and no page yet: QR code scam 74,000; "is this website legit" 49,500; "scam website checker" 33,100; "how to unsend an email" 33,100 (weak fit).

Very competitive head terms, do not expect to rank soon: word counter 3.35M, wayback machine 2.74M, reverse image search 2.74M.

Almost no volume: "why do AI chatbots hallucinate" 10, "fake AI citations" 0, "tech support scam" 0 (as exact phrase).

Suggested order once more pages are indexed: (1) QR code scam guide, (2) "is this website legit" checklist linking to the domain age tool, (3) add an MCP server section to the MCP article.

Backlinks: Serpstat has no data for factinfolive.com (no known backlinks there).
Directories checked: FactSpace Tool Box, email draft prepared for Ali to send (not sent). AOFIRS takes paid guest post orders; not pursued (no paid links).

## 2026-12-30 (evening run)

### Numbers
- Search Console: same window as the morning (30 Nov to 27 Dec): 260 impressions, 1 click.
- Index: 6 pages that were not indexed this morning now are (crawled 30 Dec): phishing, lateral reading, Wayback, AI image check, MCP, IFCN.
- Still not indexed: breaking-news checklist and football (crawled 16 Nov); hallucination, AI text detectors, Fact Check Explorer, prompt injection, preprints (discovered); AI troubleshooting (unknown).
- Audit (50 of 88 URLs): no issues apart from the page limit. All 10 tool URLs return 200. OpenSEO credits 0, so no Lighthouse. Direct page fetch was not available (permission prompt unanswered), so audit and Render status were used.

### Changed (PR #50, live)
- Domain age tool: plain "registered X years and Y months ago" answer, days left to expiry, and an honest message when rdap.org knows no service for an ending (before: "may be unregistered"). Source: https://about.rdap.org/
- IndexNow: domain tool and sitemap.
- Backlinks: checked library guides. FSU law library guide (https://guides.law.fsu.edu/FakeNews/Tools, updated Oct 2025) fits best but shows no contact email, so no draft. Possible angle later: check its old tool links for dead ones.

### Next
- Morning run 31 Dec: re-check the 8 unindexed URLs; improve the pages Google crawled but skipped (breaking-news checklist, football xG).
- QR code scam guide only after more pages are indexed.

### Waiting for Ali
- "Request indexing" on 31 Dec or later: AI text detectors, chatbot hallucination, prompt injection, Fact Check Explorer, preprints, AI troubleshooting, football xG.
- FactSpace Tool Box email draft (from the earlier run): send or drop.

## 2026-12-31 (morning run)

Numbers
- Search Console, 1-28 Dec: about 303 impressions, 1 click (previous run, 30 Nov-27 Dec: 260 impressions, 1 click).
- Impressions are mostly weak positions (50-90). "mfa required" ~4.5, "exif data reader online" ~26.
- Site audit (50 of 88 URLs): only two long titles, both fixed. Lighthouse not run (0 OpenSEO credits).

Changed
- PR #52: new article /article/qr-code-scams-how-to-check-a-qr-code-before-you-scan (with cover picture); expanded xG and MCP guides; two dead source links fixed; clipped titles/descriptions shortened; 20 URLs sent to IndexNow.
- Follow-up PR: removed unsupported claims from newsletter, search, brief and supporter text.

Next
- Re-inspect the unindexed URLs. Consider an "is this website legit" checklist after the QR guide is indexed.
- Evening run: tools and backlinks.

Waiting for Ali
- Search Console "Request indexing" (about 10 a day): QR guide, xG guide, breaking-news checklist, AI text detectors, chatbot hallucination, prompt injection, Fact Check Explorer, preprints, AI troubleshooting.
- FactSpace Tool Box email draft: send from FactInfoLive's own address or drop it (connected Gmail is NeonlyTech).
- Confirm the admin account survives a restart.
- When AdSense approves, turn on the Google consent message.

## 2026-12-31 (evening run)

### Numbers
- Search Console: same window as the morning (1-28 Dec): about 303 impressions, 1 click.
- QR code guide, published this morning, is already indexed (crawled 31 Dec). Home, /tools and the older tool pages inspected are indexed.
- Still not indexed (8): breaking-news checklist, football xG (crawled 16 Nov, skipped); AI text detectors, prompt injection, Fact Check Explorer, preprints, AI troubleshooting (discovered); chatbot hallucination (unknown).
- Audit (50 of 89 URLs): no issues apart from the page limit. OpenSEO credits 0 (no Lighthouse, no keyword research there).

### Changed (PR #54, live, verified)
- New tool /tools/qr-code-reader: reads a QR picture in the browser (jsqr, lazy-loaded), shows the link without opening it, with warning notes. Demand: the 30 Dec volumes (QR code scam 74,000 a month) and it supports the new QR guide, which now links to it.
- www.factinfolive.com now 301-redirects to factinfolive.com (both served 200 before).
- Domain age tool accepts ?d=domain to pre-fill the box. One wording fix on Text Compare.
- IndexNow: 5 URLs. No new article (one was published this morning).
- Backlinks: checked CSUN and Detroit Mercy library verification guides; no contact email shown, no draft.

### Next
- Re-inspect the 8 unindexed URLs and the QR reader. If breaking-news and xG stay skipped, rework them.
- Separate share pictures for tool pages (they all use the same home image).

### Waiting for Ali
- Search Console "Request indexing": /tools/qr-code-reader first, then the 8 URLs above.
- FactSpace Tool Box email draft: send from FactInfoLive's own address or drop it.
- Optional: list the site/tools on https://alternativeto.net (needs a free sign-up by Ali).
- Confirm the admin account survives a restart. When AdSense approves, turn on the Google consent message.

## 2026-12-31 (indexing requests, done from Ali's browser)
- "Request indexing" confirmed for 4: /tools/qr-code-reader, football xG, AI text detectors, chatbot hallucination.
- Quota exceeded on the 5th. Still to request (next day): prompt injection, Fact Check Explorer, preprints, AI troubleshooting.
- Breaking-news checklist was not re-requested (already requested on 30 Dec; still "Crawled - currently not indexed").
- Resubmitted https://factinfolive.com/sitemap.xml in Search Console (accepted).
- Do not list already-requested URLs again under "Waiting for Ali".

## 2027-01-01 (morning run)

### Numbers
- Search Console, 2-29 Dec: 358 impressions, 1 click (previous run, 1-28 Dec: about 303 and 1). Last days: 45-56 impressions a day.
- Newly indexed since last run: football xG, AI text detectors. QR reader and QR guide are indexed.
- Audit (50 of 90 URLs): only the page limit. All 10 tool URLs return 200. Lighthouse failed on all 20 samples and OpenSEO credits are 0, so no speed data.
- Not indexed: breaking-news checklist (crawled 16 Nov, skipped), preprints and AI troubleshooting (discovered), prompt injection and Fact Check Explorer (unknown), chatbot hallucination (Soft 404, crawled 31 Dec).

### Changed (live)
- PR #57: article data is now inside the first HTML, and "Article not found" no longer flashes before loading. This was the likely cause of the soft 404. Back button updates the address. Tested locally with the API blocked.
- PR #58: new guide /article/how-to-check-if-a-website-is-legit (FTC, NCSC, Google, ICANN sources), cover picture, links from three guides and the domain age tool.
- IndexNow: 7 URLs. Verified live: article, sitemap, cover picture, robots.txt, llms-full.txt.

### Next
- Re-inspect the hallucination article after Google re-crawls it. If breaking-news stays skipped, rework it.
- Evening: backlinks and tools; separate share pictures for tool pages.
- No new article until 2 Jan at the earliest.

### Waiting for Ali
- Search Console "Request indexing": how-to-check-if-a-website-is-legit, hallucination (again, because of the fix), prompt injection, Fact Check Explorer, preprints, AI troubleshooting.
- FactSpace Tool Box email draft: send from FactInfoLive's own address or drop it.
- Optional: list the tools on https://alternativeto.net (free sign-up by Ali). Confirm the admin account survives a restart. After AdSense approval, turn on the consent message.

## 2027-01-01 (evening run)

### Numbers
- Search Console, 2-29 Dec: same window as the morning (358 impressions, 1 click).
- Indexed: home, /tools, tool pages checked, QR reader, football xG, AI text detectors.
- Not indexed: legit-website guide (unknown), breaking-news checklist (crawled 16 Nov, skipped), chatbot hallucination (soft 404 from a crawl before PR #57), prompt injection, Fact Check Explorer, preprints, AI troubleshooting (discovered).
- Audit (50 pages): only the page limit. OpenSEO credits 0.

### Changed (PR #60, live, verified)
- Own share picture for /tools and all 10 tool pages.
- Fixes: EXIF altitude below sea level, stale Wayback result, "1 words" wording.
- IndexNow: 11 tool URLs. No new article (one today).
- Backlinks: found tool-suggestion routes at dedigger.com, sleuthnewswire.com, osinttools.me. Texts sent to Ali as a file; no Gmail draft.

### Next
- Re-inspect the unindexed URLs. If breaking-news stays skipped, rework it.
- Do not research the three backlink targets again.

### Waiting for Ali
- Search Console "Request indexing": how-to-check-if-a-website-is-legit, hallucination, prompt injection, Fact Check Explorer, preprints, AI troubleshooting.
- Send the two outreach emails and fill the osinttools.me form.
- Earlier, still open: FactSpace Tool Box draft (send or drop), alternativeto.net listing, admin-account restart check, consent message after AdSense approval.

## 2027-01-01 (indexing requests, done from Ali's browser)
- "Request indexing" confirmed for the last 4: prompt injection, Fact Check Explorer, preprints, AI troubleshooting.
- All URLs from the 31 Dec list are now requested. Do not list them again; re-inspect in about a week.

## 2027-01-01 evening (indexing list — CHECK THIS before writing "Waiting for Ali")
Already requested in Search Console; do NOT list these for Ali again:
- 30 Dec: MCP, IFCN fact-checker, breaking-news checklist, Wayback, phishing, AI image check, lateral reading.
- 31 Dec: /tools/qr-code-reader, football xG, AI text detectors, chatbot hallucination.
- 1 Jan: prompt injection, Fact Check Explorer, preprints, AI troubleshooting, how-to-check-if-a-website-is-legit.
Only list a URL again if a re-inspection (a week or more later) shows it still not indexed and the page has changed.

## 2027-01-02 (morning run)

### Numbers
- Search Console, 3-30 Dec: 412 impressions, 1 click (previous run, 2-29 Dec: 358 and 1). 56 impressions on each of the last two days.
- Newly indexed: legit-website guide, prompt injection, Fact Check Explorer, preprints, AI troubleshooting.
- Still not indexed: breaking-news checklist (last crawl 16 Nov), chatbot hallucination (soft 404 from the 31 Dec crawl, before PR #57).
- Audit (50 of 91 URLs): only the page limit. Lighthouse failed on all samples again; OpenSEO credits 0. llms.txt/llms-full.txt not checked live this run.

### Changed (PR #64, live, verified by audit)
- Breaking-news checklist: why early reports are wrong, Common questions, two new sources (News Literacy Project, On the Media).
- ICANN lookup guide: short answer with lookup.icann.org, result fields, Common questions, new title and description.
- IndexNow: both articles and sitemap. No new article: improving existing pages was the better use; OpenSEO keyword research has no credits.

### Next
- Re-inspect breaking-news and hallucination around 7 Jan.
- ICANN queries sit near position 83; check after Google re-crawls.
- Evening run: tools and backlinks.

### Waiting for Ali
- No new "Request indexing" needed today.
- Still open from before: two outreach emails and the osinttools.me form, FactSpace draft (send or drop).
