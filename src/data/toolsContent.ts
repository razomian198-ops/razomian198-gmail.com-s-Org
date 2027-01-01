/**
 * Content for the free tools. Shared by the React page and the server, so crawlers
 * get the same explanatory text that visitors read under each tool.
 */
export interface ToolSection {
  heading: string;
  paragraphs: string[];
}

export interface ToolDef {
  id: string; // route id, also used by App as activeCategory
  slug: string;
  name: string;
  short: string; // one-line card text
  title: string; // <title> without the site suffix
  description: string; // meta description
  sections: ToolSection[];
  related: { slug: string; title: string }[];
}

export const TOOLS: ToolDef[] = [
  {
    id: 'tool-qr-reader',
    slug: 'qr-code-reader',
    name: 'QR Code Reader & Link Checker',
    short: 'Read a QR code from a picture or screenshot and see the link before you open it.',
    title: 'QR Code Reader From Image: See the Link Before Opening',
    description:
      'Free QR code reader for pictures and screenshots. See the web address inside a code before you open it. Read in your browser, nothing is uploaded.',
    sections: [
      {
        heading: 'What this QR code reader does',
        paragraphs: [
          'A QR code hides its content until something decodes it. Choose a photo or screenshot of a code and this page shows the text inside it: a web address, Wi-Fi details, a phone number, a message or plain text. It does not open the link for you.',
          'For web links the website name is shown on its own line, with notes about things worth a second look, such as a link shortener, a bare IP number or an address without https.',
        ],
      },
      {
        heading: 'How to read the website name',
        paragraphs: [
          'Read the host name from the end. In an address such as paypal.com.account-check.example, the site is not paypal.com: the familiar words at the front are only labels chosen by whoever controls the end of the name.',
          'The US Federal Trade Commission advises looking for misspellings or a switched letter before opening a link from a QR code. If a message says you owe money or your account has a problem, contact the company through a website or number you already know.',
        ],
      },
      {
        heading: 'What this tool cannot tell you',
        paragraphs: [
          'It cannot tell whether a website is safe. It does not visit the page or compare it with a list of known scam sites, and a link with no notes can still be fraudulent. A damaged, blurred or very small code may not be readable here even when a phone camera can read it.',
        ],
      },
    ],
    related: [
      { slug: 'qr-code-scams-how-to-check-a-qr-code-before-you-scan', title: 'QR code scams: how to check a code before you scan' },
      { slug: 'how-to-spot-a-phishing-email-and-what-to-do-ftc-advice', title: 'How to spot a phishing email and what to do' },
      { slug: 'how-to-look-up-who-registered-a-domain-icann-lookup-rdap', title: 'How to look up who registered a domain: ICANN Lookup and RDAP' },
    ],
  },
  {
    id: 'tool-image-metadata',
    slug: 'image-metadata-viewer',
    name: 'Image Metadata (EXIF) Viewer',
    short: 'See the camera, date and GPS data stored inside a photo. Runs in your browser.',
    title: 'Free EXIF Viewer: Check Photo Date, Camera and GPS Online',
    description:
      'Free online EXIF viewer: see the camera, date taken, GPS location and editing software stored in a JPEG photo. Read in your browser, not uploaded.',
    sections: [
      {
        heading: 'What this tool shows',
        paragraphs: [
          'Many cameras and phones write a block of EXIF metadata into each JPEG photo. It can include the camera make and model, the date and time the picture was taken, exposure settings, the editing software that last saved the file and, if location services were on, GPS coordinates.',
          'This viewer reads that block directly in your browser. The photo is never uploaded to FactInfoLive or to any other server.',
        ],
      },
      {
        heading: 'How to use it when checking a photo',
        paragraphs: [
          'Open the original file if you can, not a screenshot. If the photo came through a messaging app or a social network, the metadata has very likely been removed, so an empty result is normal and proves nothing either way.',
          'If a date or location is present, compare it with the claim you are checking. A photo said to show an event this week but carrying a date from years ago is worth a closer look. Then continue with a reverse image search and the other checks in our guide on how to reverse image search and check whether a photo is real.',
        ],
      },
      {
        heading: 'What this tool cannot tell you',
        paragraphs: [
          'EXIF data can be edited or removed with free software, and a wrong clock on a camera produces wrong dates. Metadata is a clue, not proof that a picture is genuine or fake. The tool does not detect AI-generated or edited images.',
          'It reads JPEG files. Other formats such as PNG or WebP usually carry no EXIF block, and the tool will tell you when it finds none. If the file contains a Content Credentials (C2PA) marker, the tool points that out so you can inspect it with an official verification tool.',
        ],
      },
    ],
    related: [
      { slug: 'how-to-reverse-image-search-check-if-photo-is-real', title: 'How to reverse image search and check if a photo is real' },
      { slug: 'how-to-check-if-an-image-is-ai-generated-synthid-content-credentials', title: 'How to check if an image is AI-generated: SynthID and Content Credentials' },
      { slug: 'how-to-verify-breaking-news-online-checklist', title: 'How to verify breaking news before you share it' },
    ],
  },
  {
    id: 'tool-reverse-image-search',
    slug: 'reverse-image-search',
    name: 'Reverse Image Search Helper',
    short: 'Open Google Lens, TinEye, Bing and Yandex for one image in a click.',
    title: 'Reverse Image Search: Google Lens, TinEye, Bing, Yandex',
    description:
      'Paste an image link and open Google Lens, TinEye, Bing Visual Search and Yandex Images for it in one click, with a short guide to reading the results.',
    sections: [
      {
        heading: 'Why check several search engines',
        paragraphs: [
          'A reverse image search looks for where else a picture appears online. Different engines index different parts of the web, so one engine can find an earlier copy that another misses. Checking two or three takes a minute and often shows whether a photo is old, from another country or from an unrelated event.',
        ],
      },
      {
        heading: 'How to use the helper',
        paragraphs: [
          'If the image is already online, paste its direct link (right-click the picture and choose to copy the image address) and press a button. Each button opens that engine in a new tab with your link filled in.',
          'If the image is a file on your device, choose it below to preview it, then open an engine and upload the same file there. Search engines require the upload to happen on their own page, so this step cannot be automated from here.',
        ],
      },
      {
        heading: 'Reading the results',
        paragraphs: [
          'Look for the oldest appearance of the image and compare its caption, place and date with the claim you are checking. A match with a different story is a strong signal. No match is not proof the photo is new or real, because many pictures are simply not indexed.',
          'Links are built from the address you paste and opened in your browser. FactInfoLive does not receive or store the image or the link.',
        ],
      },
    ],
    related: [
      { slug: 'how-to-reverse-image-search-check-if-photo-is-real', title: 'How to reverse image search and check if a photo is real' },
      { slug: 'lateral-reading-how-fact-checkers-check-a-website', title: 'Lateral reading: how fact-checkers check a website' },
      { slug: 'how-to-spot-a-deepfake-what-mit-and-northwestern-researchers-say', title: 'How to spot a deepfake: what MIT and Northwestern researchers say' },
    ],
  },
  {
    id: 'tool-headline-checklist',
    slug: 'headline-checklist',
    name: 'News & Headline Checklist',
    short: 'Answer 10 questions about a story or post and get a plain-language review of what is still unchecked.',
    title: 'Is This News Story Real? 10-Question Fact-Check Checklist',
    description:
      'A 10-question checklist for any news story, headline or viral post. Answer yes, no or unsure and see which checks are still open before you share it.',
    sections: [
      {
        heading: 'What this checklist does',
        paragraphs: [
          'It does not decide whether a story is true. It shows how many basic verification steps you have completed and which ones are still open. Most misleading posts fail several of these simple checks: nobody can say who published them, there is no primary source, or no other outlet reports the same event.',
        ],
      },
      {
        heading: 'How to use it',
        paragraphs: [
          'Open the story or post in one tab and this page in another. Work through each question by looking, not by guessing. Answer "unsure" whenever you have not checked yet; those are your next tasks.',
          'The optional text box scans what you paste for a few language patterns that often accompany manipulative posts, such as pressure to share quickly or heavy use of capital letters. The scan runs in your browser and the text is not stored. These flags are prompts to look closer, not proof of anything.',
        ],
      },
      {
        heading: 'Next steps if the checks stay open',
        paragraphs: [
          'Search for the claim in a fact-check database, read what other sources say about the publisher (lateral reading) and look for the original document, data set or study the story is based on. Our guides below explain each step.',
        ],
      },
    ],
    related: [
      { slug: 'how-to-verify-breaking-news-online-checklist', title: 'How to verify breaking news before you share it' },
      { slug: 'how-to-use-google-fact-check-explorer-to-check-a-claim', title: 'How to use Google Fact Check Explorer to check a claim' },
      { slug: 'lateral-reading-how-fact-checkers-check-a-website', title: 'Lateral reading: how fact-checkers check a website' },
    ],
  },
  {
    id: 'tool-password-checker',
    slug: 'password-strength-checker',
    name: 'Password Strength Checker & Generator',
    short: 'Estimate how guessable a password is and generate a strong passphrase. Private, nothing is sent.',
    title: 'Password Strength Checker and Generator (Private, Free)',
    description:
      'Check how guessable a password is, see what weakens it and generate a random password or passphrase. Runs in your browser; nothing is sent anywhere.',
    sections: [
      {
        heading: 'How the estimate works',
        paragraphs: [
          'The checker looks at length, the mix of character types, common passwords, simple keyboard or number sequences and repeated characters. It then gives a rough estimate of how many guesses an attacker would need and how long that could take against a stolen password database.',
          'Everything happens in your browser. The password you type is not sent to FactInfoLive or anyone else. Still, as a habit, do not type your real, in-use password into any website that is not the service it belongs to; test a similar one instead.',
        ],
      },
      {
        heading: 'What makes a password strong',
        paragraphs: [
          'Length matters most. A random passphrase of four or more unrelated words is long, easy to type and hard to guess. Use a different password for every account and keep them in a password manager, so a leak at one site does not open the others.',
          'A strong password is only one layer. Turn on multifactor authentication where it is offered, and use passkeys when a service supports them. Our guides below explain how both work and where they fall short.',
        ],
      },
      {
        heading: 'Limits of any strength meter',
        paragraphs: [
          'A meter cannot know whether your password has already leaked, and the time estimate is an illustration based on an assumed guessing speed. Real attackers use leaked-password lists first, which is why common words and patterns score poorly here even when they look long.',
          'The generator uses your browser\'s cryptographic random number generator.',
        ],
      },
    ],
    related: [
      { slug: 'what-is-multifactor-authentication-mfa-why-a-password-is-not-enough-cisa', title: 'What is multifactor authentication (MFA) and why a password is not enough' },
      { slug: 'what-are-passkeys-how-they-work-and-their-limits', title: 'What are passkeys, how they work and their limits' },
      { slug: 'how-to-spot-a-phishing-email-and-what-to-do-ftc-advice', title: 'How to spot a phishing email and what to do' },
    ],
  },
  {
    id: 'tool-text-counter',
    slug: 'word-counter',
    name: 'Word Counter & Reading Time',
    short: 'Count words, characters, sentences and paragraphs, and estimate reading time.',
    title: 'Word Counter, Character Counter and Reading Time Calculator',
    description:
      'Free word and character counter with sentence and paragraph counts, reading and speaking time, top words and quick case converters. Works in your browser.',
    sections: [
      {
        heading: 'What it counts',
        paragraphs: [
          'Paste or type text to see the word count, characters with and without spaces, sentences, paragraphs and lines. It also lists the words you use most often, ignoring very common short words, which helps spot repetition in an essay or article.',
        ],
      },
      {
        heading: 'How reading time is estimated',
        paragraphs: [
          'Reading time assumes about 200 words per minute for silent reading, and speaking time assumes about 130 words per minute for a presentation or voice-over. Real speeds vary by person and by how difficult the text is, so treat the figures as a guide.',
        ],
      },
      {
        heading: 'Good to know',
        paragraphs: [
          'Counts follow common word-processor rules: a word is a run of characters separated by spaces. Text stays in your browser and is never uploaded. Limits for social posts and search snippets differ by platform and change over time, so check the platform\'s own help page for the current figure.',
        ],
      },
    ],
    related: [
      { slug: 'how-to-verify-breaking-news-online-checklist', title: 'How to verify breaking news before you share it' },
      { slug: 'troubleshooting-ai-hallucinations-guide', title: 'Fake AI citations: how to check a reference' },
    ],
  },
  {
    id: 'tool-domain-lookup',
    slug: 'domain-age-lookup',
    name: 'Domain Age & Registration Lookup (RDAP)',
    short: 'See when a domain was registered, when it expires and which registrar holds it.',
    title: 'Domain Age Checker and Domain Expiration Lookup (RDAP)',
    description:
      'Look up when a website domain was registered, last changed and when it expires, using public RDAP data. Useful for checking a new or suspicious site.',
    sections: [
      {
        heading: 'What this lookup shows',
        paragraphs: [
          'RDAP is the public registration-data service that replaced the older WHOIS for most domain registries. For a domain such as example.com it can show the registration date, the last change, the expiry date, the registrar and the domain status codes.',
          'A very new domain is not proof of a scam, and an old one is not proof of trust. Age is one clue. It is most useful when a site claims a long history or when a "news" or shop site appeared only days before a viral campaign.',
        ],
      },
      {
        heading: 'How this tool works and what it sends',
        paragraphs: [
          'When you press Look up, your browser asks the public service rdap.org, which forwards the request to the registry responsible for that domain. The domain name you type is therefore sent to rdap.org and the registry. FactInfoLive does not receive or store it.',
          'Many registrars now hide the owner\'s name and contact details for privacy. Seeing "redacted" is normal and does not mean something is wrong. All generic endings such as .com and .org offer RDAP, but only some country-code endings do. If there is no known service for an ending, or a registry does not allow lookups from a web page, the tool says so and links to the ICANN lookup page.',
        ],
      },
      {
        heading: 'What it cannot tell you',
        paragraphs: [
          'The tool does not tell you who the owner is, whether the site is honest or whether it is safe. Combine it with other checks: read what independent sources say about the site, look at its older versions in the Wayback Machine and check for an About page, a named team and a real contact address.',
        ],
      },
    ],
    related: [
      { slug: 'how-to-check-if-a-website-is-legit', title: 'Is this website legit? How to check before you buy' },
      { slug: 'how-to-look-up-who-registered-a-domain-icann-lookup-rdap', title: 'How to look up who registered a domain: ICANN Lookup and RDAP' },
      { slug: 'how-to-use-the-wayback-machine-see-old-versions-of-a-web-page', title: 'How to use the Wayback Machine to see old versions of a web page' },
      { slug: 'lateral-reading-how-fact-checkers-check-a-website', title: 'Lateral reading: how fact-checkers check a website' },
      { slug: 'qr-code-scams-how-to-check-a-qr-code-before-you-scan', title: 'QR code scams: how to check a code before you scan' },
    ],
  },
  {
    id: 'tool-wayback-links',
    slug: 'wayback-machine-link-generator',
    name: 'Wayback Machine Link Generator',
    short: 'Find old versions of any web page, check the earliest copy or save a copy now.',
    title: 'Wayback Machine Link Generator: See Old Web Pages',
    description:
      'Paste a web address to get Internet Archive links: all saved copies, the earliest copy, a copy from a chosen year and Save Page Now.',
    sections: [
      {
        heading: 'Why archived copies matter',
        paragraphs: [
          'Web pages change and disappear. The Internet Archive\'s Wayback Machine keeps dated copies of many pages, so you can see what a page said at an earlier time, whether a claim was edited or deleted, and how a site looked before it changed owners.',
        ],
      },
      {
        heading: 'How to use the generator',
        paragraphs: [
          'Paste the full address of the page. The tool builds links to the calendar of all saved copies, the earliest copy the archive can find, a copy near a year you choose, and the Save Page Now form that stores a fresh copy of the page today.',
          'The "check closest copy" button asks the Internet Archive\'s public availability service for the snapshot nearest to now. That request sends the address you typed to archive.org, so avoid addresses that contain private tokens or personal details.',
        ],
      },
      {
        heading: 'Limits',
        paragraphs: [
          'The archive does not have every page, and some site owners ask for exclusion. A missing copy does not mean a page never existed. Saving a page now only keeps the public version the archive can reach; it is not a legal proof of what a page said.',
        ],
      },
    ],
    related: [
      { slug: 'how-to-use-the-wayback-machine-see-old-versions-of-a-web-page', title: 'How to use the Wayback Machine to see old versions of a web page' },
      { slug: 'how-to-verify-breaking-news-online-checklist', title: 'How to verify breaking news before you share it' },
      { slug: 'lateral-reading-how-fact-checkers-check-a-website', title: 'Lateral reading: how fact-checkers check a website' },
    ],
  },
  {
    id: 'tool-text-compare',
    slug: 'text-compare',
    name: 'Text Compare (Diff) Tool',
    short: 'Paste two versions of a text and see exactly what was added or removed.',
    title: 'Text Compare: Find Differences Between Two Texts',
    description:
      'Compare two versions of a text word by word. Added words are highlighted green and removed words red. Runs in your browser; nothing is uploaded.',
    sections: [
      {
        heading: 'What it is for',
        paragraphs: [
          'Paste an original text on the left and a changed text on the right. The tool marks words that were added and words that were removed, so you can spot quiet edits in a press release, a policy page, a contract draft or an article that was updated after publication.',
        ],
      },
      {
        heading: 'Using it with archived pages',
        paragraphs: [
          'To check whether a page was changed, copy the text from an older archived copy and from the current page and compare them. Our Wayback Machine guide explains how to find the older copy.',
        ],
      },
      {
        heading: 'Good to know',
        paragraphs: [
          'The comparison is word by word and keeps spacing and punctuation, so small formatting changes can show as edits. Very long texts, beyond roughly 4,000 words per side, are not compared in the browser to keep the page responsive. Nothing is sent to a server.',
        ],
      },
    ],
    related: [
      { slug: 'how-to-use-the-wayback-machine-see-old-versions-of-a-web-page', title: 'How to use the Wayback Machine to see old versions of a web page' },
      { slug: 'how-to-verify-breaking-news-online-checklist', title: 'How to verify breaking news before you share it' },
    ],
  },
  {
    id: 'tool-ai-text-checklist',
    slug: 'ai-generated-text-red-flags',
    name: 'AI-Written Text Red-Flags Checklist',
    short: 'Not a detector. A checklist of verifiable warning signs in text that may be machine-written.',
    title: 'AI Text Red Flags: A Checklist, Not an AI Detector',
    description:
      'AI text detectors are unreliable. Check verifiable red flags instead: made-up sources, leftover chatbot phrases, unchecked facts and missing authorship.',
    sections: [
      {
        heading: 'Why this is a checklist and not a detector',
        paragraphs: [
          'Tools that claim to say whether text was written by AI make mistakes in both directions, and they can wrongly accuse human writers. We explain the evidence in our article on whether AI text detectors work. So this page does not give a score or a verdict about who wrote a text.',
          'What you can check instead are things that matter whoever wrote the text: whether the sources exist, whether the facts hold up and whether anyone stands behind the piece.',
        ],
      },
      {
        heading: 'How to use it',
        paragraphs: [
          'Tick every statement that is true of the text you are looking at. The list shows what is still unchecked. The optional scan looks for leftover phrases that chatbots sometimes leave behind, such as a refusal line or an unfilled placeholder. Finding one is a strong sign that nobody edited the text, but not finding one proves nothing.',
        ],
      },
      {
        heading: 'What to do with the result',
        paragraphs: [
          'Machine-written text can be accurate and human-written text can be wrong. Judge a piece by whether its claims can be traced to real sources. If a text cites studies, search for the title and authors yourself, because chatbots are known to invent plausible-looking references.',
        ],
      },
    ],
    related: [
      { slug: 'do-ai-text-detectors-work-what-openai-and-researchers-say', title: 'Do AI text detectors work? What OpenAI and researchers say' },
      { slug: 'why-do-ai-chatbots-hallucinate-what-openai-research-says', title: 'Why do AI chatbots hallucinate? What OpenAI research says' },
      { slug: 'troubleshooting-ai-hallucinations-guide', title: 'Fake AI citations: how to check a reference' },
    ],
  },
];


/** Short question-and-answer blocks (shown on the page, in crawler HTML and as FAQPage data). */
export const TOOL_FAQS: Record<string, { q: string; a: string }[]> = {
  'tool-qr-reader': [
    { q: 'How do I scan a QR code from a picture or screenshot?', a: 'Choose the image in the reader above, or paste a copied screenshot. The code is decoded in your browser and the content is shown as text.' },
    { q: 'Can I see where a QR code goes without opening it?', a: 'Yes. The reader shows the web address and website name and does not open the link.' },
    { q: 'Does this tell me if a QR code is safe?', a: 'No. It shows what is inside and points out a few warning signs. A link without any note can still be a scam.' },
  ],
  'tool-image-metadata': [
    { q: 'How do I check the EXIF data of a photo?', a: 'Choose the JPEG file in the viewer above. It reads the metadata in your browser and lists the camera, date taken, software and GPS position if they are stored in the file.' },
    { q: 'Why does my photo show no metadata?', a: 'Screenshots, PNG and WebP files, and pictures sent through messaging apps or social networks usually have their metadata removed. An empty result does not show that a photo is fake.' },
    { q: 'Does this tool upload my photo?', a: 'No. The file is read locally in your browser and is not sent to FactInfoLive or any other server.' },
  ],
  'tool-reverse-image-search': [
    { q: 'How do I reverse image search a photo?', a: 'Paste the direct image link into the helper and open Google Lens, TinEye, Bing or Yandex. For a file on your device, open an engine\'s upload page and drop the file there.' },
    { q: 'Which reverse image search is best?', a: 'No single engine finds everything. Different engines index different parts of the web, so checking two or three gives the best chance of finding the earliest copy.' },
    { q: 'What if a reverse image search finds nothing?', a: 'It does not prove the picture is new or genuine. Many images are simply not indexed. Combine the result with other checks such as metadata and the source of the post.' },
  ],
  'tool-headline-checklist': [
    { q: 'How can I tell if a news story is reliable?', a: 'Check who published it, whether an author or organisation is named, the date, whether it links to a primary source, and whether independent outlets report the same facts.' },
    { q: 'Does the checklist say if a story is true?', a: 'No. It shows how many basic verification steps you have completed and which are still open. It cannot judge the truth of a claim.' },
    { q: 'What should I do before sharing a viral post?', a: 'Search the main claim in a fact-check database, trace any photo or video to its origin, and read what other sources say about the publisher.' },
  ],
  'tool-password-checker': [
    { q: 'How long should a strong password be?', a: 'Length matters most. A random passphrase of four or more unrelated words, or a random password of 14 or more characters, is hard to guess. Use a different one for every account.' },
    { q: 'Is it safe to type my password into a strength checker?', a: 'This checker runs in your browser and sends nothing. As a habit, test a similar password rather than one you currently use.' },
    { q: 'Is a strong password enough?', a: 'No. Add multifactor authentication where available and consider passkeys, so a leaked password alone does not open your account.' },
  ],
  'tool-text-counter': [
    { q: 'How is reading time calculated?', a: 'This tool assumes about 200 words per minute for silent reading and about 130 words per minute for speaking. Real speeds vary by person and text.' },
    { q: 'What counts as a word?', a: 'A word is a run of characters separated by spaces, which matches most word processors.' },
    { q: 'Is my text stored?', a: 'No. The text stays in your browser and is never uploaded.' },
  ],
  'tool-domain-lookup': [
    { q: 'How can I find out how old a website is?', a: 'Enter the domain in the lookup. It shows the registration date from public RDAP data, plus the last change, expiry date and registrar when the registry provides them.' },
    { q: 'How do I check when a domain expires?', a: 'Enter the domain in the lookup above. The expiry date is shown when the registry publishes it in its RDAP record; some country-code registries do not.' },
    { q: 'Does a new domain mean a site is a scam?', a: 'No. Age is only one clue. Check who the publisher is, what independent sources say about the site, and how it looked in the past.' },
    { q: 'Why is the owner name hidden?', a: 'Many registrars redact owner details for privacy. This is normal and does not by itself mean something is wrong.' },
  ],
  'tool-wayback-links': [
    { q: 'How do I see an old version of a web page?', a: 'Paste the address into the generator and open the calendar of saved copies in the Internet Archive\'s Wayback Machine, or the earliest copy.' },
    { q: 'How do I save a page to the Wayback Machine?', a: 'Use the Save Page Now link the generator builds. It stores a fresh public copy of the page today.' },
    { q: 'Why is a page missing from the archive?', a: 'The archive does not hold every page, and some owners ask for exclusion. A missing copy does not mean a page never existed.' },
  ],
  'tool-text-compare': [
    { q: 'How do I compare two versions of a text?', a: 'Paste the original on the left and the changed version on the right. Added words are highlighted green and removed words red.' },
    { q: 'Can I check if a web page was edited after publishing?', a: 'Yes. Copy the text from an older archived copy and from the live page, then compare them here.' },
    { q: 'Is my text sent anywhere?', a: 'No. The comparison runs in your browser.' },
  ],
  'tool-ai-text-checklist': [
    { q: 'Can you tell if text was written by AI?', a: 'Not reliably. AI text detectors make mistakes in both directions, so this page gives no verdict. It lists checks on sources and facts that matter whoever wrote the text.' },
    { q: 'What are signs of unedited chatbot text?', a: 'Leftover phrases such as a refusal line, a statement about lacking internet access, or unfilled placeholders in square brackets. Their absence proves nothing.' },
    { q: 'How do I check citations in a text?', a: 'Search for the title and authors of each cited study or book. Chatbots are known to invent plausible-looking references.' },
  ],
};

/** Date the tool pages last changed (used as sitemap lastmod). */
export const TOOLS_UPDATED = '2027-01-01';

export const TOOLS_HUB = {
  id: 'tools',
  title: 'Free Online Tools for Checking Images, Links and Text',
  description:
    'Free browser tools: QR code reader, EXIF viewer, reverse image search, password checker, word counter, domain age, Wayback links and text compare.',
};

export function toolById(id: string): ToolDef | undefined {
  return TOOLS.find((t) => t.id === id);
}

export function toolPath(t: ToolDef): string {
  return `/tools/${t.slug}`;
}

/** Plain HTML for crawlers (the React page shows the same text). */
export function toolCrawlerHtml(t: ToolDef, esc: (v: unknown) => string, baseUrl: string): string {
  const body = t.sections
    .map((s) => `<section><h2>${esc(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</section>`)
    .join('');
  const rel = `<section><h2>Related guides</h2><ul>${t.related
    .map((r) => `<li><a href="${esc(baseUrl)}/article/${esc(r.slug)}">${esc(r.title)}</a></li>`)
    .join('')}</ul></section>`;
  const faqs = (TOOL_FAQS[t.id] || []).map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('');
  return body + (faqs ? `<section><h2>Frequently asked questions</h2>${faqs}</section>` : '') + rel;
}

export function hubCrawlerHtml(esc: (v: unknown) => string, baseUrl: string): string {
  return `<section><h2>Tools</h2><ul>${TOOLS.map(
    (t) => `<li><a href="${esc(baseUrl)}${esc(toolPath(t))}">${esc(t.name)}</a> — ${esc(t.short)}</li>`
  ).join('')}</ul></section>`;
}
