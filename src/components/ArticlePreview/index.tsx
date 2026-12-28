import { Link } from 'gatsby';
import { GatsbyImage } from 'gatsby-plugin-image';
import { renderRichText } from 'gatsby-source-contentful/rich-text';
import React from 'react';
import type { FC } from 'react';
import type { BlogPreview } from '../../types/posts';
import { formatDate } from '../../utils/formatDate';

interface Props {
  posts: BlogPreview[];
}

const ArticlePreview: FC<Props> = ({ posts }) => {
  if (!posts.length) return <p role="status">No posts on this topic yet.</p>;
  return (
    <ul className="articles">
      {posts.map((post) => (
        <li className="article" key={post.slug}>
          <GatsbyImage
            className="article__image"
            image={post.heroImage.gatsbyImage}
            alt=""
          />
          <div className="article__text">
            <h2>
              <Link to={`/blog/${post.slug}/`}>{post.title}</Link>
            </h2>
            {post.description && renderRichText(post.description)}
            <time dateTime={post.publishDate}>
              {formatDate(post.publishDate)}
            </time>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ArticlePreview;
