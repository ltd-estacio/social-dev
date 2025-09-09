-- FIX: Posts creation conflict (409 error)
-- O problema é geralmente com as políticas RLS ou estrutura da tabela posts

-- ==================================================================
-- 1. VERIFICAR ESTRUTURA DA TABELA POSTS
-- ==================================================================
SELECT 'Verificando estrutura da tabela posts...' as status;

SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns 
WHERE table_schema = 'public' AND table_name = 'posts'
ORDER BY ordinal_position;

-- ==================================================================
-- 2. VERIFICAR POLÍTICAS RLS EXISTENTES
-- ==================================================================
SELECT 'Políticas RLS atuais para posts:' as info;
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies 
WHERE tablename = 'posts';

-- ==================================================================
-- 3. RECRIAR TABELA POSTS (CASO NECESSÁRIO)
-- ==================================================================

-- Primeiro, desabilitar RLS temporariamente
ALTER TABLE public.posts DISABLE ROW LEVEL SECURITY;

-- Remover todas as políticas existentes
DROP POLICY IF EXISTS "Posts are viewable by everyone" ON public.posts;
DROP POLICY IF EXISTS "Users can insert their own posts" ON public.posts;
DROP POLICY IF EXISTS "Users can update own posts" ON public.posts;
DROP POLICY IF EXISTS "Users can delete own posts" ON public.posts;
DROP POLICY IF EXISTS "Allow all read access for posts" ON public.posts;
DROP POLICY IF EXISTS "Allow individual insert for posts" ON public.posts;
DROP POLICY IF EXISTS "Allow individual update for posts" ON public.posts;
DROP POLICY IF EXISTS "Allow individual delete for posts" ON public.posts;

-- Verificar se a tabela tem a estrutura correta
-- Se não tiver, recriar
DO $$
BEGIN
    -- Verificar se user_id tem constraint
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.table_constraints tc
        JOIN information_schema.constraint_column_usage ccu ON tc.constraint_name = ccu.constraint_name
        WHERE tc.table_name = 'posts' AND tc.constraint_type = 'FOREIGN KEY' AND ccu.column_name = 'user_id'
    ) THEN
        -- Adicionar constraint se não existir
        ALTER TABLE public.posts 
        ADD CONSTRAINT posts_user_id_fkey 
        FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;
    END IF;
END $$;

-- ==================================================================
-- 4. REABILITAR RLS COM POLÍTICAS SIMPLES E FUNCIONAIS
-- ==================================================================
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;

-- Políticas básicas e testadas
CREATE POLICY "posts_select_policy" ON public.posts 
    FOR SELECT USING (true);

CREATE POLICY "posts_insert_policy" ON public.posts 
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "posts_update_policy" ON public.posts 
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "posts_delete_policy" ON public.posts 
    FOR DELETE USING (auth.uid() = user_id);

-- ==================================================================
-- 5. VERIFICAR SE HÁ TRIGGER INTERFERINDO
-- ==================================================================
SELECT 'Triggers na tabela posts:' as info;
SELECT trigger_name, event_manipulation, action_timing
FROM information_schema.triggers 
WHERE event_object_table = 'posts';

-- ==================================================================
-- 6. GARANTIR QUE O TRIGGER updated_at EXISTE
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
-- 7. TESTE MANUAL
-- ==================================================================
-- Verificar se conseguimos fazer INSERT (substitua pelo seu user ID real)
SELECT 'Para testar, execute:' as info;
SELECT 'INSERT INTO public.posts (user_id, content) VALUES (auth.uid(), ''Teste'');' as exemplo;

-- ==================================================================
-- SUCESSO
-- ==================================================================
SELECT 'Políticas RLS para posts corrigidas! Teste criar um post agora.' as status;