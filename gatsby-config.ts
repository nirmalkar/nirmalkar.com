import * as dotenv from 'dotenv';
import type { GatsbyConfig } from 'gatsby';

// Load environment variables based on NODE_ENV
const envFile =
  process.env.NODE_ENV === 'production'
    ? '.env.production'
    : '.env.development';
dotenv.config({ path: envFile });

// Check for required environment variables
if (!process.env.CONTENTFUL_SPACE_ID || !process.env.CONTENTFUL_ACCESS_TOKEN) {
  console.error('❌ Missing required Contentful environment variables:');
  console.error(
    '   - CONTENTFUL_SPACE_ID:',
    process.env.CONTENTFUL_SPACE_ID ? '✅' : '❌ Missing',
  );
  console.error(
    '   - CONTENTFUL_ACCESS_TOKEN:',
    process.env.CONTENTFUL_ACCESS_TOKEN ? '✅' : '❌ Missing',
  );
  console.error('\n📝 To fix this:');
  console.error('   1. Locally: Check your .env.production file');
  console.error(
    '   2. On Vercel: Add environment variables in project settings',
  );
  console.error('   3. Restart the build process\n');
  // Don't fail the build entirely, but log the error clearly
}

const config: GatsbyConfig = {
  siteMetadata: {
    title: `Nirmalkar`,
    siteUrl: `https://www.nirmalkar.com`,
  },
  graphqlTypegen: true,
  plugins: [
    'gatsby-plugin-sass',
    {
      resolve: 'gatsby-plugin-google-gtag',
      options: {
        trackingIds: ['G-M4TGDCN1CL'],
      },
    },
    'gatsby-plugin-image',
    'gatsby-plugin-sitemap',
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'Hemant Nirmalkar',
        short_name: 'Hemant',
        start_url: '/',
        background_color: '#f5f3fe',
        theme_color: '#f5f3fe',
        // The tab and iPhone icons are linked in gatsby-ssr.js.
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
        legacy: false,
        theme_color_in_head: false,
      },
    },
    'gatsby-plugin-mdx',
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'pages',
        path: './src/pages/',
      },
      __key: 'pages',
    },
    {
      resolve: 'gatsby-source-contentful',
      options: {
        spaceId: process.env.CONTENTFUL_SPACE_ID,
        accessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
        host: process.env.CONTENTFUL_HOST || 'cdn.contentful.com',
        // Minimal config to avoid buffer issues
        enableTags: false,
        pageLimit: 50, // Reduce page limit
      },
    },
  ],
};

export default config;
