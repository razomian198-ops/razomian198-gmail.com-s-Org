import type { EditorialArticle, EditorialAuthor } from './types.ts';

/**
 * Batch 4: sourced guides (Wayback Machine, passkeys, domain lookup).
 * Same rules as batches 1 to 3: every factual claim is tied to a linked source in the
 * "Sources" list, no invented numbers or quotes, and the AI-assisted flag is set honestly.
 */
const author: EditorialAuthor = {
  id: 'author-factinfolive',
  name: 'FactInfoLive',
  role: 'Editorial team (AI-assisted, human-reviewed)',
  bio: 'Articles are researched from linked sources with AI assistance and reviewed by a person before publishing.',
};

const PUBLISHED = '2026-12-24T09:00:00.000Z';

export const BATCH_4_ARTICLES: EditorialArticle[] = [
  {
    id: 'art-b4-wayback-machine-guide',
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
      seoTitle: 'How to Use the Wayback Machine to See Old Versions of a Web Page',
      metaDescription: 'Step-by-step: find archived copies of a page, read the date code, save a page with Save Page Now, and learn the limits of the Wayback Machine, with sources.',
      focusKeyword: 'how to use the Wayback Machine',
      schemaType: 'BlogPosting',
    },
  },
  {
    id: 'art-b4-passkeys-explained',
    slug: 'what-are-passkeys-how-they-work-explained',
    type: 'explainer',
    title: 'What Are Passkeys? How They Work and Why They Resist Phishing',
    subtitle: 'A plain-language look at the sign-in method meant to replace passwords, with what FIDO and the Passkey Central site say, and which claims are marketing.',
    content: `### The short answer
A passkey is a sign-in credential based on FIDO standards that can be stored on your phone or computer. The FIDO Alliance says it lets you sign in to apps and websites with the same process you use to unlock your device, such as a fingerprint, face scan, PIN or pattern. The FIDO Alliance, an industry group, develops these standards, so its pages describe passkeys from the point of view of their promoters.

### How it works
The Passkey Central site, which explains passkeys for developers, describes two steps.

Registration: your device creates a new public and private key pair that is unique to your device, the online service and your account. The public key is sent to the service and linked to your account. The private key stays on your device. Passkey Central says that information about your local unlock method, such as biometric measurements, never leaves the device.

Sign-in: the service sends a random challenge to your device. Your device (or password manager, or security key) signs the challenge with the private key, and the service checks the signature against the public key it has on record. You never type a secret that could be copied.

### Why passkeys are called phishing-resistant
Phishing tricks people into typing a password on a fake site. Passkey Central says that by design a passkey is only presented to the site it was registered with, so there is no way for you to type it on an attacker's site by mistake. It also says a unique passkey is created for each domain and account, and that the service only holds the public key. The FIDO Alliance page says there are no passwords to steal and no sign-in data that can be used to carry out attacks.

### Synced and device-bound passkeys
Passkey Central says passkeys can be synchronised across your trusted devices through a credential manager, which is convenient when you change phones. It also describes device-bound passkeys on a physical security key, where the private key does not sync and stays on that key. To use a security key on a new device, you tap or plug it in. The FIDO Alliance page is also reported to describe synced passkeys as end-to-end encrypted, but we could not confirm that wording directly, so treat it with care.

### What the numbers do and do not show
The FIDO Alliance page says that a 2024 independent survey it commissioned found 53 percent of people had enabled passkeys on at least one account, and 22 percent on every account they could. This is a survey figure from the group that promotes passkeys. The same page also lists statistics from other companies, such as sign-in speed gains and fraud reductions. These are the organisations' own claims, some apply to fully passwordless setups, and we have not verified them, so we do not repeat them here.

### Limits and open questions
- The Passkey Central page we read has no section on lost devices or account recovery. Check each service's own help pages before you rely on a passkey as your only way in.
- The FIDO Alliance page is reported to say that some regulations still need to evolve to recognise passkeys, and that passkeys backed by passwords or synced across devices can be vulnerable to theft. We could not confirm this wording directly, so check the page.
- Support differs between services. Passkey Central says most modern operating systems include built-in support, but each website decides whether to offer them.
- This article is general information, not security advice for your situation. Follow guidance from your device maker and each service.

### A simple way to start
- Look for a "create a passkey" option in the security settings of an account you use often.
- Keep a second sign-in method until you know how recovery works for that service.
- Do not remove other protections on accounts you cannot afford to lose.

### Sources
FIDO Alliance, "Passkeys": https://fidoalliance.org/passkeys/
Passkey Central, "How passkeys work": https://www.passkeycentral.org/introduction-to-passkeys/how-passkeys-work`,
    author,
    category: 'technology',
    tags: ['Passkeys', 'FIDO', 'Passwords', 'Phishing', 'Online security'],
    status: 'published',
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    readingTimeMinutes: 5,
    isAiAssisted: true,
    seoMetadata: {
      seoTitle: 'What Are Passkeys? How They Work and Why They Resist Phishing',
      metaDescription: 'Passkeys use public and private keys instead of passwords. Here is how they work, why they resist phishing, and which claims come from promoters, with sources.',
      focusKeyword: 'what are passkeys',
      schemaType: 'TechArticle',
    },
  },
  {
    id: 'art-b4-icann-lookup-guide',
    slug: 'how-to-look-up-who-registered-a-domain-icann-lookup-rdap',
    type: 'guide',
    title: 'How to Look Up Who Registered a Domain: ICANN Lookup, RDAP and WHOIS',
    subtitle: 'What the free ICANN Lookup tool does, how RDAP relates to WHOIS, and why a blank or redacted result is not proof of anything.',
    content: `### Why people look up a domain
When a website makes a surprising claim, or asks for money or personal details, people often want to know who is behind it. Public domain registration data is one clue. It is only one clue among many, and as this guide explains, it is often limited.

### What ICANN Lookup is
ICANN, the organisation that coordinates the domain name system, offers a free lookup tool for domain registration data. ICANN's 29 July 2019 announcement says it launched an updated version that uses the Registration Data Access Protocol (RDAP), that the lookup has been a free public service since 2013, and that it is meant to query, parse and display registration data in a human-friendly format. ICANN's WHOIS and registration data page also calls it a free Registration Data Lookup Tool.

### WHOIS and RDAP in plain words
ICANN describes WHOIS as a service that asks and answers the question of who is responsible for a domain name. RDAP was developed by the Internet Engineering Task Force as an eventual replacement for the WHOIS protocol, according to ICANN's announcement. ICANN's page says RDAP delivers registration data like WHOIS, but changes and standardises how data is accessed and how answers are formatted. The page also says the WHOIS protocol lacks many design features, such as internationalisation and strong security.

### How to run a lookup
1. Open ICANN's lookup tool from the ICANN website (the registration data page links to it).
2. Type the domain name, for example example.com, into the search box.
3. Read the result. ICANN says the tool retrieves current publicly available registration data and makes the raw data from the registrar and registry operator available too.
4. If the RDAP lookup fails, ICANN says users are prompted to optionally try a WHOIS lookup.

### What you may and may not see
The two ICANN pages we read do not list which fields appear in a result, so we cannot tell you from them exactly what you will see. Run a lookup on a domain you know and read the output yourself.

What ICANN does say is a limit: results containing personal data linked to the domain may be redacted for privacy, and there may be differences in what is redacted across registrars and registry operators. So a result with no named owner is common and does not mean the site is hiding something illegal. Equally, a named owner does not mean a site is trustworthy.

### Reporting a problem
ICANN's announcement says users can report potentially inaccurate registration data through its WHOIS complaint forms.

### Do not over-read the result
- Registration data tells you about the registration, not about whether a site's claims are true.
- Use it with other checks, such as searching for what independent sources say about the site (lateral reading) and checking an archived copy of the page.
- Two sites with similar names can be unrelated. Check the exact spelling of the domain.
- Different top-level domains and registrars may behave differently. ICANN's page is focused on generic top-level domains (such as .com), and we did not verify how country-code domains behave.

### Uncertainty and what we did not check
We read ICANN's 2019 announcement and its registration data services page. The registration data page does not show a clear date in its text, and it says WHOIS obligations phase out on 28 January 2025, so details of the tool may have changed since. We did not test the tool for this article. We also did not read ICANN's pages on privacy and proxy services, so we make no claims about them.

### Sources
ICANN, "Updated Lookup Tool for Domain Name Registration Data Now Available" (29 July 2019): https://www.icann.org/en/blogs/details/updated-lookup-tool-for-domain-name-registration-data-now-available-29-7-2019-en
ICANN, "WHOIS and Registration Data Directory Services": https://www.icann.org/resources/pages/whois-rdds-2023-11-02-en`,
    author,
    category: 'fact-checks',
    tags: ['ICANN', 'RDAP', 'WHOIS', 'Media literacy', 'How-to'],
    status: 'published',
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    readingTimeMinutes: 4,
    isAiAssisted: true,
    guideTemplate: {
      templateType: 'how-to',
      difficulty: 'beginner',
      estimatedMinutes: 5,
      prerequisites: ['A web browser', 'The domain name you want to check'],
    },
    seoMetadata: {
      seoTitle: 'How to Look Up Who Registered a Domain: ICANN Lookup, RDAP and WHOIS',
      metaDescription: 'Use the free ICANN Lookup tool to see public domain registration data. Learn how RDAP differs from WHOIS and why redacted results prove nothing, with sources.',
      focusKeyword: 'how to look up who owns a domain',
      schemaType: 'BlogPosting',
    },
  },
];
