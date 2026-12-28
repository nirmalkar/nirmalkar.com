import type { IGatsbyImageData } from 'gatsby-plugin-image';

// The width the portrait is shown at, so browsers pick the right file. Keep in
// step with .hero__portrait. The Contentful plugin ignores its own `sizes`.
const SIZES =
  '(max-width: 720px) 136px, (max-width: 1040px) 340px, (max-width: 2199px) 540px, 58vh';

export const withPortraitSizes = (
  image: IGatsbyImageData,
): IGatsbyImageData => ({
  ...image,
  images: {
    fallback: image.images.fallback && {
      ...image.images.fallback,
      sizes: SIZES,
    },
    sources: image.images.sources?.map((source) => ({
      ...source,
      sizes: SIZES,
    })),
  },
});
