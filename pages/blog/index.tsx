import type { GetStaticProps, NextPage } from 'next';
import Link from 'next/link';
import BlogSeo, { AUTHOR_NAME, SITE_URL } from '../../components/BlogSeo';
import { BlogPostMeta, getAllPosts } from '../../lib/blog';
import { formatShortDate } from '../../lib/blogDate';

type Props = { posts: BlogPostMeta[] };

const TITLE = 'Blog — Nicu Barbaros';
const DESCRIPTION = 'Short notes by Nicu Barbaros on code review, AI agents and building software.';

const BlogIndex: NextPage<Props> = ({ posts }) => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': SITE_URL + '/blog#blog',
    name: TITLE,
    description: DESCRIPTION,
    url: SITE_URL + '/blog',
    inLanguage: 'en',
    author: { '@type': 'Person', name: AUTHOR_NAME, url: SITE_URL + '/' },
    blogPost: posts.map(post => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: SITE_URL + '/blog/' + post.slug,
      datePublished: post.date,
      dateModified: post.updated || post.date,
      author: { '@type': 'Person', name: AUTHOR_NAME, url: SITE_URL + '/' }
    }))
  };

  return (
    <div className="blog">
      <BlogSeo
        title={TITLE}
        description={DESCRIPTION}
        path="/blog"
        type="website"
        image="/blog/og/blog.png"
        imageAlt="Blog — Nicu Barbaros"
        jsonLd={jsonLd}
      />
      <main className="blog-column">
        <header className="blog-site">
          <Link href="/">
            <a className="blog-site-name">Nicu Barbaros</a>
          </Link>
        </header>
        <h1 className="blog-visually-hidden">Blog</h1>
        <ul className="blog-list">
          {posts.map(post => (
            <li key={post.slug} className="blog-list-item">
              <Link href={'/blog/' + post.slug}>
                <a className="blog-list-link">{post.title}</a>
              </Link>
              <time className="blog-list-date" dateTime={post.date}>
                {formatShortDate(post.date)}
              </time>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
};

export const getStaticProps: GetStaticProps<Props> = async () => {
  return { props: { posts: getAllPosts() } };
};

export default BlogIndex;
