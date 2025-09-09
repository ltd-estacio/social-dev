-- FIX: Posts creation - versão simples (ignora constraint existente)

-- ==================================================================
-- REMOVER POLÍTICAS CONFLITANTES E RECRIAR SIMPLES
-- ==================================================================

-- Desabilitar RLS temporariamente
ALTER TABLE public.posts DISABLE ROW LEVEL SECURITY;

-- Remover TODAS as políticas existentes
DROP POLICY IF EXISTS "Posts are viewable by everyone" ON public.posts;
DROP POLICY IF EXISTS "Users can insert their own posts" ON public.posts;
DROP POLICY IF EXISTS "Users can update own posts" ON public.posts;
DROP POLICY IF EXISTS "Users can delete own posts" ON public.posts;
DROP POLICY IF EXISTS "Allow all read access for posts" ON public.posts;
DROP POLICY IF EXISTS "Allow individual insert for posts" ON public.posts;
DROP POLICY IF EXISTS "Allow individual update for posts" ON public.posts;
DROP POLICY IF EXISTS "Allow individual delete for posts" ON public.posts;
DROP POLICY IF EXISTS "posts_select_policy" ON public.posts;
DROP POLICY IF EXISTS "posts_insert_policy" ON public.posts;
DROP POLICY IF EXISTS "posts_update_policy" ON public.posts;
DROP POLICY IF EXISTS "posts_delete_policy" ON public.posts;

-- Reabilitar RLS
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;

-- Criar políticas novas e simples
CREATE POLICY "posts_read" ON public.posts 
    FOR SELECT USING (true);

CREATE POLICY "posts_create" ON public.posts 
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "posts_edit" ON public.posts 
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "posts_remove" ON public.posts 
    FOR DELETE USING (auth.uid() = user_id);

-- ==================================================================
-- SUCESSO
-- ==================================================================
SELECT 'Posts RLS corrigido! Teste criar uma publicação.' as status;