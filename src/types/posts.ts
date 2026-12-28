import type { IGatsbyImageData } from 'gatsby-plugin-image';
import type {
  ContentfulRichTextGatsbyReference,
  RenderRichTextData,
} from 'gatsby-source-contentful/rich-text';

type RichText = RenderRichTextData<ContentfulRichTextGatsbyReference>;

export interface BlogPreview {
  title: string;
  slug: string;
  publishDate: string;
  type: string | null;
  heroImage: { gatsbyImage: IGatsbyImageData };
  description: RichText | null;
}

export interface BlogPostData {
  post: {
    slug: string;
    title: string;
    author: { name: string } | null;
    publishDate: string;
    heroImage: { gatsbyImage: IGatsbyImageData; resize: { src: string } };
    description: RichText | null;
    body: RichText;
  };
  previous: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
}
