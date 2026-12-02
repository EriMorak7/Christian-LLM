import { NextRequest, NextResponse } from 'next/server';
import { BibleProvider } from '@/lib/bible/bible-provider';
import { query } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const { category, style, situation, prayWithScripture } = await req.json();

    if (!category) {
      return NextResponse.json({ error: 'Prayer category is required' }, { status: 400 });
    }

    // Retrieve relevant scripture for the category
    const scriptureVerses = await BibleProvider.search(category, 2);
    const scriptureText = scriptureVerses.map(v => `${v.book} ${v.chapter}:${v.verse} — "${v.text}"`).join('\n');

    let prayerIntro = "Here is a prayer you might prayerfully use:";
    let prayerBody = "";

    switch (category.toLowerCase()) {
      case 'anxiety':
        prayerBody = `Gracious and loving God, my thoughts are heavy with anxiety and worry today. Your Word reminds me in Philippians that I can bring every burden to You in prayer with thanksgiving. I surrender my fears of the unknown into Your sovereign hands. Guard my heart and mind with Your peace which surpasses all human understanding, and remind me that You walk with me through every valley. In Jesus' name, Amen.`;
        break;
      case 'gratitude':
        prayerBody = `Heavenly Father, I pause today simply to say thank You. For the breath in my lungs, the quiet mercies of this morning, and the countless blessings I so easily take for granted. You are good, and Your steadfast love endures forever. Help me to carry this thankful spirit into every encounter today. Amen.`;
        break;
      case 'guidance':
        prayerBody = `Lord God, I stand at a crossroads and need Your wisdom. Scripture assures me that if I acknowledge You in all my ways, You will direct my paths. Silence the noisy distractions of this world, grant me a humble and discerning heart, and guide my decisions according to Your righteous will. Amen.`;
        break;
      case 'forgiveness':
        prayerBody = `Father of mercies, You forgave me through the cross of Jesus Christ when I was undeserving. Today, I bring my wounded feelings and resentment before You. Soften my heart, give me the strength to release bitterness, and help me extend the same grace to others that You have so freely poured out upon me. Amen.`;
        break;
      case 'grief':
        prayerBody = `Compassionate Lord, my heart is aching with loss. You are the God of all comfort, near to the brokenhearted. Be my refuge in this storm of sadness. Hold me when words fail, wipe away my tears with Your gentle promise of eternity, and grant me strength for one day at a time. Amen.`;
        break;
      default:
        prayerBody = `Almighty God, I come before You today bringing the burdens, hopes, and questions of my heart regarding ${situation || category}. Thank You that You hear the quietest whisper of Your children. Fill me with Your peace, give me wisdom to walk in Your ways, and draw me closer to Your presence. In Christ's holy name, Amen.`;
        break;
    }

    if (style === 'short') {
      prayerBody = prayerBody.split('. ').slice(0, 2).join('. ') + '.';
    } else if (style === 'morning') {
      prayerBody = `Lord, as a new day dawns, I surrender my hours, words, and actions to You. ` + prayerBody;
    } else if (style === 'evening') {
      prayerBody = prayerBody + ` As night falls, I release this day into Your care and rest in Your unfailing love.`;
    }

    // Save prayer entry in DB
    const prayerId = `pray-${Date.now()}`;
    try {
      await query(`
        INSERT INTO prayer_entries (id, user_id, category, title, prayer_text, scripture_references, style)
        VALUES ($1, 'guest-user', $2, $3, $4, $5, $6);
      `, [
        prayerId,
        category,
        `Prayer for ${category}`,
        prayerBody,
        scriptureVerses.map(v => `${v.book} ${v.chapter}:${v.verse}`),
        style || 'scripture-based'
      ]);
    } catch (e) {
      // Non-fatal
    }

    return NextResponse.json({
      id: prayerId,
      intro: prayerIntro,
      prayer: prayerBody,
      category,
      style: style || 'scripture-based',
      scriptures: scriptureVerses,
      disclaimer: "Prayer is a humble conversation with God. GraceAI provides this prayer as a devotional aid to help express your heart."
    });
  } catch (error: any) {
    console.error('Prayer generation error:', error);
    return NextResponse.json({ error: 'Failed to generate prayer' }, { status: 500 });
  }
}
