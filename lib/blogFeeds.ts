import { BlogPostMeta, getAllPosts, getPost } from './blog';

export const SITE_URL = 'https://www.nicubarbaros.com';

export function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function rfc822(date: string): string {
  const parsed = new Date(date + 'T09:00:00Z');
  return Number.isNaN(parsed.getTime()) ? '' : parsed.toUTCString();
}

export function buildRss(): string {
  const posts = getAllPosts();
  const items = posts
    .map(post => {
      const full = getPost(post.slug);
      const url = SITE_URL + '/blog/' + post.slug;
      return [
        '    <item>',
        '      <title>' + escapeXml(post.title) + '</title>',
        '      <link>' + url + '</link>',
        '      <guid isPermaLink="true">' + url + '</guid>',
        '      <pubDate>' + rfc822(post.date) + '</pubDate>',
        '      <description>' + escapeXml(post.description) + '</description>',
        full ? '      <content:encoded><![CDATA[' + full.html.replace(/\]\]>/g, ']]]]><![CDATA[>') + ']]></content:encoded>' : '',
        '    </item>'
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
    '  <channel>',
    '    <title>Nicu Barbaros — Blog</title>',
    '    <link>' + SITE_URL + '/blog</link>',
    '    <description>Short notes on code review, agents and building software.</description>',
    '    <language>en</language>',
    '    <atom:link href="' + SITE_URL + '/blog/rss.xml" rel="self" type="application/rss+xml" />',
    items,
    '  </channel>',
    '</rss>',
    ''
  ].join('\n');
}

export function buildSitemap(): string {
  const posts: BlogPostMeta[] = getAllPosts();
  const latest = posts.map(p => p.updated || p.date).sort().pop();
  const urls: { loc: string; lastmod?: string }[] = [
    { loc: SITE_URL + '/' },
    { loc: SITE_URL + '/okie' },
    { loc: SITE_URL + '/okie/privacy' },
    { loc: SITE_URL + '/okie/terms' },
    { loc: SITE_URL + '/blog', lastmod: latest },
    ...posts.map(p => ({ loc: SITE_URL + '/blog/' + p.slug, lastmod: p.updated || p.date }))
  ];
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      u => '  <url>\n    <loc>' + escapeXml(u.loc) + '</loc>' + (u.lastmod ? '\n    <lastmod>' + u.lastmod + '</lastmod>' : '') + '\n  </url>'
    ),
    '</urlset>',
    ''
  ].join('\n');
}
