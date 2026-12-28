// Text fields in Contentful use a blank line between paragraphs.
export const paragraphs = (text: string): string[] =>
  text.split(/\n\s*\n/).filter((paragraph) => paragraph.trim());
