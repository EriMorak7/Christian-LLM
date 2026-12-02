import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { DEFAULT_THEOLOGY_PROFILE, TheologyProfile } from '@/lib/theology/traditions';

export async function GET(req: NextRequest) {
  try {
    const res = await query(`
      SELECT user_id, tradition, secondary_preferences, show_denominational_differences,
             preferred_bible_translation, theological_response_style, custom_tradition_notes
      FROM theology_profiles
      WHERE user_id = 'guest-user';
    `);

    if (res.rows.length > 0) {
      const row = res.rows[0];
      const profile: TheologyProfile = {
        userId: row.user_id,
        tradition: row.tradition,
        secondaryPreferences: row.secondary_preferences || [],
        showDenominationalDifferences: row.show_denominational_differences,
        preferredBibleTranslation: row.preferred_bible_translation,
        theologicalResponseStyle: row.theological_response_style,
        customTraditionNotes: row.custom_tradition_notes || '',
      };
      return NextResponse.json({ profile });
    }

    return NextResponse.json({ profile: DEFAULT_THEOLOGY_PROFILE });
  } catch (error: any) {
    console.error('Profile GET error:', error);
    return NextResponse.json({ profile: DEFAULT_THEOLOGY_PROFILE });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body: Partial<TheologyProfile> = await req.json();

    await query(`
      INSERT INTO theology_profiles (user_id, tradition, secondary_preferences, show_denominational_differences, preferred_bible_translation, theological_response_style, custom_tradition_notes)
      VALUES ('guest-user', $1, $2, $3, $4, $5, $6)
      ON CONFLICT (user_id) DO UPDATE SET
        tradition = EXCLUDED.tradition,
        secondary_preferences = EXCLUDED.secondary_preferences,
        show_denominational_differences = EXCLUDED.show_denominational_differences,
        preferred_bible_translation = EXCLUDED.preferred_bible_translation,
        theological_response_style = EXCLUDED.theological_response_style,
        custom_tradition_notes = EXCLUDED.custom_tradition_notes,
        updated_at = CURRENT_TIMESTAMP;
    `, [
      body.tradition || 'General Christian',
      body.secondaryPreferences || [],
      body.showDenominationalDifferences ?? true,
      body.preferredBibleTranslation || 'WEB',
      body.theologicalResponseStyle || 'balanced',
      body.customTraditionNotes || ''
    ]);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Profile POST error:', error);
    return NextResponse.json({ error: 'Failed to update theology profile' }, { status: 500 });
  }
}
