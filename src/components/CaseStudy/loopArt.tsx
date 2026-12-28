import React from 'react';
import type { ReactElement } from 'react';

// Original drawings from the design, on a 190 x 100 canvas.
export const loopArt: Record<string, ReactElement> = {
  record: (
    <>
      <rect x="2" y="41.0" width="6" height="18" rx="3" fill="#A9A6FF" />
      <rect x="13" y="33.0" width="6" height="34" rx="3" fill="#A9A6FF" />
      <rect x="24" y="24.0" width="6" height="52" rx="3" fill="#A9A6FF" />
      <rect x="35" y="37.0" width="6" height="26" rx="3" fill="#A9A6FF" />
      <rect x="46" y="18.0" width="6" height="64" rx="3" fill="#A9A6FF" />
      <rect x="57" y="30.0" width="6" height="40" rx="3" fill="#A9A6FF" />
      <rect x="68" y="11.0" width="6" height="78" rx="3" fill="#A9A6FF" />
      <rect x="79" y="35.0" width="6" height="30" rx="3" fill="#A9A6FF" />
      <rect x="90" y="21.0" width="6" height="58" rx="3" fill="#A9A6FF" />
      <rect x="101" y="6.0" width="6" height="88" rx="3" fill="#A9A6FF" />
      <rect x="112" y="28.0" width="6" height="44" rx="3" fill="#A9A6FF" />
      <rect x="123" y="15.0" width="6" height="70" rx="3" fill="#A9A6FF" />
      <rect x="134" y="38.0" width="6" height="24" rx="3" fill="#A9A6FF" />
      <rect x="145" y="25.0" width="6" height="50" rx="3" fill="#A9A6FF" />
      <rect x="156" y="32.0" width="6" height="36" rx="3" fill="#A9A6FF" />
      <rect x="167" y="19.0" width="6" height="62" rx="3" fill="#A9A6FF" />
      <rect x="178" y="40.0" width="6" height="20" rx="3" fill="#A9A6FF" />
    </>
  ),
  score: (
    <>
      <rect x="0" y="8" width="190" height="12" rx="6" fill="#34344A" />
      <rect x="0" y="8" width="168" height="12" rx="6" fill="#2FBF94" />
      <rect x="0" y="32" width="190" height="12" rx="6" fill="#34344A" />
      <rect x="0" y="32" width="140" height="12" rx="6" fill="#FFC53D" />
      <rect x="0" y="56" width="190" height="12" rx="6" fill="#34344A" />
      <rect x="0" y="56" width="122" height="12" rx="6" fill="#A98BFF" />
      <rect x="0" y="80" width="190" height="12" rx="6" fill="#34344A" />
      <rect x="0" y="80" width="96" height="12" rx="6" fill="#FA8A3E" />
    </>
  ),
  explain: (
    <>
      <path
        d="M20 6 H170 A18 18 0 0 1 188 24 V60 A18 18 0 0 1 170 78 H64 L40 96 V78 H20 A18 18 0 0 1 2 60 V24 A18 18 0 0 1 20 6 Z"
        fill="#FFFFFF"
      />
      <path
        d="M26 32 H160 M26 52 H116"
        stroke="#625DF5"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </>
  ),
  improve: (
    <>
      <path
        d="M6 88 L56 66 L100 72 L176 18"
        fill="none"
        stroke="#FE6A9F"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="88" r="10" fill="#FFFFFF" />
      <circle cx="56" cy="66" r="10" fill="#FFFFFF" />
      <circle cx="100" cy="72" r="10" fill="#FFFFFF" />
      <circle cx="176" cy="18" r="10" fill="#FFFFFF" />
    </>
  ),
};
