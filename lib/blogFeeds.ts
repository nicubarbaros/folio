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
    { loc: SITE_URL + '/work' },
    { loc: SITE_URL + '/free-tools' },
    { loc: SITE_URL + '/roadmap' },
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

// llms.txt (https://llmstxt.org): a short markdown index of the site for AI agents.
export function buildLlmsTxt(): string {
  const posts = getAllPosts();
  return [
    '# Nicu Barbaros',
    '',
    '> Software engineer in Chisinau, Moldova. Builds Okie, a macOS app that ranks which GitHub pull requests deserve a deep review, and writes short notes on code review and agents.',
    '',
    '## Okie',
    '',
    '- [Okie](' + SITE_URL + '/okie): Mac app that ranks the GitHub PRs waiting on you and explains why. $39 one-time, 7-day trial, Apple Silicon.',
    '- [Okie privacy](' + SITE_URL + '/okie/privacy)',
    '- [Okie terms](' + SITE_URL + '/okie/terms)',
    '',
    '## Blog',
    '',
    ...posts.map(p => '- [' + p.title + '](' + SITE_URL + '/blog/md/' + p.slug + '): ' + p.description),
    '',
    '## Optional',
    '',
    '- [Full text of all posts](' + SITE_URL + '/llms-full.txt)',
    '- [RSS](' + SITE_URL + '/blog/rss.xml)',
    '- [Sitemap](' + SITE_URL + '/sitemap.xml)',
    ''
  ].join('\n');
}

export function buildLlmsFullTxt(): string {
  const posts = getAllPosts();
  const parts = posts.map(meta => {
    const post = getPost(meta.slug);
    if (!post) return '';
    return ['# ' + post.title, '', 'By Nicu Barbaros · ' + post.date, '', 'Canonical: ' + SITE_URL + '/blog/' + post.slug, '', post.markdown.trim(), ''].join('\n');
  });
  return ['# Nicu Barbaros — all blog posts', '', ...parts.filter(Boolean)].join('\n\n---\n\n');
}
