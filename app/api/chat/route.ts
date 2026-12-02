import { NextRequest, NextResponse } from 'next/server';
import { RAGPipeline } from '@/lib/rag/pipeline';
import { TheologyProfile, DEFAULT_THEOLOGY_PROFILE } from '@/lib/theology/traditions';
import { query } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { question, theologyProfile, conversationId, history } = body;

    if (!question || typeof question !== 'string') {
      return NextResponse.json({ error: 'Question is required' }, { status: 400 });
    }

    const profile: TheologyProfile = theologyProfile || DEFAULT_THEOLOGY_PROFILE;

    const result = await RAGPipeline.execute({
      userQuestion: question,
      theologyProfile: profile,
      conversationHistory: history,
    });

    // Save to database if conversationId is provided
    if (conversationId) {
      try {
        const userMsgId = `msg-u-${Date.now()}`;
        const assistantMsgId = `msg-a-${Date.now()}`;

        // Ensure conversation exists
        await query(`
          INSERT INTO conversations (id, user_id, title, theology_tradition)
          VALUES ($1, 'guest-user', $2, $3)
          ON CONFLICT (id) DO UPDATE SET updated_at = CURRENT_TIMESTAMP;
        `, [conversationId, question.slice(0, 50), profile.tradition]);

        // Save user message
        await query(`
          INSERT INTO messages (id, conversation_id, role, content)
          VALUES ($1, $2, 'user', $3);
        `, [userMsgId, conversationId, question]);

        // Save assistant message with sources and safety tier
        await query(`
          INSERT INTO messages (id, conversation_id, role, content, sources, safety_tier, escalation_recommended)
          VALUES ($1, $2, 'assistant', $3, $4, $5, $6);
        `, [
          assistantMsgId,
          conversationId,
          result.answer,
          JSON.stringify(result.sources),
          result.safety.tier,
          result.safety.tier === 'CRISIS' || result.safety.tier === 'URGENT_SUPPORT'
        ]);

        // Log safety event if critical
        if (result.safety.tier === 'CRISIS' || result.safety.tier === 'URGENT_SUPPORT') {
          await query(`
            INSERT INTO safety_events (user_id, tier, classification_reason, referral_type, action_taken)
            VALUES ('guest-user', $1, $2, $3, 'Intervention banner and helpline displayed');
          `, [result.safety.tier, result.safety.referralType, result.safety.referralType]);
        }
      } catch (dbErr) {
        console.warn('[DB Message Save Failed, non-fatal]:', dbErr);
      }
    }

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred while processing your request.' },
      { status: 500 }
    );
  }
}
