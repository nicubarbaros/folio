import React from 'react';
import Head from 'next/head';

export const SITE_URL = 'https://www.nicubarbaros.com';
export const AUTHOR_NAME = 'Nicu Barbaros';

type Props = {
  title: string;
  description: string;
  path: string;
  type: 'website' | 'article';
  image: string;
  imageAlt: string;
  publishedTime?: string;
  modifiedTime?: string;
  jsonLd?: Record<string, unknown>;
};

// SEO tags for the blog: title, description, canonical, Open Graph, Twitter card,
// RSS alternate link and JSON-LD.
export default function BlogSeo({
  title,
  description,
  path,
  type,
  image,
  imageAlt,
  publishedTime,
  modifiedTime,
  jsonLd
}: Props) {
  const url = SITE_URL + path;
  const imageUrl = image.startsWith('http') ? image : SITE_URL + image;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="author" content={AUTHOR_NAME} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href={url} />

      <meta property="og:site_name" content={AUTHOR_NAME} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />
      {type === 'article' && publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {type === 'article' && modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      {type === 'article' && <meta property="article:author" content={AUTHOR_NAME} />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={imageAlt} />
      <meta name="twitter:creator" content="@nicubarbaros" />

      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      )}
    </Head>
  );
}
