-- ESQUEMA DEV CHAT - VERSÃO COMPATÍVEL
-- Execute este script no Supabase SQL Editor

-- Primeiro, remover tudo existente
DROP VIEW IF EXISTS public.chat_messages_with_user CASCADE;
DROP TABLE IF EXISTS public.chat_poll_votes CASCADE;
DROP TABLE IF EXISTS public.chat_polls CASCADE;
DROP TABLE IF EXISTS public.chat_code_snippets CASCADE;
DROP TABLE IF EXISTS public.chat_message_reactions CASCADE;
DROP TABLE IF EXISTS public.chat_messages CASCADE;
DROP TABLE IF EXISTS public.chat_room_members CASCADE;
DROP TABLE IF EXISTS public.chat_rooms CASCADE;

-- Tabela de salas de chat (sem FK para users por enquanto)
CREATE TABLE public.chat_rooms (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  technology TEXT,
  icon TEXT,
  color TEXT DEFAULT '#3182CE',
  is_public BOOLEAN DEFAULT TRUE,
  max_members INTEGER DEFAULT 100,
  created_by UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de membros das salas (sem FK para users por enquanto)
CREATE TABLE public.chat_room_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  room_id UUID REFERENCES public.chat_rooms(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  role TEXT CHECK (role IN ('member', 'moderator', 'admin')) DEFAULT 'member',
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_seen_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_muted BOOLEAN DEFAULT FALSE,
  UNIQUE(room_id, user_id)
);

-- Tabela de mensagens (sem FK para users por enquanto)
CREATE TABLE public.chat_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  room_id UUID REFERENCES public.chat_rooms(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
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
  user_id UUID NOT NULL,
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
  user_id UUID NOT NULL,
  option_index INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(poll_id, user_id, option_index)
);

-- View simples para mensagens (sem join com users)
CREATE VIEW public.chat_messages_with_user AS
SELECT 
  cm.*,
  'Usuário' as user_name,
  '' as user_avatar,
  '' as user_occupation,
  0 as reactions_count
FROM public.chat_messages cm
WHERE cm.is_deleted = FALSE;

-- Habilitar RLS
ALTER TABLE public.chat_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_room_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_message_reactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_code_snippets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_polls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_poll_votes ENABLE ROW LEVEL SECURITY;

-- Políticas permissivas para teste
CREATE POLICY "Allow all for authenticated users" ON public.chat_rooms
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON public.chat_room_members
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON public.chat_messages
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON public.chat_message_reactions
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON public.chat_code_snippets
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON public.chat_polls
  FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Allow all for authenticated users" ON public.chat_poll_votes
  FOR ALL USING (auth.role() = 'authenticated');

-- Funções utilitárias simples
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

-- Verificar se funcionou
SELECT 'Tabelas criadas com sucesso!' as status;
SELECT COUNT(*) as total_salas FROM public.chat_rooms;