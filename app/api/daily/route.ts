import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const today = new Date().toISOString().slice(0, 10);

    // Try finding today's reflection, or fallback to the most recent one
    const res = await query(`
      SELECT * FROM daily_reflections
      ORDER BY ABS(date - $1::date) ASC
      LIMIT 1;
    `, [today]);

    if (res.rows.length > 0) {
      return NextResponse.json({ reflection: res.rows[0] });
    }

    // Default static fallback if DB empty
    return NextResponse.json({
      reflection: {
        date: today,
        scripture_passage: 'Romans 8:28',
        scripture_text: 'We know that all things work together for good for those who love God, for those who are called according to his purpose.',
        reflection: 'In every season, God is actively at work weaving our experiences for eternal good and divine transformation.',
        consider_question: 'Where can you surrender anxiety and trust God\'s unseen hand today?',
        prayer: 'Father, help me trust Your heart even when I cannot trace Your hand. Amen.',
        take_action: 'Release one worry today in prayer and thank God for one specific blessing.'
      }
    });
  } catch (error: any) {
    console.error('Daily API error:', error);
    return NextResponse.json({ error: 'Failed to fetch daily reflection' }, { status: 500 });
  }
}
