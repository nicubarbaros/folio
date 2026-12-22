import type { GetServerSideProps } from 'next';
import { buildLlmsTxt } from '../../lib/blogFeeds';

// Served at /llms.txt through a rewrite in next.config.js.
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600');
  res.write(buildLlmsTxt());
  res.end();
  return { props: {} };
};

export default function LlmsTxt() {
  return null;
}
