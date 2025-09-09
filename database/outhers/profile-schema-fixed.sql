-- =================================================================
-- ESQUEMA CORRIGIDO PARA PERFIL PROFISSIONAL - ESTILO LINKEDIN
-- =================================================================

-- =================================================================
-- EXTENSÃO DA TABELA USERS COM CAMPOS DE PERFIL
-- =================================================================

-- Primeiro, vamos estender a tabela users existente com campos de perfil
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS bio TEXT;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS website TEXT;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS about TEXT;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS location TEXT;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS email TEXT;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS headline TEXT;
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS profile_visibility TEXT CHECK (profile_visibility IN ('public', 'connections', 'private')) DEFAULT 'public';
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS profile_completion_percentage INTEGER DEFAULT 0;

-- =================================================================
-- TABELA DE SERVIÇOS OFERECIDOS
-- =================================================================

CREATE TABLE IF NOT EXISTS public.profile_services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2),
  currency TEXT DEFAULT 'BRL',
  duration_hours INTEGER,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =================================================================
-- TABELA DE EXPERIÊNCIA PROFISSIONAL
-- =================================================================

CREATE TABLE IF NOT EXISTS public.profile_experience (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  position TEXT NOT NULL,
  company TEXT NOT NULL,
  employment_type TEXT CHECK (employment_type IN ('full-time', 'part-time', 'contract', 'freelance', 'internship', 'volunteer')) DEFAULT 'full-time',
  location TEXT,
  start_date DATE NOT NULL,
  end_date DATE,
  is_current BOOLEAN DEFAULT FALSE,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =================================================================
-- TABELA DE FORMAÇÃO ACADÊMICA
-- =================================================================

CREATE TABLE IF NOT EXISTS public.profile_education (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  degree TEXT NOT NULL,
  institution TEXT NOT NULL,
  field_of_study TEXT,
  start_date DATE NOT NULL,
  end_date DATE,
  is_current BOOLEAN DEFAULT FALSE,
  grade TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =================================================================
-- TABELA DE LICENÇAS E CERTIFICADOS
-- =================================================================

CREATE TABLE IF NOT EXISTS public.profile_certifications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  issuing_organization TEXT NOT NULL,
  issue_date DATE NOT NULL,
  expiration_date DATE,
  credential_id TEXT,
  credential_url TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =================================================================
-- TABELA DE PROJETOS
-- =================================================================

CREATE TABLE IF NOT EXISTS public.profile_projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  start_date DATE NOT NULL,
  end_date DATE,
  is_current BOOLEAN DEFAULT FALSE,
  project_url TEXT,
  associated_with TEXT, -- empresa ou organização associada
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =================================================================
-- TABELA DE COMPETÊNCIAS/HABILIDADES
-- =================================================================

CREATE TABLE IF NOT EXISTS public.profile_skills (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  level TEXT CHECK (level IN ('beginner', 'intermediate', 'advanced', 'expert')) DEFAULT 'intermediate',
  category TEXT CHECK (category IN ('technical', 'soft', 'language', 'tool', 'framework', 'other')) DEFAULT 'technical',
  years_of_experience INTEGER,
  is_endorsed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, name)
);

-- =================================================================
-- TABELA DE CURSOS
-- =================================================================

CREATE TABLE IF NOT EXISTS public.profile_courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  institution TEXT NOT NULL,
  completion_date DATE,
  certificate_url TEXT,
  duration_hours INTEGER,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =================================================================
-- TABELA DE IDIOMAS
-- =================================================================

CREATE TABLE IF NOT EXISTS public.profile_languages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  language TEXT NOT NULL,
  proficiency TEXT CHECK (proficiency IN ('elementary', 'limited_working', 'professional_working', 'full_professional', 'native')) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, language)
);

-- =================================================================
-- TABELA DE ENDORSEMENTS (RECOMENDAÇÕES DE HABILIDADES)
-- =================================================================

CREATE TABLE IF NOT EXISTS public.skill_endorsements (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  skill_id UUID REFERENCES public.profile_skills(id) ON DELETE CASCADE,
  endorser_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(skill_id, endorser_id)
);

-- =================================================================
-- TABELA DE VISUALIZAÇÕES DE PERFIL (VERSÃO SIMPLIFICADA)
-- =================================================================

CREATE TABLE IF NOT EXISTS public.profile_views (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  profile_user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  viewer_user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  view_date DATE DEFAULT CURRENT_DATE,
  viewed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(profile_user_id, viewer_user_id, view_date)
);

-- =================================================================
-- ÍNDICES PARA PERFORMANCE
-- =================================================================

-- Índices para profile_services
CREATE INDEX IF NOT EXISTS idx_profile_services_user_id ON public.profile_services(user_id);
CREATE INDEX IF NOT EXISTS idx_profile_services_is_active ON public.profile_services(is_active);

-- Índices para profile_experience
CREATE INDEX IF NOT EXISTS idx_profile_experience_user_id ON public.profile_experience(user_id);
CREATE INDEX IF NOT EXISTS idx_profile_experience_is_current ON public.profile_experience(is_current);
CREATE INDEX IF NOT EXISTS idx_profile_experience_start_date ON public.profile_experience(start_date DESC);

-- Índices para profile_education
CREATE INDEX IF NOT EXISTS idx_profile_education_user_id ON public.profile_education(user_id);
CREATE INDEX IF NOT EXISTS idx_profile_education_is_current ON public.profile_education(is_current);
CREATE INDEX IF NOT EXISTS idx_profile_education_start_date ON public.profile_education(start_date DESC);

-- Índices para profile_certifications
CREATE INDEX IF NOT EXISTS idx_profile_certifications_user_id ON public.profile_certifications(user_id);
CREATE INDEX IF NOT EXISTS idx_profile_certifications_issue_date ON public.profile_certifications(issue_date DESC);

-- Índices para profile_projects
CREATE INDEX IF NOT EXISTS idx_profile_projects_user_id ON public.profile_projects(user_id);
CREATE INDEX IF NOT EXISTS idx_profile_projects_is_current ON public.profile_projects(is_current);
CREATE INDEX IF NOT EXISTS idx_profile_projects_start_date ON public.profile_projects(start_date DESC);

-- Índices para profile_skills
CREATE INDEX IF NOT EXISTS idx_profile_skills_user_id ON public.profile_skills(user_id);
CREATE INDEX IF NOT EXISTS idx_profile_skills_category ON public.profile_skills(category);
CREATE INDEX IF NOT EXISTS idx_profile_skills_level ON public.profile_skills(level);

-- Índices para profile_courses
CREATE INDEX IF NOT EXISTS idx_profile_courses_user_id ON public.profile_courses(user_id);
CREATE INDEX IF NOT EXISTS idx_profile_courses_completion_date ON public.profile_courses(completion_date DESC);

-- Índices para profile_languages
CREATE INDEX IF NOT EXISTS idx_profile_languages_user_id ON public.profile_languages(user_id);

-- Índices para skill_endorsements
CREATE INDEX IF NOT EXISTS idx_skill_endorsements_skill_id ON public.skill_endorsements(skill_id);
CREATE INDEX IF NOT EXISTS idx_skill_endorsements_endorser_id ON public.skill_endorsements(endorser_id);

-- Índices para profile_views
CREATE INDEX IF NOT EXISTS idx_profile_views_profile_user_id ON public.profile_views(profile_user_id);
CREATE INDEX IF NOT EXISTS idx_profile_views_viewer_user_id ON public.profile_views(viewer_user_id);
CREATE INDEX IF NOT EXISTS idx_profile_views_view_date ON public.profile_views(view_date DESC);

-- =================================================================
-- HABILITAR ROW LEVEL SECURITY
-- =================================================================

ALTER TABLE public.profile_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_education ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_certifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_languages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skill_endorsements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profile_views ENABLE ROW LEVEL SECURITY;

-- =================================================================
-- POLÍTICAS DE SEGURANÇA
-- =================================================================

-- Políticas para profile_services
DROP POLICY IF EXISTS "Anyone can view active services" ON public.profile_services;
CREATE POLICY "Anyone can view active services" ON public.profile_services FOR SELECT USING (
  is_active = true OR auth.uid() = user_id
);
DROP POLICY IF EXISTS "Users can manage their own services" ON public.profile_services;
CREATE POLICY "Users can manage their own services" ON public.profile_services FOR ALL USING (auth.uid() = user_id);

-- Políticas para profile_experience
DROP POLICY IF EXISTS "Anyone can view experience based on profile visibility" ON public.profile_experience;
CREATE POLICY "Anyone can view experience based on profile visibility" ON public.profile_experience FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.users u 
    WHERE u.id = profile_experience.user_id 
    AND (u.profile_visibility = 'public' OR auth.uid() = u.id OR 
         (u.profile_visibility = 'connections' AND 
          EXISTS (SELECT 1 FROM public.connections c 
                  WHERE (c.follower_id = auth.uid() AND c.following_id = u.id) 
                  OR (c.follower_id = u.id AND c.following_id = auth.uid())
                  AND c.status = 'accepted')))
  )
);
DROP POLICY IF EXISTS "Users can manage their own experience" ON public.profile_experience;
CREATE POLICY "Users can manage their own experience" ON public.profile_experience FOR ALL USING (auth.uid() = user_id);

-- Políticas para profile_education
DROP POLICY IF EXISTS "Anyone can view education based on profile visibility" ON public.profile_education;
CREATE POLICY "Anyone can view education based on profile visibility" ON public.profile_education FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.users u 
    WHERE u.id = profile_education.user_id 
    AND (u.profile_visibility = 'public' OR auth.uid() = u.id OR 
         (u.profile_visibility = 'connections' AND 
          EXISTS (SELECT 1 FROM public.connections c 
                  WHERE (c.follower_id = auth.uid() AND c.following_id = u.id) 
                  OR (c.follower_id = u.id AND c.following_id = auth.uid())
                  AND c.status = 'accepted')))
  )
);
DROP POLICY IF EXISTS "Users can manage their own education" ON public.profile_education;
CREATE POLICY "Users can manage their own education" ON public.profile_education FOR ALL USING (auth.uid() = user_id);

-- Políticas para profile_certifications
DROP POLICY IF EXISTS "Anyone can view certifications based on profile visibility" ON public.profile_certifications;
CREATE POLICY "Anyone can view certifications based on profile visibility" ON public.profile_certifications FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.users u 
    WHERE u.id = profile_certifications.user_id 
    AND (u.profile_visibility = 'public' OR auth.uid() = u.id OR 
         (u.profile_visibility = 'connections' AND 
          EXISTS (SELECT 1 FROM public.connections c 
                  WHERE (c.follower_id = auth.uid() AND c.following_id = u.id) 
                  OR (c.follower_id = u.id AND c.following_id = auth.uid())
                  AND c.status = 'accepted')))
  )
);
DROP POLICY IF EXISTS "Users can manage their own certifications" ON public.profile_certifications;
CREATE POLICY "Users can manage their own certifications" ON public.profile_certifications FOR ALL USING (auth.uid() = user_id);

-- Políticas para profile_projects
DROP POLICY IF EXISTS "Anyone can view projects based on profile visibility" ON public.profile_projects;
CREATE POLICY "Anyone can view projects based on profile visibility" ON public.profile_projects FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.users u 
    WHERE u.id = profile_projects.user_id 
    AND (u.profile_visibility = 'public' OR auth.uid() = u.id OR 
         (u.profile_visibility = 'connections' AND 
          EXISTS (SELECT 1 FROM public.connections c 
                  WHERE (c.follower_id = auth.uid() AND c.following_id = u.id) 
                  OR (c.follower_id = u.id AND c.following_id = auth.uid())
                  AND c.status = 'accepted')))
  )
);
DROP POLICY IF EXISTS "Users can manage their own projects" ON public.profile_projects;
CREATE POLICY "Users can manage their own projects" ON public.profile_projects FOR ALL USING (auth.uid() = user_id);

-- Políticas para profile_skills
DROP POLICY IF EXISTS "Anyone can view skills based on profile visibility" ON public.profile_skills;
CREATE POLICY "Anyone can view skills based on profile visibility" ON public.profile_skills FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.users u 
    WHERE u.id = profile_skills.user_id 
    AND (u.profile_visibility = 'public' OR auth.uid() = u.id OR 
         (u.profile_visibility = 'connections' AND 
          EXISTS (SELECT 1 FROM public.connections c 
                  WHERE (c.follower_id = auth.uid() AND c.following_id = u.id) 
                  OR (c.follower_id = u.id AND c.following_id = auth.uid())
                  AND c.status = 'accepted')))
  )
);
DROP POLICY IF EXISTS "Users can manage their own skills" ON public.profile_skills;
CREATE POLICY "Users can manage their own skills" ON public.profile_skills FOR ALL USING (auth.uid() = user_id);

-- Políticas para profile_courses
DROP POLICY IF EXISTS "Anyone can view courses based on profile visibility" ON public.profile_courses;
CREATE POLICY "Anyone can view courses based on profile visibility" ON public.profile_courses FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.users u 
    WHERE u.id = profile_courses.user_id 
    AND (u.profile_visibility = 'public' OR auth.uid() = u.id OR 
         (u.profile_visibility = 'connections' AND 
          EXISTS (SELECT 1 FROM public.connections c 
                  WHERE (c.follower_id = auth.uid() AND c.following_id = u.id) 
                  OR (c.follower_id = u.id AND c.following_id = auth.uid())
                  AND c.status = 'accepted')))
  )
);
DROP POLICY IF EXISTS "Users can manage their own courses" ON public.profile_courses;
CREATE POLICY "Users can manage their own courses" ON public.profile_courses FOR ALL USING (auth.uid() = user_id);

-- Políticas para profile_languages
DROP POLICY IF EXISTS "Anyone can view languages based on profile visibility" ON public.profile_languages;
CREATE POLICY "Anyone can view languages based on profile visibility" ON public.profile_languages FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.users u 
    WHERE u.id = profile_languages.user_id 
    AND (u.profile_visibility = 'public' OR auth.uid() = u.id OR 
         (u.profile_visibility = 'connections' AND 
          EXISTS (SELECT 1 FROM public.connections c 
                  WHERE (c.follower_id = auth.uid() AND c.following_id = u.id) 
                  OR (c.follower_id = u.id AND c.following_id = auth.uid())
                  AND c.status = 'accepted')))
  )
);
DROP POLICY IF EXISTS "Users can manage their own languages" ON public.profile_languages;
CREATE POLICY "Users can manage their own languages" ON public.profile_languages FOR ALL USING (auth.uid() = user_id);

-- Políticas para skill_endorsements
DROP POLICY IF EXISTS "Anyone can view endorsements" ON public.skill_endorsements;
CREATE POLICY "Anyone can view endorsements" ON public.skill_endorsements FOR SELECT USING (true);
DROP POLICY IF EXISTS "Users can manage their own endorsements" ON public.skill_endorsements;
CREATE POLICY "Users can manage their own endorsements" ON public.skill_endorsements FOR ALL USING (auth.uid() = endorser_id);

-- Políticas para profile_views
DROP POLICY IF EXISTS "Users can view their own profile views" ON public.profile_views;
CREATE POLICY "Users can view their own profile views" ON public.profile_views FOR SELECT USING (auth.uid() = profile_user_id);
DROP POLICY IF EXISTS "Users can create profile views" ON public.profile_views;
CREATE POLICY "Users can create profile views" ON public.profile_views FOR INSERT WITH CHECK (auth.uid() = viewer_user_id);

-- =================================================================
-- TRIGGERS PARA UPDATED_AT
-- =================================================================

DROP TRIGGER IF EXISTS update_profile_services_updated_at ON public.profile_services;
CREATE TRIGGER update_profile_services_updated_at BEFORE UPDATE ON public.profile_services FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_profile_experience_updated_at ON public.profile_experience;
CREATE TRIGGER update_profile_experience_updated_at BEFORE UPDATE ON public.profile_experience FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_profile_education_updated_at ON public.profile_education;
CREATE TRIGGER update_profile_education_updated_at BEFORE UPDATE ON public.profile_education FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_profile_certifications_updated_at ON public.profile_certifications;
CREATE TRIGGER update_profile_certifications_updated_at BEFORE UPDATE ON public.profile_certifications FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_profile_projects_updated_at ON public.profile_projects;
CREATE TRIGGER update_profile_projects_updated_at BEFORE UPDATE ON public.profile_projects FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_profile_skills_updated_at ON public.profile_skills;
CREATE TRIGGER update_profile_skills_updated_at BEFORE UPDATE ON public.profile_skills FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_profile_courses_updated_at ON public.profile_courses;
CREATE TRIGGER update_profile_courses_updated_at BEFORE UPDATE ON public.profile_courses FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_profile_languages_updated_at ON public.profile_languages;
CREATE TRIGGER update_profile_languages_updated_at BEFORE UPDATE ON public.profile_languages FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =================================================================
-- FUNÇÕES UTILITÁRIAS PARA PERFIL
-- =================================================================

-- Função para calcular porcentagem de completude do perfil
CREATE OR REPLACE FUNCTION calculate_profile_completion(user_uuid UUID)
RETURNS INTEGER AS $$
DECLARE
  completion_score INTEGER := 0;
  max_score INTEGER := 10;
BEGIN
  -- Verificar campos básicos do usuário (peso: 3 pontos)
  SELECT 
    CASE 
      WHEN name IS NOT NULL AND name != '' THEN 1 ELSE 0 END +
    CASE 
      WHEN bio IS NOT NULL AND bio != '' THEN 1 ELSE 0 END +
    CASE 
      WHEN avatar IS NOT NULL AND avatar != '' THEN 1 ELSE 0 END
  INTO completion_score
  FROM public.users WHERE id = user_uuid;
  
  -- Verificar experiência (peso: 2 pontos)
  IF EXISTS (SELECT 1 FROM public.profile_experience WHERE user_id = user_uuid) THEN
    completion_score := completion_score + 2;
  END IF;
  
  -- Verificar educação (peso: 2 pontos)
  IF EXISTS (SELECT 1 FROM public.profile_education WHERE user_id = user_uuid) THEN
    completion_score := completion_score + 2;
  END IF;
  
  -- Verificar habilidades (peso: 2 pontos)
  IF EXISTS (SELECT 1 FROM public.profile_skills WHERE user_id = user_uuid) THEN
    completion_score := completion_score + 2;
  END IF;
  
  -- Verificar idiomas (peso: 1 ponto)
  IF EXISTS (SELECT 1 FROM public.profile_languages WHERE user_id = user_uuid) THEN
    completion_score := completion_score + 1;
  END IF;
  
  RETURN (completion_score * 100 / max_score);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para registrar visualização de perfil (versão simplificada)
CREATE OR REPLACE FUNCTION register_profile_view(profile_uuid UUID, viewer_uuid UUID)
RETURNS VOID AS $$
BEGIN
  -- Não registrar se o usuário está vendo seu próprio perfil
  IF profile_uuid = viewer_uuid THEN
    RETURN;
  END IF;
  
  -- Inserir ou atualizar visualização (uma por dia)
  INSERT INTO public.profile_views (profile_user_id, viewer_user_id, view_date, viewed_at)
  VALUES (profile_uuid, viewer_uuid, CURRENT_DATE, NOW())
  ON CONFLICT (profile_user_id, viewer_user_id, view_date)
  DO UPDATE SET viewed_at = NOW();
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para obter estatísticas do perfil
CREATE OR REPLACE FUNCTION get_profile_stats(user_uuid UUID)
RETURNS JSON AS $$
DECLARE
  result JSON;
BEGIN
  SELECT json_build_object(
    'profile_views_last_30_days', (
      SELECT COUNT(*) FROM public.profile_views 
      WHERE profile_user_id = user_uuid 
      AND view_date >= CURRENT_DATE - INTERVAL '30 days'
    ),
    'total_connections', (
      SELECT COUNT(*) FROM public.connections 
      WHERE (follower_id = user_uuid OR following_id = user_uuid) 
      AND status = 'accepted'
    ),
    'skills_count', (
      SELECT COUNT(*) FROM public.profile_skills 
      WHERE user_id = user_uuid
    ),
    'endorsements_count', (
      SELECT COUNT(*) FROM public.skill_endorsements se
      JOIN public.profile_skills ps ON se.skill_id = ps.id
      WHERE ps.user_id = user_uuid
    ),
    'profile_completion', calculate_profile_completion(user_uuid)
  ) INTO result;
  
  RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =================================================================
-- VIEWS PARA FACILITAR CONSULTAS
-- =================================================================

-- View para perfil completo
CREATE OR REPLACE VIEW public.complete_profile AS
SELECT 
  u.id,
  u.name,
  u.avatar,
  u.bio,
  u.website,
  u.about,
  u.location,
  u.phone,
  u.email,
  u.headline,
  u.occupation,
  u.company,
  u.profile_visibility,
  u.profile_completion_percentage,
  u.created_at,
  u.updated_at,
  get_profile_stats(u.id) as stats
FROM public.users u;

-- =================================================================
-- CONFIGURAÇÃO CONCLUÍDA!
-- =================================================================

-- Verificar se tudo foi criado corretamente
SELECT 
    'Esquema de perfil criado com sucesso!' as status,
    'Tabelas de perfil criadas: ' || count(*) as tabelas_criadas
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name LIKE 'profile_%';