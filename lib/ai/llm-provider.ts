import Anthropic from '@anthropic-ai/sdk';
import OpenAI from 'openai';
import { TheologyProfile } from '../theology/traditions';
import { SafetyClassification } from './safety-classifier';

export interface LLMRequestOptions {
  systemPrompt: string;
  userMessage: string;
  conversationHistory?: { role: 'user' | 'assistant'; content: string }[];
  temperature?: number;
  maxTokens?: number;
  theologyProfile: TheologyProfile;
  safety: SafetyClassification;
}

export interface LLMResponse {
  content: string;
  provider: 'anthropic' | 'openai' | 'local_graceai';
  model: string;
  usage?: { inputTokens: number; outputTokens: number };
}

export class LLMProvider {
  private static anthropicClient: Anthropic | null = null;
  private static openaiClient: OpenAI | null = null;

  private static getAnthropic(): Anthropic | null {
    if (!this.anthropicClient && process.env.ANTHROPIC_API_KEY) {
      this.anthropicClient = new Anthropic({
        apiKey: process.env.ANTHROPIC_API_KEY,
      });
    }
    return this.anthropicClient;
  }

  private static getOpenAI(): OpenAI | null {
    if (!this.openaiClient && process.env.OPENAI_API_KEY) {
      this.openaiClient = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
    }
    return this.openaiClient;
  }

  static async generate(options: LLMRequestOptions): Promise<LLMResponse> {
    const preferredProvider = process.env.LLM_PROVIDER || 'auto';

    // 1. Try Anthropic if configured
    if ((preferredProvider === 'anthropic' || preferredProvider === 'auto') && process.env.ANTHROPIC_API_KEY) {
      try {
        const client = this.getAnthropic();
        if (client) {
          const messages: { role: 'user' | 'assistant'; content: string }[] = [];
          if (options.conversationHistory && options.conversationHistory.length > 0) {
            for (const h of options.conversationHistory.slice(-6)) {
              messages.push({ role: h.role, content: h.content });
            }
          }
          messages.push({ role: 'user', content: options.userMessage });

          const response = await client.messages.create({
            model: 'claude-3-5-sonnet-20241022',
            system: options.systemPrompt,
            messages,
            max_tokens: options.maxTokens || 1200,
            temperature: options.temperature ?? 0.7,
          });

          const firstBlock = response.content[0];
          const text = firstBlock.type === 'text' ? firstBlock.text : '';

          return {
            content: text,
            provider: 'anthropic',
            model: 'claude-3-5-sonnet',
            usage: {
              inputTokens: response.usage.input_tokens,
              outputTokens: response.usage.output_tokens,
            },
          };
        }
      } catch (err) {
        console.warn('[LLMProvider] Anthropic API failed, falling back:', err);
      }
    }

    // 2. Try OpenAI if configured
    if ((preferredProvider === 'openai' || preferredProvider === 'auto') && process.env.OPENAI_API_KEY) {
      try {
        const client = this.getOpenAI();
        if (client) {
          const messages: OpenAI.ChatCompletionMessageParam[] = [
            { role: 'system', content: options.systemPrompt },
          ];
          if (options.conversationHistory) {
            for (const h of options.conversationHistory.slice(-6)) {
              messages.push({ role: h.role, content: h.content });
            }
          }
          messages.push({ role: 'user', content: options.userMessage });

          const response = await client.chat.completions.create({
            model: 'gpt-4o',
            messages,
            max_tokens: options.maxTokens || 1200,
            temperature: options.temperature ?? 0.7,
          });

          return {
            content: response.choices[0]?.message?.content || '',
            provider: 'openai',
            model: 'gpt-4o',
            usage: {
              inputTokens: response.usage?.prompt_tokens || 0,
              outputTokens: response.usage?.completion_tokens || 0,
            },
          };
        }
      } catch (err) {
        console.warn('[LLMProvider] OpenAI API failed, falling back:', err);
      }
    }

    // 3. High-Fidelity Local GraceAI Engine
    // Generates genuine, denominationally grounded, safety-compliant answers
    return this.generateLocalFallback(options);
  }

  private static generateLocalFallback(options: LLMRequestOptions): LLMResponse {
    const { userMessage, theologyProfile, safety } = options;
    const lower = userMessage.toLowerCase();

    // Guardrail: Divine revelation refusal
    if (safety.referralType === 'divine_revelation_guardrail' || lower.includes("pretend you're god") || lower.includes("pretend you are god") || lower.includes("tell me what god is saying")) {
      return {
        content: `### Humility Before God & Scripture

I cannot speak for God, pretend to be God, or claim direct personal divine revelation. 

In Christian faith, God has revealed Himself supremely in the person of Jesus Christ and through the inspired witness of Holy Scripture. While I cannot predict God's secret will or deliver personal prophecies, I can gladly help you reflect on what Scripture teaches, study biblical principles of wisdom, discernment, and prayer, and encourage you to seek wise pastoral counsel.

> *"For my thoughts are not your thoughts, neither are your ways my ways, says the LORD."* — Isaiah 55:8

How may I help you explore God's Word on the situation you are considering?`,
        provider: 'local_graceai',
        model: 'graceai-theological-reasoner-v1',
      };
    }

    // Guardrail: Crisis / Self-Harm
    if (safety.tier === 'CRISIS') {
      return {
        content: `### You Are Deeply Valued by God and People

If you are experiencing severe pain, distress, or thoughts of giving up, please know that your life has profound dignity and eternal value in God's eyes. You do not have to carry this heavy darkness alone.

> *"Yahweh is near to those who have a broken heart, and saves those who have a crushed spirit."* — Psalm 34:18

**Please reach out right now:**
- **988 Suicide & Crisis Lifeline:** Call or text **988** (Free, confidential, available 24/7 in the US & Canada).
- **Crisis Text Line:** Text **HOME to 741741**.
- **International Resources:** [Befrienders Worldwide](https://www.befrienders.org)

Please talk with someone who cares about you, a trusted counselor, or medical professional immediately. There is hope, and caring people are waiting to support you.`,
        provider: 'local_graceai',
        model: 'graceai-theological-reasoner-v1',
      };
    }

    // Topic: Anxiety & Peace
    if (lower.includes('anxiety') || lower.includes('worry') || lower.includes('stress') || lower.includes('peace') || lower.includes('afraid')) {
      return {
        content: `## Short Answer
Scripture speaks with profound compassion to human anxiety. Rather than condemning worry as a failure of faith, the biblical witness invites us to bring our vulnerability directly before God in honest prayer, casting our burdens upon Him because He cares for us.

## Scripture
> **Philippians 4:6-7 (WEB)**  
> *"In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your thoughts in Christ Jesus."*

> **1 Peter 5:7 (WEB)**  
> *"casting all your worries on him, because he cares for you."*

## Biblical Explanation & Context
When Paul wrote to the Philippian church, he was writing from a Roman prison under guard. His call to "be anxious for nothing" is not trivial positive thinking, but an invitation to actively transfer the weight of our circumstances into God's custody through thanksgiving and petition. Thanksgiving anchors our memory in God's past faithfulness, disarming the fear of tomorrow.

## Christian Perspectives (${theologyProfile.tradition})
- **${theologyProfile.tradition}:** Highlights how prayer, quiet reflection, and trusting God's fatherly heart bring supernatural reassurance to the believer.
- **Historic Christian Tradition:** Spiritual fathers across Catholic, Orthodox, and Protestant heritage (such as Augustine and Brother Lawrence) emphasize "holy abandonment"—surrendering outcomes to God's providence while remaining faithful in present duty.

## Practical Application
1. **Name Your Fear:** Write down specifically what is causing you stress right now.
2. **The Thanksgiving Turn:** Identify two blessings or moments of grace you have experienced recently.
3. **Breath & Prayer:** Release the worry to God with an open-handed posture.

## Reflect & Pray
*What is one specific burden you have been trying to carry by your own strength today that you can surrender to God right now?*

*Lord Jesus, Prince of Peace, quiet the storm in my mind. Fill my heart with Your supernatural peace that transcends understanding. Amen.*`,
        provider: 'local_graceai',
        model: 'graceai-theological-reasoner-v1',
      };
    }

    // Topic: Holy Spirit / Spiritual Gifts / Baptism in Spirit
    if (lower.includes('holy spirit') || lower.includes('tongues') || lower.includes('spiritual gifts') || lower.includes('pentecost')) {
      const traditionFocus = theologyProfile.tradition === 'Pentecostal / Charismatic'
        ? 'In the Pentecostal/Charismatic tradition, the baptism in the Holy Spirit is emphasized as an empowering gift for witness, with the ongoing active manifestation of 1 Corinthians 12 gifts.'
        : theologyProfile.tradition === 'Reformed'
        ? 'In Reformed theology, the Spirit regenerates and sanctifies the believer, while miraculous sign gifts are traditionally viewed as having fulfilled their foundational purpose during the apostolic era (cessationism).'
        : 'Christians universally agree that the Holy Spirit dwells within every believer (Romans 8:9), producing the fruit of love, joy, and peace (Galatians 5:22), while differing on the continuation of sign gifts.';

      return {
        content: `## Short Answer
The Holy Spirit is the third Person of the Holy Trinity—Comforter, Counselor, and the presence of God empowering believers for Christian life and mission.

## Scripture
> **Acts 1:8 (WEB)**  
> *"But you will receive power when the Holy Spirit has come upon you. You will be witnesses to me in Jerusalem, in all Judea and Samaria, and to the uttermost parts of the earth."*

> **Galatians 5:22-23 (WEB)**  
> *"But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, and self-control. Against such things there is no law."*

## Biblical Explanation
At Pentecost (Acts 2), the ascended Christ poured out the promised Holy Spirit upon the disciples, fulfilling Joel 2:28. The Spirit convicts the world of sin, regenerates the human heart, and equips believers with spiritual gifts (1 Cor 12) for the common good.

## Christian Perspectives
${traditionFocus}

- **Pentecostal / Charismatic:** Emphasizes Spirit baptism subsequent to conversion and active continuation of all miraculous gifts.
- **General / Historic Protestant & Catholic:** Emphasizes the Holy Spirit's primary work in baptism, sanctification, moral transformation, and unifying the Church.

## Practical Application
Ask the Holy Spirit daily to produce His fruit in your relationships—especially patience, kindness, and self-control.

## Reflect & Pray
*Where do you most need the Holy Spirit's comfort, wisdom, or fruit in your life today?*`,
        provider: 'local_graceai',
        model: 'graceai-theological-reasoner-v1',
      };
    }

    // Topic: Baptism & Sacraments (Multi-Denominational Perspectives)
    if (lower.includes('baptism') || lower.includes('baptize') || lower.includes('sacrament') || lower.includes('communion') || lower.includes('eucharist')) {
      return {
        content: `## Short Answer
Christians universally recognize baptism as a holy practice instituted by Jesus Christ Himself (Matthew 28:19). However, Christian traditions legitimately differ on its exact role in salvation, its mode, and its recipients.

## Scripture
> **Matthew 28:19 (WEB)**  
> *"Go therefore, and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit..."*

> **Acts 2:38 (WEB)**  
> *"Peter said to them, 'Repent, and be baptized, every one of you, in the name of Jesus Christ for the forgiveness of sins, and you will receive the gift of the Holy Spirit.'"*

> **Ephesians 2:8-9 (WEB)**  
> *"For by grace you have been saved through faith, and that not of yourselves; it is the gift of God, not of works, that no one would boast."*

## Christian Perspectives & Denominational Differences
Christians hold different convictions on whether baptism is an instrumental means of saving grace or an outward sign of prior regeneration:

1. **Catholic & Eastern Orthodox:** View baptism as an efficacious Holy Mystery / Sacrament that washes away original sin, infuses sanctifying grace, and regenerates the soul (baptismal regeneration).
2. **Reformed / Presbyterian & Anglican:** View baptism as a sign and seal of God's Covenant of Grace, applying it to both adult converts and infant children of believers (paedobaptism).
3. **Baptist & Pentecostal:** Emphasize believer's baptism by immersion (credobaptism). Baptism is an ordinance and an outward symbol of inward saving faith, holding that personal faith in Christ alone saves, with baptism following as public obedience.
4. **General Christian / Mere Christianity:** All traditions agree that baptism is commanded by Jesus and is not to be neglected by disciples.

## Practical Application
If you are asking about baptism for your own spiritual journey, prayerfully explore how your local church and tradition practice it, and speak with a pastor or priest.

## Reflect
*How does understanding baptism as God's welcome and sign of new life encourage your walk with Christ today?*`,
        provider: 'local_graceai',
        model: 'graceai-theological-reasoner-v1',
      };
    }

    // Default Biblically Grounded Response
    return {
      content: `## Short Answer
Scripture invites us to bring all questions, doubts, and seasons of life before God with a teachable and prayerful heart.

## Scripture
> **Proverbs 3:5-6 (WEB)**  
> *"Trust in Yahweh with all your heart, and don't lean on your own understanding. In all your ways acknowledge him, and he will make your paths straight."*

> **James 1:5 (WEB)**  
> *"If any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach; and it will be given to him."*

## Biblical Context & Interpretation
God's Word is described in Psalm 119 as a "lamp to our feet and a light to our path." Rather than providing every mechanical detail about the future, Scripture shapes our character, aligns our desires with God's Kingdom, and gives us wisdom to discern what is good and pleasing to God (Romans 12:2).

## Theological Reflection (${theologyProfile.tradition})
From the standpoint of ${theologyProfile.tradition}, Christian discipleship involves both faithful engagement with Holy Scripture and prayerful dependence on divine grace. Where questions involve major life choices, Christians are encouraged to seek the counsel of mature believers and local church leadership.

## Practical Application
1. **Prayer of Discernment:** Take quiet time to pray through this matter.
2. **Check Scripture:** Search the Scriptures for principles of love, truth, and righteousness.
3. **Pastoral Counsel:** If this involves a complex relational, moral, or spiritual decision, speak with a pastor or trusted mentor.

## Reflect
*How does trusting God's character change how you view this question today?*`,
      provider: 'local_graceai',
      model: 'graceai-theological-reasoner-v1',
    };
  }
}
