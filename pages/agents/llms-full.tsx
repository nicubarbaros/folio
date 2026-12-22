import type { GetServerSideProps } from 'next';
import { buildLlmsFullTxt } from '../../lib/blogFeeds';

// Served at /llms-full.txt through a rewrite in next.config.js.
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600');
  res.write(buildLlmsFullTxt());
  res.end();
  return { props: {} };
};

export default function LlmsFullTxt() {
  return null;
}
