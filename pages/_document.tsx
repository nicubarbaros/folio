import { Html, Head, Main, NextScript } from 'next/document';
import * as gtag from '../utils/gtag';
export default function Document() {
  const isProduction = process.env.NODE_ENV === 'production';
  const measurementId = gtag.GA_TRACKING_ID;

  return (
    <Html lang="en">
      <Head>
        {/* Site-wide favicon: NB monogram. */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="alternate" type="application/rss+xml" title="Nicu Barbaros — Blog" href="/blog/rss.xml" />
        <link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt" />
        {/* The tag is production-only. The id is public, and the client route tracker reads it from the window. */}
        {isProduction && measurementId && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                    window.__GA_TRACKING_ID = ${JSON.stringify(measurementId)};
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', window.__GA_TRACKING_ID, {
                      page_path: window.location.pathname,
                    });
                  `
              }}
            />
          </>
        )}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
