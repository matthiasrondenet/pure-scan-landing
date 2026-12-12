import React from 'react';
import type { Block, Inline } from '../copy/privacy.ts';

const inline = (content: Inline[]): React.ReactNode[] =>
  content.map((part, i) => {
    if (typeof part === 'string') return part;
    if ('strong' in part) return <strong key={i}>{part.strong}</strong>;
    return (
      <a key={i} href={part.href} rel="noopener">
        {part.label}
      </a>
    );
  });

export const RichBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => {
      if (b.type === 'p') return <p key={i}>{inline(b.content)}</p>;
      return (
        <ul key={i}>
          {b.items.map((item, j) => (
            <li key={j}>{inline(item)}</li>
          ))}
        </ul>
      );
    })}
  </>
);
