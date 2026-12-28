import React from 'react';
import type { ReactElement } from 'react';

// Original drawings from the design. Each is drawn on a 160 x 160 canvas.
export const icons: Record<string, ReactElement> = {
  bytescript: (
    <>
      <rect x="8" y="8" width="144" height="144" rx="40" fill="#8B5DFB" />
      <path
        d="M58 54 L34 80 L58 106 M102 54 L126 80 L102 106"
        fill="none"
        stroke="#fff"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M89 48 L71 112"
        fill="none"
        stroke="#17171F"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  peccu: (
    <>
      <rect x="8" y="8" width="144" height="144" rx="40" fill="#625DF5" />
      <rect x="48" y="37" width="23" height="83" rx="9" fill="#fff" />
      <path
        d="M66 39 C92 36 103 47 103 62 C103 77 91 85 70 84"
        fill="none"
        stroke="#fff"
        strokeWidth="21"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="87" cy="61" r="7.5" fill="#FE508F" />
    </>
  ),
  unigy: (
    <>
      <rect
        x="8"
        y="8"
        width="144"
        height="144"
        rx="40"
        style={{ fill: 'var(--tile)' }}
      />
      <path
        d="M40 88 V78 A40 40 0 0 1 120 78 V88"
        fill="none"
        stroke="#FFC53D"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="29" y="82" width="24" height="38" rx="11" fill="#FFC53D" />
      <rect x="107" y="82" width="24" height="38" rx="11" fill="#FFC53D" />
      <path
        d="M68 92 V106 M80 82 V116 M92 92 V106"
        fill="none"
        stroke="#fff"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  'eject-x': (
    <>
      <rect x="8" y="8" width="144" height="144" rx="40" fill="#0EA57A" />
      <path
        d="M30 52 V40 A10 10 0 0 1 40 30 H52 M108 30 H120 A10 10 0 0 1 130 40 V52 M130 108 V120 A10 10 0 0 1 120 130 H108 M52 130 H40 A10 10 0 0 1 30 120 V108"
        fill="none"
        stroke="#fff"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="62" y="38" width="36" height="16" rx="5" fill="#17171F" />
      <path
        d="M68 54 H92 V62 C92 67 102 69 102 78 V112 A9 9 0 0 1 93 121 H67 A9 9 0 0 1 58 112 V78 C58 69 68 67 68 62 Z"
        fill="#fff"
      />
      <path
        d="M58 88 H102 V112 A9 9 0 0 1 93 121 H67 A9 9 0 0 1 58 112 Z"
        fill="#8FE6CC"
      />
      <path
        d="M70 101 L78 109 L91 94"
        fill="none"
        stroke="#17171F"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  'sv-observer': (
    <>
      <rect x="8" y="8" width="144" height="144" rx="40" fill="#FE508F" />
      <path
        d="M102 102 L124 124"
        fill="none"
        stroke="#17171F"
        strokeWidth="16"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="72" cy="72" r="42" fill="#fff" />
      <circle
        cx="72"
        cy="72"
        r="42"
        fill="none"
        stroke="#17171F"
        strokeWidth="10"
      />
      <g transform="rotate(-38 72 72)">
        <rect x="46" y="60" width="52" height="24" rx="12" fill="#E6E4F9" />
        <path d="M72 60 H58 A12 12 0 0 0 58 84 H72 Z" fill="#FE508F" />
      </g>
    </>
  ),
  'byjus-math': (
    <>
      <rect x="8" y="8" width="144" height="144" rx="40" fill="#E1A200" />
      <path
        d="M38 54 H66 M52 40 V68 M96 42 L118 66 M118 42 L96 66 M38 108 H66"
        fill="none"
        stroke="#17171F"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="52" cy="93" r="6.5" fill="#17171F" />
      <circle cx="52" cy="123" r="6.5" fill="#17171F" />
      <path
        d="M107 86 L113.500 100 L129 102 L117.500 112.500 L120.500 128 L107 120 L93.500 128 L96.500 112.500 L85 102 L100.500 100 Z"
        fill="#fff"
        stroke="#fff"
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </>
  ),
  'tr-vesta': (
    <>
      <rect x="8" y="8" width="144" height="144" rx="40" fill="#FA8A3E" />
      <rect x="34" y="34" width="92" height="66" rx="12" fill="#17171F" />
      <path
        d="M80 54 H108 M88 72 H108"
        fill="none"
        stroke="#fff"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="58"
        cy="78"
        r="16"
        fill="#fff"
        stroke="#FA8A3E"
        strokeWidth="6"
      />
      <path
        d="M28 130 C28 108 42 98 58 98 C74 98 88 108 88 130 Z"
        fill="#fff"
        stroke="#FA8A3E"
        strokeWidth="6"
      />
      <circle cx="114" cy="112" r="19" fill="#fff" />
      <path
        d="M105 112 L112 119 L123 106"
        fill="none"
        stroke="#17171F"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  peoplebox: (
    <>
      <rect x="8" y="8" width="144" height="144" rx="40" fill="#E6E4F9" />
      <circle cx="42" cy="76" r="13" fill="#8B5DFB" />
      <path d="M27 126 V110 A15 15 0 0 1 57 110 V126 Z" fill="#8B5DFB" />
      <circle cx="80" cy="58" r="13" fill="#FE508F" />
      <path d="M65 126 V92 A15 15 0 0 1 95 92 V126 Z" fill="#FE508F" />
      <circle cx="118" cy="40" r="13" fill="#625DF5" />
      <path d="M103 126 V74 A15 15 0 0 1 133 74 V126 Z" fill="#625DF5" />
    </>
  ),
};
