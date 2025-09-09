-- DEBUG: Testar se as tabelas de mensagens existem e funcionam

-- ==================================================================
-- 1. VERIFICAR SE AS TABELAS EXISTEM
-- ==================================================================
SELECT 'Verificando tabelas...' as status;

SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('conversations', 'conversation_participants', 'messages')
ORDER BY table_name;

-- ==================================================================
-- 2. VERIFICAR ESTRUTURA DAS TABELAS
-- ==================================================================
SELECT 'Estrutura da tabela conversations:' as info;
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_schema = 'public' AND table_name = 'conversations'
ORDER BY ordinal_position;

SELECT 'Estrutura da tabela conversation_participants:' as info;
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_schema = 'public' AND table_name = 'conversation_participants'
ORDER BY ordinal_position;

SELECT 'Estrutura da tabela messages:' as info;
SELECT column_name, data_type, is_nullable
FROM information_schema.columns 
WHERE table_schema = 'public' AND table_name = 'messages'
ORDER BY ordinal_position;

-- ==================================================================
-- 3. CRIAR TABELAS SE NÃO EXISTIREM (VERSÃO SIMPLIFICADA)
-- ==================================================================

-- Recriar conversations
DROP TABLE IF EXISTS public.conversations CASCADE;
CREATE TABLE public.conversations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_by UUID REFERENCES public.users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Recriar conversation_participants
DROP TABLE IF EXISTS public.conversation_participants CASCADE;
CREATE TABLE public.conversation_participants (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    conversation_id UUID REFERENCES public.conversations(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_read_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(conversation_id, user_id)
);

-- Recriar messages
DROP TABLE IF EXISTS public.messages CASCADE;
CREATE TABLE public.messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    conversation_id UUID REFERENCES public.conversations(id) ON DELETE CASCADE,
    sender_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    message_type TEXT CHECK (message_type IN ('text', 'image', 'file')) DEFAULT 'text',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ==================================================================
-- 4. HABILITAR RLS MAS SEM POLÍTICAS COMPLEXAS (PARA TESTE)
-- ==================================================================
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversation_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- Políticas simples para teste (temporárias)
DROP POLICY IF EXISTS "Allow all for conversations" ON public.conversations;
CREATE POLICY "Allow all for conversations" ON public.conversations FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow all for participants" ON public.conversation_participants;
CREATE POLICY "Allow all for participants" ON public.conversation_participants FOR ALL USING (true);

DROP POLICY IF EXISTS "Allow all for messages" ON public.messages;
CREATE POLICY "Allow all for messages" ON public.messages FOR ALL USING (true);

-- ==================================================================
-- 5. CRIAR ÍNDICES BÁSICOS
-- ==================================================================
CREATE INDEX IF NOT EXISTS idx_conversations_created_by ON public.conversations(created_by);
CREATE INDEX IF NOT EXISTS idx_conversation_participants_conversation_id ON public.conversation_participants(conversation_id);
CREATE INDEX IF NOT EXISTS idx_conversation_participants_user_id ON public.conversation_participants(user_id);
CREATE INDEX IF NOT EXISTS idx_messages_conversation_id ON public.messages(conversation_id);
CREATE INDEX IF NOT EXISTS idx_messages_sender_id ON public.messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON public.messages(created_at DESC);

-- ==================================================================
-- 6. TRIGGER PARA UPDATED_AT
-- ==================================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_conversations_updated_at ON public.conversations;
CREATE TRIGGER update_conversations_updated_at BEFORE UPDATE ON public.conversations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_messages_updated_at ON public.messages;
CREATE TRIGGER update_messages_updated_at BEFORE UPDATE ON public.messages FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ==================================================================
-- 7. TESTE FINAL
-- ==================================================================
SELECT 'Configuração simplificada concluída! Teste agora as mensagens.' as status;

-- Verificar novamente as tabelas
SELECT 'Tabelas criadas:' as info;
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
AND table_name IN ('conversations', 'conversation_participants', 'messages')
ORDER BY table_name;