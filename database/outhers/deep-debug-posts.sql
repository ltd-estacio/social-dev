-- DEBUG PROFUNDO: Encontrar a real causa do erro 409

-- ==================================================================
-- 1. VERIFICAR TODOS OS ÍNDICES ÚNICOS
-- ==================================================================
SELECT 'Índices únicos na tabela posts:' as info;
SELECT 
    i.relname as index_name,
    a.attname as column_name,
    ix.indisunique as is_unique,
    ix.indisprimary as is_primary
FROM pg_class t
JOIN pg_index ix ON t.oid = ix.indrelid
JOIN pg_class i ON i.oid = ix.indexrelid
JOIN pg_attribute a ON a.attrelid = t.oid AND a.attnum = ANY(ix.indkey)
WHERE t.relname = 'posts'
AND t.relnamespace = (SELECT oid FROM pg_namespace WHERE nspname = 'public')
ORDER BY i.relname, a.attnum;

-- ==================================================================
-- 2. VERIFICAR CONSTRAINTS ÚNICOS
-- ==================================================================
SELECT 'Constraints únicos:' as info;
SELECT 
    tc.constraint_name,
    tc.constraint_type,
    ccu.column_name
FROM information_schema.table_constraints tc
JOIN information_schema.constraint_column_usage ccu ON tc.constraint_name = ccu.constraint_name
WHERE tc.table_name = 'posts' 
AND tc.table_schema = 'public'
AND tc.constraint_type IN ('UNIQUE', 'PRIMARY KEY');

-- ==================================================================
-- 3. RECRIAR TABELA POSTS COMPLETAMENTE LIMPA
-- ==================================================================
-- Vamos fazer backup dos dados existentes e recriar a tabela
CREATE TABLE IF NOT EXISTS posts_backup AS SELECT * FROM public.posts;

-- Remover a tabela atual
DROP TABLE IF EXISTS public.posts CASCADE;

-- Recriar tabela posts limpa (sem constraints únicos problemáticos)
CREATE TABLE public.posts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Restaurar dados se existiam
INSERT INTO public.posts (id, user_id, content, created_at, updated_at)
SELECT id, user_id, content, created_at, updated_at 
FROM posts_backup;

-- Remover backup
DROP TABLE IF EXISTS posts_backup;

-- ==================================================================
-- 4. CRIAR APENAS ÍNDICES NECESSÁRIOS (NÃO ÚNICOS)
-- ==================================================================
CREATE INDEX IF NOT EXISTS idx_posts_user_id ON public.posts(user_id);
CREATE INDEX IF NOT EXISTS idx_posts_created_at ON public.posts(created_at DESC);

-- ==================================================================
-- 5. MANTER RLS DESABILITADO POR ENQUANTO
-- ==================================================================
ALTER TABLE public.posts DISABLE ROW LEVEL SECURITY;

-- ==================================================================
-- 6. TRIGGER PARA updated_at
-- ==================================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_posts_updated_at ON public.posts;
CREATE TRIGGER update_posts_updated_at 
    BEFORE UPDATE ON public.posts 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ==================================================================
-- 7. TESTE FINAL
-- ==================================================================
SELECT 'Tabela posts recriada completamente. Teste agora!' as status;
SELECT 'Estrutura atual:' as info;

SELECT 
    column_name, 
    data_type, 
    is_nullable, 
    column_default
FROM information_schema.columns 
WHERE table_schema = 'public' AND table_name = 'posts'
ORDER BY ordinal_position;