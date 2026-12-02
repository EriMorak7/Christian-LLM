import { BibleProvider, BibleVerse } from '../bible/bible-provider';
import { TheologyProfile } from '../theology/traditions';
import { classifySafety, SafetyClassification } from '../ai/safety-classifier';
import { buildSystemPrompt } from '../ai/system-prompt';
import { LLMProvider, LLMResponse } from '../ai/llm-provider';
import { query } from '../db';

export interface RAGRequest {
  userQuestion: string;
  theologyProfile: TheologyProfile;
  conversationHistory?: { role: 'user' | 'assistant'; content: string }[];
}

export interface RAGSource {
  type: 'scripture' | 'theology' | 'guideline';
  reference: string;
  text: string;
}

export interface RAGResponse {
  answer: string;
  sources: RAGSource[];
  safety: SafetyClassification;
  suggestedFollowups: string[];
  provider: string;
  model: string;
}

export class RAGPipeline {
  static async execute(req: RAGRequest): Promise<RAGResponse> {
    const { userQuestion, theologyProfile, conversationHistory } = req;

    // 1. Safety Classification & Guardrails
    const safety = classifySafety(userQuestion);

    // 2. Bible Retrieval (Level 1 Authority)
    const retrievedVerses: BibleVerse[] = await BibleProvider.search(userQuestion, 4);

    // 3. Theology Knowledge Retrieval (Level 2 Authority)
    let theologyDocs: { tradition: string; topic: string; content: string; reference: string }[] = [];
    try {
      const res = await query(`
        SELECT tradition, topic, content, reference
        FROM theology_documents
        WHERE (tradition = $1 OR tradition = 'General Christian')
          AND (tsv @@ plainto_tsquery('english', $2) OR content ILIKE '%' || $2 || '%')
        LIMIT 2;
      `, [theologyProfile.tradition, userQuestion]);
      theologyDocs = res.rows;
    } catch (e) {
      // Ignore if table query fails
    }

    // 4. Assemble Context Blocks
    const scriptureContext = retrievedVerses
      .map(v => `[Scripture: ${v.book} ${v.chapter}:${v.verse} (${v.translation})] "${v.text}"`)
      .join('\n\n');

    const theologyContext = theologyDocs
      .map(d => `[Theological Context: ${d.tradition} - ${d.topic}] ${d.content} (Ref: ${d.reference || 'N/A'})`)
      .join('\n\n');

    // 5. System Prompt Generation
    const systemPrompt = buildSystemPrompt(
      theologyProfile,
      safety,
      scriptureContext,
      theologyContext
    );

    // 6. LLM Execution
    const llmResult: LLMResponse = await LLMProvider.generate({
      systemPrompt,
      userMessage: userQuestion,
      conversationHistory,
      theologyProfile,
      safety,
    });

    // 7. Validate and Format Response Sources
    const sources: RAGSource[] = [];

    for (const v of retrievedVerses) {
      sources.push({
        type: 'scripture',
        reference: `${v.book} ${v.chapter}:${v.verse} (${v.translation})`,
        text: v.text,
      });
    }

    for (const d of theologyDocs) {
      sources.push({
        type: 'theology',
        reference: `${d.tradition}: ${d.topic}`,
        text: d.content,
      });
    }

    // 8. Generate Contextual Suggested Follow-ups
    const followups = this.generateFollowups(userQuestion, theologyProfile);

    return {
      answer: llmResult.content,
      sources,
      safety,
      suggestedFollowups: followups,
      provider: llmResult.provider,
      model: llmResult.model,
    };
  }

  private static generateFollowups(question: string, profile: TheologyProfile): string[] {
    const lower = question.toLowerCase();
    if (lower.includes('anxiety') || lower.includes('worry')) {
      return [
        'How can I pray when I feel overwhelmed?',
        'What other Bible verses give comfort in difficult times?',
        'How do Christians balance medical care and prayer for mental health?'
      ];
    }
    if (lower.includes('holy spirit') || lower.includes('gift')) {
      return [
        'What are the fruit of the Spirit versus the gifts of the Spirit?',
        'How does my tradition understand the baptism in the Holy Spirit?',
        'What does Paul say about love in 1 Corinthians 13?'
      ];
    }
    if (lower.includes('pray') || lower.includes('prayer')) {
      return [
        'Can you help me formulate a prayer about my situation?',
        'What did Jesus teach in the Lord’s Prayer?',
        'How can I develop a daily habit of quiet time with God?'
      ];
    }
    return [
      `How do other Christian traditions view this?`,
      `What are related Bible verses I can study?`,
      `Can you suggest a short prayer based on this?`
    ];
  }
}
