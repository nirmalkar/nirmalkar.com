import { graphql, useStaticQuery } from 'gatsby';
import React from 'react';
import type { FC } from 'react';

interface Props {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
}

// Use from a page's `Head` export.
const Seo: FC<Props> = ({
  title,
  description,
  path,
  image = '/social/home.png',
  type = 'website',
}) => {
  const { site } = useStaticQuery(graphql`
    query SeoQuery {
      site {
        siteMetadata {
          siteUrl
        }
      }
    }
  `);
  const absolute = (url: string) =>
    new URL(url, site.siteMetadata.siteUrl).toString();

  return (
    <>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={absolute(path)} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={absolute(path)} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={absolute(image)} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content="@nirmalkar_" />
    </>
  );
};

export default Seo;
