-- FIX: Criar o usuário que está logado mas não existe na tabela users

-- ==================================================================
-- 1. VERIFICAR USUÁRIOS EXISTENTES
-- ==================================================================
SELECT 'Usuários atuais na tabela users:' as info;
SELECT id, name, email FROM public.users;

-- ==================================================================
-- 2. CRIAR O USUÁRIO LOGADO QUE ESTÁ FALTANDO
-- ==================================================================
-- O usuário logado é: 0fa86ce2-00ac-46a1-a605-5202928c33ef
INSERT INTO public.users (id, name, email, avatar) VALUES (
    '0fa86ce2-00ac-46a1-a605-5202928c33ef',
    'Usuário Principal',
    'usuario@exemplo.com',
    'https://ui-avatars.com/api/?name=Usuario&background=ed8936&color=fff'
) ON CONFLICT (id) DO NOTHING;

-- ==================================================================
-- 3. VERIFICAR SE FOI CRIADO
-- ==================================================================
SELECT 'Usuário criado com sucesso:' as info;
SELECT id, name, email FROM public.users WHERE id = '0fa86ce2-00ac-46a1-a605-5202928c33ef';

-- ==================================================================
-- 4. FUNÇÃO PARA CRIAR USUÁRIOS AUTOMATICAMENTE
-- ==================================================================
-- Criar uma função que pode ser chamada pela aplicação para criar usuários
CREATE OR REPLACE FUNCTION public.ensure_user_exists(
    user_id UUID,
    user_name TEXT DEFAULT 'Usuário',
    user_email TEXT DEFAULT 'usuario@exemplo.com',
    user_avatar TEXT DEFAULT NULL
)
RETURNS UUID AS $$
BEGIN
    INSERT INTO public.users (id, name, email, avatar) 
    VALUES (
        user_id, 
        user_name, 
        user_email,
        COALESCE(user_avatar, 'https://ui-avatars.com/api/?name=' || encode(user_name::bytea, 'escape') || '&background=ed8936&color=fff')
    ) 
    ON CONFLICT (id) DO UPDATE SET
        name = EXCLUDED.name,
        email = EXCLUDED.email,
        avatar = EXCLUDED.avatar,
        updated_at = NOW();
    
    RETURN user_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ==================================================================
-- 5. TESTAR A FUNÇÃO
-- ==================================================================
SELECT public.ensure_user_exists(
    '0fa86ce2-00ac-46a1-a605-5202928c33ef'::UUID,
    'Usuário Logado',
    'logado@exemplo.com'
);

-- ==================================================================
-- 6. VERIFICAÇÃO FINAL
-- ==================================================================
SELECT 'Usuários finais na tabela:' as info;
SELECT id, name, email, created_at FROM public.users ORDER BY created_at;

SELECT 'Agora teste criar posts, comentários e likes!' as status;