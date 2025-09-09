-- DIAGNÓSTICO COMPLETO DOS POSTS - Para encontrar a causa do erro 409

-- ==================================================================
-- 1. VERIFICAR SE O USUÁRIO ESTÁ AUTENTICADO NO BANCO
-- ==================================================================
SELECT 'Verificando autenticação...' as info;
SELECT auth.uid() as current_user_id;
SELECT auth.role() as current_role;

-- ==================================================================
-- 2. VERIFICAR ESTRUTURA COMPLETA DA TABELA POSTS
-- ==================================================================
SELECT 'Estrutura da tabela posts:' as info;
SELECT 
    column_name, 
    data_type, 
    is_nullable, 
    column_default,
    character_maximum_length
FROM information_schema.columns 
WHERE table_schema = 'public' AND table_name = 'posts'
ORDER BY ordinal_position;

-- ==================================================================
-- 3. VERIFICAR TODAS AS CONSTRAINTS
-- ==================================================================
SELECT 'Constraints da tabela posts:' as info;
SELECT 
    tc.constraint_name,
    tc.constraint_type,
    ccu.column_name
FROM information_schema.table_constraints tc
JOIN information_schema.constraint_column_usage ccu ON tc.constraint_name = ccu.constraint_name
WHERE tc.table_name = 'posts' AND tc.table_schema = 'public';

-- ==================================================================
-- 4. VERIFICAR POLÍTICAS RLS ATUAIS
-- ==================================================================
SELECT 'Políticas RLS atuais:' as info;
SELECT 
    schemaname,
    tablename, 
    policyname, 
    permissive,
    roles,
    cmd,
    qual
FROM pg_policies 
WHERE tablename = 'posts';

-- ==================================================================
-- 5. VERIFICAR SE RLS ESTÁ HABILITADO
-- ==================================================================
SELECT 'Status RLS da tabela posts:' as info;
SELECT 
    schemaname,
    tablename,
    rowsecurity as rls_enabled
FROM pg_tables 
WHERE tablename = 'posts' AND schemaname = 'public';

-- ==================================================================
-- 6. TENTAR INSERT DIRETO PARA VER O ERRO REAL
-- ==================================================================
SELECT 'Tentando INSERT direto...' as info;

-- Primeiro, ver se existe o usuário atual na tabela users
SELECT 'Verificando se usuário existe na tabela users:' as info;
SELECT id, name FROM public.users WHERE id = auth.uid();

-- Se não existir usuário, criar um teste
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid()) THEN
        INSERT INTO public.users (id, name) VALUES (auth.uid(), 'Usuário Teste');
        RAISE NOTICE 'Usuário de teste criado';
    END IF;
END $$;

-- Agora tentar inserir um post
DO $$
DECLARE
    current_user_id UUID := auth.uid();
BEGIN
    IF current_user_id IS NOT NULL THEN
        INSERT INTO public.posts (user_id, content) 
        VALUES (current_user_id, 'Post de teste - ' || NOW()::text);
        RAISE NOTICE 'Post inserido com sucesso!';
    ELSE
        RAISE NOTICE 'Usuário não autenticado!';
    END IF;
EXCEPTION 
    WHEN OTHERS THEN
        RAISE NOTICE 'Erro ao inserir post: % %', SQLSTATE, SQLERRM;
END $$;

-- ==================================================================
-- 7. VERIFICAR DADOS EXISTENTES
-- ==================================================================
SELECT 'Posts existentes (últimos 5):' as info;
SELECT id, user_id, content, created_at 
FROM public.posts 
ORDER BY created_at DESC 
LIMIT 5;

SELECT 'Total de posts:' as info;
SELECT COUNT(*) as total_posts FROM public.posts;

-- ==================================================================
-- 8. VERIFICAR ÍNDICES QUE PODEM CAUSAR CONFLITO
-- ==================================================================
SELECT 'Índices na tabela posts:' as info;
SELECT 
    indexname,
    indexdef
FROM pg_indexes 
WHERE tablename = 'posts' AND schemaname = 'public';

-- ==================================================================
-- RESULTADO
-- ==================================================================
SELECT 'Diagnóstico completo finalizado. Verifique os resultados acima.' as status;