import type { GetServerSideProps } from 'next';
import { getPost } from '../../../lib/blog';

// Served at /blog/<slug>.md through a rewrite in next.config.js. A markdown copy for LLMs and readers.
export const getServerSideProps: GetServerSideProps = async ({ params, res }) => {
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const post = getPost(slug);
  if (!post) {
    res.statusCode = 404;
    res.end('Not found');
    return { props: {} };
  }
  const header = [
    '# ' + post.title,
    '',
    'By Nicu Barbaros · ' + post.date,
    '',
    'Canonical: https://www.nicubarbaros.com/blog/' + post.slug,
    '',
    ''
  ].join('\n');
  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600');
  res.write(header + post.markdown);
  res.end();
  return { props: {} };
};

export default function MarkdownPost() {
  return null;
}
