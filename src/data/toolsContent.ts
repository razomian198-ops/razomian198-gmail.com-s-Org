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
    id: 'tool-image-metadata',
    slug: 'image-metadata-viewer',
    name: 'Image Metadata (EXIF) Viewer',
    short: 'See the camera, date and GPS data stored inside a photo. Runs in your browser.',
    title: 'Image Metadata (EXIF) Viewer — Free, Private, In Your Browser',
    description:
      'Check the EXIF data inside a JPEG photo: camera, date taken, GPS position and software. Nothing is uploaded; the file is read in your browser.',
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
      { slug: 'how-to-verify-breaking-news-online-checklist', title: 'How to verify breaking news online: a checklist' },
    ],
  },
  {
    id: 'tool-reverse-image-search',
    slug: 'reverse-image-search',
    name: 'Reverse Image Search Helper',
    short: 'Open Google Lens, TinEye, Bing and Yandex for one image in a click.',
    title: 'Reverse Image Search Helper — Google Lens, TinEye, Bing, Yandex',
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
    title: 'News & Headline Checklist — Is This Story Worth Sharing?',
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
      { slug: 'how-to-verify-breaking-news-online-checklist', title: 'How to verify breaking news online: a checklist' },
      { slug: 'how-to-use-google-fact-check-explorer-to-check-a-claim', title: 'How to use Google Fact Check Explorer to check a claim' },
      { slug: 'lateral-reading-how-fact-checkers-check-a-website', title: 'Lateral reading: how fact-checkers check a website' },
    ],
  },
  {
    id: 'tool-password-checker',
    slug: 'password-strength-checker',
    name: 'Password Strength Checker & Generator',
    short: 'Estimate how guessable a password is and generate a strong passphrase. Private, nothing is sent.',
    title: 'Password Strength Checker & Generator — Private, In Your Browser',
    description:
      'Check how guessable a password is, see what weakens it and generate a random password or passphrase. Everything runs in your browser; nothing is sent anywhere.',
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
    title: 'Word Counter, Character Counter & Reading Time Calculator',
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
      { slug: 'how-to-verify-breaking-news-online-checklist', title: 'How to verify breaking news online: a checklist' },
      { slug: 'troubleshooting-ai-hallucinations-guide', title: 'Troubleshooting AI hallucinations: a guide' },
    ],
  },
];

export const TOOLS_HUB = {
  id: 'tools',
  title: 'Free Online Tools: Image Metadata, Reverse Image Search, Password Checker',
  description:
    'Free browser-based tools from FactInfoLive: image metadata viewer, reverse image search helper, headline checklist, password strength checker and word counter. No sign-up, nothing uploaded.',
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
  return body + rel;
}

export function hubCrawlerHtml(esc: (v: unknown) => string, baseUrl: string): string {
  return `<section><h2>Tools</h2><ul>${TOOLS.map(
    (t) => `<li><a href="${esc(baseUrl)}${esc(toolPath(t))}">${esc(t.name)}</a> — ${esc(t.short)}</li>`
  ).join('')}</ul></section>`;
}
