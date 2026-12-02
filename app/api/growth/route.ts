import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const activitySummary = await query(`
      SELECT activity_type, COUNT(*) as count, MAX(completed_at) as last_activity
      FROM user_progress
      WHERE user_id = 'guest-user'
      GROUP BY activity_type;
    `);

    const recentLogs = await query(`
      SELECT activity_type, completed_at
      FROM user_progress
      WHERE user_id = 'guest-user'
      ORDER BY completed_at DESC
      LIMIT 10;
    `);

    return NextResponse.json({
      summary: activitySummary.rows,
      recent: recentLogs.rows,
      philosophy: "Continue growing at your own pace. In Christian spiritual formation, faithfulness and quiet grace are treasured above streaks or scorecards."
    });
  } catch (error: any) {
    console.error('Growth API error:', error);
    return NextResponse.json({ error: 'Failed to fetch growth data' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { activityType, referenceId, metadata } = await req.json();

    if (!activityType) {
      return NextResponse.json({ error: 'Activity type is required' }, { status: 400 });
    }

    await query(`
      INSERT INTO user_progress (user_id, activity_type, reference_id, metadata)
      VALUES ('guest-user', $1, $2, $3);
    `, [activityType, referenceId || null, JSON.stringify(metadata || {})]);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Growth POST error:', error);
    return NextResponse.json({ error: 'Failed to record progress' }, { status: 500 });
  }
}
