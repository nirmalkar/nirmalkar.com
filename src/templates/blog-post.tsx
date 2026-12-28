import { documentToPlainTextString } from '@contentful/rich-text-plain-text-renderer';
import { BLOCKS, MARKS } from '@contentful/rich-text-types';
import type { Block, Inline, Text } from '@contentful/rich-text-types';
import { Link, graphql } from 'gatsby';
import type { HeadProps, PageProps } from 'gatsby';
import { GatsbyImage } from 'gatsby-plugin-image';
import { renderRichText } from 'gatsby-source-contentful/rich-text';
import React from 'react';
import type { FC, ReactNode } from 'react';
import readingTime from 'reading-time';
import CodeSnippet from '../components/CodeSnippet';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Seo from '../components/Seo';
import type { BlogPostData } from '../types/posts';
import { formatDate } from '../utils/formatDate';

const plainText = (text: { raw?: string | null } | null) =>
  documentToPlainTextString(JSON.parse(text?.raw ?? '{}'));

type Child = Block | Inline | Text;

const isCode = (child: Child): child is Text =>
  child.nodeType === 'text' &&
  (child as Text).marks.some(({ type }) => type === MARKS.CODE);

const hasWords = (child: Child) =>
  child.nodeType !== 'text' || (child as Text).value.trim() !== '';

// Code with more of the sentence after it stays in the line. Commands and
// longer samples get their own block with a copy button.
const isSentence = (content: Child[]) => {
  const firstCode = content.findIndex(isCode);
  return (
    !content.some((child) => isCode(child) && child.value.includes('\n')) &&
    content.slice(firstCode).some((child) => !isCode(child) && hasWords(child))
  );
};

const options = {
  renderNode: {
    [BLOCKS.PARAGRAPH]: (node: Block | Inline, children: ReactNode) => {
      const content = node.content as Child[];
      if (!content.some(isCode) || isSentence(content)) {
        return <p>{children}</p>;
      }
      // HTML doesn't allow a code block inside a paragraph.
      const rendered = children as ReactNode[];
      return (
        <div className="post__paragraph">
          {content.map((child, index) =>
            isCode(child) ? (
              <CodeSnippet key={index} code={child.value} />
            ) : (
              rendered[index]
            ),
          )}
        </div>
      );
    },
  },
};

const BlogPostTemplate: FC<PageProps<BlogPostData>> = ({ data }) => {
  const { post, previous, next } = data;
  const minutes = Math.ceil(readingTime(plainText(post.body)).minutes);

  return (
    <>
      <div className="page">
        <Header />
        <main className="post">
          <h1>{post.title}</h1>
          <p className="post__meta">
            {post.author?.name && <>{post.author.name} &middot; </>}
            <time dateTime={post.publishDate}>
              {formatDate(post.publishDate)}
            </time>{' '}
            &middot; {minutes} min read
          </p>
          <GatsbyImage
            className="post__image"
            image={post.heroImage.gatsbyImage}
            alt=""
            loading="eager"
          />
          <article className="post__body">
            {renderRichText(post.body, options)}
          </article>
          <nav className="post__nav" aria-label="More posts">
            {previous && (
              <Link className="text-link" to={`/blog/${previous.slug}/`}>
                ← {previous.title}
              </Link>
            )}
            {next && (
              <Link className="text-link" to={`/blog/${next.slug}/`}>
                {next.title} →
              </Link>
            )}
            <Link className="text-link" to="/blog/">
              All posts
            </Link>
          </nav>
        </main>
      </div>
      <Footer />
    </>
  );
};

export default BlogPostTemplate;

export const Head: FC<HeadProps<BlogPostData>> = ({
  data: { post },
  location,
}) => (
  <Seo
    title={`${post.title} | Hemant Nirmalkar`}
    description={plainText(post.description)}
    path={location.pathname}
    image={post.heroImage.resize.src}
    type="article"
  />
);

export const query = graphql`
  query BlogPostBySlug(
    $slug: String!
    $previousPostSlug: String
    $nextPostSlug: String
  ) {
    post: contentfulBlogPost(slug: { eq: $slug }) {
      slug
      title
      author {
        name
      }
      publishDate
      heroImage {
        gatsbyImage(layout: CONSTRAINED, width: 1152, placeholder: BLURRED)
        resize(height: 630, width: 1200) {
          src
        }
      }
      body {
        raw
      }
      description {
        raw
      }
    }
    previous: contentfulBlogPost(slug: { eq: $previousPostSlug }) {
      slug
      title
    }
    next: contentfulBlogPost(slug: { eq: $nextPostSlug }) {
      slug
      title
    }
  }
`;
