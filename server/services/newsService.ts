import crypto from 'crypto';
import { XMLParser } from 'fast-xml-parser';
import { memoryCache } from './cache.ts';
import { NewsItem, ProviderStatus } from './types.ts';

const xmlParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
});

export interface FeedConfig {
  id: string;
  name: string;
  url: string;
  publisher: string;
  defaultCategory: string;
  sourceType: 'wire' | 'press_release' | 'institutional' | 'broadcast';
}

export interface FeedHealthStatus {
  id: string;
  name: string;
  url: string;
  publisher: string;
  category: string;
  status: 'active' | 'degraded' | 'offline';
  lastPing: string;
  lastSuccess?: string;
  lastError?: string;
  latencyMs: number;
  itemCount: number;
}

// 19 verified, genuinely free public RSS feeds across BBC, Al Jazeera, Sky News, Deutsche Welle, France 24, NASA, WHO, and The Guardian
export const CONFIGURED_FEEDS: FeedConfig[] = [
  // BBC News (6 public feeds)
  {
    id: 'bbc-top',
    name: 'BBC News - Top Stories',
    url: 'https://feeds.bbci.co.uk/news/rss.xml',
    publisher: 'BBC News',
    defaultCategory: 'world',
    sourceType: 'broadcast',
  },
  {
    id: 'bbc-world',
    name: 'BBC News - World',
    url: 'https://feeds.bbci.co.uk/news/world/rss.xml',
    publisher: 'BBC News',
    defaultCategory: 'world',
    sourceType: 'broadcast',
  },
  {
    id: 'bbc-business',
    name: 'BBC News - Business & Economy',
    url: 'https://feeds.bbci.co.uk/news/business/rss.xml',
    publisher: 'BBC News',
    defaultCategory: 'business',
    sourceType: 'broadcast',
  },
  {
    id: 'bbc-tech',
    name: 'BBC News - Technology & AI',
    url: 'https://feeds.bbci.co.uk/news/technology/rss.xml',
    publisher: 'BBC News',
    defaultCategory: 'technology',
    sourceType: 'broadcast',
  },
  {
    id: 'bbc-science',
    name: 'BBC News - Science & Environment',
    url: 'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml',
    publisher: 'BBC News',
    defaultCategory: 'science',
    sourceType: 'broadcast',
  },
  {
    id: 'bbc-sport',
    name: 'BBC Sport - Wire Dispatches',
    url: 'https://feeds.bbci.co.uk/sport/rss.xml',
    publisher: 'BBC Sport',
    defaultCategory: 'sports',
    sourceType: 'broadcast',
  },

  // International Publishers (5 feeds)
  {
    id: 'aljazeera',
    name: 'Al Jazeera English - Global Wire',
    url: 'https://www.aljazeera.com/xml/rss/all.xml',
    publisher: 'Al Jazeera English',
    defaultCategory: 'world',
    sourceType: 'broadcast',
  },
  {
    id: 'skynews-home',
    name: 'Sky News - Top Headlines',
    url: 'https://feeds.skynews.com/feeds/rss/home.xml',
    publisher: 'Sky News',
    defaultCategory: 'world',
    sourceType: 'broadcast',
  },
  {
    id: 'skynews-world',
    name: 'Sky News - World Affairs',
    url: 'https://feeds.skynews.com/feeds/rss/world.xml',
    publisher: 'Sky News',
    defaultCategory: 'world',
    sourceType: 'broadcast',
  },
  {
    id: 'dw',
    name: 'Deutsche Welle - English Top News',
    url: 'https://rss.dw.com/rdf/rss-en-top',
    publisher: 'Deutsche Welle',
    defaultCategory: 'world',
    sourceType: 'broadcast',
  },
  {
    id: 'france24',
    name: 'France 24 - International Wire',
    url: 'https://www.france24.com/en/rss',
    publisher: 'France 24',
    defaultCategory: 'world',
    sourceType: 'broadcast',
  },

  // Science & Institutional (3 feeds)
  {
    id: 'nasa-news',
    name: 'NASA - Breaking News & Press Releases',
    url: 'https://www.nasa.gov/news-release/feed/',
    publisher: 'NASA Space & Science',
    defaultCategory: 'science',
    sourceType: 'institutional',
  },
  {
    id: 'nasa-iotd',
    name: 'NASA - Missions & Observatories',
    url: 'https://www.nasa.gov/feeds/iotd-feed/',
    publisher: 'NASA Space & Science',
    defaultCategory: 'science',
    sourceType: 'institutional',
  },
  {
    id: 'who',
    name: 'World Health Organization - Disease & Health Alerts',
    url: 'https://www.who.int/rss-feeds/news-english.xml',
    publisher: 'World Health Organization',
    defaultCategory: 'health',
    sourceType: 'institutional',
  },

  // The Guardian Open Public RSS (5 feeds)
  {
    id: 'guardian-world',
    name: 'The Guardian - World Affairs',
    url: 'https://www.theguardian.com/world/rss',
    publisher: 'The Guardian',
    defaultCategory: 'world',
    sourceType: 'wire',
  },
  {
    id: 'guardian-science',
    name: 'The Guardian - Science & Research',
    url: 'https://www.theguardian.com/science/rss',
    publisher: 'The Guardian',
    defaultCategory: 'science',
    sourceType: 'wire',
  },
  {
    id: 'guardian-tech',
    name: 'The Guardian - Technology',
    url: 'https://www.theguardian.com/technology/rss',
    publisher: 'The Guardian',
    defaultCategory: 'technology',
    sourceType: 'wire',
  },
  {
    id: 'guardian-biz',
    name: 'The Guardian - Business & Financial Markets',
    url: 'https://www.theguardian.com/business/rss',
    publisher: 'The Guardian',
    defaultCategory: 'business',
    sourceType: 'wire',
  },
  {
    id: 'guardian-sport',
    name: 'The Guardian - Sports',
    url: 'https://www.theguardian.com/sport/rss',
    publisher: 'The Guardian',
    defaultCategory: 'sports',
    sourceType: 'wire',
  },
];

// Clean and unescape raw HTML strings
export function cleanHtml(html?: string): string {
  if (!html) return '';
  return html
    .replace(/<[^>]*>?/gm, ' ')
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&hellip;/g, '…')
    .replace(/Archive Submissions Search APOD[\s\S]*?(Glossary|Education|Sitemap)[^.]*?(?=[A-Z][a-z]|$)/i, ' ')
    .replace(/\s+([.,;:!?])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

// Category mapping helper
export function normalizeCategory(cat: string): string {
  const c = cat.toLowerCase();
  if (c.includes('break')) return 'breaking';
  if (c.includes('politic') || c.includes('govern') || c.includes('election') || c.includes('senate') || c.includes('parliament')) return 'politics';
  if (c.includes('econ') || c.includes('busin') || c.includes('market') || c.includes('financ') || c.includes('trade') || c.includes('money')) return 'business';
  if (c.includes('tech') || c.includes('ai') || c.includes('artificial') || c.includes('cyber') || c.includes('software')) return 'technology';
  if (c.includes('sci') || c.includes('space') || c.includes('astronomy') || c.includes('physics') || c.includes('cosmos')) return 'science';
  if (c.includes('health') || c.includes('medic') || c.includes('disease') || c.includes('virus') || c.includes('pharma') || c.includes('epidemic')) return 'health';
  if (c.includes('environ') || c.includes('climat') || c.includes('weather') || c.includes('wildfire') || c.includes('storm')) return 'environment';
  if (c.includes('sport') || c.includes('football') || c.includes('soccer') || c.includes('cricket') || c.includes('tennis') || c.includes('rugby') || c.includes('f1')) return 'sports';
  if (c.includes('cultur') || c.includes('entertain') || c.includes('art') || c.includes('film') || c.includes('music')) return 'culture';
  if (c.includes('fact') || c.includes('check')) return 'fact-checks';
  return 'world';
}

// Determines accurate topic category from item tags, feed default, title, and summary
export function determineCategory(item: any, defaultCat: string, title: string, summary: string): string {
  // 1. Inspect RSS item category tags or dc:subject
  const rawCat = item.category || item['dc:subject'] || '';
  let categoryCandidates: string[] = [];
  if (Array.isArray(rawCat)) {
    categoryCandidates = rawCat.map((c) => (typeof c === 'string' ? c : c?.['#text'] || ''));
  } else if (typeof rawCat === 'string') {
    categoryCandidates = [rawCat];
  } else if (rawCat?.['#text']) {
    categoryCandidates = [rawCat['#text']];
  }

  for (const candidate of categoryCandidates) {
    const normalized = normalizeCategory(candidate);
    if (normalized !== 'world') {
      return normalized;
    }
  }

  // 2. If feed is dedicated (e.g. sports, business, technology, science, health, environment), preserve it unless title contradicts
  const normalizedDefault = normalizeCategory(defaultCat);
  if (normalizedDefault !== 'world') {
    return normalizedDefault;
  }

  // 3. For general world/top news feeds, inspect headline & summary for clear domain signals
  const combinedText = `${title} ${summary}`.toLowerCase();
  if (/\b(premier league|champions league|formula one|grand prix|wimbledon|nba|nfl|world cup|cricket|tennis|striker|derby|quarterback)\b/i.test(combinedText)) {
    return 'sports';
  }
  if (/\b(wall street|inflation|federal reserve|interest rate|stock market|shares|dow jones|nasdaq|gdp|recession|ftse|central bank)\b/i.test(combinedText)) {
    return 'business';
  }
  if (/\b(artificial intelligence|chatgpt|openai|semiconductor|cyberattack|quantum computer|deep learning|software patch|ransomware|gpu)\b/i.test(combinedText)) {
    return 'technology';
  }
  if (/\b(nasa|james webb|astronomers|exoplanet|hubble|supernova|quantum physics|black hole|mars rover|spacewalk|esa telescope)\b/i.test(combinedText)) {
    return 'science';
  }
  if (/\b(who|vaccine|cancer|pathogen|clinical trial|epidemic|hospital|avian flu|surgeon|pandemic|cholera|outbreak)\b/i.test(combinedText)) {
    return 'health';
  }
  if (/\b(wildfire|hurricane|typhoon|carbon emissions|climate summit|global heating|cop\d+|drought|biodiversity)\b/i.test(combinedText)) {
    return 'environment';
  }
  if (/\b(election|presidential|prime minister|parliament|congress|senate|referendum|legislation|democrat|republican|diplomatic summit)\b/i.test(combinedText)) {
    return 'politics';
  }

  return 'world';
}

// Extract thumbnail/enclosure image from RSS item with fallbacks
// Drop publisher placeholder logos and upgrade tiny BBC thumbnails
export function cleanImageUrl(url?: string): string | undefined {
  if (!url) return undefined;
  if (/fallback-logo|placeholder|default[-_]image/i.test(url)) return undefined;
  return url.replace(/(ichef\.bbci\.co\.uk\/ace\/standard\/)\d+(\/)/, '$1800$2');
}

export function extractImageUrl(item: any): string | undefined {
  // 1. media:content (object or array)
  if (item['media:content']) {
    const mc = item['media:content'];
    if (Array.isArray(mc)) {
      const img = mc.find((m) => m['@_medium'] === 'image' || m['@_url']?.match(/\.(jpg|jpeg|png|webp)/i));
      if (img?.['@_url']) return img['@_url'];
      if (mc[0]?.['@_url']) return mc[0]['@_url'];
    } else if (mc['@_url']) {
      return mc['@_url'];
    }
  }

  // 2. media:thumbnail (object or array)
  if (item['media:thumbnail']) {
    const mt = item['media:thumbnail'];
    if (Array.isArray(mt) && mt[0]?.['@_url']) return mt[0]['@_url'];
    if (mt['@_url']) return mt['@_url'];
  }

  // 3. enclosure
  if (item.enclosure) {
    const enc = item.enclosure;
    if (Array.isArray(enc)) {
      const img = enc.find((e) => e['@_type']?.startsWith('image') || e['@_url']?.match(/\.(jpg|jpeg|png|webp)/i));
      if (img?.['@_url']) return img['@_url'];
    } else if (enc['@_url'] && (enc['@_type']?.startsWith('image') || enc['@_url']?.match(/\.(jpg|jpeg|png|webp)/i))) {
      return enc['@_url'];
    }
  }

  // 4. Embedded <img> in description or content:encoded
  const htmlContent = `${item['content:encoded'] || ''} ${item.description || ''}`;
  const match = htmlContent.match(/<img[^>]+src=["'](https?:\/\/[^"']+)["']/i);
  if (match && match[1] && !match[1].includes('feedburner') && !match[1].includes('1x1') && !match[1].includes('pixel')) {
    return match[1];
  }

  return undefined;
}


// ---------------------------------------------------------------------------
// Topic detection: a story belongs to the site categories it is really about.
// Wire feeds only give one coarse section ("world", "sports"), which used to put
// every unknown category on the same list of 78 world stories.
// ---------------------------------------------------------------------------
const TOPIC_RULES: Array<[string, RegExp]> = [
  ['football', /(\/football\/|\b(football|soccer|premier league|champions league|europa league|la liga|serie a|bundesliga|ligue 1|fa cup|uefa|fifa|striker|goalkeeper|midfielder|transfer window|arsenal|liverpool|chelsea|tottenham|man city|man utd|manchester united|manchester city|real madrid|barcelona)\b)/i],
  ['cricket', /(\/cricket\/|\b(cricket|test match|the ashes|ipl|t20|odi|wicket|batter|bowler|icc)\b)/i],
  ['basketball', /(\/basketball\/|\b(nba|wnba|basketball|euroleague)\b)/i],
  ['tennis', /(\/tennis\/|\b(tennis|wimbledon|atp|wta|grand slam|us open|australian open|roland garros)\b)/i],
  ['f1', /(\/formula1\/|\b(formula 1|formula one|f1|grand prix|motogp|verstappen|hamilton|norris|leclerc)\b)/i],
  ['rugby', /(\/rugby-union\/|\/rugby-league\/|\b(rugby|six nations|premiership rugby)\b)/i],
  ['baseball', /\b(mlb|baseball|world series)\b/i],
  ['american-football', /\b(nfl|super bowl|quarterback|touchdown)\b/i],
  ['ice-hockey', /\b(nhl|ice hockey|stanley cup)\b/i],
  ['golf', /(\/golf\/|\b(golf|pga tour|masters|ryder cup|dp world tour)\b)/i],
  ['athletics-olympics', /(\/athletics\/|\b(olympic|olympics|paralympic|athletics|marathon|sprinter|world athletics)\b)/i],
  ['boxing-mma', /(\/boxing\/|\/mma\/|\b(boxing(?! day)|boxer|ufc|mma|heavyweight title)\b)/i],
  ['cycling', /(\/cycling\/|\b(tour de france|giro d'italia|vuelta|cyclist|cycling)\b)/i],
  ['swimming', /\b(swimming|swimmer|world aquatics)\b/i],
  ['esports', /\b(esports|e-sports|league of legends|dota 2|valorant|counter-strike)\b/i],
  ['elections', /\b(election|elections|vote|voters|voting|ballot|referendum|poll|polls|candidate|campaign trail|primary|runoff|electoral)\b/i],
  ['politics', /\b(government|minister|parliament|congress|senate|president|prime minister|legislation|lawmakers|mps|downing street|white house|cabinet)\b/i],
  ['finance', /\b(stock market|stocks|ftse|nasdaq|dow jones|wall street|share price|shares (?:fall|rise|jump|slump|drop|plunge|surge)|bonds|interest rate|interest rates|inflation|central bank|currency|bitcoin|crypto|oil price|gold price|bank of england|federal reserve|ecb|investors)\b/i],
  ['business', /\b(economy|economic|company|companies|business|profit|jobs|unemployment|trade|tariff|tariffs|retail|ceo|startup|merger|takeover|gdp|supply chain)\b/i],
  ['tech', /\b(ai|artificial intelligence|chatgpt|openai|chatbot|software|cyber|cyberattack|hackers?|ransomware|semiconductor|chips?|smartphone|app|apps|algorithm|data breach|tech|robot|robots|quantum computer)\b/i],
  ['science', /\b(nasa|astronomers?|space|planet|exoplanet|telescope|galaxy|physics|fossil|species|dna|researchers|scientists|mars|moon|rocket|satellite|asteroid|comet|particle)\b/i],
  ['health', /\b(health|hospital|nhs|disease|vaccine|vaccines|cancer|virus|outbreak|epidemic|pandemic|world health organization|clinical|patients|doctors|medical|drug|mental health|obesity|diabetes|dementia|cholera|measles|flu)\b/i],
  ['climate', /\b(climate|global heating|global warming|emissions|carbon|net zero|renewable|renewables|solar|wind farm|biodiversity|conservation|pollution|deforestation|cop\d+|fossil fuels|coral)\b/i],
  ['weather', /\b(storm|storms|flood|floods|flooding|hurricane|typhoon|cyclone|tornado|earthquake|tsunami|volcano|eruption|heatwave|snow|blizzard|wildfire|wildfires|drought|landslide|weather)\b/i],
  ['crime', /\b(police|arrest|arrested|murder|stabbing|shooting|killed|jailed|sentenced|prison|court|trial|convicted|charged|suspect|robbery|kidnap|terror|terrorist|detectives|fraud)\b/i],
  ['education', /\b(school|schools|pupils|students|teachers|university|universities|education|exam|exams|college|tuition|curriculum|a-level|gcse)\b/i],
  ['society', /\b(protest|protesters|migrants|immigration|asylum|refugees?|homeless|poverty|inequality|human rights|welfare|gender|rights|strike|union|housing|benefits)\b/i],
  ['international-relations', /\b(summit|treaty|united nations|security council|nato|sanctions|ceasefire|diplomat|diplomatic|foreign minister|peace talks|peace deal|g7|g20|brics|eu leaders|war|invasion)\b/i],
  ['culture', /\b(film|films|movie|cinema|actor|actress|oscars|grammy|bafta|album|singer|concert|music|theatre|novel|author|book|artist|museum|exhibition|festival|netflix|series|tv show|celebrity|christmas number one)\b/i],
  ['travel', /\b(travel|tourism|tourists?|airline|airlines|flights?|airport|holiday|holidays|hotel|passport|cruise|train services|railway)\b/i],
];

// Topics a feed's coarse section already implies
const SECTION_TOPICS: Record<string, string[]> = {
  business: ['business'],
  technology: ['tech'],
  science: ['science'],
  health: ['health'],
  environment: ['climate'],
  sports: [],
  politics: ['politics'],
  culture: ['culture'],
};

export function deriveTopics(item: { title: string; summary?: string; url?: string; category: string; subcategory?: string }): string[] {
  const isSport = item.category === 'sports';
  // Headlines are precise; summaries and URLs only help for sport (URL paths such as /sport/cricket/).
  const text = isSport ? `${item.title} ${item.summary || ''} ${item.url || ''}` : item.title;
  const topics = new Set<string>();
  for (const [id, re] of TOPIC_RULES) {
    if (!re.test(text)) continue;
    const sportIds = ['football', 'cricket', 'basketball', 'tennis', 'f1', 'rugby', 'baseball', 'american-football', 'ice-hockey', 'golf', 'athletics-olympics', 'boxing-mma', 'cycling', 'swimming', 'esports'];
    // Sport topics only apply to sports stories; general topics do not apply to sports pages
    if (sportIds.includes(id) !== isSport) continue;
    topics.add(id);
  }
  for (const t of SECTION_TOPICS[item.category] || []) topics.add(t);
  if (isSport && topics.size === 0) topics.add('other-sports');
  return Array.from(topics);
}

// Pull a preview image from the article page itself when the feed carries none
// (Al Jazeera, DW and WHO feeds contain no image tags).
const pageImageCache = new Map<string, string | null>();

async function fetchPageImage(url: string): Promise<string | null> {
  if (pageImageCache.has(url)) return pageImageCache.get(url) ?? null;
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; FactInfoLiveBot/1.0; +https://factinfolive.com)', Accept: 'text/html' },
    });
    clearTimeout(timeoutId);
    if (!res.ok) {
      pageImageCache.set(url, null);
      return null;
    }
    const html = (await res.text()).slice(0, 200000);
    const m =
      html.match(/<meta[^>]+property=["']og:image(?::secure_url)?["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i) ||
      html.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i);
    let img = cleanImageUrl(m?.[1]?.replace(/&amp;/g, '&')) || null;
    if (img && img.startsWith('//')) img = 'https:' + img;
    if (img && !/^https?:\/\//i.test(img)) img = null;
    pageImageCache.set(url, img);
    return img;
  } catch {
    pageImageCache.set(url, null);
    return null;
  }
}

export async function fillMissingImages(items: NewsItem[], maxLookups = 40): Promise<void> {
  const missing = items.filter((i) => !i.imageUrl && i.url && /^https?:\/\//.test(i.url)).slice(0, maxLookups);
  const queue = [...missing];
  const workers = Array.from({ length: 5 }, async () => {
    while (queue.length) {
      const it = queue.shift()!;
      const img = await fetchPageImage(it.url);
      if (img) it.imageUrl = img;
    }
  });
  await Promise.all(workers);
}

// Clean URL removing analytics/traffic parameters to facilitate deduplication
export function normalizeUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    parsed.searchParams.delete('utm_source');
    parsed.searchParams.delete('utm_medium');
    parsed.searchParams.delete('utm_campaign');
    parsed.searchParams.delete('traffic_source');
    parsed.searchParams.delete('maca');
    return parsed.toString();
  } catch {
    return rawUrl.trim();
  }
}

export class NewsService {
  private lastFetchTime: number = 0;
  private readonly CACHE_KEY = 'all_normalized_news';
  private readonly CACHE_TTL = 300; // 5 minutes cache to protect upstream publishers
  private feedStatuses: Map<string, FeedHealthStatus> = new Map();

  constructor() {
    // Initialize feed status registry
    for (const feed of CONFIGURED_FEEDS) {
      this.feedStatuses.set(feed.id, {
        id: feed.id,
        name: feed.name,
        url: feed.url,
        publisher: feed.publisher,
        category: feed.defaultCategory,
        status: 'active',
        lastPing: new Date().toISOString(),
        latencyMs: 0,
        itemCount: 0,
      });
    }
  }

  // Fetch and parse a single RSS feed with timeout and metrics recording
  async fetchRssFeed(feed: FeedConfig, maxItems = 15): Promise<NewsItem[]> {
    const startTime = Date.now();
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4500); // 4.5s safe timeout

      const response = await fetch(feed.url, {
        signal: controller.signal,
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36 FactInfoLive/1.0 (https://factinfolive.org; news-bot@factinfolive.org)',
          Accept: 'application/rss+xml, application/xml, text/xml, */*',
        },
      });

      clearTimeout(timeoutId);
      const latencyMs = Date.now() - startTime;

      if (!response.ok) {
        this.feedStatuses.set(feed.id, {
          ...this.feedStatuses.get(feed.id)!,
          status: 'degraded',
          lastPing: new Date().toISOString(),
          lastError: `HTTP ${response.status} ${response.statusText}`,
          latencyMs,
        });
        return [];
      }

      const xmlText = await response.text();
      const parsed = xmlParser.parse(xmlText);
      const items =
        parsed?.rss?.channel?.item ||
        parsed?.feed?.entry ||
        parsed?.['rdf:RDF']?.item ||
        [];
      const itemArray = Array.isArray(items) ? items : items ? [items] : [];

      const results: NewsItem[] = [];

      for (let i = 0; i < Math.min(itemArray.length, maxItems); i++) {
        const item = itemArray[i];
        if (!item || !item.title) continue;

        const rawTitle = typeof item.title === 'string' ? item.title : item.title?.['#text'] || '';
        const title = cleanHtml(rawTitle)
          .replace(/\s*-\s*(BBC News|The Guardian|Sky News|Al Jazeera|DW|France 24)$/i, '')
          .trim();
        if (!title) continue;

        const rawDesc = item.description || item.summary || item['content:encoded'] || '';
        const summary = cleanHtml(typeof rawDesc === 'string' ? rawDesc : rawDesc?.['#text'] || '').slice(0, 360);

        const rawLink =
          (typeof item.link === 'string' ? item.link : item.link?.['@_href']) ||
          item['feedburner:origLink'] ||
          (typeof item.guid === 'string' ? item.guid : item.guid?.['#text'] || '');
        const cleanLink = normalizeUrl(rawLink);

        // Date extraction (RFC 822 pubDate, ISO published/updated, Dublin Core dc:date)
        const pubDateRaw =
          item.pubDate ||
          item.published ||
          item.updated ||
          item['dc:date'] ||
          item['a10:updated'];
        let publishedAt = new Date().toISOString();
        if (pubDateRaw) {
          const parsedDate = new Date(pubDateRaw);
          if (!isNaN(parsedDate.getTime())) {
            publishedAt = parsedDate.toISOString();
          }
        }

        const imageUrl = cleanImageUrl(extractImageUrl(item));
        const category = determineCategory(item, feed.defaultCategory, title, summary);
        const hashInput = `${cleanLink}::${title}::${publishedAt}`;
        const id = 'rss-' + crypto.createHash('sha256').update(hashInput).digest('hex').slice(0, 20);

        // Fact-check status: institutional releases are official statements; wire reports are attribution-preserved analysis
        const isInstitutional = feed.sourceType === 'institutional';
        const factCheckStatus = isInstitutional
          ? 'official_statement'
          : category === 'fact-checks'
          ? 'verified'
          : 'analysis';

        results.push({
          id,
          title,
          summary: summary || title,
          publisher: feed.publisher,
          author: item['dc:creator'] || item.author?.name || feed.publisher,
          url: cleanLink || feed.url,
          publishedAt,
          retrievedAt: new Date().toISOString(),
          category,
          subcategory: feed.defaultCategory,
          language: 'en',
          imageUrl,
          tags: [category, feed.publisher],
          isBreaking: false,
          isDeveloping: isInstitutional ? false : true,
          factCheckStatus,
          verificationDetails: isInstitutional
            ? `Institutional communique published by ${feed.publisher}. Preserved in original context.`
            : `Wire reporting published by ${feed.publisher}. Preserved with original source attribution.`,
          sourceType: feed.sourceType,
        });
      }

      // Record successful status
      this.feedStatuses.set(feed.id, {
        id: feed.id,
        name: feed.name,
        url: feed.url,
        publisher: feed.publisher,
        category: feed.defaultCategory,
        status: 'active',
        lastPing: new Date().toISOString(),
        lastSuccess: new Date().toISOString(),
        latencyMs,
        itemCount: results.length,
      });

      return results;
    } catch (err: any) {
      this.feedStatuses.set(feed.id, {
        ...this.feedStatuses.get(feed.id)!,
        status: 'degraded',
        lastPing: new Date().toISOString(),
        lastError: err?.message || 'Connection timeout',
        latencyMs: Date.now() - startTime,
      });
      return [];
    }
  }

  // Guardian Open Platform API integration (if GUARDIAN_API_KEY is configured)
  async fetchGuardianApi(apiKey: string): Promise<NewsItem[]> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);

      const url = `https://content.guardianapis.com/search?api-key=${apiKey}&show-fields=headline,trailText,bodyText,thumbnail,byline&page-size=15&order-by=newest`;
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!res.ok) return [];

      const data = await res.json();
      const results = data.response?.results || [];

      return results.map((item: any) => ({
        id: 'gdn-' + item.id.replace(/\//g, '-'),
        title: cleanHtml(item.fields?.headline || item.webTitle),
        summary: cleanHtml(item.fields?.trailText || item.webTitle).slice(0, 360),
        content: cleanHtml(item.fields?.bodyText || '').slice(0, 1500),
        publisher: 'The Guardian',
        author: item.fields?.byline || 'The Guardian Staff',
        url: item.webUrl,
        publishedAt: item.webPublicationDate || new Date().toISOString(),
        retrievedAt: new Date().toISOString(),
        category: normalizeCategory(item.sectionName || item.sectionId),
        subcategory: item.sectionName,
        language: 'en',
        imageUrl: item.fields?.thumbnail,
        imageAttribution: 'The Guardian Media Archive',
        tags: [item.sectionName, 'International'].filter(Boolean),
        isBreaking: false,
        isDeveloping: false,
        factCheckStatus: 'analysis',
        verificationDetails: 'Authenticated via The Guardian Open Platform API.',
        sourceType: 'wire',
      }));
    } catch {
      return [];
    }
  }

  // Deduplicate articles by normalized URL and title across different feeds
  deduplicateArticles(articles: NewsItem[]): NewsItem[] {
    const seenUrls = new Set<string>();
    const seenTitles = new Set<string>();
    const deduplicated: NewsItem[] = [];

    for (const item of articles) {
      if (!item.title) continue;

      // Normalized title: alphanumeric lowercase string
      const normTitle = item.title.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (!normTitle || normTitle.length < 10) continue;
      if (seenTitles.has(normTitle)) continue;

      // Normalized URL
      if (item.url) {
        const normU = normalizeUrl(item.url);
        if (seenUrls.has(normU)) continue;
        seenUrls.add(normU);
      }

      seenTitles.add(normTitle);
      deduplicated.push(item);
    }

    return deduplicated;
  }

  // Multi-Source Balancing Algorithm: ensures fair publisher interleaving
  // Prevents one publisher from dominating consecutive positions on the homepage
  balanceMultiSourceNews(articles: NewsItem[]): NewsItem[] {
    if (articles.length <= 3) return articles;

    // Group items by publisher, sorted by publishedAt descending within each publisher
    const byPublisher: Map<string, NewsItem[]> = new Map();
    for (const item of articles) {
      const list = byPublisher.get(item.publisher) || [];
      list.push(item);
      byPublisher.set(item.publisher, list);
    }

    for (const [, list] of byPublisher.entries()) {
      list.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    }

    const balanced: NewsItem[] = [];
    const remaining = [...articles];
    remaining.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

    const recentPublishers: string[] = [];

    while (remaining.length > 0) {
      // Find candidate whose publisher has NOT appeared twice in a row
      let pickIdx = remaining.findIndex((item) => {
        if (recentPublishers.length === 0) return true;
        const lastPub = recentPublishers[recentPublishers.length - 1];
        const secondLastPub = recentPublishers.length >= 2 ? recentPublishers[recentPublishers.length - 2] : null;

        // Never 3 times in a row
        if (lastPub === item.publisher && secondLastPub === item.publisher) {
          return false;
        }

        // Strongly prefer alternating publishers in the top 20 items (homepage)
        if (balanced.length < 24 && lastPub === item.publisher) {
          return false;
        }

        return true;
      });

      if (pickIdx === -1) {
        // Fallback to top remaining item if all available items share the same publisher
        pickIdx = 0;
      }

      const [picked] = remaining.splice(pickIdx, 1);
      balanced.push(picked);
      recentPublishers.push(picked.publisher);
      if (recentPublishers.length > 4) recentPublishers.shift();
    }

    return balanced;
  }

  // Aggregates all RSS feeds with caching and multi-source balancing
  async getAllNews(forceRefresh = false): Promise<NewsItem[]> {
    if (!forceRefresh) {
      const cached = memoryCache.get<NewsItem[]>(this.CACHE_KEY);
      if (cached && cached.length > 0) {
        return cached;
      }
    }

    const tasks: Promise<NewsItem[]>[] = [];

    // 1. Fetch Guardian API (if key exists) or Guardian RSS feeds
    const guardianKey = process.env.GUARDIAN_API_KEY;
    if (guardianKey && guardianKey.trim() !== '') {
      tasks.push(this.fetchGuardianApi(guardianKey));
    }

    // 2. Fetch all configured public RSS feeds concurrently
    for (const feed of CONFIGURED_FEEDS) {
      // If Guardian API is active, skip redundant Guardian RSS to avoid duplicate upstream requests
      if (guardianKey && feed.publisher === 'The Guardian') {
        continue;
      }
      tasks.push(this.fetchRssFeed(feed));
    }

    const settled = await Promise.allSettled(tasks);
    const combined: NewsItem[] = [];

    for (const res of settled) {
      if (res.status === 'fulfilled' && Array.isArray(res.value)) {
        combined.push(...res.value);
      }
    }

    // Deduplicate cross-syndicated articles
    const deduplicated = this.deduplicateArticles(combined);

    // Apply multi-source balancing so homepage & ticker show a healthy, diverse news mix
    const balanced = this.balanceMultiSourceNews(deduplicated);

    // Mark breaking news across distinct publishers for the ticker
    const fourHoursAgo = Date.now() - 6 * 60 * 60 * 1000;
    const tickerPublishers = new Set<string>();
    for (const item of balanced) {
      if (new Date(item.publishedAt).getTime() > fourHoursAgo && !tickerPublishers.has(item.publisher)) {
        item.isBreaking = true;
        tickerPublishers.add(item.publisher);
        if (tickerPublishers.size >= 6) break;
      }
    }

    // Feeds without image tags: read the preview image from the article page
    await fillMissingImages(balanced);

    // Cache the balanced multi-source feed for 5 minutes
    this.lastFetchTime = Date.now();
    memoryCache.set(this.CACHE_KEY, balanced, this.CACHE_TTL);
    return balanced;
  }

  // Get news filtered by topic category with pagination support.
  // A page only lists stories that are really about its topic (no filler from other sections).
  async getNewsByCategory(category: string): Promise<NewsItem[]> {
    const all = await this.getAllNews();
    if (!category || category === 'all' || category === 'home') {
      return all;
    }
    if (category === 'world') {
      return all.filter((item) => item.category === 'world' || item.subcategory === 'world');
    }
    if (category === 'breaking') {
      const cutoff = Date.now() - 12 * 60 * 60 * 1000;
      return all
        .filter((item) => new Date(item.publishedAt).getTime() > cutoff)
        .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
        .slice(0, 30);
    }
    if (category === 'trending') {
      // Stories reported by more than one publisher come first, then the newest
      const key = (t: string) => t.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(' ').filter((w) => w.length > 4).slice(0, 4).join(' ');
      const counts = new Map<string, Set<string>>();
      for (const it of all) {
        const k = key(it.title);
        if (!k) continue;
        if (!counts.has(k)) counts.set(k, new Set());
        counts.get(k)!.add(it.publisher);
      }
      return [...all]
        .sort((a, b) => (counts.get(key(b.title))?.size || 0) - (counts.get(key(a.title))?.size || 0) || new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
        .slice(0, 30);
    }
    if (category === 'sports') {
      return all.filter((item) => item.category === 'sports');
    }
    return all.filter((item) => deriveTopics(item).includes(category));
  }

  // Multi-source breaking news items for the ticker (each from a distinct publisher)
  async getBreakingNews(): Promise<NewsItem[]> {
    const all = await this.getAllNews();
    const breaking = all.filter((item) => item.isBreaking);
    if (breaking.length >= 3) {
      return breaking.slice(0, 6);
    }

    // Fallback: pick the top 5 articles from distinct publishers
    const picked: NewsItem[] = [];
    const usedPublishers = new Set<string>();
    for (const item of all) {
      if (!usedPublishers.has(item.publisher)) {
        picked.push(item);
        usedPublishers.add(item.publisher);
        if (picked.length >= 6) break;
      }
    }
    return picked;
  }

  // Get single news article by ID
  async getNewsById(id: string): Promise<NewsItem | null> {
    const all = await this.getAllNews();
    return all.find((item) => item.id === id) || null;
  }

  // Full-text search across news headlines, summaries, and publishers
  async searchNews(query: string, category?: string): Promise<NewsItem[]> {
    const all = await this.getAllNews();
    const q = query.toLowerCase().trim();

    return all.filter((item) => {
      const matchesQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.publisher.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));

      const matchesCat =
        !category ||
        category === 'all' ||
        item.category === normalizeCategory(category) ||
        item.subcategory?.toLowerCase().includes(category.toLowerCase());

      return matchesQ && matchesCat;
    });
  }

  // Return real live feed status metrics for transparency modal and /api/sources/status
  getFeedStatuses(): ProviderStatus[] {
    const cachedNews = memoryCache.get<NewsItem[]>(this.CACHE_KEY) || [];
    const statuses: ProviderStatus[] = [];

    // Group feeds by overarching publisher for clean presentation
    const publisherFeeds: Map<string, FeedHealthStatus[]> = new Map();
    for (const feed of this.feedStatuses.values()) {
      const list = publisherFeeds.get(feed.publisher) || [];
      list.push(feed);
      publisherFeeds.set(feed.publisher, list);
    }

    for (const [publisher, feeds] of publisherFeeds.entries()) {
      const totalItems = cachedNews.filter((n) => n.publisher === publisher).length;
      const anyActive = feeds.some((f) => f.status === 'active');
      const avgLatency = Math.round(feeds.reduce((acc, f) => acc + (f.latencyMs || 0), 0) / feeds.length);
      const lastPing = feeds[0]?.lastPing || new Date().toISOString();
      const lastSuccess = feeds.find((f) => f.lastSuccess)?.lastSuccess;
      const lastError = feeds.find((f) => f.lastError)?.lastError;

      const category: ProviderStatus['category'] =
        publisher.includes('NASA')
          ? 'science'
          : publisher.includes('WHO') || publisher.includes('Health')
          ? 'health'
          : publisher.includes('Sport')
          ? 'sports'
          : 'news';

      const feedNames = feeds.map((f) => f.name.replace(`${publisher} - `, '')).join(', ');

      statuses.push({
        id: `feed-${publisher.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
        name: `${publisher} RSS Syndication`,
        category,
        type: 'rss',
        status: anyActive && feeds.every((f) => f.status === 'active') ? 'active' : 'degraded',
        lastPing,
        lastSuccess,
        lastError,
        latencyMs: avgLatency,
        cachedRecordsCount: totalItems,
        details: `Live verified feeds (${feeds.length} ${feeds.length === 1 ? "endpoint" : "endpoints"}: ${feedNames}). Operating under authorized public RSS terms with zero API keys.`,
        freeTier: true,
        requiresKey: false,
        hasKeyConfigured: true,
      });
    }

    return statuses;
  }

  // Returns count of active articles per publisher
  getPublisherStats(): Record<string, number> {
    const cached = memoryCache.get<NewsItem[]>(this.CACHE_KEY) || [];
    const stats: Record<string, number> = {};
    for (const item of cached) {
      stats[item.publisher] = (stats[item.publisher] || 0) + 1;
    }
    return stats;
  }

  getLastFetchTime(): number {
    return this.lastFetchTime;
  }
}

export const newsService = new NewsService();
