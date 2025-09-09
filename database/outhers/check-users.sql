-- VERIFICAR USUÁRIOS EXISTENTES E CRIAR UM TESTE

-- ==================================================================
-- 1. VERIFICAR USUÁRIOS EXISTENTES
-- ==================================================================
SELECT 'Usuários na tabela users:' as info;
SELECT id, name, created_at FROM public.users ORDER BY created_at DESC;

SELECT 'Total de usuários:' as info;
SELECT COUNT(*) as total FROM public.users;

-- ==================================================================
-- 2. VERIFICAR USUÁRIOS NA TABELA AUTH
-- ==================================================================
SELECT 'Usuários na tabela auth.users:' as info;
SELECT id, email, created_at FROM auth.users ORDER BY created_at DESC LIMIT 5;

-- ==================================================================
-- 3. CRIAR USUÁRIO DE TESTE MANUAL (SE NECESSÁRIO)
-- ==================================================================
-- Vamos criar um usuário de teste para conseguirmos fazer posts
DO $$
DECLARE
    test_user_id UUID := '11111111-1111-1111-1111-111111111111';
BEGIN
    -- Verificar se já existe
    IF NOT EXISTS (SELECT 1 FROM public.users WHERE id = test_user_id) THEN
        -- Inserir usuário de teste na tabela public.users
        INSERT INTO public.users (id, name, avatar) 
        VALUES (
            test_user_id, 
            'Usuário Teste', 
            'https://ui-avatars.com/api/?name=Teste&background=ed8936&color=fff'
        );
        RAISE NOTICE 'Usuário de teste criado com ID: %', test_user_id;
    ELSE
        RAISE NOTICE 'Usuário de teste já existe';
    END IF;
END $$;

-- ==================================================================
-- 4. TESTE INSERIR POST COM USUÁRIO VÁLIDO
-- ==================================================================
DO $$
DECLARE
    test_user_id UUID := '11111111-1111-1111-1111-111111111111';
    existing_user_id UUID;
BEGIN
    -- Pegar qualquer usuário existente
    SELECT id INTO existing_user_id FROM public.users LIMIT 1;
    
    IF existing_user_id IS NOT NULL THEN
        -- Tentar inserir post com usuário existente
        INSERT INTO public.posts (user_id, content) 
        VALUES (existing_user_id, 'Post de teste - ' || NOW()::text);
        RAISE NOTICE 'Post inserido com sucesso para usuário: %', existing_user_id;
    ELSE
        RAISE NOTICE 'Nenhum usuário encontrado';
    END IF;
    
EXCEPTION 
    WHEN OTHERS THEN
        RAISE NOTICE 'Erro ao inserir post: % %', SQLSTATE, SQLERRM;
END $$;

-- ==================================================================
-- 5. VERIFICAR POSTS CRIADOS
-- ==================================================================
SELECT 'Posts na tabela (últimos 5):' as info;
SELECT 
    p.id,
    p.user_id,
    u.name as user_name,
    p.content,
    p.created_at 
FROM public.posts p
LEFT JOIN public.users u ON p.user_id = u.id
ORDER BY p.created_at DESC 
LIMIT 5;

-- ==================================================================
-- RESULTADO
-- ==================================================================
SELECT 'Verificação completa! Se conseguiu inserir o post de teste, o problema está no frontend.' as status;