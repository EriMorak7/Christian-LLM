import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { BibleProvider } from '@/lib/bible/bible-provider';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('q');

    let sql = `SELECT * FROM journal_entries WHERE user_id = 'guest-user'`;
    const params: any[] = [];

    if (search) {
      sql += ` AND (title ILIKE '%' || $1 || '%' OR content ILIKE '%' || $1 || '%')`;
      params.push(search);
    }

    sql += ` ORDER BY created_at DESC;`;

    const res = await query(sql, params);
    return NextResponse.json({ entries: res.rows });
  } catch (error: any) {
    console.error('Journal GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch journal entries' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { title, content, tags } = await req.json();

    if (!title || !content) {
      return NextResponse.json({ error: 'Title and content are required' }, { status: 400 });
    }

    const id = `jrn-${Date.now()}`;

    // Generate gentle AI reflection and scripture suggestions based on entry content
    const matchedVerses = await BibleProvider.search(content.slice(0, 100), 2);
    const scriptureRefs = matchedVerses.map(v => `${v.book} ${v.chapter}:${v.verse}`);
    
    const aiReflection = `GraceAI Reflection: Thank you for your honesty before God. As you reflect on "${title}", consider how Scripture reminds us of God's steady presence in every season of the soul.`;

    await query(`
      INSERT INTO journal_entries (id, user_id, title, content, scripture_references, ai_reflection, tags, is_private)
      VALUES ($1, 'guest-user', $2, $3, $4, $5, $6, true);
    `, [id, title, content, scriptureRefs, aiReflection, tags || []]);

    // Record user progress
    await query(`
      INSERT INTO user_progress (user_id, activity_type, reference_id)
      VALUES ('guest-user', 'journal', $1);
    `, [id]);

    return NextResponse.json({
      success: true,
      entry: {
        id,
        title,
        content,
        scripture_references: scriptureRefs,
        ai_reflection: aiReflection,
        created_at: new Date().toISOString()
      }
    });
  } catch (error: any) {
    console.error('Journal POST error:', error);
    return NextResponse.json({ error: 'Failed to create journal entry' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Journal entry ID is required' }, { status: 400 });
    }

    await query(`DELETE FROM journal_entries WHERE id = $1 AND user_id = 'guest-user'`, [id]);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Journal DELETE error:', error);
    return NextResponse.json({ error: 'Failed to delete entry' }, { status: 500 });
  }
}
