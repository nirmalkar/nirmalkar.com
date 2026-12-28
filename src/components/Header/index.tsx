import React, { useEffect, useRef, useState } from 'react';
import type { FC, ReactNode } from 'react';
import { toggleTheme } from '../../utils/theme';

interface Props {
  // Case studies swap the section links for a link back to the homepage.
  backLink?: boolean;
}

const Icon: FC<{ className?: string; children: ReactNode }> = ({
  className,
  children,
}) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

// Both icons are always there and CSS shows one, because the mode isn't known
// when the page is built.
const ThemeButton: FC = () => (
  <button
    type="button"
    className="round-button"
    aria-label="Switch between light and dark mode"
    onClick={toggleTheme}
  >
    <Icon className="round-button__moon">
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
    </Icon>
    <Icon className="round-button__sun">
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
    </Icon>
  </button>
);

const Header: FC<Props> = ({ backLink = false }) => {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="header">
      <a className="header__name" href={backLink ? '/' : '/#top'}>
        Hemant Nirmalkar
      </a>
      {backLink ? (
        <a className="header__link" href="/" aria-label="Back to all projects">
          Back<span className="header__long"> to all projects</span>
        </a>
      ) : (
        <div
          id="menu"
          className={`header__menu${open ? ' header__menu--open' : ''}`}
        >
          <nav className="header__nav" aria-label="Main">
            <a className="header__link" href="/#projects" onClick={close}>
              Projects
            </a>
            <a className="header__link" href="/#experience" onClick={close}>
              Experience
            </a>
            <a className="header__link" href="/#about" onClick={close}>
              About
            </a>
          </nav>
          <a className="button button--small" href="/#contact" onClick={close}>
            Get in touch
          </a>
        </div>
      )}
      <ThemeButton />
      {!backLink && (
        <button
          ref={menuButton}
          type="button"
          className="round-button round-button--menu"
          aria-label="Menu"
          aria-controls="menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon>
            <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} />
          </Icon>
        </button>
      )}
    </header>
  );
};

export default Header;
