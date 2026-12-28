import React, { useState } from 'react';
import type { FC } from 'react';

interface Props {
  code: string;
}

const CodeSnippet: FC<Props> = ({ code }) => {
  // A line break at the end would run the command as soon as it is pasted.
  const text = code.trim();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="snippet">
      <pre>
        <code>{text}</code>
      </pre>
      <button type="button" onClick={copy}>
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
};

export default CodeSnippet;
