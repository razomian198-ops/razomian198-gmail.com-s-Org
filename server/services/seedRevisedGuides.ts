import type { EditorialArticle, EditorialAuthor } from './types.ts';

/** Older guides, rewritten so that every factual point is tied to a linked source. */
const author: EditorialAuthor = {
  id: 'author-factinfolive',
  name: 'FactInfoLive',
  role: 'Editorial team (AI-assisted)',
  bio: 'Articles are researched from linked sources with AI assistance.',
};

const FIRST_PUBLISHED = '2026-10-29T12:00:00.000Z';
const REWRITTEN = '2026-12-28T07:00:00.000Z';

const base = { author, status: 'published' as const, publishedAt: FIRST_PUBLISHED, updatedAt: REWRITTEN, isAiAssisted: true };

export const REVISED_GUIDES: EditorialArticle[] = [
  {
    ...base,
    id: 'art-guide-osint',
    updatedAt: '2027-01-02T07:00:00.000Z',
    slug: 'how-to-verify-breaking-news-online-checklist',
    type: 'guide',
    title: 'How to Verify Breaking News Before You Share It',
    subtitle: 'Why early reports are often wrong, which words to watch for, and a short checklist for claims, photos and videos that are spreading fast.',
    content: `### Short answer
Before you share a breaking claim, stop, find out who is behind it, look for better coverage, and trace the claim, photo or video back to where it came from. If you cannot do that yet, wait.

### Why early reports are often wrong
The News Literacy Project explains that after a big event there is often a gap between what people want to know and what has been verified, and unconfirmed claims rush in to fill it. It warns that bad actors use these moments to spread falsehoods, and that early details may turn out to be wrong.
WNYC's On the Media made a "Breaking News Consumer's Handbook" in 2013. Its advice includes:
- Expect news outlets to get some things wrong right after an event.
- Be careful with anonymous sources.
- Be careful with a story whose only source is another news outlet.
- Read the wording. "We are receiving reports" means something is not confirmed yet.
- Prefer outlets close to the event, and compare more than one.
- Do not repost by reflex. If you share it, you are passing the claim on too.

### The four SIFT moves
Mike Caulfield's SIFT method has four moves:
1. Stop. Ask whether you know the website or source, and pause before reacting or sharing.
2. Investigate the source. Find out what you are reading before you read it, including who is behind it.
3. Find better coverage. Look for trusted reporting or analysis on the same claim and see what the consensus is.
4. Trace claims, quotes and media back to the original context, to check that the version you saw presents them accurately.

### Four questions for a photo or clip from a member of the public
The Verification Handbook chapter by Claire Wardle lists four things to check:
- Provenance: is this the original piece of content? A reverse image search helps to find earlier copies.
- Source: who uploaded it? The aim is to identify the original uploader and, for journalists, to get in touch.
- Date: when was it created? The upload date is not necessarily the date it was filmed.
- Location: where was it created? Compare what you see with maps and satellite imagery.
The same chapter says no technology can automatically verify user-generated content with 100 percent certainty.

### Extra care with video
The handbook's video chapter, by Malachy Browne, warns that videos are often copied and re-uploaded, so look for the earliest version. It also says that one piece of evidence alone is not enough to verify a video, and that weather records can help but are not sufficient to confirm a date.

### A 5-step checklist
- Who posted it first, as far as you can tell?
- Has an independent, established newsroom or an official body reported the same thing?
- Does a reverse image search show the picture in an older or unrelated story?
- Do the landmarks, signs and language fit the place being claimed?
- For an official statement, can you find it on the organisation's own website, not only in a screenshot?
If several answers are missing, treat the claim as unconfirmed.

### Common questions
How can I tell if breaking news is real?
Check whether an independent, established newsroom or an official body reports the same thing, and trace the claim, photo or video to where it first appeared. One search is often a good start.
Should I wait before sharing?
If you cannot confirm it, yes. Verification takes time, and the News Literacy Project advises following developments over time rather than relying on the first account.
Can a tool verify a photo or video for me?
Not with certainty. Tools can help you find earlier copies or read file details, but you still have to check the source, date and place.

### Free tools on this site
- Reverse image search helper: https://factinfolive.com/tools/reverse-image-search
- Image metadata viewer: https://factinfolive.com/tools/image-metadata-viewer
- Headline checklist: https://factinfolive.com/tools/headline-checklist

### Limits of this guide
The handbook is an older publication, so some tools and platform features it mentions may have changed. This guide was not tested by FactInfoLive on a live news event.

### Sources
The News Literacy Project, "Breaking news checklist": https://newslit.org/tips-tools/breaking-news-checklist/
WNYC On the Media, "The Breaking News Consumer's Handbook" (2013): https://wnyc.org/story/breaking-news-consumers-handbook-pdf/
Mike Caulfield, "SIFT (The Four Moves)": https://hapgood.us/2019/06/19/sift-the-four-moves/
Verification Handbook, "Verifying User-Generated Content": https://datajournalism.com/read/handbook/verification-1/verifying-user-generated-content
Verification Handbook, "Verifying Video": https://datajournalism.com/read/handbook/verification-1/verifying-video`,
    category: 'fact-checks',
    tags: ['Fact-Checking', 'Verification', 'Breaking News', 'Media Literacy'],
    readingTimeMinutes: 4,
    seoMetadata: {
      seoTitle: 'How to Verify Breaking News Before You Share It',
      metaDescription: 'Why early reports are often wrong and how to check a breaking news claim, photo or video: SIFT, key questions and a 5-step checklist, with sources.',
      focusKeyword: 'how to verify breaking news',
      schemaType: 'BlogPosting',
    },
  },
  {
    ...base,
    id: 'art-guide-ai-hallucinations',
    slug: 'troubleshooting-ai-hallucinations-guide',
    type: 'guide',
    title: 'Fake AI Citations: How to Check if a Reference Is Real',
    subtitle: 'Chatbots can produce references that look right and do not exist. Here is how to check one, and what a published study found.',
    content: `### Short answer
Search for the exact title and the authors in a scholarly index or on the publisher's site. If you cannot find a work that matches both, do not cite it. If you can find it, open it and check that the details and the claim match.

### What one study found
William Walters and Esther Wilder asked ChatGPT to write short literature reviews in the first week of April 2023, then checked 636 citations. Their paper in Scientific Reports found:
- 55% of the GPT-3.5 citations and 18% of the GPT-4 citations were fabricated.
- Among the citations that were real, 43% from GPT-3.5 and 24% from GPT-4 had substantive errors.
These figures describe two older models under one test. They are not error rates for any current chatbot.

### How to check a reference
1. Search the exact title in Google Scholar, PubMed or your library's database.
2. Count it as real only if a work matches both the title and the authors, which is the test the researchers used.
3. If it has a DOI, open it and confirm that it leads to the same title and authors.
4. To find a DOI from a full reference, paste it into Crossref's Simple Text Query form. No match does not prove the work is fake, because a match can fail when the information is incomplete or the work is not registered with Crossref.
5. Check the journal volume and issue on the publisher's site if the work is still missing.
6. Read the source itself. A real paper can still be cited for something it does not say.

### When asking a chatbot
Give it the documents you want it to use and ask it to say when they do not support a point. This can make checking easier, but it does not replace checking each reference yourself.

### Related reading
Why chatbots make things up: https://factinfolive.com/article/why-do-ai-chatbots-hallucinate-what-openai-research-says

### Sources
Walters and Wilder, "Fabrication and errors in the bibliographic citations generated by ChatGPT", Scientific Reports 13, 14045 (2023): https://pmc.ncbi.nlm.nih.gov/articles/PMC10484980
Crossref, "Simple Text Query": https://www.crossref.org/documentation/retrieve-metadata/simple-text-query`,
    category: 'science',
    tags: ['AI Literacy', 'Citations', 'Hallucinations', 'Research'],
    readingTimeMinutes: 3,
    seoMetadata: {
      seoTitle: 'Fake AI Citations: How to Check if a Reference Is Real',
      metaDescription: 'How to check whether a citation from ChatGPT or another chatbot is real, step by step, plus what a study of 636 citations found.',
      focusKeyword: 'how to check if a citation is real',
      schemaType: 'BlogPosting',
    },
  },
  {
    ...base,
    id: 'art-guide-1',
    slug: 'how-to-read-clinical-preprints-without-being-misled',
    type: 'guide',
    title: 'What Is a Preprint? How to Read One Without Being Misled',
    subtitle: 'Preprints share research before peer review. Learn what that means before you believe or repeat a health headline.',
    content: `### Short answer
A preprint is a research paper posted online before it has been certified by peer review. It can be useful and early, and it can also be wrong or change later.

### What medRxiv says about its own preprints
medRxiv, a preprint server for health sciences, says that the articles it posts are not certified by scientific peer review and might contain errors. It says they should not be used to directly inform clinical decision-making, and it asks journalists to stress that the work has not yet been evaluated by the medical community. It also says preprints cannot be removed once posted, only withdrawn.

### Why it matters
An editorial on preprints in PubMed Central warns that they may pose a risk and can even be a source of public health misinformation.

### Five questions to ask
1. Has it since been published in a peer-reviewed journal? Look for a newer version.
2. Was the study done in people, in animals or in cells?
3. How many participants were there, and was there a comparison group?
4. What was actually measured? The US Food and Drug Administration defines a surrogate endpoint as a substitute for a direct measure of how a patient feels, functions or survives. A change in a lab value is not automatically a benefit you would notice.
5. Who funded the work, and what conflicts of interest do the authors declare?

### What this guide is not
This is about reading research claims. It is not medical advice. Talk to a qualified health professional before changing any treatment.

### Sources
medRxiv, "Frequently Asked Questions": https://medrxiv.org/about/FAQ
Editorial on preprints, PubMed Central: https://pmc.ncbi.nlm.nih.gov/articles/PMC8348262
US Food and Drug Administration, "Surrogate Endpoint Resources": https://fda.gov/drugs/development-resources/surrogate-endpoint-resources-drug-and-biologic-development`,
    category: 'health',
    tags: ['Science Literacy', 'Preprints', 'Peer Review', 'Research Guide'],
    readingTimeMinutes: 3,
    seoMetadata: {
      seoTitle: 'What Is a Preprint? How to Read One Carefully',
      metaDescription: 'What a preprint is, what medRxiv warns about, and five questions to ask before believing a health headline based on one.',
      focusKeyword: 'what is a preprint',
      schemaType: 'BlogPosting',
    },
  },
  {
    ...base,
    id: 'art-guide-football-analytics',
    slug: 'understanding-football-analytics-xg-guide',
    type: 'sports-analysis',
    title: 'What Is xG in Football? Expected Goals, PPDA and Field Tilt',
    updatedAt: '2026-12-31T06:00:00.000Z',
    subtitle: 'What expected goals means, how it is calculated and what it cannot tell you, plus PPDA and field tilt, using the definitions of the data companies.',
    content: `### Short answer
xG (expected goals) rates how likely a shot is to be scored, on a scale from 0 to 1. PPDA shows how many passes a team lets its opponent make before trying to win the ball. Field tilt shows which team had more of the play near the other goal.

### What is xG in football?
Opta says xG measures the quality of a chance by calculating the likelihood that it will be scored, using information on similar shots in the past. Zero means a shot that cannot be scored and one means a shot a player would be expected to score every time.
Opta gives this example: a chance inside the box worth 0.1 xG would, on average, be scored once in every ten such shots.

### How is xG calculated?
Opta says its model is trained on nearly one million past shots and looks at more than 20 factors. The main ones it lists are:
- distance and angle to the goal
- where the goalkeeper is and how clear the shooter's view of goal is
- pressure from defenders
- the type of shot, such as a header or a volley
- the pattern of play, such as open play, a fast break or a free kick
- the action before the shot, such as a through ball or a cross
Penalties get one fixed value. Opta's women's competitions are measured with a separate model trained on women's matches.
Providers do not use identical values: Opta's explainer gives a penalty 0.79 xG, while a Stats Perform article gives 0.76. Compare numbers from one source at a time.

### What a match xG total does not tell you
A team with a higher xG total in one match did not necessarily deserve to win. Opta says xG measures chance quality, not the expected result. A player who has scored more than his xG is also not due to score less to even things out: the goals already scored stay scored.

### xG, xA and xGOT
- xG: the chance before the shot is taken.
- xA (expected assists): Opta's measure of how likely a completed pass is to become a goal assist.
- xGOT (expected goals on target): a measure that also uses where in the goal an on-target shot was heading, so a shot into the top corner counts for more than one down the middle. Stats Perform calls xG a pre-shot model and xGOT a post-shot model.

### PPDA (passes per defensive action)
In Opta's definition, PPDA is the number of opposition passes allowed outside the pressing team's own defensive third, divided by the pressing team's defensive actions in the same area. The defensive actions are fouls, tackles, interceptions, challenges and blocked passes. A lower number means fewer passes were allowed for each action, which points to more active pressing.

### Field tilt
Field tilt compares the two teams' share of passes and touches near the opponent's goal. The data company Driblab bases its version on the last 35 metres of the pitch. Other providers may draw the area differently.

### How to use them together
A team can have a lot of the ball and still create little. Look at possession, field tilt and xG side by side, and remember that one match is a small sample.

### Common questions
What does 0.5 xG mean?
On average, shots like that are scored about half the time.
Is a higher xG always better?
It means better chances were created, not that the team scored or won.
Is a lower PPDA better?
It points to more active pressing. It does not say whether the pressing worked.

### Sources
Opta Analyst, "What is expected goals (xG)?": https://theanalyst.com/articles/what-is-expected-goals-xg
Opta Analyst, "Opta football stats definitions": https://theanalyst.com/articles/opta-football-stats-definitions
Stats Perform, "Expected Goals (xG): The Football Metric Changing Analysis": https://www.statsperform.com/insights/expected-goals-xg-the-football-metric-changing-analysis-betting-and-fan-engagement/
Stats Perform, "Introducing Expected Goals on Target (xGOT)": https://www.statsperform.com/insights/introducing-expected-goals-on-target-xgot/
Driblab, "Field Tilt: percentage of passes and touches in the final third": https://www.driblab.com/blog/field-tilt-percentage-of-passes-and-touches-in-the-final-third`,
    category: 'sports',
    tags: ['Football', 'xG', 'PPDA', 'Field Tilt', 'Sports Analytics'],
    readingTimeMinutes: 3,
    seoMetadata: {
      seoTitle: 'What Is xG in Football? Expected Goals Explained',
      metaDescription: 'What xG means in football, how expected goals is calculated and what it cannot tell you, plus PPDA and field tilt. With Opta and Stats Perform sources.',
      focusKeyword: 'what is xg in football',
      schemaType: 'BlogPosting',
    },
  },
];
