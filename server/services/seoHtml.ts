import type { AiTool, EditorialArticle, NewsItem } from './types.ts';
import type { RouteDef } from '../../src/data/routes.ts';
import { OPINION_NOTICE, isUnsourcedOpinion } from '../../src/data/opinion.ts';
import { TOOL_FAQS, TOOLS, toolPath } from '../../src/data/toolsContent.ts';

/** Helpers that put real, crawlable content and structured data into the first HTML response. */

export const esc = (v: unknown): string =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const absUrl = (baseUrl: string, u?: string): string | undefined => {
  if (!u) return undefined;
  if (/^https?:\/\//i.test(u)) return u;
  return `${baseUrl}${u.startsWith('/') ? '' : '/'}${u}`;
};

/** JSON must not be able to close the surrounding <script> tag. */
const jsonLd = (obj: unknown): string =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

export function buildStructuredData(opts: {
  baseUrl: string;
  canonicalUrl: string;
  title: string;
  description: string;
  route?: RouteDef;
  article?: EditorialArticle;
}): string {
  const { baseUrl, canonicalUrl, title, description, route, article } = opts;
  const blocks: unknown[] = [];

  blocks.push({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'FactInfoLive',
    url: baseUrl,
    description:
      'Sourced fact checks and how-to guides, free browser tools, news links and live sports.',
    inLanguage: 'en',
  });

  const crumbs: Array<{ name: string; url: string }> = [{ name: 'Home', url: baseUrl + '/' }];
  if (article) {
    crumbs.push({ name: 'Articles', url: baseUrl + '/blogs' });
    crumbs.push({ name: article.title, url: canonicalUrl });
  } else if (route && route.path !== '/') {
    crumbs.push({ name: route.title.split('|')[0].trim(), url: canonicalUrl });
  }
  if (crumbs.length > 1) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: c.url,
      })),
    });
  }

  if (route && route.id.startsWith('tool-')) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: route.title.split('|')[0].trim(),
      url: canonicalUrl,
      description,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any (web browser)',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: 'FactInfoLive', url: baseUrl },
    });
  }

  if (route && TOOL_FAQS[route.id]) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: TOOL_FAQS[route.id].map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }

  if (article) {
    const words = article.content.split(/\s+/).filter(Boolean).length;
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title.slice(0, 110),
      description,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt || article.publishedAt,
      author: { '@type': 'Person', name: article.author?.name || 'FactInfoLive Editorial' },
      publisher: { '@type': 'Organization', name: 'FactInfoLive', url: baseUrl },
      mainEntityOfPage: canonicalUrl,
      image: absUrl(baseUrl, article.imageUrl),
      keywords: (article.tags || []).join(', ') || undefined,
      articleSection: article.category,
      wordCount: words,
      inLanguage: 'en',
    });
  }
  return blocks.map(jsonLd).join('\n    ');
}

const inline = (line: string): string =>
  esc(line.replace(/\*\*/g, '')).replace(/https?:\/\/[^\s<)]+/g, (u) => `<a href="${u}">${u}</a>`);

/** Line-based so a heading never swallows the paragraph written directly under it. */
const miniMarkdown = (src: string): string => {
  const out: string[] = [];
  let list: 'ul' | 'ol' | '' = '';
  const close = () => {
    if (list) out.push(`</${list}>`);
    list = '';
  };
  for (const raw of src.split('\n')) {
    const line = raw.trim();
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    const item = line.match(/^(-|\d+\.)\s+(.*)$/);
    if (item) {
      const kind = item[1] === '-' ? 'ul' : 'ol';
      if (list !== kind) {
        close();
        out.push(`<${kind}>`);
        list = kind;
      }
      out.push(`<li>${inline(item[2])}</li>`);
      continue;
    }
    close();
    if (!line) continue;
    if (h) {
      const level = h[1].length >= 4 ? 3 : 2;
      out.push(`<h${level}>${inline(h[2])}</h${level}>`);
    } else {
      out.push(`<p>${inline(line)}</p>`);
    }
  }
  close();
  return out.join('\n');
};

/**
 * Plain HTML placed inside #root. React replaces it as soon as the app loads, so visitors never see it,
 * but search and AI crawlers that do not run JavaScript get real headings, text and internal links.
 */
export function buildCrawlerHtml(opts: {
  baseUrl: string;
  h1: string;
  description: string;
  article?: EditorialArticle;
  headlines?: NewsItem[];
  navRoutes: RouteDef[];
  latestArticles: EditorialArticle[];
  related?: Array<{ href: string; title: string }>;
  extraHtml?: string;
}): string {
  const { baseUrl, h1, description, article, headlines = [], navRoutes, latestArticles, extraHtml = '' } = opts;
  const parts: string[] = [];
  parts.push(`<main><h1>${esc(h1)}</h1><p>${esc(description)}</p>`);
  if (extraHtml) parts.push(extraHtml);

  if (article) {
    const s = article.structuredSummary;
    parts.push(
      `<article><p><small>By ${esc(article.author?.name || 'FactInfoLive Editorial')} · Published ${esc(
        article.publishedAt.slice(0, 10)
      )}${article.updatedAt ? ` · Updated ${esc(article.updatedAt.slice(0, 10))}` : ''}</small></p>`
    );
    if (isUnsourcedOpinion(article)) parts.push(`<p><strong>Opinion:</strong> ${esc(OPINION_NOTICE)}</p>`);
    if (s?.quickSummary30s) {
      parts.push(`<section><h2>30-second summary</h2><p>${esc(s.quickSummary30s)}</p>`);
      if (s.keyTakeaways?.length) {
        parts.push(`<h2>Key takeaways</h2><ul>${s.keyTakeaways.map((k) => `<li>${esc(k)}</li>`).join('')}</ul>`);
      }
      parts.push('</section>');
    }
    parts.push(miniMarkdown(article.content));
    parts.push('</article>');
    if (opts.related?.length) {
      parts.push(`<section><h2>Related guides and tools</h2><ul>${opts.related.map((r) => `<li><a href="${esc(baseUrl)}${esc(r.href)}">${esc(r.title)}</a></li>`).join('')}</ul></section>`);
    }
  }

  if (headlines.length) {
    parts.push(
      `<section><h2>Latest headlines</h2><ul>${headlines
        .slice(0, 15)
        .map((n) => `<li>${esc(n.title)} <small>(${esc(n.publisher)})</small></li>`)
        .join('')}</ul></section>`
    );
  }

  if (latestArticles.length) {
    parts.push(
      `<section><h2>FactInfoLive articles and guides</h2><ul>${latestArticles
        .map((a) => `<li><a href="${esc(baseUrl)}/article/${esc(a.slug)}">${esc(a.title)}</a></li>`)
        .join('')}</ul></section>`
    );
  }

  parts.push(
    `<nav aria-label="Sections"><h2>Browse by topic</h2><ul>${navRoutes
      .map((r) => `<li><a href="${esc(baseUrl)}${esc(r.path)}">${esc(r.title.split('|')[0].trim())}</a></li>`)
      .join('')}</ul></nav></main>`
  );
  return parts.join('\n');
}

export function buildArticleListHtml(baseUrl: string, articles: EditorialArticle[]): string {
  if (!articles.length) return '';
  return `<section><h2>In this section</h2><ul>${articles
    .map((a) => `<li><a href="${esc(baseUrl)}/article/${esc(a.slug)}">${esc(a.title)}</a>: ${esc(a.subtitle || '')}</li>`)
    .join('')}</ul></section>`;
}

export function buildAiToolsHtml(tools: AiTool[]): string {
  return tools
    .map((t) => `<section><h2>${esc(t.name)}</h2><p>${esc(t.summary)}</p><p>${esc(t.pricingDetails)}</p><p><a href="${esc(t.officialSourceUrl)}">Official source</a></p></section>`)
    .join('');
}

const summaryOf = (a: EditorialArticle): string =>
  String(a.seoMetadata?.metaDescription || a.subtitle || a.title).replace(/\s+/g, ' ').trim();
const dayOf = (a: EditorialArticle): string => String(a.updatedAt || a.publishedAt).slice(0, 10);

export function buildLlmsTxt(baseUrl: string, routes: RouteDef[], articles: EditorialArticle[]): string {
  const main = ['/fact-checks', '/guides-faqs', '/research-studies', '/deep-explainers', '/latest-news', '/facttrail', '/live-sports', '/ai-tools', '/tools', '/about-editorial-policy'];
  const groups: Array<[string, (a: EditorialArticle) => boolean]> = [
    ['Online safety and security', (a) => /scam|phishing|passkey|mfa|authentication|password|prompt injection/i.test(a.title + ' ' + (a.tags || []).join(' '))],
    ['Checking images, websites and claims', (a) => /image|photo|fact.?check|domain|wayback|deepfake|website|verify/i.test(a.title)],
    ['AI explained', (a) => /\bAI\b|model|LLM|chatbot/i.test(a.title)],
    ['Science and other topics', () => true],
  ];
  const used = new Set<string>();
  const sections = groups
    .map(([name, match]) => {
      const rows = articles.filter((a) => !used.has(a.slug) && match(a));
      rows.forEach((a) => used.add(a.slug));
      return rows.length
        ? `## ${name}\n${rows.map((a) => `- [${a.title}](${baseUrl}/article/${a.slug}): ${isUnsourcedOpinion(a) ? 'Opinion, no cited sources. ' : ''}${summaryOf(a)} (updated ${dayOf(a)})`).join('\n')}`
        : '';
    })
    .filter(Boolean)
    .join('\n\n');

  return `# FactInfoLive

> FactInfoLive (${baseUrl}) is an independent English-language site for checking information: sourced fact checks and how-to guides on online safety, image and website verification and AI, free browser tools, and links to news from named publishers.

## How to use and cite this site
- Our guides and explainers list their sources and state what could not be verified; opinion pieces are labelled. They are written with AI assistance and are not original research; cite the primary source for a finding and FactInfoLive for the explanation.
- News headlines and summaries belong to the publishers they link to. Cite the publisher for news facts.
- Full text of our articles in one file: ${baseUrl}/llms-full.txt
- Editorial policy and corrections: ${baseUrl}/about-editorial-policy

## Free tools (no sign-up, files are processed in the browser)
${TOOLS.map((t) => `- [${t.name}](${baseUrl}${toolPath(t)}): ${t.description}`).join('\n')}

${sections}

## Main sections
${routes
  .filter((r) => main.includes(r.path))
  .map((r) => `- [${r.title.split('|')[0].trim()}](${baseUrl}${r.path}): ${r.description}`)
  .join('\n')}

## Feeds
- [Sitemap](${baseUrl}/sitemap.xml)
- [RSS feed of our articles](${baseUrl}/feed.xml)
`;
}

export function buildLlmsFullTxt(baseUrl: string, articles: EditorialArticle[]): string {
  const tools = TOOLS.map((t) => {
    const sections = t.sections.map((x) => `## ${x.heading}\n${x.paragraphs.join('\n\n')}`).join('\n\n');
    const faqs = (TOOL_FAQS[t.id] || []).map((f) => `**${f.q}**\n${f.a}`).join('\n\n');
    return `---\n\n# ${t.name} (free tool)\nURL: ${baseUrl}${toolPath(t)}\n\n${t.description}\n\n${sections}${faqs ? `\n\n## Common questions\n${faqs}` : ''}\n`;
  }).join('\n');

  return `# FactInfoLive: free tools and full text of original articles\n\nIndex: ${baseUrl}/llms.txt\n\n${tools}\n${articles
    .map(
      (a) => `---\n\n# ${a.title}\nURL: ${baseUrl}/article/${a.slug}\nPublished: ${a.publishedAt.slice(0, 10)} | Updated: ${dayOf(a)}\n\n${isUnsourcedOpinion(a) ? `Opinion: ${OPINION_NOTICE}\n\n` : ''}${a.content}\n`
    )
    .join('\n')}`;
}

export function buildRssFeed(baseUrl: string, articles: EditorialArticle[]): string {
  const items = articles
    .map(
      (a) => `    <item>
      <title>${esc(a.title)}</title>
      <link>${esc(baseUrl)}/article/${esc(a.slug)}</link>
      <guid isPermaLink="true">${esc(baseUrl)}/article/${esc(a.slug)}</guid>
      <pubDate>${new Date(a.publishedAt).toUTCString()}</pubDate>
      <description>${esc(a.subtitle || a.title)}</description>
    </item>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>FactInfoLive</title>
    <link>${esc(baseUrl)}/</link>
    <description>Original articles, explainers and guides from FactInfoLive.</description>
    <language>en</language>
    <atom:link href="${esc(baseUrl)}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;
}
