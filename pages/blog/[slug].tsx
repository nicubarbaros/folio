import type { GetStaticPaths, GetStaticProps, NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import BlogSeo, { AUTHOR_NAME, SITE_URL } from '../../components/BlogSeo';
import { BlogPost, getPost, getPostSlugs } from '../../lib/blog';
import { formatDate } from '../../lib/blogDate';

type Props = { post: BlogPost };

const BlogPostPage: NextPage<Props> = ({ post }) => {
  const path = '/blog/' + post.slug;
  const url = SITE_URL + path;
  const image = '/blog/og/' + post.slug + '.png';
  const author = { '@type': 'Person', name: AUTHOR_NAME, url: SITE_URL + '/' };
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': url + '#post',
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: SITE_URL + image,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    inLanguage: 'en',
    author,
    publisher: author,
    isPartOf: { '@type': 'Blog', '@id': SITE_URL + '/blog#blog', name: 'Blog — Nicu Barbaros' }
  };

  return (
    <div className="blog blog-post">
      <BlogSeo
        title={post.title + ' — Nicu Barbaros'}
        description={post.description}
        path={path}
        type="article"
        image={image}
        imageAlt={post.title + ' — Nicu Barbaros'}
        publishedTime={post.date}
        modifiedTime={post.updated || post.date}
        jsonLd={jsonLd}
      />
      <Head>
        <link rel="alternate" type="text/markdown" href={'/blog/md/' + post.slug} />
      </Head>
      <main className="blog-column">
        <header className="blog-site">
          <Link href="/blog">
            <a>Blog</a>
          </Link>
        </header>
        <article>
          <h1 className="blog-title">{post.title}</h1>
          <p className="blog-meta">
            <time className="blog-date" dateTime={post.date}>
              {formatDate(post.date)}
            </time>
          </p>
          <div className="blog-body" dangerouslySetInnerHTML={{ __html: post.html }} />
        </article>
        <footer className="blog-footer">
          <Link href="/blog">
            <a>All posts on the blog</a>
          </Link>
        </footer>
      </main>
    </div>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: getPostSlugs().map(slug => ({ params: { slug } })),
    fallback: false
  };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const post = getPost(slug);
  if (!post) return { notFound: true };
  return { props: { post } };
};

export default BlogPostPage;
