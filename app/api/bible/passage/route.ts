import { NextRequest, NextResponse } from 'next/server';
import { BibleProvider } from '@/lib/bible/bible-provider';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const book = searchParams.get('book');
    const chapter = parseInt(searchParams.get('chapter') || '1', 10);
    const reference = searchParams.get('ref');

    if (reference) {
      const verses = await BibleProvider.getByReference(reference);
      return NextResponse.json({ verses, reference });
    }

    if (book) {
      const verses = await BibleProvider.getChapter(book, chapter);
      return NextResponse.json({ verses, book, chapter });
    }

    return NextResponse.json({ error: 'Book or reference is required' }, { status: 400 });
  } catch (error: any) {
    console.error('Bible passage error:', error);
    return NextResponse.json({ error: 'Passage lookup failed' }, { status: 500 });
  }
}
