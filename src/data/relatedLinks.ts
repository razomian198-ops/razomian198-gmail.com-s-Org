import { TOOLS, toolPath } from './toolsContent.ts';

/** Hand-picked "read next" links shown under each article: related articles and, where useful, one free tool. */
const RELATED: Record<string, string[]> = {
  'how-to-reverse-image-search-on-iphone': ['how-to-reverse-image-search-check-if-photo-is-real', 'how-to-check-if-an-image-is-ai-generated-synthid-content-credentials', 'tool-reverse-image-search'],
  'how-to-reverse-image-search-check-if-photo-is-real': ['how-to-reverse-image-search-on-iphone', 'how-to-check-if-an-image-is-ai-generated-synthid-content-credentials', 'tool-image-metadata'],
  'how-to-check-if-an-image-is-ai-generated-synthid-content-credentials': ['how-to-spot-a-deepfake-what-mit-and-northwestern-researchers-say', 'how-to-reverse-image-search-check-if-photo-is-real', 'tool-image-metadata'],
  'how-to-spot-a-deepfake-what-mit-and-northwestern-researchers-say': ['how-to-check-if-an-image-is-ai-generated-synthid-content-credentials', 'how-to-verify-breaking-news-online-checklist', 'tool-reverse-image-search'],
  'what-is-multifactor-authentication-mfa-why-a-password-is-not-enough-cisa': ['what-are-passkeys-how-they-work-and-their-limits', 'how-to-spot-a-phishing-email-and-what-to-do-ftc-advice', 'tool-password-checker'],
  'what-are-passkeys-how-they-work-and-their-limits': ['what-is-multifactor-authentication-mfa-why-a-password-is-not-enough-cisa', 'how-to-spot-a-phishing-email-and-what-to-do-ftc-advice', 'tool-password-checker'],
  'how-to-check-if-a-website-is-legit': ['how-to-look-up-who-registered-a-domain-icann-lookup-rdap', 'how-to-spot-a-phishing-email-and-what-to-do-ftc-advice', 'qr-code-scams-how-to-check-a-qr-code-before-you-scan', 'tool-domain-lookup'],
  'qr-code-scams-how-to-check-a-qr-code-before-you-scan': ['how-to-spot-a-phishing-email-and-what-to-do-ftc-advice', 'what-is-multifactor-authentication-mfa-why-a-password-is-not-enough-cisa', 'tool-qr-reader', 'tool-domain-lookup'],
  'how-to-spot-a-phishing-email-and-what-to-do-ftc-advice': ['how-to-check-if-a-website-is-legit', 'qr-code-scams-how-to-check-a-qr-code-before-you-scan', 'how-to-spot-a-tech-support-scam-and-what-to-do-ftc-advice', 'what-is-multifactor-authentication-mfa-why-a-password-is-not-enough-cisa', 'tool-domain-lookup'],
  'how-to-spot-a-tech-support-scam-and-what-to-do-ftc-advice': ['how-to-spot-a-phishing-email-and-what-to-do-ftc-advice', 'what-are-passkeys-how-they-work-and-their-limits', 'tool-password-checker'],
  'how-to-look-up-who-registered-a-domain-icann-lookup-rdap': ['how-to-check-if-a-website-is-legit', 'lateral-reading-how-fact-checkers-check-a-website', 'how-to-use-the-wayback-machine-see-old-versions-of-a-web-page', 'tool-domain-lookup'],
  'how-to-use-the-wayback-machine-see-old-versions-of-a-web-page': ['how-to-look-up-who-registered-a-domain-icann-lookup-rdap', 'lateral-reading-how-fact-checkers-check-a-website', 'tool-wayback-links'],
  'lateral-reading-how-fact-checkers-check-a-website': ['how-to-check-if-a-website-is-legit', 'how-to-tell-if-a-fact-checker-is-trustworthy-ifcn-principles', 'how-to-look-up-who-registered-a-domain-icann-lookup-rdap', 'tool-headline-checklist'],
  'how-to-tell-if-a-fact-checker-is-trustworthy-ifcn-principles': ['how-to-use-google-fact-check-explorer-to-check-a-claim', 'lateral-reading-how-fact-checkers-check-a-website', 'tool-headline-checklist'],
  'how-to-use-google-fact-check-explorer-to-check-a-claim': ['how-to-tell-if-a-fact-checker-is-trustworthy-ifcn-principles', 'how-to-verify-breaking-news-online-checklist', 'tool-headline-checklist'],
  'how-to-verify-breaking-news-online-checklist': ['how-to-use-google-fact-check-explorer-to-check-a-claim', 'lateral-reading-how-fact-checkers-check-a-website', 'tool-headline-checklist'],
  'do-we-use-only-10-percent-of-our-brain-myth-fact-check': ['how-to-read-clinical-preprints-without-being-misled', 'how-to-use-google-fact-check-explorer-to-check-a-claim', 'lateral-reading-how-fact-checkers-check-a-website'],
  'how-to-read-clinical-preprints-without-being-misled': ['troubleshooting-ai-hallucinations-guide', 'do-we-use-only-10-percent-of-our-brain-myth-fact-check', 'lateral-reading-how-fact-checkers-check-a-website', 'understanding-football-analytics-xg-guide'],
  'why-do-ai-chatbots-hallucinate-what-openai-research-says': ['troubleshooting-ai-hallucinations-guide', 'do-ai-text-detectors-work-what-openai-and-researchers-say', 'tool-ai-text-checklist'],
  'troubleshooting-ai-hallucinations-guide': ['why-do-ai-chatbots-hallucinate-what-openai-research-says', 'how-to-read-clinical-preprints-without-being-misled', 'tool-ai-text-checklist'],
  'do-ai-text-detectors-work-what-openai-and-researchers-say': ['why-do-ai-chatbots-hallucinate-what-openai-research-says', 'troubleshooting-ai-hallucinations-guide', 'tool-ai-text-checklist'],
  'what-is-prompt-injection-ai-security-explained': ['what-is-model-context-protocol-mcp-explained', 'why-do-ai-chatbots-hallucinate-what-openai-research-says', 'how-to-spot-a-phishing-email-and-what-to-do-ftc-advice'],
  'what-is-model-context-protocol-mcp-explained': ['what-is-prompt-injection-ai-security-explained', 'why-do-ai-chatbots-hallucinate-what-openai-research-says', 'do-ai-text-detectors-work-what-openai-and-researchers-say'],
  'understanding-football-analytics-xg-guide': ['how-to-read-clinical-preprints-without-being-misled', 'how-to-verify-breaking-news-online-checklist'],
  'why-verified-source-transparency-must-replace-algorithmic-feeds': ['lateral-reading-how-fact-checkers-check-a-website', 'how-to-verify-breaking-news-online-checklist'],
};

export interface RelatedLink {
  href: string;
  title: string;
  slug?: string; // set for articles
}

type Linkable = { slug: string; title: string; category: string };

/** Only links to pages that exist: unpublished or unknown entries are skipped. New articles fall back to their category. */
export function relatedLinks(article: Linkable, published: Linkable[]): RelatedLink[] {
  const bySlug = new Map(published.map((a) => [a.slug, a]));
  const ids = RELATED[article.slug] ?? published.filter((a) => a.category === article.category && a.slug !== article.slug).slice(0, 3).map((a) => a.slug);
  return ids.flatMap((id): RelatedLink[] => {
    const tool = TOOLS.find((t) => t.id === id);
    if (tool) return [{ href: toolPath(tool), title: `${tool.name} (free tool)` }];
    const hit = bySlug.get(id);
    return hit ? [{ href: `/article/${hit.slug}`, title: hit.title, slug: hit.slug }] : [];
  });
}
