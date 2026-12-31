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
];
