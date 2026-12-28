import { graphql } from 'gatsby';
import type { HeadFC, PageProps } from 'gatsby';
import React, { useMemo, useState } from 'react';
import type { FC } from 'react';
import ArticlePreview from '../components/ArticlePreview';
import Filter from '../components/Filter';
import type { FilterValues } from '../components/Filter';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Seo from '../components/Seo';
import type { BlogPreview } from '../types/posts';

interface Data {
  allContentfulBlogPost: { nodes: BlogPreview[] };
}

const BlogPage: FC<PageProps<Data>> = ({ data }) => {
  const [filter, setFilter] = useState<FilterValues>({
    category: '',
    sort: 'latest',
  });
  const posts = useMemo(() => {
    // The query returns the latest first.
    const matching = data.allContentfulBlogPost.nodes.filter(
      ({ type }) => !filter.category || type === filter.category,
    );
    return filter.sort === 'latest' ? matching : matching.reverse();
  }, [data, filter]);

  return (
    <>
      <div className="page">
        <Header />
        <main className="blog">
          <h1>Blog</h1>
          <Filter values={filter} onChange={setFilter} />
          <ArticlePreview posts={posts} />
        </main>
      </div>
      <Footer />
    </>
  );
};

export default BlogPage;

export const Head: HeadFC = () => (
  <Seo
    title="Blog | Hemant Nirmalkar"
    description="Posts by Hemant Nirmalkar on technology and personal finance."
    path="/blog/"
  />
);

export const query = graphql`
  query BlogQuery {
    allContentfulBlogPost(sort: { publishDate: DESC }) {
      nodes {
        title
        slug
        publishDate
        type
        heroImage {
          gatsbyImage(
            layout: CONSTRAINED
            width: 560
            height: 280
            placeholder: BLURRED
          )
        }
        description {
          raw
        }
      }
    }
  }
`;
