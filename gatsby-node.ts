const fs = require("fs");
const path = require("path");

exports.createPages = async ({ graphql, actions, reporter }) => {
  const { createPage } = actions;

  // Define a template for blog post
  const blogPost = path.resolve("./src/templates/blog-post.tsx");

  const result = await graphql(
    `
      query GetAllBlogPosts {
        allContentfulBlogPost(sort: { publishDate: ASC }) {
          nodes {
            title
            slug
          }
        }
        allContentfulCaseStudy {
          nodes {
            key
          }
        }
      }
    `
  );

  if (result.errors) {
    reporter.panicOnBuild(
      `There was an error loading your Contentful content`,
      result.errors
    );
    return;
  }

  // A case study lives at its key, for example /peccu/
  result.data.allContentfulCaseStudy.nodes.forEach(({ key }) => {
    // Without its own sharing image, the page uses the homepage's
    const socialImage = `/social/${key}.png`;
    const hasSocialImage = fs.existsSync(path.join("./static", socialImage));
    createPage({
      path: `/${key}/`,
      component: path.resolve("./src/templates/case-study.tsx"),
      context: { key, socialImage: hasSocialImage ? socialImage : null },
    });
  });

  const posts = result.data.allContentfulBlogPost.nodes;

  // Create blog posts pages, oldest first, so "previous" is the older post
  // But only if there's at least one blog post found in Contentful
  // `context` is available in the template as a prop and as a variable in GraphQL

  if (posts.length > 0) {
    posts.forEach((post, index) => {
      const previousPostSlug = index === 0 ? null : posts[index - 1].slug;
      const nextPostSlug =
        index === posts.length - 1 ? null : posts[index + 1].slug;

      createPage({
        path: `/blog/${post.slug}/`,
        component: blogPost,
        context: {
          slug: post.slug,
          previousPostSlug,
          nextPostSlug,
        },
      });
    });
  }
};
