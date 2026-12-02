import { NextRequest, NextResponse } from 'next/server';
import { BibleProvider } from '@/lib/bible/bible-provider';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get('q');
    const limit = parseInt(searchParams.get('limit') || '10', 10);

    if (!q) {
      return NextResponse.json({ verses: [], total: 0 });
    }

    const verses = await BibleProvider.search(q, limit);
    return NextResponse.json({ verses, total: verses.length });
  } catch (error: any) {
    console.error('Bible search error:', error);
    return NextResponse.json({ error: 'Search failed' }, { status: 500 });
  }
}
