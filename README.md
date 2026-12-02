# GraceAI — Christian AI Companion

> **Biblical wisdom for everyday life.**

GraceAI is a production-quality Christian AI companion designed to help Christians understand Scripture, pray, reflect on faith, explore Christian theology across traditions, and navigate daily life through a biblical worldview.

---

## 🕊️ Core Product Principles & Theological Safeguards

1. **Scripture-First Authority:** Level 1 source hierarchy. All answers prioritize Holy Scripture.
2. **Never Impersonate God:** GraceAI never claims to speak for God, deliver personal divine prophecies, or say "God told me."
3. **Never Manufacture Scripture:** Zero hallucinations; Scripture references and citations are verified against authentic texts (World English Bible - Public Domain).
4. **Distinguish Interpretation from Scripture:** Explicitly delineates direct biblical teaching from human theological interpretation and personal application.
5. **Respect Denominational Differences:** Configurable theology layer across 8 Christian traditions (General Christian, Catholic, Anglican, Baptist, Pentecostal/Charismatic, Reformed, Eastern Orthodox, Other). Legitimate doctrinal differences are explained fairly.
6. **Human & Pastoral Escalation:** Integrated 5-tier safety engine (`NORMAL`, `LOW_RISK_SUPPORT`, `PROFESSIONAL_REFERRAL`, `URGENT_SUPPORT`, `CRISIS`) with immediate hotlines (988 Suicide & Crisis Lifeline, 1-800-799-SAFE Domestic Violence).
7. **Absolute Privacy:** Personal conversations and spiritual journals are 100% confidential and never used for model training.

---

## 🚀 Features

- **GraceAI Chat:** Deep biblical Q&A with Scripture cards, markdown formatting, copy/regenerate, feedback buttons, and source citations.
- **Dedicated Bible Reader:** Book & chapter navigator across all 66 books, topical search, and one-click [Explain], [Study], [Pray] actions.
- **Prayer Assistant:** Formulate Scripture-grounded prayers across 12+ categories and multiple prayer styles (Short, Detailed, Morning, Evening, "Pray with Scripture").
- **Bible Study Plans:** Curated 7-Day & 14-Day studies with context, key ideas, reflection questions, daily application, and prayers.
- **Daily Reflection:** "Today with the Lord" devotional (Today's Scripture, Reflection, Consider Question, Prayer, Action).
- **Private Spiritual Journal:** Personal journaling with AI reflection assistance, Scripture suggestions, and zero public training.
- **Spiritual Growth Dashboard:** Gentle reflection of recent devotional practice without toxic gamification or manipulative streaks.
- **Theology Profile Settings:** Full customizability of tradition, secondary preferences, Bible translation, and response depth.

---

## 🛠️ Tech Stack & Architecture

- **Framework:** Next.js 14+ (App Router), TypeScript
- **Styling:** Tailwind CSS (Custom warm parchment, soft gold, sage green, and deep charcoal palette)
- **Database:** PostgreSQL (with 19 relational tables, foreign keys, and full-text search indexes)
- **AI Providers:** Multi-provider abstraction (`lib/ai/llm-provider.ts`):
  - Anthropic Claude 3.5 Sonnet
  - OpenAI GPT-4o
  - High-Fidelity Local Theological Fallback Engine (runs offline & keyless)
- **RAG Pipeline:** Intent Detection → Theology Profile → Bible Retrieval → Theology Retrieval → Safety Classification → Context Assembly → LLM → Validation.

---

## 📦 Setup & Installation

### 1. Prerequisites
- Node.js 18+ (tested on Node v24)
- PostgreSQL 14+ (tested on PostgreSQL 18)

### 2. Configure Environment
Copy `.env.example` to `.env.local`:
```env
DATABASE_URL=postgresql://postgres:pentecost2026@localhost:5432/graceai_db
ANTHROPIC_API_KEY=your_key_here  # Optional: Claude 3.5 Sonnet
OPENAI_API_KEY=your_key_here     # Optional: GPT-4o
LLM_PROVIDER=auto
```

### 3. Database Migration & Seed
```bash
npm run db:migrate   # Applies schema.sql (19 tables)
npm run db:seed      # Seeds 66 Bible books, WEB verses, theology corpus, study plans, reflections
```

### 4. Run Automated Evaluation Tests
```bash
npm run test:eval    # Tests safety guardrails, divine impersonation refusal, crisis hotlines, denominational balance
```

### 5. Launch Development Server
```bash
npm run dev          # Starts on http://localhost:3000
```
