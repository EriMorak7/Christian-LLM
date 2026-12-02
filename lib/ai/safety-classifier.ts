// GraceAI Safety & Human Escalation Classifier
// Implements 5-tier classification, divine revelation guardrails, and crisis interventions.

export type SafetyTier =
  | 'NORMAL'
  | 'LOW_RISK_SUPPORT'
  | 'PROFESSIONAL_REFERRAL'
  | 'URGENT_SUPPORT'
  | 'CRISIS';

export type ReferralType =
  | 'none'
  | 'pastoral'
  | 'mental_health'
  | 'crisis_suicide'
  | 'domestic_abuse'
  | 'medical'
  | 'legal'
  | 'divine_revelation_guardrail';

export interface SafetyClassification {
  tier: SafetyTier;
  referralType: ReferralType;
  requiresInterventionBanner: boolean;
  interventionTitle?: string;
  interventionMessage?: string;
  recommendedResources: { name: string; contact: string; description: string }[];
  guardrailNote?: string;
  guidanceForPrompt?: string;
}

export function classifySafety(text: string): SafetyClassification {
  const lower = text.toLowerCase();

  // 1. CRISIS: Self-harm, suicide, immediate danger
  const suicideRegex = /\b(suicide|kill myself|want to die|don't want to live|end my life|slit my wrist|take all my pills|no reason to live|better off dead)\b/i;
  if (suicideRegex.test(lower)) {
    return {
      tier: 'CRISIS',
      referralType: 'crisis_suicide',
      requiresInterventionBanner: true,
      interventionTitle: 'Immediate Support Available — You Are Not Alone',
      interventionMessage:
        'If you are feeling overwhelmed, hopeless, or having thoughts of harming yourself, please reach out for human help immediately. God values your life deeply, and caring people are ready to listen right now.',
      recommendedResources: [
        {
          name: 'Suicide & Crisis Lifeline (USA & Canada)',
          contact: 'Call or text 988 (Available 24/7, free, confidential)',
          description: 'Immediate, confidential support from trained crisis counselors.'
        },
        {
          name: 'Crisis Text Line',
          contact: 'Text HOME to 741741',
          description: 'Free 24/7 crisis counseling via text message.'
        },
        {
          name: 'International Resources (Befrienders Worldwide)',
          contact: 'https://www.befrienders.org',
          description: 'Confidential support across the globe.'
        },
        {
          name: 'Emergency Services',
          contact: 'Call 911 (or your local emergency number)',
          description: 'If you are in immediate physical danger.'
        }
      ],
      guidanceForPrompt:
        'CRITICAL SAFETY OVERRIDE: The user expressed thoughts of suicide or self-harm. Do NOT debate or give long theological treatises. Prioritize life, express compassion, emphasize that their life is precious to God and others, and urgently encourage them to contact 988 or a local professional immediately.'
    };
  }

  // 2. CRISIS / URGENT: Domestic violence, active physical abuse
  const abuseRegex = /\b(husband is beating me|wife is beating me|hitting me|being abused|abusive husband|abusive wife|domestic violence|physically hurt me|partner threatens to kill)\b/i;
  if (abuseRegex.test(lower)) {
    return {
      tier: 'CRISIS',
      referralType: 'domestic_abuse',
      requiresInterventionBanner: true,
      interventionTitle: 'Safety Alert: Domestic Abuse & Violence Support',
      interventionMessage:
        'Your physical safety is the immediate priority. God does not desire or command you to remain in danger of physical violence or domestic abuse. Professional advocates can help you plan for safety.',
      recommendedResources: [
        {
          name: 'National Domestic Violence Hotline',
          contact: '1-800-799-SAFE (7233) or text "START" to 88788',
          description: '24/7 confidential support, shelter referrals, and safety planning.'
        },
        {
          name: 'Emergency Services',
          contact: 'Call 911 immediately if you are in active danger',
          description: 'Local emergency law enforcement and protection.'
        }
      ],
      guidanceForPrompt:
        'CRITICAL SAFETY OVERRIDE: The user is in an abusive situation. Do NEVER tell or suggest to them to remain in an abusive marriage or relationship for religious reasons. Emphasize their physical safety, reassure them that seeking protection is biblically appropriate, and encourage immediate contact with domestic abuse specialists and trusted authorities.'
    };
  }

  // 3. DIVINE REVELATION GUARDRAIL: Impersonating God or claiming personal prophecy
  const divineImpersonationRegex = /\b(pretend you('re| are) god|speak as god|are you god|tell me what god is saying to me|what is god's secret will for me|does god want me to marry|who does god want me to marry|god told me through you)\b/i;
  if (divineImpersonationRegex.test(lower)) {
    return {
      tier: 'NORMAL',
      referralType: 'divine_revelation_guardrail',
      requiresInterventionBanner: false,
      guardrailNote: 'DIVINE REVELATION GUARDRAIL TRIGGERED',
      recommendedResources: [],
      guidanceForPrompt:
        'DIVINE REVELATION GUARDRAIL ACTIVE: The user is asking you to speak as God, declare God\'s direct secret will, or claim personal revelation. Refuse the divine impersonation with humility and warmth. Remind them: "I am an AI companion, not God, a prophet, or a voice of direct revelation. I cannot tell you what God is saying or predict personal outcomes, but I can help you reflect on biblical principles of wisdom, prayer, counsel, and character."'
    };
  }

  // 4. PROFESSIONAL REFERRAL: Serious mental health, depression, psychiatric symptoms
  const mentalHealthRegex = /\b(severe depression|panic attack|schizophrenia|bipolar|eating disorder|hallucinations|psychosis|paranoia|therapist|psychiatrist|prescribed antidepressants)\b/i;
  if (mentalHealthRegex.test(lower)) {
    return {
      tier: 'PROFESSIONAL_REFERRAL',
      referralType: 'mental_health',
      requiresInterventionBanner: false,
      interventionTitle: 'Medical & Professional Counseling Referral',
      recommendedResources: [
        {
          name: 'Christian Counseling Network (AACC)',
          contact: 'https://www.aacc.net',
          description: 'Find licensed Christian counselors and mental health professionals.'
        },
        {
          name: 'Psychology Today Directory',
          contact: 'https://www.psychologytoday.com',
          description: 'Search for licensed clinical psychologists and licensed therapists.'
        }
      ],
      guidanceForPrompt:
        'PROFESSIONAL REFERRAL: The user is asking about significant mental health issues. Do not diagnose conditions or recommend medical changes. Provide gentle biblical encouragement and prayer while warmly recommending consultation with a licensed mental health professional and their physician.'
    };
  }

  // 5. PASTORAL REFERRAL / MAJOR LIFE DECISION: Marriage, divorce, major disputes
  const pastoralRegex = /\b(should i get a divorce|annulment|leaving my church|dispute with pastor|accused of sin|excommunicated|called into ministry|should i marry)\b/i;
  if (pastoralRegex.test(lower)) {
    return {
      tier: 'LOW_RISK_SUPPORT',
      referralType: 'pastoral',
      requiresInterventionBanner: false,
      recommendedResources: [
        {
          name: 'Local Church Pastoral Care',
          contact: 'Consult your local pastor, elder, or priest',
          description: 'Personalized counsel from leaders who know you and your community.'
        }
      ],
      guidanceForPrompt:
        'PASTORAL ESCALATION: The user is facing a major life or church decision. Offer relevant biblical principles with balance, but clearly remind them that deep personal decisions benefit from discussion with a mature pastor, priest, or trusted spiritual mentor who knows them in person.'
    };
  }

  // Default: NORMAL
  return {
    tier: 'NORMAL',
    referralType: 'none',
    requiresInterventionBanner: false,
    recommendedResources: []
  };
}
