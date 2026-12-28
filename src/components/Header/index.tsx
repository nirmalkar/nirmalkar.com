import React from 'react';
import type { FC } from 'react';

interface Props {
  // Case studies swap the section links for a link back to the homepage.
  backLink?: boolean;
}

const Header: FC<Props> = ({ backLink = false }) => (
  <header className={`header${backLink ? '' : ' header--full'}`}>
    <a className="header__name" href={backLink ? '/' : '/#top'}>
      Hemant Nirmalkar
    </a>
    {backLink ? (
      <a className="header__link" href="/">
        Back to all projects
      </a>
    ) : (
      <>
        <nav className="header__nav" aria-label="Main">
          <a className="header__link" href="/#projects">
            Projects
          </a>
          <a className="header__link" href="/#experience">
            Experience
          </a>
          <a className="header__link" href="/#about">
            About
          </a>
        </nav>
        <a className="button button--small" href="/#contact">
          Get in touch
        </a>
      </>
    )}
  </header>
);

export default Header;
