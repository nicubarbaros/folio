import { renderChart } from './blogCharts';
import fs from 'fs';
import path from 'path';

// Minimal blog: one markdown file per post in content/blog, named <slug>.md.
// Supported markdown: frontmatter (title, description, date), paragraphs, "## " headings,
// "- " bullet lists, "---" rules, **bold**, *italic*, `code` and [links](url).

export type BlogPostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated: string;
};

export type BlogPost = BlogPostMeta & {
  html: string;
  markdown: string;
};

const POSTS_DIR = path.join(process.cwd(), 'content', 'blog');

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function safeHref(href: string): string {
  return /^(https?:\/\/|\/|mailto:|#)/i.test(href) ? href : '#';
}

export function renderInline(text: string): string {
  let out = escapeHtml(text);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, label: string, href: string) => {
    const url = safeHref(href.replace(/&amp;/g, '&'));
    const external = /^https?:\/\//i.test(url);
    return `<a href="${escapeHtml(url)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  return out;
}

export function renderMarkdown(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const html: string[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      html.push(`<p>${renderInline(paragraph.join(' '))}</p>`);
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list.length) {
      html.push(`<ul>\n${list.map(item => `<li>${renderInline(item)}</li>`).join('\n')}\n</ul>`);
      list = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const line = raw.trim();
    if (line === ':::chart') {
      flushParagraph();
      flushList();
      const block: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ':::') {
        block.push(lines[i]);
        i++;
      }
      html.push(renderChart(block));
    } else if (!line) {
      flushParagraph();
      flushList();
    } else if (line === '---') {
      flushParagraph();
      flushList();
      html.push('<hr />');
    } else if (line.startsWith('### ')) {
      flushParagraph();
      flushList();
      html.push(`<h3>${renderInline(line.slice(4))}</h3>`);
    } else if (line.startsWith('## ')) {
      flushParagraph();
      flushList();
      html.push(`<h2>${renderInline(line.slice(3))}</h2>`);
    } else if (line.startsWith('- ')) {
      flushParagraph();
      list.push(line.slice(2));
    } else {
      flushList();
      paragraph.push(line);
    }
  }
  flushParagraph();
  flushList();
  return html.join('\n');
}

function parseFrontmatter(source: string): { data: Record<string, string>; body: string } {
  const match = source.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: source };
  const data: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    data[line.slice(0, idx).trim()] = line
      .slice(idx + 1)
      .trim()
      .replace(/^["']|["']$/g, '');
  }
  return { data, body: match[2] };
}

export function getPostSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter(file => file.endsWith('.md'))
    .map(file => file.replace(/\.md$/, ''));
}

export function getPost(slug: string): BlogPost | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const file = path.join(POSTS_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, body } = parseFrontmatter(fs.readFileSync(file, 'utf8'));
  return {
    slug,
    title: data.title || slug,
    description: data.description || '',
    date: data.date || '',
    updated: data.updated || data.date || '',
    html: renderMarkdown(body),
    markdown: body.trim() + '\n'
  };
}

export function getAllPosts(): BlogPostMeta[] {
  return getPostSlugs()
    .map(slug => getPost(slug))
    .filter((post): post is BlogPost => post !== null)
    .map(({ slug, title, description, date, updated }) => ({ slug, title, description, date, updated }))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
