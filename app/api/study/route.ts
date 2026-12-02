import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const planId = searchParams.get('planId');

    if (planId) {
      // Get single plan and its sessions
      const planRes = await query(`SELECT * FROM study_plans WHERE id = $1`, [planId]);
      if (planRes.rows.length === 0) {
        return NextResponse.json({ error: 'Study plan not found' }, { status: 404 });
      }

      const sessionsRes = await query(`
        SELECT * FROM study_sessions 
        WHERE plan_id = $1 
        ORDER BY day_number ASC;
      `, [planId]);

      return NextResponse.json({
        plan: planRes.rows[0],
        sessions: sessionsRes.rows
      });
    }

    // List all available study plans
    const allPlans = await query(`SELECT * FROM study_plans ORDER BY created_at DESC`);
    return NextResponse.json({ plans: allPlans.rows });
  } catch (error: any) {
    console.error('Study API error:', error);
    return NextResponse.json({ error: 'Failed to load study plans' }, { status: 500 });
  }
}
