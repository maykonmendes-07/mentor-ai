-- ==============================================================================
-- MENTOR.AI — SCHEMA COMPLETO DO SUPABASE (POSTGRESQL, RLS & STORAGE)
-- ==============================================================================

-- 1. HABILITAR EXTENSÕES NECESSÁRIAS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==============================================================================
-- 2. TABELAS PRINCIPAIS
-- ==============================================================================

-- 2.1 TABELA: profiles (Perfil do Aluno/Concurseiro)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  study_level TEXT DEFAULT 'intermediario' CHECK (study_level IN ('iniciante', 'intermediario', 'avancado')),
  daily_available_hours NUMERIC(4,2) DEFAULT 4.0,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2.2 TABELA: contests (Concursos / Editais)
CREATE TABLE IF NOT EXISTS public.contests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  organizing_body TEXT NOT NULL,
  exam_date DATE,
  status TEXT NOT NULL DEFAULT 'planned' CHECK (status IN ('active', 'analyzing', 'planned', 'paused')),
  pdf_storage_path TEXT,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2.3 TABELA: subjects (Disciplinas)
CREATE TABLE IF NOT EXISTS public.subjects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contest_id UUID NOT NULL REFERENCES public.contests(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  weight NUMERIC(4,2) DEFAULT 1.0,
  importance_score INT DEFAULT 3 CHECK (importance_score BETWEEN 1 AND 5)
);

-- 2.4 TABELA: study_topics (Tópicos do Edital Verticalizado)
CREATE TABLE IF NOT EXISTS public.study_topics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  is_completed BOOLEAN DEFAULT false
);

-- 2.5 TABELA: study_sessions (Logs e Blocos do Ciclo Diário)
CREATE TABLE IF NOT EXISTS public.study_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  topic_id UUID REFERENCES public.study_topics(id) ON DELETE CASCADE,
  scheduled_duration_minutes INT NOT NULL DEFAULT 90,
  actual_duration_minutes INT,
  questions_target INT DEFAULT 20,
  questions_solved INT DEFAULT 0,
  questions_correct INT DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'skipped')),
  scheduled_for DATE NOT NULL DEFAULT CURRENT_DATE
);

-- ==============================================================================
-- 3. TRIGGER AUTOMÁTICO DE CRIAÇÃO DE PROFILE
-- ==============================================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, study_level, daily_available_hours)
  VALUES (
    NEW.id,
    NEW.email,
    'intermediario',
    4.0
  )
  ON CONFLICT (id) DO UPDATE
  SET email = EXCLUDED.email;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT OR UPDATE ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- ==============================================================================
-- 4. POLÍTICAS DE SEGURANÇA (ROW LEVEL SECURITY - RLS)
-- ==============================================================================

-- Habilita RLS em todas as tabelas
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.study_sessions ENABLE ROW LEVEL SECURITY;

-- 4.1 Policies para PROFILES
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- 4.2 Policies para CONTESTS
DROP POLICY IF EXISTS "Users can manage own contests" ON public.contests;
CREATE POLICY "Users can manage own contests"
  ON public.contests FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 4.3 Policies para SUBJECTS (via contest_id pertencente ao user_id)
DROP POLICY IF EXISTS "Users can manage own subjects" ON public.subjects;
CREATE POLICY "Users can manage own subjects"
  ON public.subjects FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.contests
      WHERE contests.id = subjects.contest_id
      AND contests.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.contests
      WHERE contests.id = subjects.contest_id
      AND contests.user_id = auth.uid()
    )
  );

-- 4.4 Policies para STUDY_TOPICS (via subject -> contest pertencente ao user_id)
DROP POLICY IF EXISTS "Users can manage own study topics" ON public.study_topics;
CREATE POLICY "Users can manage own study topics"
  ON public.study_topics FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.subjects
      JOIN public.contests ON contests.id = subjects.contest_id
      WHERE subjects.id = study_topics.subject_id
      AND contests.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.subjects
      JOIN public.contests ON contests.id = subjects.contest_id
      WHERE subjects.id = study_topics.subject_id
      AND contests.user_id = auth.uid()
    )
  );

-- 4.5 Policies para STUDY_SESSIONS
DROP POLICY IF EXISTS "Users can manage own study sessions" ON public.study_sessions;
CREATE POLICY "Users can manage own study sessions"
  ON public.study_sessions FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ==============================================================================
-- 5. STORAGE BUCKET: exam-notices (Armazenamento Seguro de Editais em PDF)
-- ==============================================================================

-- 5.1 Criar o Bucket Privado se não existir
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'exam-notices',
  'exam-notices',
  false,
  52428800, -- 50 MB
  ARRAY['application/pdf']
)
ON CONFLICT (id) DO UPDATE SET
  public = false,
  file_size_limit = 52428800,
  allowed_mime_types = ARRAY['application/pdf'];

-- 5.2 RLS no Storage Objects para o bucket exam-notices
DROP POLICY IF EXISTS "Authenticated users can upload exam PDFs" ON storage.objects;
CREATE POLICY "Authenticated users can upload exam PDFs"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'exam-notices'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

DROP POLICY IF EXISTS "Users can view and download own exam PDFs" ON storage.objects;
CREATE POLICY "Users can view and download own exam PDFs"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'exam-notices'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

DROP POLICY IF EXISTS "Users can delete own exam PDFs" ON storage.objects;
CREATE POLICY "Users can delete own exam PDFs"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'exam-notices'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );
