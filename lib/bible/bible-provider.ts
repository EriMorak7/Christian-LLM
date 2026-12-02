import { query } from '../db';
import { parseBibleReference, ParsedReference } from './reference-parser';
import fs from 'fs';
import path from 'path';

export interface BibleVerse {
  book: string;
  chapter: number;
  verse: number;
  text: string;
  translation: string;
}

export interface BibleSearchResult {
  verses: BibleVerse[];
  totalMatches: number;
}

export class BibleProvider {
  private static cachedVerses: BibleVerse[] | null = null;

  private static getFallbackVerses(): BibleVerse[] {
    if (!this.cachedVerses) {
      try {
        const filePath = path.join(process.cwd(), 'data', 'bible', 'web-seed.json');
        if (fs.existsSync(filePath)) {
          const raw = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
          this.cachedVerses = raw.map((v: any) => ({
            ...v,
            translation: 'WEB'
          }));
        } else {
          this.cachedVerses = [];
        }
      } catch (err) {
        this.cachedVerses = [];
      }
    }
    return this.cachedVerses || [];
  }

  // Lookup by exact reference e.g. "John 3:16", "Romans 8:28-39"
  static async getByReference(referenceStr: string): Promise<BibleVerse[]> {
    const parsed = parseBibleReference(referenceStr);
    if (!parsed) return [];

    try {
      let sql = `
        SELECT book, chapter, verse, text, translation
        FROM bible_verses
        WHERE LOWER(book) = LOWER($1) AND chapter = $2
      `;
      const params: any[] = [parsed.book.name, parsed.chapter];

      if (parsed.startVerse !== undefined) {
        if (parsed.endVerse !== undefined) {
          sql += ` AND verse >= $3 AND verse <= $4 ORDER BY verse ASC`;
          params.push(parsed.startVerse, parsed.endVerse);
        } else {
          sql += ` AND verse = $3`;
          params.push(parsed.startVerse);
        }
      } else {
        sql += ` ORDER BY verse ASC`;
      }

      const res = await query<BibleVerse>(sql, params);
      if (res.rows.length > 0) return res.rows;
    } catch (e) {
      console.warn('[BibleProvider] DB lookup failed, trying fallback:', e);
    }

    // In-memory fallback
    const fallback = this.getFallbackVerses().filter(v =>
      v.book.toLowerCase() === parsed.book.name.toLowerCase() &&
      v.chapter === parsed.chapter &&
      (parsed.startVerse === undefined ||
        (parsed.endVerse !== undefined
          ? v.verse >= parsed.startVerse && v.verse <= parsed.endVerse
          : v.verse === parsed.startVerse))
    );
    return fallback;
  }

  // Chapter fetch for reader
  static async getChapter(bookName: string, chapter: number): Promise<BibleVerse[]> {
    try {
      const res = await query<BibleVerse>(`
        SELECT book, chapter, verse, text, translation
        FROM bible_verses
        WHERE LOWER(book) = LOWER($1) AND chapter = $2
        ORDER BY verse ASC;
      `, [bookName, chapter]);

      if (res.rows.length > 0) return res.rows;
    } catch (e) {
      console.warn('[BibleProvider] DB getChapter failed:', e);
    }

    return this.getFallbackVerses().filter(
      v => v.book.toLowerCase() === bookName.toLowerCase() && v.chapter === chapter
    );
  }

  // Full-text search or keyword search
  static async search(term: string, limit = 10): Promise<BibleVerse[]> {
    if (!term || term.trim().length === 0) return [];
    const cleanTerm = term.trim();

    // Check if it's a reference first
    const parsed = parseBibleReference(cleanTerm);
    if (parsed) {
      const direct = await this.getByReference(cleanTerm);
      if (direct.length > 0) return direct;
    }

    try {
      // Use PostgreSQL full-text search with plainto_tsquery
      const res = await query<BibleVerse>(`
        SELECT book, chapter, verse, text, translation,
               ts_rank(tsv, plainto_tsquery('english', $1)) as rank
        FROM bible_verses
        WHERE tsv @@ plainto_tsquery('english', $1)
           OR text ILIKE '%' || $1 || '%'
        ORDER BY rank DESC, chapter ASC, verse ASC
        LIMIT $2;
      `, [cleanTerm, limit]);

      if (res.rows.length > 0) return res.rows;
    } catch (e) {
      console.warn('[BibleProvider] DB search failed, using fallback:', e);
    }

    // Fallback keyword filter
    const words = cleanTerm.toLowerCase().split(/\s+/).filter(w => w.length > 2);
    return this.getFallbackVerses()
      .filter(v => words.some(w => v.text.toLowerCase().includes(w)))
      .slice(0, limit);
  }
}
