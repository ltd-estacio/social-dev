-- ESQUEMA DEV CHAT - SCRIPT LIMPO
-- Execute este script no Supabase SQL Editor

-- Primeiro, remover views existentes se houver
DROP VIEW IF EXISTS public.chat_messages_with_user CASCADE;

-- Criar tabelas (sem IF NOT EXISTS para evitar conflitos)
DROP TABLE IF EXISTS public.chat_poll_votes CASCADE;
DROP TABLE IF EXISTS public.chat_polls CASCADE;
DROP TABLE IF EXISTS public.chat_code_snippets CASCADE;
DROP TABLE IF EXISTS public.chat_message_reactions CASCADE;
DROP TABLE IF EXISTS public.chat_messages CASCADE;
DROP TABLE IF EXISTS public.chat_room_members CASCADE;
DROP TABLE IF EXISTS public.chat_rooms CASCADE;

-- Tabela de salas de chat
CREATE TABLE public.chat_rooms (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  technology TEXT,
  icon TEXT,
  color TEXT DEFAULT '#3182CE',
  is_public BOOLEAN DEFAULT TRUE,
  max_members INTEGER DEFAULT 100,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de membros das salas
CREATE TABLE public.chat_room_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  room_id UUID REFERENCES public.chat_rooms(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT CHECK (role IN ('member', 'moderator', 'admin')) DEFAULT 'member',
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_seen_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_muted BOOLEAN DEFAULT FALSE,
  UNIQUE(room_id, user_id)
);

-- Tabela de mensagens
CREATE TABLE public.chat_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  room_id UUID REFERENCES public.chat_rooms(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  message_type TEXT CHECK (message_type IN ('text', 'code', 'image', 'file', 'poll', 'system')) DEFAULT 'text',
  reply_to UUID REFERENCES public.chat_messages(id) ON DELETE SET NULL,
  is_edited BOOLEAN DEFAULT FALSE,
  is_deleted BOOLEAN DEFAULT FALSE,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de reações nas mensagens
CREATE TABLE public.chat_message_reactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  message_id UUID REFERENCES public.chat_messages(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  emoji TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(message_id, user_id, emoji)
);

-- Tabela de snippets de código
CREATE TABLE public.chat_code_snippets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  message_id UUID REFERENCES public.chat_messages(id) ON DELETE CASCADE,
  title TEXT,
  language TEXT NOT NULL,
  code TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de enquetes
CREATE TABLE public.chat_polls (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  message_id UUID REFERENCES public.chat_messages(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  options TEXT[] NOT NULL,
  multiple_choice BOOLEAN DEFAULT FALSE,
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de votos nas enquetes
CREATE TABLE public.chat_poll_votes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  poll_id UUID REFERENCES public.chat_polls(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  option_index INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(poll_id, user_id, option_index)
);

-- View para mensagens com dados do usuário
CREATE VIEW public.chat_messages_with_user AS
SELECT 
  cm.*,
  u.raw_user_meta_data->>'name' as user_name,
  u.raw_user_meta_data->>'avatar' as user_avatar,
  u.raw_user_meta_data->>'occupation' as user_occupation,
  0 as reactions_count
FROM public.chat_messages cm
JOIN auth.users u ON cm.user_id = u.id
WHERE cm.is_deleted = FALSE;

-- Habilitar RLS
ALTER TABLE public.chat_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_room_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_message_reactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_code_snippets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_polls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_poll_votes ENABLE ROW LEVEL SECURITY;

-- Remover políticas existentes
DROP POLICY IF EXISTS "Public rooms are viewable by authenticated users" ON public.chat_rooms;
DROP POLICY IF EXISTS "Authenticated users can join public rooms" ON public.chat_room_members;
DROP POLICY IF EXISTS "Users can view their memberships" ON public.chat_room_members;
DROP POLICY IF EXISTS "Users can leave rooms" ON public.chat_room_members;
DROP POLICY IF EXISTS "Room members can view messages" ON public.chat_messages;
DROP POLICY IF EXISTS "Room members can send messages" ON public.chat_messages;
DROP POLICY IF EXISTS "Room members can add reactions" ON public.chat_message_reactions;
DROP POLICY IF EXISTS "Users can remove their reactions" ON public.chat_message_reactions;
DROP POLICY IF EXISTS "Room members can view reactions" ON public.chat_message_reactions;

-- Políticas para salas públicas
CREATE POLICY "Public rooms are viewable by authenticated users" ON public.chat_rooms
  FOR SELECT USING (auth.role() = 'authenticated' AND is_public = TRUE);

CREATE POLICY "Authenticated users can join public rooms" ON public.chat_room_members
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Users can view their memberships" ON public.chat_room_members
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can leave rooms" ON public.chat_room_members
  FOR DELETE USING (auth.uid() = user_id);

-- Políticas para mensagens
CREATE POLICY "Room members can view messages" ON public.chat_messages
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.chat_room_members 
      WHERE room_id = chat_messages.room_id 
      AND user_id = auth.uid()
    )
  );

CREATE POLICY "Room members can send messages" ON public.chat_messages
  FOR INSERT WITH CHECK (
    auth.uid() = user_id AND
    EXISTS (
      SELECT 1 FROM public.chat_room_members 
      WHERE room_id = chat_messages.room_id 
      AND user_id = auth.uid()
    )
  );

-- Políticas para reações
CREATE POLICY "Room members can add reactions" ON public.chat_message_reactions
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove their reactions" ON public.chat_message_reactions
  FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Room members can view reactions" ON public.chat_message_reactions
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.chat_messages cm
      JOIN public.chat_room_members crm ON cm.room_id = crm.room_id
      WHERE cm.id = chat_message_reactions.message_id
      AND crm.user_id = auth.uid()
    )
  );

-- Remover funções existentes
DROP FUNCTION IF EXISTS get_room_stats(UUID);
DROP FUNCTION IF EXISTS mark_room_as_seen(UUID, UUID);

-- Funções utilitárias
CREATE OR REPLACE FUNCTION get_room_stats(room_uuid UUID)
RETURNS TABLE (
  total_members BIGINT,
  active_members_24h BIGINT,
  total_messages BIGINT,
  messages_today BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    (SELECT COUNT(*) FROM public.chat_room_members WHERE room_id = room_uuid)::BIGINT,
    (SELECT COUNT(*) FROM public.chat_room_members 
     WHERE room_id = room_uuid 
     AND last_seen_at > NOW() - INTERVAL '24 hours')::BIGINT,
    (SELECT COUNT(*) FROM public.chat_messages WHERE room_id = room_uuid)::BIGINT,
    (SELECT COUNT(*) FROM public.chat_messages 
     WHERE room_id = room_uuid 
     AND created_at::DATE = CURRENT_DATE)::BIGINT;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION mark_room_as_seen(room_uuid UUID, user_uuid UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE public.chat_room_members
  SET last_seen_at = NOW()
  WHERE room_id = room_uuid AND user_id = user_uuid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Dados iniciais - salas temáticas
INSERT INTO public.chat_rooms (name, description, technology, icon, color) VALUES
('JavaScript Geral', 'Discussões sobre JavaScript, ECMAScript e frameworks', 'javascript', '🟨', '#F7DF1E'),
('React Developers', 'React, Next.js, Redux e ecossistema React', 'react', '⚛️', '#61DAFB'),
('Python Brasil', 'Python, Django, Flask e ciência de dados', 'python', '🐍', '#3776AB'),
('Node.js & Express', 'Backend com Node.js, Express, APIs e microserviços', 'nodejs', '🟢', '#339933'),
('TypeScript', 'TypeScript, tipos, interfaces e melhores práticas', 'typescript', '🔷', '#3178C6'),
('Vue.js', 'Vue 3, Nuxt, Composition API e Pinia', 'vuejs', '💚', '#4FC08D'),
('Angular', 'Angular, RxJS, NgRx e desenvolvimento enterprise', 'angular', '🔺', '#DD0031'),
('DevOps & Cloud', 'Docker, Kubernetes, AWS, CI/CD e infraestrutura', 'devops', '☁️', '#FF6B35'),
('Mobile Dev', 'React Native, Flutter e desenvolvimento mobile', 'mobile', '📱', '#02569B'),
('Iniciantes', 'Espaço para quem está começando na programação', 'general', '👋', '#9F7AEA');