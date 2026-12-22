// Small charts for blog posts, written in markdown as a block:
//
// :::chart
// title: PRs started with an agent
// March 2026 | 17% | 17
// September 2026 | 40%+ | 40 | highlight
// source: [GitHub Octoverse](https://...)
// :::
//
// Each row is "label | value shown | bar width in percent | highlight (optional)".
// Only verified numbers belong here. Rendered as plain HTML/CSS bars, no chart library.

import { renderInline } from './blog';

function escapeAttr(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function stripMarkdown(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*\u0060]/g, '');
}

export function renderChart(block: string[]): string {
  let title = '';
  let source = '';
  const rows: { label: string; value: string; width: number; highlight: boolean }[] = [];

  for (const raw of block) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('title:')) {
      title = line.slice(6).trim();
    } else if (line.startsWith('source:')) {
      source = line.slice(7).trim();
    } else {
      const parts = line.split('|').map(p => p.trim());
      const width = Math.max(0, Math.min(100, Number(parts[2])));
      rows.push({
        label: parts[0] || '',
        value: parts[1] || '',
        width: Number.isFinite(width) ? width : 0,
        highlight: parts[3] === 'highlight'
      });
    }
  }

  const summary = rows.map(r => stripMarkdown(r.label) + ': ' + r.value).join('; ');
  const aria = escapeAttr((title ? title + '. ' : '') + summary + '.');

  const rowsHtml = rows
    .map(
      r =>
        '<div class="blog-chart-row' + (r.highlight ? ' is-highlight' : '') + '">\n' +
        '<div class="blog-chart-head"><span class="blog-chart-label">' + renderInline(r.label) +
        '</span><span class="blog-chart-value">' + renderInline(r.value) + '</span></div>\n' +
        '<div class="blog-chart-track"><div class="blog-chart-bar" style="width:' + r.width + '%"></div></div>\n' +
        '</div>'
    )
    .join('\n');

  return (
    '<figure class="blog-chart">\n' +
    (title ? '<p class="blog-chart-title">' + renderInline(title) + '</p>\n' : '') +
    '<div class="blog-chart-rows" role="img" aria-label="' + aria + '">\n' +
    rowsHtml + '\n' +
    '</div>\n' +
    (source ? '<figcaption class="blog-chart-source">Source: ' + renderInline(source) + '</figcaption>\n' : '') +
    '</figure>'
  );
}
