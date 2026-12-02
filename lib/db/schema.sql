-- GraceAI Database Schema
-- Supports relational integrity, user isolation, and theological taxonomy

-- 1. Users
CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT,
    display_name TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. User Profiles
CREATE TABLE IF NOT EXISTS user_profiles (
    user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    spiritual_goals TEXT[],
    theme_preference TEXT DEFAULT 'warm',
    font_size TEXT DEFAULT 'medium',
    email_notifications BOOLEAN DEFAULT false,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Theology Profiles
CREATE TABLE IF NOT EXISTS theology_profiles (
    user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    tradition TEXT NOT NULL DEFAULT 'General Christian',
    secondary_preferences TEXT[] DEFAULT '{}',
    show_denominational_differences BOOLEAN DEFAULT true,
    preferred_bible_translation TEXT DEFAULT 'WEB',
    theological_response_style TEXT DEFAULT 'balanced', -- 'concise', 'balanced', 'scholarly'
    custom_tradition_notes TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Conversations
CREATE TABLE IF NOT EXISTS conversations (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    topic TEXT,
    theology_tradition TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Messages
CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY,
    conversation_id TEXT NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    role TEXT NOT NULL, -- 'user', 'assistant', 'system'
    content TEXT NOT NULL,
    sources JSONB DEFAULT '[]'::jsonb,
    suggested_followups JSONB DEFAULT '[]'::jsonb,
    safety_tier TEXT DEFAULT 'NORMAL',
    escalation_recommended BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Bible Translations
CREATE TABLE IF NOT EXISTS bible_translations (
    id TEXT PRIMARY KEY, -- 'WEB', 'KJV', 'ASV'
    name TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'en',
    license TEXT NOT NULL DEFAULT 'Public Domain',
    is_public_domain BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. Bible Books
CREATE TABLE IF NOT EXISTS bible_books (
    id SERIAL PRIMARY KEY,
    book_order INT NOT NULL UNIQUE,
    name TEXT NOT NULL UNIQUE,
    testament TEXT NOT NULL, -- 'OT', 'NT'
    abbreviation TEXT NOT NULL,
    total_chapters INT NOT NULL
);

-- 8. Bible Chapters
CREATE TABLE IF NOT EXISTS bible_chapters (
    id SERIAL PRIMARY KEY,
    book_id INT NOT NULL REFERENCES bible_books(id) ON DELETE CASCADE,
    chapter_number INT NOT NULL,
    total_verses INT NOT NULL,
    UNIQUE(book_id, chapter_number)
);

-- 9. Bible Verses
CREATE TABLE IF NOT EXISTS bible_verses (
    id SERIAL PRIMARY KEY,
    translation TEXT NOT NULL DEFAULT 'WEB',
    book TEXT NOT NULL,
    chapter INT NOT NULL,
    verse INT NOT NULL,
    text TEXT NOT NULL,
    tsv TSVECTOR,
    embedding JSONB, -- Stored as float array JSONB for universal portability
    UNIQUE(translation, book, chapter, verse)
);

-- Full text search index on verses
CREATE INDEX IF NOT EXISTS idx_bible_verses_tsv ON bible_verses USING GIN(tsv);
CREATE INDEX IF NOT EXISTS idx_bible_verses_lookup ON bible_verses(book, chapter, verse);

-- 10. Cross References
CREATE TABLE IF NOT EXISTS cross_references (
    id SERIAL PRIMARY KEY,
    from_reference TEXT NOT NULL,
    to_reference TEXT NOT NULL,
    notes TEXT
);

-- 11. Theology Documents (Denominational Corpus)
CREATE TABLE IF NOT EXISTS theology_documents (
    id SERIAL PRIMARY KEY,
    tradition TEXT NOT NULL,
    topic TEXT NOT NULL,
    source TEXT NOT NULL,
    reference TEXT,
    content TEXT NOT NULL,
    tsv TSVECTOR,
    embedding JSONB
);

CREATE INDEX IF NOT EXISTS idx_theology_docs_tsv ON theology_documents USING GIN(tsv);
CREATE INDEX IF NOT EXISTS idx_theology_docs_tradition ON theology_documents(tradition);

-- 12. Study Plans
CREATE TABLE IF NOT EXISTS study_plans (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    duration_days INT NOT NULL,
    topic TEXT NOT NULL,
    tradition TEXT DEFAULT 'General Christian',
    is_curated BOOLEAN DEFAULT true,
    user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 13. Study Sessions
CREATE TABLE IF NOT EXISTS study_sessions (
    id SERIAL PRIMARY KEY,
    plan_id TEXT NOT NULL REFERENCES study_plans(id) ON DELETE CASCADE,
    day_number INT NOT NULL,
    title TEXT NOT NULL,
    scripture_ref TEXT NOT NULL,
    scripture_text TEXT,
    context_notes TEXT NOT NULL,
    key_ideas TEXT[] NOT NULL,
    reflection_questions TEXT[] NOT NULL,
    application TEXT NOT NULL,
    prayer TEXT NOT NULL,
    UNIQUE(plan_id, day_number)
);

-- 14. Prayer Entries
CREATE TABLE IF NOT EXISTS prayer_entries (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    category TEXT NOT NULL,
    title TEXT,
    prayer_text TEXT NOT NULL,
    scripture_references TEXT[],
    style TEXT DEFAULT 'personal', -- 'scripture-based', 'short', 'detailed', 'morning', 'evening'
    is_favorite BOOLEAN DEFAULT false,
    answered BOOLEAN DEFAULT false,
    answered_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 15. Journal Entries
CREATE TABLE IF NOT EXISTS journal_entries (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    scripture_references TEXT[] DEFAULT '{}',
    ai_reflection TEXT,
    tags TEXT[] DEFAULT '{}',
    is_private BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 16. Daily Reflections
CREATE TABLE IF NOT EXISTS daily_reflections (
    id SERIAL PRIMARY KEY,
    date DATE NOT NULL UNIQUE,
    scripture_passage TEXT NOT NULL,
    scripture_text TEXT NOT NULL,
    reflection TEXT NOT NULL,
    consider_question TEXT NOT NULL,
    prayer TEXT NOT NULL,
    take_action TEXT NOT NULL
);

-- 17. User Progress (Gentle, non-gamified activity records)
CREATE TABLE IF NOT EXISTS user_progress (
    id SERIAL PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    activity_type TEXT NOT NULL, -- 'bible_reading', 'prayer', 'study_session', 'journal'
    reference_id TEXT,
    metadata JSONB DEFAULT '{}'::jsonb,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_user_progress_user ON user_progress(user_id, completed_at);

-- 18. Safety Events (Redacted for privacy and auditability)
CREATE TABLE IF NOT EXISTS safety_events (
    id SERIAL PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    tier TEXT NOT NULL, -- 'NORMAL', 'LOW_RISK_SUPPORT', 'PROFESSIONAL_REFERRAL', 'URGENT_SUPPORT', 'CRISIS'
    classification_reason TEXT NOT NULL,
    referral_type TEXT, -- 'pastoral', 'mental_health', 'abuse', 'medical', 'crisis'
    action_taken TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 19. Feedback
CREATE TABLE IF NOT EXISTS feedback (
    id SERIAL PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    message_id TEXT REFERENCES messages(id) ON DELETE SET NULL,
    rating INT, -- 1 for up, -1 for down
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
