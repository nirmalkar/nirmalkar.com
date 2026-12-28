import type { HeadFC } from 'gatsby';
import React from 'react';
import type { FC } from 'react';
import Footer from '../components/Footer';
import Header from '../components/Header';

const NotFoundPage: FC = () => (
  <>
    <div className="page">
      <Header />
      <main className="not-found">
        <h1>Page not found</h1>
        <p className="lead">This page has moved or never existed.</p>
        <div>
          <a className="button" href="/">
            Go to the homepage
          </a>
        </div>
      </main>
    </div>
    <Footer />
  </>
);

export default NotFoundPage;

export const Head: HeadFC = () => (
  <>
    <html lang="en" />
    <title>Page not found | Hemant Nirmalkar</title>
    <meta name="robots" content="noindex" />
  </>
);
