import React from 'react';
import type { FC } from 'react';
import { links } from '../../constants/links';

const Footer: FC = () => (
  <footer className="footer">
    <div className="footer__inner">
      <span>© Hemant Nirmalkar 2026</span>
      <nav className="footer__links" aria-label="Social">
        <a href={links.github}>GitHub</a>
        <a href={links.linkedin}>LinkedIn</a>
        <a href={links.x}>X</a>
        <a href={links.instagram}>Instagram</a>
      </nav>
    </div>
  </footer>
);

export default Footer;
