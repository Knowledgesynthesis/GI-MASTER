import { Fragment } from 'react';
import { Citation } from './citation';

const TOKEN = /(\*\*[^*]+\*\*|\[@[^\]]+\])/g;

/** Renders inline markup: **bold** and [@source] / [@a,b] citation chips. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(TOKEN);
  return (
    <>
      {parts.map((part, i) => {
        if (!part) return null;
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={i} className="font-semibold text-foreground">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('[@')) {
          const ids = part
            .slice(2, -1)
            .split(',')
            .map((s) => s.trim().replace(/^@/, ''));
          return <Citation key={i} ids={ids} />;
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
