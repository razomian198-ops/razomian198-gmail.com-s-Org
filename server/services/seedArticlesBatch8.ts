import type { EditorialArticle, EditorialAuthor } from './types.ts';

/** Batch 8: written for a search need seen in keyword data. Every point is tied to a linked source. */
const author: EditorialAuthor = {
  id: 'author-factinfolive',
  name: 'FactInfoLive',
  role: 'Editorial team (AI-assisted)',
  bio: 'Articles are researched from linked sources with AI assistance.',
};

const PUBLISHED = '2026-12-31T06:00:00.000Z';

export const BATCH_8_ARTICLES: EditorialArticle[] = [
  {
    id: 'art-b8-qr-code-scams',
    slug: 'qr-code-scams-how-to-check-a-qr-code-before-you-scan',
    type: 'guide',
    title: 'QR Code Scams: How to Check a Code Before You Scan',
    subtitle: 'Where fake QR codes turn up, how to check one, and what to do if you already scanned it, based on FTC, FBI and UK NCSC advice.',
    content: `### Short answer
A QR code is a link you cannot read before your phone decodes it. Do not scan one from an email, text or package you were not expecting. For a code in a public place, read the web address your phone shows before you open it, and stop if the page asks for more information than the task needs.

### Where the US and UK advice says fake codes show up
- On parking meters: the US Federal Trade Commission (FTC) reports scammers covering real QR codes with their own.
- In emails and texts: the FTC describes messages about a delivery that failed, a problem with your account or suspicious activity, with a QR code to "fix" it.
- On unexpected packages: the FTC and the FBI describe parcels you did not order, often with no sender, containing a note that asks you to scan a code.
- In fake traffic notices: in April 2026 the FTC warned about texts that look like an official court or traffic notice and ask you to scan a code to pay.

### What can happen if you scan a bad code
The FTC says the code can lead to a spoofed website that looks real, where anything you type, such as a password, can be stolen. It says a code can also lead to malware that takes information from your phone. The FBI gives the same two risks for codes sent in unordered packages: a request for personal or financial details, or malicious software.

### How to check a QR code before you open it
1. Ask whether you expected it. If the code arrived in a message or parcel you did not ask for, do not scan it.
2. In a car park or station, look at whether the code is a sticker placed over another one. This is our practical suggestion based on the parking meter reports.
3. Scan with the camera or scanner built into your phone. The UK National Cyber Security Centre (NCSC) recommends this over a downloaded scanner app.
4. Read the address before opening it. The FTC advises looking for misspellings or a switched letter.
5. If a message says you owe money or your account has a problem, do not use the code. Contact the company or court through a website or phone number you already know is real.
6. Stop if the page asks for more information than the task needs, or if someone then calls you about it. The NCSC names both as warning signs.

### Are restaurant menu codes dangerous?
The NCSC says QR codes used in pubs and restaurants are probably safe to scan, and that codes in open spaces such as stations and car parks might be riskier. It also says QR code fraud is relatively small compared with other kinds of cyber fraud, while warning that it is seeing more QR codes inside phishing emails.

### Why scammers use QR codes in emails
The NCSC gives three reasons: the code hides the link from a reader who has learned to distrust odd addresses, some email security tools do not scan images, and people tend to scan with a personal phone that may have less protection than a work computer.

### If you already scanned it
- If you only opened the page, close it and do not enter anything or install anything.
- If you typed a username and password, change that password right away and turn on two-factor authentication (FTC).
- If you gave card or bank details, check your statements for transactions you did not make, and contact your bank or card company.
- In the United States, report it at ReportFraud.ftc.gov. The FBI asks for reports about QR code packages at ic3.gov. If your identity was used, the FTC points to IdentityTheft.gov.
- Keep your phone's software up to date (FTC).

### A free check for the website
If the code is in a picture or screenshot, our QR code reader shows the address inside without opening it: https://factinfolive.com/tools/qr-code-reader

If you are unsure about a web address, you can look up when its domain was registered with our free tool: https://factinfolive.com/tools/domain-age-lookup
A recently registered domain does not prove a scam, and an old one does not prove a site is safe.

### Related reading
How to spot a phishing email: https://factinfolive.com/article/how-to-spot-a-phishing-email-and-what-to-do-ftc-advice
What multifactor authentication is: https://factinfolive.com/article/what-is-multifactor-authentication-mfa-why-a-password-is-not-enough-cisa

### Limits of this guide
The sources are US and UK government pages, so reporting routes in other countries differ. We did not test any QR code or scanner app for this article. This is general information, not legal or financial advice.

### Sources
FTC, "Scammers hide harmful links in QR codes to steal your information" (December 2023): https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information
FTC, "Scam alert: QR code on an unexpected package" (January 2025): https://consumer.ftc.gov/consumer-alerts/2025/01/scam-alert-qr-code-unexpected-package
FTC, "That text about a traffic violation is probably a scam" (April 2026): https://consumer.ftc.gov/consumer-alerts/2026/04/text-about-traffic-violation-probably-scam
FBI, "Unsolicited Packages Containing QR Codes Used to Initiate Fraud Schemes" (31 July 2025): https://www.fbi.gov/investigate/cyber/alerts/2025/unsolicited-packages-containing-qr-codes-used-to-initiate-fraud-schemes
UK National Cyber Security Centre, "QR Codes - what's the real risk?" (8 February 2024): https://www.ncsc.gov.uk/blog-post/qr-codes-whats-real-risk`,
    author,
    category: 'technology',
    tags: ['QR code scam', 'Quishing', 'Phishing', 'Online safety', 'How-to'],
    status: 'published',
    publishedAt: PUBLISHED,
    updatedAt: '2026-12-31T19:00:00.000Z',
    readingTimeMinutes: 3,
    isAiAssisted: true,
    seoMetadata: {
      seoTitle: 'QR Code Scams: How to Check a Code Before You Scan',
      metaDescription: 'How QR code scams work, how to check a code before you scan, and what to do if you already scanned one. Based on FTC, FBI and UK NCSC advice.',
      focusKeyword: 'qr code scam',
      schemaType: 'BlogPosting',
    },
  },
  {
    id: 'art-b8-website-legit',
    slug: 'how-to-check-if-a-website-is-legit',
    type: 'guide',
    title: 'Is This Website Legit? How to Check Before You Buy',
    subtitle: 'A short set of checks for an online shop you do not know, based on US FTC and UK NCSC shopping advice and free public lookup tools.',
    content: `### Short answer
No single sign proves a website is genuine. Before you pay a shop you do not know, search its name with the word "scam" or "complaint", check how it wants to be paid, and use a payment method that lets you dispute the charge. A padlock or https in the address is not enough.

### 1. Reach the shop yourself
The UK National Cyber Security Centre (NCSC) says criminals use emails, text messages, social media posts and online adverts to send people to fake shops. It advises typing the official address into your browser, or searching for the organisation yourself and taking care to choose the correct site, instead of following a link you were sent.

### 2. Search for other people's experiences
The US Federal Trade Commission (FTC) suggests searching for the company or product name plus the words "complaint" or "scam". It also advises reading reviews from several sources and not relying on star ratings alone, because some reviews are fake or misleading.

### 3. Do not trust the padlock on its own
The FTC says the "s" in https means the connection is encrypted, but it does not mean the site is legitimate. Scammers know how to encrypt their sites too.

### 4. Look at how it wants to be paid
The FTC says never to buy from an online seller that insists you can only pay with gift cards, a wire transfer, a payment app or cryptocurrency. The NCSC says never to pay by direct bank transfer.

### 5. Read the delivery and refund information
The FTC advises finding out whether you can return the item for a full refund, who pays return shipping, how many days you have and whether there is a restocking fee. It also warns that expensive brand-name items offered at bargain prices could be counterfeit or stolen.

### 6. Check the address with free tools
- Google Safe Browsing site status shows whether Google currently finds a site dangerous to visit: https://transparencyreport.google.com/safe-browsing/search
- ICANN Lookup shows the current registration data for a domain name: https://lookup.icann.org/en
- Our domain age tool shows when a domain was registered: https://factinfolive.com/tools/domain-age-lookup

These checks have limits. In our view, a site that is not flagged as dangerous can still be a dishonest shop, and an old domain does not prove a site is safe. Treat a very new domain as a reason to look harder, not as proof of a scam.

### How to pay more safely
- The FTC says paying by credit card gives the best protection if there is a scam or another problem.
- The NCSC says UK credit card purchases of a single item costing more than £100 and up to £30,000 may have extra protection under Section 75 of the Consumer Credit Act. Debit cards offer less, though a chargeback claim might be possible.
- The NCSC suggests paying through a service such as Apple Pay, Google Pay or PayPal to avoid giving your card details to the shop. Check the service's terms to see what purchase protection it gives.
- Check out as a guest if you can, and give only the details the purchase needs (NCSC).

### If you already paid
- Contact your bank or card company straight away, using its official website, app or phone number.
- With a credit card in the US, the FTC says you can dispute a charge for goods that never arrived. Call at once and send a letter that reaches the card company within 60 days of the day it mailed the first bill showing the error.
- Keep the order details, messages and statements.
- Report it: in the US at ReportFraud.ftc.gov. In England, Wales and Northern Ireland use Report Fraud, and in Scotland contact Police Scotland. The NCSC also takes reports of suspicious websites.

### Related reading
How to spot a phishing email: https://factinfolive.com/article/how-to-spot-a-phishing-email-and-what-to-do-ftc-advice
QR code scams: https://factinfolive.com/article/qr-code-scams-how-to-check-a-qr-code-before-you-scan
Who registered a domain: https://factinfolive.com/article/how-to-look-up-who-registered-a-domain-icann-lookup-rdap

### Limits of this guide
The sources are US and UK pages, so your rights and reporting routes may differ elsewhere. We did not test any shop or lookup tool for this article. This is general information, not legal or financial advice.

### Sources
FTC, "Online Shopping" (May 2023): https://consumer.ftc.gov/articles/online-shopping
UK National Cyber Security Centre, "Shopping and paying safely online" (reviewed November 2026): https://www.ncsc.gov.uk/sites/default/files/2026-11/Shopping-and-paying-safely-online.pdf
Google Transparency Report, "Safe Browsing site status": https://transparencyreport.google.com/safe-browsing/search
ICANN, "Registration data lookup tool": https://lookup.icann.org/en`,
    author,
    category: 'technology',
    tags: ['Is this website legit', 'Online shopping scam', 'Fake website', 'Online safety', 'How-to'],
    status: 'published',
    publishedAt: '2027-01-01T06:00:00.000Z',
    updatedAt: '2027-01-01T06:00:00.000Z',
    readingTimeMinutes: 3,
    isAiAssisted: true,
    seoMetadata: {
      seoTitle: 'Is This Website Legit? How to Check Before You Buy',
      metaDescription: 'How to check if a website is legit before you buy: search the shop, check payment and refund terms, use free lookup tools. Based on FTC and NCSC advice.',
      focusKeyword: 'is this website legit',
      schemaType: 'BlogPosting',
    },
  },
];
