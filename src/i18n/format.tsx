import { Fragment, type ReactNode } from 'react';

/** Replaces {name} placeholders with plain values, e.g. format('© {year}', { year: 2026 }). */
export function format(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match
  );
}

type RichValue = ReactNode | ((children: string) => ReactNode);

/**
 * Renders a translated string that contains markup: {name} is replaced by a
 * node, and <name>text</name> by the result of calling the function with text.
 * Keeps sentence order in the translation's hands instead of splitting strings.
 */
export function rich(text: string, values: Record<string, RichValue>): ReactNode {
  const pattern = /\{(\w+)\}|<(\w+)>(.*?)<\/\2>/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));

    const [whole, placeholder, tag, inner] = match;
    const value = values[placeholder ?? tag];

    if (value === undefined) {
      parts.push(whole);
    } else if (typeof value === 'function') {
      parts.push(value(inner ?? ''));
    } else {
      parts.push(value);
    }

    lastIndex = match.index + whole.length;
  }

  if (lastIndex < text.length) parts.push(text.slice(lastIndex));

  return parts.map((part, index) => <Fragment key={index}>{part}</Fragment>);
}

/** Bold text inside rich strings, styled like the original legal and consent copy. */
export const bold = (children: string) => (
  <strong className='font-semibold text-foreground'>{children}</strong>
);

export function formatDate(date: Date, htmlLang: string): string {
  return new Intl.DateTimeFormat(htmlLang, { dateStyle: 'long', timeZone: 'UTC' }).format(date);
}
