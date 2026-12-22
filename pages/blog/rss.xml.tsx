import type { GetServerSideProps } from 'next';
import { buildRss } from '../../lib/blogFeeds';

// Served at /blog/rss.xml
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600');
  res.write(buildRss());
  res.end();
  return { props: {} };
};

export default function RssFeed() {
  return null;
}
