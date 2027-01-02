import type { EditorialArticle, EditorialAuthor } from './types.ts';

/**
 * Batch 5: sourced guides (Wayback Machine, domain lookup).
 * Same rules as batches 1 to 3: every factual claim is tied to a linked source in the
 * "Sources" list, no invented numbers or quotes, and the AI-assisted flag is set honestly.
 */
const author: EditorialAuthor = {
  id: 'author-factinfolive',
  name: 'FactInfoLive',
  role: 'Editorial team (AI-assisted)',
  bio: 'Articles are researched from linked sources with AI assistance.',
};

const PUBLISHED = '2026-12-24T09:00:00.000Z';

export const BATCH_5_ARTICLES: EditorialArticle[] = [
  {
    id: 'art-b5-wayback-machine-guide',
    slug: 'how-to-use-the-wayback-machine-see-old-versions-of-a-web-page',
    type: 'guide',
    title: 'How to Use the Wayback Machine to See Old Versions of a Web Page',
    subtitle: 'A step-by-step guide to finding archived copies, saving a page yourself, and understanding why some captures are missing or incomplete.',
    content: `### Why people use it
Web pages change or disappear. Someone edits an article, deletes a post or takes a site down, and the original is gone from the live web. The Internet Archive's Wayback Machine keeps dated copies of many pages, so you can often check what a page said earlier. That makes it useful for fact-checking a claim such as "this page always said that", or for finding a page that no longer loads.

### Step 1: Look up a page
According to the Internet Archive's help page, you enter a domain or URL and press the "Browse History" button. You then see a calendar of captures. The help page explains the colours of the dots: blue means the web server returned a good result (a 2nn code), green means a redirect (3nn), orange a client error (4nn) and red a server error (5nn). It says that most of the time you will want the blue dots or links.

### Step 2: Read the date in the address
An archived page has a long number in its address. The help page says this date code reads as year, month, day, hour, minute and second (yyyymmddhhmmss). It also says you can copy the address of an archived page to link or cite it, and that you can replace the date code with an asterisk to list all captures of a site.

### Step 3: Save a page yourself
If a page matters to you, do not wait for a crawler to find it. The Internet Archive's "Save Page Now" feature lets you put a URL into a form and press a button. The help page says you will instantly have a permanent URL for the page. It saves the page you enter, including images and CSS, but not the pages it links to, and it saves one page at a time, not a whole site. Browser extensions for Chrome, Firefox and Safari, plus iOS and Android apps, are listed on the help page. The Chrome extension can also alert you when you land on a missing page that has a saved copy.

### Step 4: Compare, do not just read
Open two or more captures from different dates and compare the text, headline and date. If a claim says a page said something "all along", check the earliest capture. If the date in the page and the capture date disagree, trust the capture date as a clue, but remember it shows when the archive saw the page, not when the page was written.

### Limits you should know
The help pages are open about what the tool cannot do:
- Not every capture is complete. The help page says not every date for every site archived is 100 percent complete, and broken images usually mean the images were not archived.
- Some sites are missing. The help page says sites can be absent because they are password protected, blocked by robots.txt or otherwise inaccessible, and site owners can ask for exclusion.
- Timing matters. The help page states a lag of 3 to 10 hours between a crawl and the capture appearing in the Wayback Machine.
- Complex pages can fail. The help page says JavaScript that needs the original server may not work in an archived copy, and that simple HTML is the easiest to archive.
- Saving can fail. The Save Page Now page says some sites prohibit crawling and a few have security settings that make saving break.
- No guarantee. The help page says it cannot guarantee that your site has been or will be archived.
- Legal use. The help page says the Wayback Machine was not expressly designed with legal use in mind and that certified records go through a separate affidavit procedure.

### A quick checklist
- Search the exact URL, then try the domain alone.
- Prefer blue-dot captures, and open more than one date.
- Save the page with Save Page Now if you may need it later.
- Note the capture date when you cite it.
- If nothing is found, say "no capture found", not "it never existed".

### What we could not verify
We read the two help pages below, which are the Internet Archive's own descriptions of its service. We did not test the tool ourselves for this article, and interface details can change, so check the current page if a button looks different.

### Sources
Internet Archive Help Center, "Using the Wayback Machine": https://help.archive.org/help/using-the-wayback-machine/
Internet Archive Help Center, "Save Pages in the Wayback Machine": https://help.archive.org/help/save-pages-in-the-wayback-machine/`,
    author,
    category: 'fact-checks',
    tags: ['Wayback Machine', 'Internet Archive', 'Fact-checking', 'Media literacy', 'How-to'],
    status: 'published',
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    readingTimeMinutes: 5,
    isAiAssisted: true,
    guideTemplate: {
      templateType: 'how-to',
      difficulty: 'beginner',
      estimatedMinutes: 5,
      prerequisites: ['A web browser', 'The web address (URL) of the page you want to check'],
    },
    seoMetadata: {
      seoTitle: 'Wayback Machine: How to See Old Versions of a Web Page',
      metaDescription: 'Step-by-step: find archived copies of a page, read the date code, save a page with Save Page Now, and learn the limits of the Wayback Machine, with sources.',
      focusKeyword: 'how to use the Wayback Machine',
      schemaType: 'BlogPosting',
    },
  },
  {
    id: 'art-b5-icann-lookup-guide',
    slug: 'how-to-look-up-who-registered-a-domain-icann-lookup-rdap',
    type: 'guide',
    title: 'ICANN WHOIS Lookup: How to See Who Registered a Domain',
    subtitle: 'What the free ICANN Lookup tool does, how RDAP relates to WHOIS, and why a blank or redacted result is not proof of anything.',
    content: `### Short answer
Go to https://lookup.icann.org/, type the domain name (for example example.com) and read the result. It is ICANN's free lookup tool. It uses RDAP, the successor to WHOIS, and personal details are often redacted.

### Why people look up a domain
When a website makes a surprising claim, or asks for money or personal details, people often want to know who is behind it. Public domain registration data is one clue. It is only one clue among many, and as this guide explains, it is often limited.

### What ICANN Lookup is
ICANN, the organisation that coordinates the domain name system, offers a free lookup tool for domain registration data. ICANN's 29 July 2019 announcement says it launched an updated version that uses the Registration Data Access Protocol (RDAP), that the lookup has been a free public service since 2013, and that it is meant to query, parse and display registration data in a human-friendly format. ICANN's WHOIS and registration data page also calls it a free Registration Data Lookup Tool.

### WHOIS and RDAP in plain words
ICANN describes WHOIS as a service that asks and answers the question of who is responsible for a domain name. RDAP was developed by the Internet Engineering Task Force as an eventual replacement for the WHOIS protocol, according to ICANN's announcement. ICANN's page says RDAP delivers registration data like WHOIS, but changes and standardises how data is accessed and how answers are formatted. The page also says the WHOIS protocol lacks many design features, such as internationalisation and strong security.

### How to run a lookup
1. Open ICANN's lookup tool at https://lookup.icann.org/.
2. Type the domain name, for example example.com, into the search box.
3. Read the result. ICANN says the tool retrieves current publicly available registration data and makes the raw data from the registrar and registry operator available too.
4. If the RDAP lookup fails, ICANN says users are prompted to optionally try a WHOIS lookup.

### What you may and may not see
Bellingcat's investigation toolkit says a result can show the domain status, the dates it was created, updated and expires, and the names and contact details of the registrant or registrar. It also notes that ICANN does not provide past ownership history or screenshots of the website.

What ICANN does say is a limit: results containing personal data linked to the domain may be redacted for privacy, and there may be differences in what is redacted across registrars and registry operators. So a result with no named owner is common and does not mean the site is hiding something illegal. Equally, a named owner does not mean a site is trustworthy.

### Checking when a domain was registered or expires
Registration records can carry creation and expiry dates. Our free domain age and expiry checker reads them from public RDAP data when the registry provides them: https://factinfolive.com/tools/domain-age-lookup

### Common questions
Is ICANN Lookup the same as WHOIS?
It answers the same question, who registered a domain, but it uses RDAP as its main protocol. ICANN says that if the RDAP lookup fails you can choose to try WHOIS.
Is it free?
Yes. ICANN describes it as a free public service.
Why is the owner's name missing?
Personal data may be redacted for privacy, and registrars and registry operators differ in what they hide.
Can I see who owned a domain before?
Not with this tool. Bellingcat notes it gives no historical ownership information.

### Reporting a problem
ICANN's announcement says users can report potentially inaccurate registration data through its WHOIS complaint forms.

### Do not over-read the result
- Registration data tells you about the registration, not about whether a site's claims are true.
- Use it with other checks, such as searching for what independent sources say about the site (lateral reading) and checking an archived copy of the page.
- Two sites with similar names can be unrelated. Check the exact spelling of the domain.
- Different top-level domains and registrars may behave differently. ICANN's page is focused on generic top-level domains (such as .com), and we did not verify how country-code domains behave.

### Uncertainty and what we did not check
We read ICANN's 2019 announcement, its registration data services page and Bellingcat's toolkit entry. The registration data page does not show a clear date in its text, and it says WHOIS obligations phase out on 28 January 2025, so details of the tool may have changed since. We did not test the tool for this article. We also did not read ICANN's pages on privacy and proxy services, so we make no claims about them.

### Sources
ICANN, "Updated Lookup Tool for Domain Name Registration Data Now Available" (29 July 2019): https://www.icann.org/en/blogs/details/updated-lookup-tool-for-domain-name-registration-data-now-available-29-7-2019-en
Bellingcat Online Investigation Toolkit, "ICANN Lookup": https://bellingcat.gitbook.io/toolkit/more/all-tools/icann-lookup
ICANN, "WHOIS and Registration Data Directory Services": https://www.icann.org/resources/pages/whois-rdds-2023-11-02-en`,
    author,
    category: 'fact-checks',
    tags: ['ICANN', 'RDAP', 'WHOIS', 'Media literacy', 'How-to'],
    status: 'published',
    publishedAt: PUBLISHED,
    updatedAt: '2027-01-02T07:00:00.000Z',
    readingTimeMinutes: 4,
    isAiAssisted: true,
    guideTemplate: {
      templateType: 'how-to',
      difficulty: 'beginner',
      estimatedMinutes: 5,
      prerequisites: ['A web browser', 'The domain name you want to check'],
    },
    seoMetadata: {
      seoTitle: 'ICANN WHOIS Lookup: See Who Registered a Domain',
      metaDescription: 'Use the free ICANN Lookup at lookup.icann.org to see who registered a domain, what the result shows, how RDAP differs from WHOIS and why data is hidden.',
      focusKeyword: 'how to look up who owns a domain',
      schemaType: 'BlogPosting',
    },
  },
];
