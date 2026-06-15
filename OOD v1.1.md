# OBJECT-ORIENTED DESIGN & TECHNICAL SYSTEM ARCHITECTURE (OOD v1.1)
**Stack Baseline:** Next.js 14 (App Router), Node.js, Supabase (PostgreSQL), Tailwind CSS, Framer Motion, Cloudflare R2

---

## 1. Relational Database Schema (Supabase PostgreSQL)

```sql
-- 1. High-Yield Question Bank
CREATE TABLE questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    exam_type TEXT NOT NULL,              -- 'IELTS', 'PTE', 'SAT'
    module TEXT NOT NULL,                 -- 'Speaking', 'Writing', 'Reading', 'Listening'
    task_type TEXT NOT NULL,              -- 'Read_Aloud', 'Write_Essay', 'Dictation'
    content TEXT NOT NULL,                 -- Prompt text or source assignment
    metadata JSONB DEFAULT '{}'::jsonb,   -- Answers, transcript bounds, scoring weights
    is_prediction BOOLEAN DEFAULT FALSE,  -- Premium prediction question indicator
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Longitudinal Progress Checklist & Metrics
CREATE TABLE user_question_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
    is_completed BOOLEAN DEFAULT TRUE,
    score_achieved NUMERIC(4,2),          -- Continuous decimal storage (e.g., 6.34)
    attempted_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Budget Protection & Real-Time API Quota Gatekeeper
CREATE TABLE user_token_usage (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    sonnet_calls_count INTEGER DEFAULT 0,  -- Hard cap at 40 calls per month
    haiku_calls_count INTEGER DEFAULT 0,   -- Secondary routing tracking
    last_reset_date TIMESTAMPTZ DEFAULT NOW()
);