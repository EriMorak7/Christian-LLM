export interface BibleBook {
  order: number;
  name: string;
  testament: 'OT' | 'NT';
  abbreviation: string;
  aliases: string[];
  totalChapters: number;
}

export const BIBLE_BOOKS: BibleBook[] = [
  // Old Testament
  { order: 1, name: 'Genesis', testament: 'OT', abbreviation: 'Gen', aliases: ['ge', 'gn'], totalChapters: 50 },
  { order: 2, name: 'Exodus', testament: 'OT', abbreviation: 'Exod', aliases: ['ex', 'exo'], totalChapters: 40 },
  { order: 3, name: 'Leviticus', testament: 'OT', abbreviation: 'Lev', aliases: ['lv'], totalChapters: 27 },
  { order: 4, name: 'Numbers', testament: 'OT', abbreviation: 'Num', aliases: ['nm'], totalChapters: 36 },
  { order: 5, name: 'Deuteronomy', testament: 'OT', abbreviation: 'Deut', aliases: ['dt'], totalChapters: 34 },
  { order: 6, name: 'Joshua', testament: 'OT', abbreviation: 'Josh', aliases: ['jos'], totalChapters: 24 },
  { order: 7, name: 'Judges', testament: 'OT', abbreviation: 'Judg', aliases: ['jdg'], totalChapters: 21 },
  { order: 8, name: 'Ruth', testament: 'OT', abbreviation: 'Ruth', aliases: ['rth'], totalChapters: 4 },
  { order: 9, name: '1 Samuel', testament: 'OT', abbreviation: '1Sam', aliases: ['1 sam', '1sa', '1 samuel'], totalChapters: 31 },
  { order: 10, name: '2 Samuel', testament: 'OT', abbreviation: '2Sam', aliases: ['2 sam', '2sa', '2 samuel'], totalChapters: 24 },
  { order: 11, name: '1 Kings', testament: 'OT', abbreviation: '1Kgs', aliases: ['1 kgs', '1ki', '1 kings'], totalChapters: 22 },
  { order: 12, name: '2 Kings', testament: 'OT', abbreviation: '2Kgs', aliases: ['2 kgs', '2ki', '2 kings'], totalChapters: 25 },
  { order: 13, name: '1 Chronicles', testament: 'OT', abbreviation: '1Chr', aliases: ['1 chr', '1ch'], totalChapters: 29 },
  { order: 14, name: '2 Chronicles', testament: 'OT', abbreviation: '2Chr', aliases: ['2 chr', '2ch'], totalChapters: 36 },
  { order: 15, name: 'Ezra', testament: 'OT', abbreviation: 'Ezra', aliases: ['ezr'], totalChapters: 10 },
  { order: 16, name: 'Nehemiah', testament: 'OT', abbreviation: 'Neh', aliases: ['ne'], totalChapters: 13 },
  { order: 17, name: 'Esther', testament: 'OT', abbreviation: 'Esth', aliases: ['es'], totalChapters: 10 },
  { order: 18, name: 'Job', testament: 'OT', abbreviation: 'Job', aliases: ['jb'], totalChapters: 42 },
  { order: 19, name: 'Psalms', testament: 'OT', abbreviation: 'Ps', aliases: ['psalm', 'psa', 'pss'], totalChapters: 150 },
  { order: 20, name: 'Proverbs', testament: 'OT', abbreviation: 'Prov', aliases: ['prv', 'pr'], totalChapters: 31 },
  { order: 21, name: 'Ecclesiastes', testament: 'OT', abbreviation: 'Eccl', aliases: ['ecc'], totalChapters: 12 },
  { order: 22, name: 'Song of Solomon', testament: 'OT', abbreviation: 'Song', aliases: ['song of songs', 'sos', 'canticles'], totalChapters: 8 },
  { order: 23, name: 'Isaiah', testament: 'OT', abbreviation: 'Isa', aliases: ['is'], totalChapters: 66 },
  { order: 24, name: 'Jeremiah', testament: 'OT', abbreviation: 'Jer', aliases: ['jr'], totalChapters: 52 },
  { order: 25, name: 'Lamentations', testament: 'OT', abbreviation: 'Lam', aliases: ['lm'], totalChapters: 5 },
  { order: 26, name: 'Ezekiel', testament: 'OT', abbreviation: 'Ezek', aliases: ['ezk'], totalChapters: 48 },
  { order: 27, name: 'Daniel', testament: 'OT', abbreviation: 'Dan', aliases: ['dn'], totalChapters: 12 },
  { order: 28, name: 'Hosea', testament: 'OT', abbreviation: 'Hos', aliases: ['ho'], totalChapters: 14 },
  { order: 29, name: 'Joel', testament: 'OT', abbreviation: 'Joel', aliases: ['jl'], totalChapters: 3 },
  { order: 30, name: 'Amos', testament: 'OT', abbreviation: 'Amos', aliases: ['am'], totalChapters: 9 },
  { order: 31, name: 'Obadiah', testament: 'OT', abbreviation: 'Obad', aliases: ['ob'], totalChapters: 1 },
  { order: 32, name: 'Jonah', testament: 'OT', abbreviation: 'Jonah', aliases: ['jnh'], totalChapters: 4 },
  { order: 33, name: 'Micah', testament: 'OT', abbreviation: 'Mic', aliases: ['mc'], totalChapters: 7 },
  { order: 34, name: 'Nahum', testament: 'OT', abbreviation: 'Nah', aliases: ['na'], totalChapters: 3 },
  { order: 35, name: 'Habakkuk', testament: 'OT', abbreviation: 'Hab', aliases: ['hb'], totalChapters: 3 },
  { order: 36, name: 'Zephaniah', testament: 'OT', abbreviation: 'Zeph', aliases: ['zep'], totalChapters: 3 },
  { order: 37, name: 'Haggai', testament: 'OT', abbreviation: 'Hag', aliases: ['hg'], totalChapters: 2 },
  { order: 38, name: 'Zechariah', testament: 'OT', abbreviation: 'Zech', aliases: ['zec'], totalChapters: 14 },
  { order: 39, name: 'Malachi', testament: 'OT', abbreviation: 'Mal', aliases: ['ml'], totalChapters: 4 },

  // New Testament
  { order: 40, name: 'Matthew', testament: 'NT', abbreviation: 'Matt', aliases: ['mt', 'mat'], totalChapters: 28 },
  { order: 41, name: 'Mark', testament: 'NT', abbreviation: 'Mark', aliases: ['mk', 'mrk'], totalChapters: 16 },
  { order: 42, name: 'Luke', testament: 'NT', abbreviation: 'Luke', aliases: ['lk', 'luk'], totalChapters: 24 },
  { order: 43, name: 'John', testament: 'NT', abbreviation: 'John', aliases: ['jn', 'jhn'], totalChapters: 21 },
  { order: 44, name: 'Acts', testament: 'NT', abbreviation: 'Acts', aliases: ['act', 'ac'], totalChapters: 28 },
  { order: 45, name: 'Romans', testament: 'NT', abbreviation: 'Rom', aliases: ['ro', 'rm'], totalChapters: 16 },
  { order: 46, name: '1 Corinthians', testament: 'NT', abbreviation: '1Cor', aliases: ['1 cor', '1co'], totalChapters: 16 },
  { order: 47, name: '2 Corinthians', testament: 'NT', abbreviation: '2Cor', aliases: ['2 cor', '2co'], totalChapters: 13 },
  { order: 48, name: 'Galatians', testament: 'NT', abbreviation: 'Gal', aliases: ['ga'], totalChapters: 6 },
  { order: 49, name: 'Ephesians', testament: 'NT', abbreviation: 'Eph', aliases: ['ep'], totalChapters: 6 },
  { order: 50, name: 'Philippians', testament: 'NT', abbreviation: 'Phil', aliases: ['php', 'phi'], totalChapters: 4 },
  { order: 51, name: 'Colossians', testament: 'NT', abbreviation: 'Col', aliases: ['col'], totalChapters: 4 },
  { order: 52, name: '1 Thessalonians', testament: 'NT', abbreviation: '1Thess', aliases: ['1 thess', '1th'], totalChapters: 5 },
  { order: 53, name: '2 Thessalonians', testament: 'NT', abbreviation: '2Thess', aliases: ['2 thess', '2th'], totalChapters: 3 },
  { order: 54, name: '1 Timothy', testament: 'NT', abbreviation: '1Tim', aliases: ['1 tim', '1ti'], totalChapters: 6 },
  { order: 55, name: '2 Timothy', testament: 'NT', abbreviation: '2Tim', aliases: ['2 tim', '2ti'], totalChapters: 4 },
  { order: 56, name: 'Titus', testament: 'NT', abbreviation: 'Titus', aliases: ['tit'], totalChapters: 3 },
  { order: 57, name: 'Philemon', testament: 'NT', abbreviation: 'Phlm', aliases: ['phm'], totalChapters: 1 },
  { order: 58, name: 'Hebrews', testament: 'NT', abbreviation: 'Heb', aliases: ['he'], totalChapters: 13 },
  { order: 59, name: 'James', testament: 'NT', abbreviation: 'Jas', aliases: ['jam', 'jm'], totalChapters: 5 },
  { order: 60, name: '1 Peter', testament: 'NT', abbreviation: '1Pet', aliases: ['1 pet', '1pe'], totalChapters: 5 },
  { order: 61, name: '2 Peter', testament: 'NT', abbreviation: '2Pet', aliases: ['2 pet', '2pe'], totalChapters: 3 },
  { order: 62, name: '1 John', testament: 'NT', abbreviation: '1John', aliases: ['1 jn', '1 jo'], totalChapters: 5 },
  { order: 63, name: '2 John', testament: 'NT', abbreviation: '2John', aliases: ['2 jn', '2 jo'], totalChapters: 1 },
  { order: 64, name: '3 John', testament: 'NT', abbreviation: '3John', aliases: ['3 jn', '3 jo'], totalChapters: 1 },
  { order: 65, name: 'Jude', testament: 'NT', abbreviation: 'Jude', aliases: ['jud'], totalChapters: 1 },
  { order: 66, name: 'Revelation', testament: 'NT', abbreviation: 'Rev', aliases: ['revelations', 'apocalypse'], totalChapters: 22 }
];

export function findBook(query: string): BibleBook | null {
  const normalized = query.trim().toLowerCase();
  for (const book of BIBLE_BOOKS) {
    if (book.name.toLowerCase() === normalized) return book;
    if (book.abbreviation.toLowerCase() === normalized) return book;
    if (book.aliases.some(a => a.toLowerCase() === normalized)) return book;
  }
  return null;
}
