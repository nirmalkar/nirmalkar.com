import React from 'react';

const LIGHT = '#f5f3fe';
const DARK = '#0f0e17';

// Runs before the first paint, so a saved mode never flashes the other one.
// Needs the theme-color tags to be above it.
const applySavedTheme = `try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.content=t==='dark'?'${DARK}':'${LIGHT}'})}}catch(e){}`;

export const onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    <meta
      key="theme-light"
      name="theme-color"
      content={LIGHT}
      media="(prefers-color-scheme: light)"
    />,
    <meta
      key="theme-dark"
      name="theme-color"
      content={DARK}
      media="(prefers-color-scheme: dark)"
    />,
    <script
      key="theme-script"
      dangerouslySetInnerHTML={{ __html: applySavedTheme }}
    />,
    <link
      key="inter"
      rel="preload"
      href="/fonts/inter-latin-variable.woff2"
      as="font"
      type="font/woff2"
      crossOrigin="anonymous"
    />,
    <link key="icon-ico" rel="icon" href="/favicon.ico" sizes="32x32" />,
    <link key="icon-svg" rel="icon" href="/icon.svg" type="image/svg+xml" />,
    <link key="icon-apple" rel="apple-touch-icon" href="/apple-icon.png" />,
  ]);
};
