import type { EditorialArticle, EditorialAuthor } from './types.ts';

/**
 * Batch 6: sourced security and media-literacy guides (MFA, tech support scams, deepfakes).
 * Same rules as earlier batches: every factual claim is tied to a linked source in the
 * "Sources" list, no invented numbers or quotes, and the AI-assisted flag is set honestly.
 */
const author: EditorialAuthor = {
  id: 'author-factinfolive',
  name: 'FactInfoLive',
  role: 'Editorial team (AI-assisted)',
  bio: 'Articles are researched from linked sources with AI assistance.',
};

const PUBLISHED = '2026-12-26T09:00:00.000Z';

export const BATCH_6_ARTICLES: EditorialArticle[] = [
  {
    id: 'art-b6-mfa-guide',
    slug: 'what-is-multifactor-authentication-mfa-why-a-password-is-not-enough-cisa',
    type: 'guide',
    title: 'What Is Multifactor Authentication (MFA)? Why a Password Alone Is Not Enough',
    subtitle: 'A plain-language guide based on CISA, the US cyber defense agency: what MFA is, which kinds are stronger, and where to turn it on first.',
    content: `### What does MFA stand for?
MFA stands for multifactor authentication: a sign-in that asks for more than a password.

### What MFA means
Multifactor authentication (MFA) means proving who you are in more than one way. CISA describes it as a second method to verify your identity on top of your password. The same idea goes by several names, including two-step authentication, 2-step verification and two-factor authentication.

### What "MFA required" means
If a sign-in screen says MFA is required, it is asking you to add or use a second verification method before it lets you in. For work or school accounts, Microsoft explains that once an administrator turns multifactor authentication on, you need to register an additional verification method the next time you sign in to Microsoft 365. You may see a window headed "Let's keep your account secure": Microsoft says to select Next and follow the prompts.

Do this only on a sign-in page you opened yourself. A message or prompt you did not expect is a reason to stop and check, not to approve it.

If you cannot complete the second step, for example after losing or replacing your phone, Microsoft's guidance for work accounts is to contact your IT administrator. Other services have their own recovery steps, so check the help pages of the service you are signing in to.

### Why it matters
CISA's guidance says that if an account is protected only by a password, someone who gets that password can get into the account. With MFA, even if an unauthorized person steals your password, they still cannot pass the second step. CISA's consumer pages say this can help protect online purchases, bank accounts and even your identity.

### Not all MFA is equal
CISA's business guidance says a code sent to your phone or email is the easiest, simplest form of MFA, and that any MFA is better than no MFA. It also says there are more secure options. CISA's training material ranks MFA methods from strongest to weakest and puts physical tokens that use FIDO authentication at the strongest end. CISA's pages call this kind "phishing-resistant", because it is built to be much harder to trick a person into handing over.

### Where to turn it on first
CISA's advice is to look at the security settings of the accounts you use most and opt in to MFA whenever it is offered. A sensible order is the email account you use for password resets, then banking and payment accounts, then social media and shopping accounts.

### Passkeys and MFA
Passkeys are a newer way to sign in that can replace passwords. We explain how they work and where they fall short in our guide "What Are Passkeys?" on this site.

### A quick checklist
- Turn on MFA for your email first.
- Choose an authenticator app or a security key over text messages if the service offers it.
- Do not approve a login prompt you did not start.
- Keep backup codes somewhere safe and offline.

### What we could not verify
We read the CISA and Microsoft pages listed below. We did not test any particular service's MFA settings, and menus differ from site to site. The CISA ranking is shown here only as far as the pages state it: FIDO physical tokens at the strongest end. The backup-code and approval advice in the checklist is general practice, not a quote from CISA.

### Sources
Microsoft Support, "Set up multifactor authentication for your Microsoft 365 account": https://support.microsoft.com/en-us/office/account-management/set-up-your-microsoft-365-sign-in-for-multi-factor-authentication
Microsoft Support, "Verifying your identity when signing in": https://support.microsoft.com/en-us/accounts-billing/work-school/verifying-your-identity-when-signing-in
CISA, "More than a Password": https://www.cisa.gov/MFA
CISA, "Require Multifactor Authentication": https://www.cisa.gov/require-multifactor-authentication
CISA, "Why a Strong Password isn't Enough: Your Guide to Multifactor Authentication": https://cisa.gov/resources-tools/training/why-strong-password-isnt-enough-your-guide-multifactor-authentication
CISA, "Turn on MFA": https://www.cisa.gov/secure-our-world/turn-mfa`,
    author,
    category: 'technology',
    tags: ['MFA', 'Two-factor authentication', 'Cybersecurity', 'CISA', 'How-to'],
    status: 'published',
    publishedAt: PUBLISHED,
    updatedAt: '2026-12-29T07:00:00.000Z',
    readingTimeMinutes: 5,
    isAiAssisted: true,
    guideTemplate: {
      templateType: 'how-to',
      difficulty: 'beginner',
      estimatedMinutes: 10,
      prerequisites: ['Access to the accounts you want to protect', 'A phone for an authenticator app or text codes'],
    },
    seoMetadata: {
      seoTitle: 'What Does MFA Stand For? Multifactor Authentication',
      metaDescription: 'What MFA stands for, what an "MFA required" message asks you to do, which kinds are stronger and which accounts to protect first, with sources.',
      focusKeyword: 'what is multifactor authentication',
      schemaType: 'BlogPosting',
    },
  },
  {
    id: 'art-b6-tech-support-scams-guide',
    slug: 'how-to-spot-a-tech-support-scam-and-what-to-do-ftc-advice',
    type: 'guide',
    title: 'How to Spot a Tech Support Scam and What to Do If You Fell for One',
    subtitle: 'The warning signs, the safe response and where to report, based on advice from the US Federal Trade Commission.',
    content: `### What the scam is
The FTC explains that tech support scammers want you to believe something is seriously wrong with your computer, such as a virus. Their aim is to get you to pay for tech support services you do not need, to fix a problem that does not exist.

### How it reaches you
The FTC describes several routes:
- A fake pop-up warning that looks like it comes from a well-known company and urges you to call a phone number.
- A call or text message from someone pretending to be a computer technician from a well-known company.
- Search results or online ads, because scammers try to make their own sites show up when people search for tech support.
- Fake invoices or subscription renewal notices. The FTC notes that if you do not see a matching transaction for a tech support subscription, the message was a scam, so ignore and delete it.

### Warning signs
- Someone contacts you out of the blue and says your computer has a problem. A US consumer finance agency adds that phone numbers can be spoofed, so Caller ID is not proof.
- You are told to give someone control of your computer.
- You are asked to pay by giving bank, credit card or other payment details.

### What to do instead
1. Do not click links in unsolicited pop-ups or emails and do not call the number shown. The consumer finance agency advises typing the company's own web address yourself.
2. If you need tech support, go to a company you already know and trust. The FTC warns that results in a search engine are not always legitimate.
3. Never give your bank account, credit card or Social Security number to anyone who contacts you.
4. Never give remote control of your computer to someone who contacts you unexpectedly.

### If you already gave them something
The FTC says that if you gave your username and password to a tech support scammer, change your password right away, and change it on any other site where you used the same password. Create a new strong password. The FTC explains that scammers with access to your computer can install malware that may let them see everything on it, including account passwords.

### Where to report
The FTC asks people to report tech support scams at ReportFraud.ftc.gov, or by phone at 1-877-FTC-HELP (1-877-382-4357). Outside the US, use your own country's consumer protection or police fraud reporting service.

### What we could not verify
We read the FTC and consumer finance agency pages listed below and did not test any scam ourselves. Contact details and procedures can change, so confirm them on the agency site. The advice to use your own country's service outside the US is general guidance, not an FTC statement.

### Sources
FTC, "Tech Support Scams": https://www.ftc.gov/techsupportscams
FTC Consumer Advice, "How to spot a tech support scam": https://consumer.ftc.gov/articles/0557-infographic-how-spot-tech-support-scam
FTC Consumer Advice, "Tech Support Scams": https://www.consumer.ftc.gov/articles/0346-tech-support-scams
FTC Consumer Advice, "Free security scans": https://www.consumer.ftc.gov/articles/0263-free-security-scans
Consumer Financial Protection Bureau, "What you should know about tech support scams": https://www.consumerfinance.gov/about-us/blog/what-you-should-know-about-tech-support-scams`,
    author,
    category: 'fact-checks',
    tags: ['Scams', 'Tech support', 'FTC', 'Cybersecurity', 'How-to'],
    status: 'published',
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    readingTimeMinutes: 4,
    isAiAssisted: true,
    guideTemplate: {
      templateType: 'how-to',
      difficulty: 'beginner',
      estimatedMinutes: 5,
      prerequisites: ['None'],
    },
    seoMetadata: {
      seoTitle: 'How to Spot a Tech Support Scam and What to Do (FTC Advice)',
      metaDescription: 'Warning signs of tech support scams, what to do instead, how to recover if you gave a password, and where to report, based on FTC advice.',
      focusKeyword: 'tech support scam',
      schemaType: 'BlogPosting',
    },
  },
  {
    id: 'art-b6-spot-deepfakes-guide',
    slug: 'how-to-spot-a-deepfake-what-mit-and-northwestern-researchers-say',
    type: 'guide',
    title: 'How to Spot a Deepfake: What MIT and Northwestern Researchers Say',
    subtitle: 'Signs researchers point to, why none of them is foolproof, and the habit that helps most: asking basic questions about where a clip came from.',
    content: `### What a deepfake is
A deepfake is a realistic but fake video, image or audio clip of a person made with AI. The World Economic Forum notes that deepfakes are not always light-hearted or easy to spot, and that they are being used in financial and sexual crimes.

### Signs researchers point to
The MIT Media Lab's Detect Fakes project was built to show that there are many subtle signs a video has been algorithmically manipulated. In its summary of the Media Lab's tips, the World Economic Forum starts with blinking and lip movements: check whether they follow natural rhythms.

### Why no checklist is enough
Researchers are open about the limits. A summary of work by MIT and Northwestern University researchers quotes their view that there is no fool-proof method that always works. One researcher quoted by the World Economic Forum says methods like this produce false positives and false negatives. Deepfake technology keeps improving, so a sign that works today may not work next year.

### Ask basic questions instead
Northwestern's V.S. Subrahmanian says that rather than trying to decide whether something is a deepfake, basic questioning can help lead you to the right conclusion. In practice, ask:
- Who posted this first, and can I find the original source?
- Do trusted news outlets or fact-checkers report the same thing?
- Does the person's behavior in the clip match what is known about them?
- Is the clip pushing me to act or share right now?

### Use these tools too
Our guides on reverse image search and on checking whether an image is AI-generated show how to trace where a picture came from and what labels it may carry.

### What we could not verify
We read the pages listed below and did not run any detection tool ourselves. The four questions above are our own practical framing of the researchers' point about basic questioning, not a list from the researchers. We did not read the full Nature Communications paper.

### Sources
MIT Media Lab, "Detect DeepFakes": https://www.media.mit.edu/projects/detect-fakes/overview/
World Economic Forum, "How do you spot a deepfake? This is what the experts say": https://www.weforum.org/stories/2024/09/how-to-spot-deepfakes-ai/
MIT News, New Scientist clip on spotting deepfakes: https://news.mit.edu/news-clip/new-scientist-279
Northwestern McCormick, "Don't be duped: here's how to spot deepfakes": https://mccormick.northwestern.edu/news/articles/2024/10/dont-be-duped-heres-how-to-spot-deepfakes
Kellogg Insight, "How to Spot Political Deepfakes": https://insight.kellogg.northwestern.edu/article/how-to-spot-political-deepfakes`,
    author,
    category: 'fact-checks',
    tags: ['Deepfakes', 'AI', 'Media literacy', 'MIT Media Lab', 'How-to'],
    status: 'published',
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    readingTimeMinutes: 4,
    isAiAssisted: true,
    guideTemplate: {
      templateType: 'how-to',
      difficulty: 'beginner',
      estimatedMinutes: 5,
      prerequisites: ['The video, image or audio clip you want to check'],
    },
    seoMetadata: {
      seoTitle: 'How to Spot a Deepfake: What MIT and Northwestern Researchers Say',
      metaDescription: 'Signs researchers point to, why no checklist is foolproof, and the questions that help most when you meet a suspicious video or audio clip, with sources.',
      focusKeyword: 'how to spot a deepfake',
      schemaType: 'BlogPosting',
    },
  },
];
