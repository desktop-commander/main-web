// Community stories (success stories from Desktop Commander users) shown at /stories/.
// Each story's body lives in astro-src/stories-content/<slug>.html.

export interface Story {
  slug: string;
  title: string;        // H1 on the story page and card title on /stories/
  metaTitle: string;    // <title> and og:title
  description: string;  // meta description
  excerpt: string;      // short text on the /stories/ card
  company: string;
  person: string;
  personRole?: string;  // shown next to the portrait in the "At a glance" box, e.g. 'CEO, S-Sport International'
  personImage?: string; // square portrait (256×256 WebP), shown round at 64px in the "At a glance" box
  image?: string;      // card thumbnail on /stories/ (also the share image). 16:9, WebP 1200×675. Not shown on the story page itself.
  shareImage?: string; // optional JPG for link previews (LinkedIn handles JPG more reliably than WebP)
  shareImageSize?: [number, number]; // its pixel size, if not 1200×675 (e.g. [2400, 1256] for LinkedIn's 1.91:1 at 2x)
  personRelation?: 'founder' | 'employee'; // how the person relates to the company in structured data (default 'employee')
  imageAlt?: string;   // alt text for that thumbnail
  date?: string;       // ISO publish date, e.g. '2026-12-15' — set when publishing (used in structured data)
  modified?: string;   // ISO date of the last meaningful edit
  companyUrl?: string; // the customer's website, for structured data
  titleLines?: string[];  // optional: where the H1 should break into lines on wider screens
  glance?: { label: string; value: string }[];  // "At a glance" facts under the title
  stats?: { value: string; label: string }[];   // big number cards in the "At a glance" box
  highlight?: string;  // key result shown as a chip on the /stories/ card, e.g. '10+ hours saved every week'
}

export const stories: Story[] = [
  {
    slug: 's-sport-small-business-automation',
    date: '2026-12-09',
    title: 'How Desktop Commander helps S-Sport run its back office',
    titleLines: ['How Desktop Commander helps', 'S-Sport run its back office'],
    metaTitle: 'AI Automation for Small Business: S-Sport Saves 10+ Hours',
    description:
      'Small business automation without a dev team: S-Sport uses Desktop Commander and ChatGPT for store testing, quotes, and data checks. 10+ hours saved weekly.',
    excerpt:
      'S-Sport’s CEO uses Desktop Commander with ChatGPT for store testing, customer quotes, and data checks, saving more than 10 hours a week.',
    company: 'S-Sport International',
    person: 'Márk Papp-Zea',
    personRole: 'CEO, S-Sport International',
    personImage: '/stories/mark-papp-zea.webp',
    image: '/stories/s-sport-story-thumbnail.webp',
    imageAlt: 'Márk Papp-Zea, CEO of S-Sport International, next to the headline “Small business automation, no coding required”',
    glance: [
      { label: 'Company', value: 'S-Sport International, a family-owned sporting goods business in Hungary' },
      { label: 'Markets', value: 'Hungary, Slovakia, and other European countries' },
      { label: 'Setup', value: 'Remote Desktop Commander + ChatGPT on a Windows PC' },
      { label: 'Used for', value: 'Store testing, customer quotes, and data checks' },
    ],
    stats: [
      { value: '10+ hours', label: 'saved every week' },
      { value: '8 webshops', label: 'tested on desktop and mobile from one chat' },
      { value: '4–5 add-ons', label: 'avoided by using existing API connections' },
    ],
    highlight: '10+ hours saved every week',
  },
  {
    slug: 'indie-game-development',
    date: '2026-12-14',
    title: 'A husband-and-wife game studio, powered by Desktop Commander',
    titleLines: ['A husband-and-wife game studio,', 'powered by Desktop Commander'],
    metaTitle: 'Desktop Commander for game development: the YASHARIEL story',
    description:
      'Rene and Sina are building a dark fantasy RPG in Unreal Engine 5 as a team of two. See how Desktop Commander lets their AI code and test it.',
    excerpt:
      'Rene and Sina are building a dark fantasy action RPG as a team of two, with help from ChatGPT, Claude, and Desktop Commander.',
    company: 'YASHARIEL',
    person: 'Rene Mühlbeyer',
    personRole: 'Co-creator, YASHARIEL',
    personImage: '/stories/rene-muhlbeyer.webp',
    image: '/stories/yashariel-story-thumbnail.webp',
    shareImage: '/stories/yashariel-story-share-2x.jpg',
    shareImageSize: [2400, 1256],
    personRelation: 'founder',
    imageAlt: 'YASHARIEL artwork of two cloaked figures on a cliff edge above a dark, smoky valley, next to the headline “Two creators, one big world”',
    companyUrl: 'https://yashariel.com/',
    glance: [
      { label: 'Project', value: 'YASHARIEL – The Forgotten Ember, a self-funded dark fantasy action RPG with MMO elements' },
      { label: 'Team', value: 'Rene and his wife Sina, at home in Sweden' },
      { label: 'Setup', value: 'Remote Desktop Commander + ChatGPT and Claude on Windows, macOS, and a Linux server' },
      { label: 'Used for', value: 'Unreal Engine 5 development, testing, servers, and a Discord bot' },
    ],
    stats: [
      { value: '3 machines', label: 'Windows, Mac, and a Linux server' },
      { value: '2 people', label: 'building an Unreal Engine 5 action RPG' },
      { value: '1 chat', label: 'for code, builds, servers, and a Discord bot' },
    ],
    highlight: '3 machines, one AI chat',
  },
];

const bodies = import.meta.glob('../stories-content/*.html', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export function storyBody(slug: string): string {
  return bodies[`../stories-content/${slug}.html`] ?? '';
}

// JSON-LD for a story page (WebPage + Article), in the same shape as the blog's articleGraph.
// The "At a glance" facts and stats go in as the article's abstract so search engines and
// AI tools get the summary as plain sentences.
const ORIGIN = 'https://desktopcommander.app';

export function storyGraph(story: Story, image?: string) {
  const url = `${ORIGIN}/stories/${story.slug}/`;
  const body = storyBody(story.slug).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const abstract = [
    ...(story.stats ?? []).map((s) => `${s.value} ${s.label}.`),
    ...(story.glance ?? []).map((f) => `${f.label}: ${f.value}.`),
  ].join(' ');
  const article: Record<string, unknown> = {
    '@type': 'Article',
    '@id': `${url}#article`,
    isPartOf: { '@id': `${url}#webpage` },
    mainEntityOfPage: url,
    headline: story.title,
    description: story.description,
    abstract: abstract || undefined,
    articleSection: 'Community stories',
    wordCount: body ? body.split(' ').length : 0,
    about: {
      '@type': 'Organization',
      name: story.company,
      ...(story.companyUrl ? { url: story.companyUrl } : {}),
      [story.personRelation ?? 'employee']: {
        '@type': 'Person',
        name: story.person,
        ...(story.personImage ? { image: `${ORIGIN}${story.personImage}` } : {}),
      },
    },
    mentions: { '@type': 'SoftwareApplication', name: 'Desktop Commander', url: ORIGIN },
    publisher: { '@type': 'Organization', name: 'Desktop Commander', url: ORIGIN },
    author: { '@type': 'Organization', name: 'Desktop Commander', url: ORIGIN },
  };
  if (story.date) article.datePublished = story.date;
  if (story.modified || story.date) article.dateModified = story.modified || story.date;
  if (image) article.image = image.startsWith('http') ? image : `${ORIGIN}${image}`;
  const webpage = {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: story.metaTitle,
    description: story.description,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Community stories', item: `${ORIGIN}/stories/` },
        { '@type': 'ListItem', position: 2, name: story.company, item: url },
      ],
    },
  };
  return { '@context': 'https://schema.org', '@graph': [webpage, article] };
}
