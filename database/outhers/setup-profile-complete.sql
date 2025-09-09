-- =================================================================
-- SCRIPT COMPLETO DE CONFIGURAÇÃO DO PERFIL PROFISSIONAL
-- Execute este script no seu banco Supabase para configurar tudo
-- =================================================================

-- Primeiro execute o esquema base se ainda não foi executado
-- \i database/complete-setup.sql

-- Agora execute o esquema do perfil
\i database/profile-schema.sql

-- =================================================================
-- DADOS DE EXEMPLO PARA TESTE (OPCIONAL)
-- =================================================================

-- Inserir alguns dados de exemplo para teste (opcional)
-- Você pode comentar esta seção se não quiser dados de teste

-- Exemplo de usuário com perfil completo
INSERT INTO public.users (id, name, avatar, bio, website, about, location, phone, email, headline, profile_visibility) 
VALUES (
  'example-user-id-1', 
  'João Silva', 
  'https://via.placeholder.com/150', 
  'Desenvolvedor Full Stack apaixonado por tecnologia',
  'https://joaosilva.dev',
  'Sou um desenvolvedor full stack com mais de 5 anos de experiência criando aplicações web modernas. Especializado em React, Node.js e bancos de dados relacionais. Sempre buscando aprender novas tecnologias e resolver problemas complexos.',
  'São Paulo, SP, Brasil',
  '(11) 99999-9999',
  'joao@exemplo.com',
  'Desenvolvedor Full Stack | React | Node.js | TypeScript',
  'public'
) ON CONFLICT (id) DO NOTHING;

-- Experiência profissional de exemplo
INSERT INTO public.profile_experience (user_id, position, company, employment_type, location, start_date, end_date, is_current, description)
VALUES 
  ('example-user-id-1', 'Desenvolvedor Full Stack Sênior', 'Tech Company Inc.', 'full-time', 'São Paulo, SP', '2022-01-01', NULL, true, 'Desenvolvimento de aplicações web usando React, Node.js e PostgreSQL. Liderança técnica de uma equipe de 3 desenvolvedores.'),
  ('example-user-id-1', 'Desenvolvedor Front-End', 'StartupXYZ', 'full-time', 'São Paulo, SP', '2020-06-01', '2021-12-31', false, 'Desenvolvimento de interfaces responsivas usando React e TypeScript. Implementação de testes automatizados.')
ON CONFLICT DO NOTHING;

-- Formação acadêmica de exemplo
INSERT INTO public.profile_education (user_id, degree, institution, field_of_study, start_date, end_date, is_current, description)
VALUES 
  ('example-user-id-1', 'Bacharelado em Ciência da Computação', 'Universidade de São Paulo', 'Ciência da Computação', '2016-01-01', '2019-12-31', false, 'Foco em desenvolvimento de software e algoritmos.')
ON CONFLICT DO NOTHING;

-- Habilidades de exemplo
INSERT INTO public.profile_skills (user_id, name, level, category, years_of_experience)
VALUES 
  ('example-user-id-1', 'React', 'advanced', 'framework', 4),
  ('example-user-id-1', 'Node.js', 'advanced', 'technical', 4),
  ('example-user-id-1', 'TypeScript', 'intermediate', 'language', 3),
  ('example-user-id-1', 'PostgreSQL', 'intermediate', 'technical', 3),
  ('example-user-id-1', 'Liderança', 'advanced', 'soft', 2)
ON CONFLICT (user_id, name) DO NOTHING;

-- Idiomas de exemplo
INSERT INTO public.profile_languages (user_id, language, proficiency)
VALUES 
  ('example-user-id-1', 'Português', 'native'),
  ('example-user-id-1', 'Inglês', 'professional_working'),
  ('example-user-id-1', 'Espanhol', 'limited_working')
ON CONFLICT (user_id, language) DO NOTHING;

-- Certificações de exemplo
INSERT INTO public.profile_certifications (user_id, name, issuing_organization, issue_date, credential_url, description)
VALUES 
  ('example-user-id-1', 'AWS Certified Developer', 'Amazon Web Services', '2023-01-15', 'https://aws.amazon.com/certification/', 'Certificação em desenvolvimento na AWS')
ON CONFLICT DO NOTHING;

-- =================================================================
-- VERIFICAÇÕES DE SEGURANÇA
-- =================================================================

-- Verificar se RLS está habilitado em todas as tabelas de perfil
SELECT 
  schemaname,
  tablename,
  rowsecurity as rls_enabled
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename LIKE 'profile_%'
ORDER BY tablename;

-- Verificar políticas criadas
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual
FROM pg_policies 
WHERE schemaname = 'public' 
AND tablename LIKE 'profile_%'
ORDER BY tablename, policyname;

-- =================================================================
-- FUNÇÕES AUXILIARES PARA ADMINISTRAÇÃO
-- =================================================================

-- Função para obter estatísticas gerais do sistema de perfis
CREATE OR REPLACE FUNCTION get_profile_system_stats()
RETURNS JSON AS $$
DECLARE
  result JSON;
BEGIN
  SELECT json_build_object(
    'total_users_with_profiles', (
      SELECT COUNT(*) FROM public.users 
      WHERE bio IS NOT NULL OR about IS NOT NULL
    ),
    'total_experiences', (
      SELECT COUNT(*) FROM public.profile_experience
    ),
    'total_education_records', (
      SELECT COUNT(*) FROM public.profile_education
    ),
    'total_skills', (
      SELECT COUNT(*) FROM public.profile_skills
    ),
    'total_certifications', (
      SELECT COUNT(*) FROM public.profile_certifications
    ),
    'total_projects', (
      SELECT COUNT(*) FROM public.profile_projects
    ),
    'total_courses', (
      SELECT COUNT(*) FROM public.profile_courses
    ),
    'total_languages', (
      SELECT COUNT(*) FROM public.profile_languages
    ),
    'total_services', (
      SELECT COUNT(*) FROM public.profile_services
    ),
    'total_profile_views_last_30_days', (
      SELECT COUNT(*) FROM public.profile_views 
      WHERE viewed_at >= NOW() - INTERVAL '30 days'
    ),
    'avg_profile_completion', (
      SELECT ROUND(AVG(profile_completion_percentage), 2) 
      FROM public.users 
      WHERE profile_completion_percentage > 0
    )
  ) INTO result;
  
  RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para limpar dados de teste (se necessário)
CREATE OR REPLACE FUNCTION clean_test_data()
RETURNS VOID AS $$
BEGIN
  -- Remove dados do usuário de exemplo
  DELETE FROM public.profile_experience WHERE user_id = 'example-user-id-1';
  DELETE FROM public.profile_education WHERE user_id = 'example-user-id-1';
  DELETE FROM public.profile_skills WHERE user_id = 'example-user-id-1';
  DELETE FROM public.profile_languages WHERE user_id = 'example-user-id-1';
  DELETE FROM public.profile_certifications WHERE user_id = 'example-user-id-1';
  DELETE FROM public.users WHERE id = 'example-user-id-1';
  
  RAISE NOTICE 'Dados de teste removidos com sucesso!';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =================================================================
-- CONFIGURAÇÃO CONCLUÍDA!
-- =================================================================

-- Mostrar estatísticas do sistema
SELECT 'Sistema de perfil profissional configurado com sucesso!' as status;
SELECT get_profile_system_stats() as estatisticas_sistema;

-- =================================================================
-- PRÓXIMOS PASSOS:
-- 
-- 1. Acesse /profile no frontend para ver seu perfil
-- 2. Use /profile/:userId para ver perfil de outros usuários
-- 3. Configure a visibilidade do seu perfil nas configurações
-- 4. Adicione suas experiências, formação e habilidades
-- 5. Permita que outros usuários endossem suas habilidades
-- 
-- FUNCIONALIDADES IMPLEMENTADAS:
-- ✅ Perfil completo estilo LinkedIn
-- ✅ Bio, sobre, contato, localização
-- ✅ Experiência profissional completa
-- ✅ Formação acadêmica
-- ✅ Licenças e certificados
-- ✅ Projetos
-- ✅ Habilidades com endorsements
-- ✅ Cursos
-- ✅ Idiomas
-- ✅ Serviços oferecidos
-- ✅ Controle de visibilidade (público/conexões/privado)
-- ✅ Estatísticas de visualizações
-- ✅ Interface de edição completa
-- ✅ Políticas de segurança robustas
-- =================================================================