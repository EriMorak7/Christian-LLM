import { findBook, BibleBook } from './books-metadata';

export interface ParsedReference {
  raw: string;
  book: BibleBook;
  chapter: number;
  startVerse?: number;
  endVerse?: number;
  formatted: string;
}

export function parseBibleReference(query: string): ParsedReference | null {
  const trimmed = query.trim();
  // Regex to match "1 John 3:16-17", "John 3:16", "Romans 8", "Psalm 23:1"
  const regex = /^([1-3]?\s?[A-Za-z\s]+?)\s+(\d+)(?::(\d+)(?:-(\d+))?)?$/;
  const match = trimmed.match(regex);

  if (!match) return null;

  const bookPart = match[1].trim();
  const chapter = parseInt(match[2], 10);
  const startVerse = match[3] ? parseInt(match[3], 10) : undefined;
  const endVerse = match[4] ? parseInt(match[4], 10) : undefined;

  const book = findBook(bookPart);
  if (!book) return null;

  if (chapter < 1 || chapter > book.totalChapters) return null;

  let formatted = `${book.name} ${chapter}`;
  if (startVerse !== undefined) {
    formatted += `:${startVerse}`;
    if (endVerse !== undefined) {
      formatted += `-${endVerse}`;
    }
  }

  return {
    raw: trimmed,
    book,
    chapter,
    startVerse,
    endVerse,
    formatted
  };
}
