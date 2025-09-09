-- =================================================================
-- ESQUEMA PARA DEV CHAT - CHAT TEMÁTICO PARA DESENVOLVEDORES
-- =================================================================

-- =================================================================
-- TABELA DE SALAS DE CHAT (ROOMS)
-- =================================================================

CREATE TABLE IF NOT EXISTS public.chat_rooms (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  technology TEXT, -- 'react', 'nodejs', 'python', 'general', etc.
  icon TEXT, -- URL do ícone ou nome do ícone
  color TEXT DEFAULT '#3182CE', -- cor da sala
  is_public BOOLEAN DEFAULT TRUE,
  max_members INTEGER DEFAULT 100,
  created_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =================================================================
-- TABELA DE MEMBROS DAS SALAS
-- =================================================================

CREATE TABLE IF NOT EXISTS public.chat_room_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  room_id UUID REFERENCES public.chat_rooms(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  role TEXT CHECK (role IN ('member', 'moderator', 'admin')) DEFAULT 'member',
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_seen_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_muted BOOLEAN DEFAULT FALSE,
  UNIQUE(room_id, user_id)
);

-- =================================================================
-- TABELA DE MENSAGENS DO CHAT
-- =================================================================

CREATE TABLE IF NOT EXISTS public.chat_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  room_id UUID REFERENCES public.chat_rooms(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  message_type TEXT CHECK (message_type IN ('text', 'code', 'image', 'file', 'poll', 'system')) DEFAULT 'text',
  reply_to UUID REFERENCES public.chat_messages(id) ON DELETE SET NULL,
  is_edited BOOLEAN DEFAULT FALSE,
  is_deleted BOOLEAN DEFAULT FALSE,
  metadata JSONB, -- Para dados específicos do tipo (código, poll, etc)
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =================================================================
-- TABELA DE REAÇÕES NAS MENSAGENS
-- =================================================================

CREATE TABLE IF NOT EXISTS public.chat_message_reactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  message_id UUID REFERENCES public.chat_messages(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  emoji TEXT NOT NULL, -- '👍', '❤️', '😄', etc.
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(message_id, user_id, emoji)
);

-- =================================================================
-- TABELA DE POLLS/ENQUETES
-- =================================================================

CREATE TABLE IF NOT EXISTS public.chat_polls (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  message_id UUID REFERENCES public.chat_messages(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  options JSONB NOT NULL, -- Array de opções: ["Opção 1", "Opção 2"]
  multiple_choice BOOLEAN DEFAULT FALSE,
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =================================================================
-- TABELA DE VOTOS NAS POLLS
-- =================================================================

CREATE TABLE IF NOT EXISTS public.chat_poll_votes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  poll_id UUID REFERENCES public.chat_polls(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  option_index INTEGER NOT NULL, -- Índice da opção escolhida
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(poll_id, user_id, option_index)
);

-- =================================================================
-- TABELA DE SNIPPETS DE CÓDIGO
-- =================================================================

CREATE TABLE IF NOT EXISTS public.chat_code_snippets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  message_id UUID REFERENCES public.chat_messages(id) ON DELETE CASCADE,
  title TEXT,
  language TEXT NOT NULL, -- 'javascript', 'python', 'sql', etc.
  code TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =================================================================
-- ÍNDICES PARA PERFORMANCE
-- =================================================================

-- Índices para chat_rooms
CREATE INDEX IF NOT EXISTS idx_chat_rooms_technology ON public.chat_rooms(technology);
CREATE INDEX IF NOT EXISTS idx_chat_rooms_is_public ON public.chat_rooms(is_public);
CREATE INDEX IF NOT EXISTS idx_chat_rooms_created_by ON public.chat_rooms(created_by);

-- Índices para chat_room_members
CREATE INDEX IF NOT EXISTS idx_chat_room_members_room_id ON public.chat_room_members(room_id);
CREATE INDEX IF NOT EXISTS idx_chat_room_members_user_id ON public.chat_room_members(user_id);
CREATE INDEX IF NOT EXISTS idx_chat_room_members_role ON public.chat_room_members(role);

-- Índices para chat_messages
CREATE INDEX IF NOT EXISTS idx_chat_messages_room_id ON public.chat_messages(room_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_user_id ON public.chat_messages(user_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_created_at ON public.chat_messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_chat_messages_reply_to ON public.chat_messages(reply_to);
CREATE INDEX IF NOT EXISTS idx_chat_messages_type ON public.chat_messages(message_type);

-- Índices para chat_message_reactions
CREATE INDEX IF NOT EXISTS idx_chat_message_reactions_message_id ON public.chat_message_reactions(message_id);
CREATE INDEX IF NOT EXISTS idx_chat_message_reactions_user_id ON public.chat_message_reactions(user_id);

-- Índices para chat_polls
CREATE INDEX IF NOT EXISTS idx_chat_polls_message_id ON public.chat_polls(message_id);
CREATE INDEX IF NOT EXISTS idx_chat_polls_expires_at ON public.chat_polls(expires_at);

-- Índices para chat_poll_votes
CREATE INDEX IF NOT EXISTS idx_chat_poll_votes_poll_id ON public.chat_poll_votes(poll_id);
CREATE INDEX IF NOT EXISTS idx_chat_poll_votes_user_id ON public.chat_poll_votes(user_id);

-- Índices para chat_code_snippets
CREATE INDEX IF NOT EXISTS idx_chat_code_snippets_message_id ON public.chat_code_snippets(message_id);
CREATE INDEX IF NOT EXISTS idx_chat_code_snippets_language ON public.chat_code_snippets(language);

-- =================================================================
-- HABILITAR ROW LEVEL SECURITY
-- =================================================================

ALTER TABLE public.chat_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_room_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_message_reactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_polls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_poll_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_code_snippets ENABLE ROW LEVEL SECURITY;

-- =================================================================
-- POLÍTICAS DE SEGURANÇA
-- =================================================================

-- Políticas para chat_rooms
DROP POLICY IF EXISTS "Anyone can view public rooms" ON public.chat_rooms;
CREATE POLICY "Anyone can view public rooms" ON public.chat_rooms FOR SELECT USING (
  is_public = true OR 
  auth.uid() = created_by OR
  EXISTS (SELECT 1 FROM public.chat_room_members WHERE room_id = chat_rooms.id AND user_id = auth.uid())
);

DROP POLICY IF EXISTS "Authenticated users can create rooms" ON public.chat_rooms;
CREATE POLICY "Authenticated users can create rooms" ON public.chat_rooms FOR INSERT WITH CHECK (auth.uid() = created_by);

DROP POLICY IF EXISTS "Room creators and admins can update rooms" ON public.chat_rooms;
CREATE POLICY "Room creators and admins can update rooms" ON public.chat_rooms FOR UPDATE USING (
  auth.uid() = created_by OR
  EXISTS (SELECT 1 FROM public.chat_room_members WHERE room_id = chat_rooms.id AND user_id = auth.uid() AND role IN ('admin', 'moderator'))
);

-- Políticas para chat_room_members
DROP POLICY IF EXISTS "Anyone can view room members" ON public.chat_room_members;
CREATE POLICY "Anyone can view room members" ON public.chat_room_members FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.chat_rooms WHERE id = chat_room_members.room_id AND is_public = true) OR
  auth.uid() = user_id OR
  EXISTS (SELECT 1 FROM public.chat_room_members crm WHERE crm.room_id = chat_room_members.room_id AND crm.user_id = auth.uid())
);

DROP POLICY IF EXISTS "Users can join public rooms" ON public.chat_room_members;
CREATE POLICY "Users can join public rooms" ON public.chat_room_members FOR INSERT WITH CHECK (
  auth.uid() = user_id AND
  EXISTS (SELECT 1 FROM public.chat_rooms WHERE id = chat_room_members.room_id AND is_public = true)
);

DROP POLICY IF EXISTS "Users can leave rooms" ON public.chat_room_members;
CREATE POLICY "Users can leave rooms" ON public.chat_room_members FOR DELETE USING (auth.uid() = user_id);

-- Políticas para chat_messages
DROP POLICY IF EXISTS "Room members can view messages" ON public.chat_messages;
CREATE POLICY "Room members can view messages" ON public.chat_messages FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.chat_room_members WHERE room_id = chat_messages.room_id AND user_id = auth.uid()) OR
  EXISTS (SELECT 1 FROM public.chat_rooms WHERE id = chat_messages.room_id AND is_public = true)
);

DROP POLICY IF EXISTS "Room members can send messages" ON public.chat_messages;
CREATE POLICY "Room members can send messages" ON public.chat_messages FOR INSERT WITH CHECK (
  auth.uid() = user_id AND
  EXISTS (SELECT 1 FROM public.chat_room_members WHERE room_id = chat_messages.room_id AND user_id = auth.uid())
);

DROP POLICY IF EXISTS "Users can edit their own messages" ON public.chat_messages;
CREATE POLICY "Users can edit their own messages" ON public.chat_messages FOR UPDATE USING (auth.uid() = user_id);

-- Políticas para chat_message_reactions
DROP POLICY IF EXISTS "Room members can view reactions" ON public.chat_message_reactions;
CREATE POLICY "Room members can view reactions" ON public.chat_message_reactions FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.chat_messages cm 
    JOIN public.chat_room_members crm ON cm.room_id = crm.room_id 
    WHERE cm.id = chat_message_reactions.message_id AND crm.user_id = auth.uid()
  )
);

DROP POLICY IF EXISTS "Users can manage their own reactions" ON public.chat_message_reactions;
CREATE POLICY "Users can manage their own reactions" ON public.chat_message_reactions FOR ALL USING (auth.uid() = user_id);

-- Políticas para chat_polls
DROP POLICY IF EXISTS "Room members can view polls" ON public.chat_polls;
CREATE POLICY "Room members can view polls" ON public.chat_polls FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.chat_messages cm 
    JOIN public.chat_room_members crm ON cm.room_id = crm.room_id 
    WHERE cm.id = chat_polls.message_id AND crm.user_id = auth.uid()
  )
);

-- Políticas para chat_poll_votes
DROP POLICY IF EXISTS "Room members can view votes" ON public.chat_poll_votes;
CREATE POLICY "Room members can view votes" ON public.chat_poll_votes FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.chat_polls cp
    JOIN public.chat_messages cm ON cp.message_id = cm.id
    JOIN public.chat_room_members crm ON cm.room_id = crm.room_id 
    WHERE cp.id = chat_poll_votes.poll_id AND crm.user_id = auth.uid()
  )
);

DROP POLICY IF EXISTS "Users can manage their own votes" ON public.chat_poll_votes;
CREATE POLICY "Users can manage their own votes" ON public.chat_poll_votes FOR ALL USING (auth.uid() = user_id);

-- Políticas para chat_code_snippets
DROP POLICY IF EXISTS "Room members can view code snippets" ON public.chat_code_snippets;
CREATE POLICY "Room members can view code snippets" ON public.chat_code_snippets FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.chat_messages cm 
    JOIN public.chat_room_members crm ON cm.room_id = crm.room_id 
    WHERE cm.id = chat_code_snippets.message_id AND crm.user_id = auth.uid()
  )
);

-- =================================================================
-- TRIGGERS PARA UPDATED_AT
-- =================================================================

DROP TRIGGER IF EXISTS update_chat_rooms_updated_at ON public.chat_rooms;
CREATE TRIGGER update_chat_rooms_updated_at BEFORE UPDATE ON public.chat_rooms FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_chat_messages_updated_at ON public.chat_messages;
CREATE TRIGGER update_chat_messages_updated_at BEFORE UPDATE ON public.chat_messages FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =================================================================
-- FUNÇÕES UTILITÁRIAS PARA DEV CHAT
-- =================================================================

-- Função para criar salas padrão de tecnologias
CREATE OR REPLACE FUNCTION create_default_tech_rooms()
RETURNS VOID AS $$
BEGIN
  -- Inserir salas padrão apenas se não existirem
  INSERT INTO public.chat_rooms (name, description, technology, icon, color, is_public)
  VALUES 
    ('JavaScript Developers', 'Discussões sobre JavaScript, ES6+, frameworks e bibliotecas', 'javascript', '🟨', '#F7DF1E', true),
    ('React Community', 'Tudo sobre React, hooks, componentes e ecosystem', 'react', '⚛️', '#61DAFB', true),
    ('Node.js Backend', 'Desenvolvimento backend com Node.js, Express, APIs', 'nodejs', '🟢', '#339933', true),
    ('Python Developers', 'Python, Django, Flask, data science e automação', 'python', '🐍', '#3776AB', true),
    ('DevOps & Cloud', 'Docker, Kubernetes, AWS, CI/CD e infraestrutura', 'devops', '☁️', '#FF9900', true),
    ('Database & SQL', 'PostgreSQL, MongoDB, queries e performance', 'database', '🗄️', '#336791', true),
    ('Mobile Development', 'React Native, Flutter, iOS e Android', 'mobile', '📱', '#00D4FF', true),
    ('Web Design & CSS', 'CSS, Sass, design systems e UI/UX', 'css', '🎨', '#1572B6', true),
    ('General Discussion', 'Conversas gerais sobre desenvolvimento e carreira', 'general', '💬', '#6B73FF', true),
    ('Jobs & Freelance', 'Oportunidades de trabalho e projetos freelance', 'jobs', '💼', '#28A745', true)
  ON CONFLICT DO NOTHING;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para auto-join do usuário em salas públicas
CREATE OR REPLACE FUNCTION auto_join_public_rooms(user_uuid UUID)
RETURNS VOID AS $$
BEGIN
  -- Adicionar usuário em salas públicas populares automaticamente
  INSERT INTO public.chat_room_members (room_id, user_id, role)
  SELECT id, user_uuid, 'member'
  FROM public.chat_rooms 
  WHERE is_public = true 
  AND technology IN ('general', 'javascript', 'react')
  ON CONFLICT (room_id, user_id) DO NOTHING;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para obter estatísticas de uma sala
CREATE OR REPLACE FUNCTION get_room_stats(room_uuid UUID)
RETURNS JSON AS $$
DECLARE
  result JSON;
BEGIN
  SELECT json_build_object(
    'total_members', (
      SELECT COUNT(*) FROM public.chat_room_members 
      WHERE room_id = room_uuid
    ),
    'active_members_24h', (
      SELECT COUNT(*) FROM public.chat_room_members 
      WHERE room_id = room_uuid 
      AND last_seen_at >= NOW() - INTERVAL '24 hours'
    ),
    'total_messages', (
      SELECT COUNT(*) FROM public.chat_messages 
      WHERE room_id = room_uuid AND is_deleted = false
    ),
    'messages_today', (
      SELECT COUNT(*) FROM public.chat_messages 
      WHERE room_id = room_uuid 
      AND is_deleted = false
      AND DATE(created_at) = CURRENT_DATE
    )
  ) INTO result;
  
  RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Função para marcar como visto
CREATE OR REPLACE FUNCTION mark_room_as_seen(room_uuid UUID, user_uuid UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE public.chat_room_members 
  SET last_seen_at = NOW()
  WHERE room_id = room_uuid AND user_id = user_uuid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =================================================================
-- VIEWS PARA FACILITAR CONSULTAS
-- =================================================================

-- View para mensagens com informações do usuário
CREATE OR REPLACE VIEW public.chat_messages_with_user AS
SELECT 
  cm.*,
  u.name as user_name,
  u.avatar as user_avatar,
  u.occupation as user_occupation,
  (
    SELECT COUNT(*) FROM public.chat_message_reactions cmr 
    WHERE cmr.message_id = cm.id
  ) as reactions_count,
  (
    SELECT json_agg(
      json_build_object(
        'emoji', emoji,
        'count', reaction_count,
        'users', users
      )
    )
    FROM (
      SELECT 
        emoji,
        COUNT(*) as reaction_count,
        json_agg(
          json_build_object('id', u2.id, 'name', u2.name)
        ) as users
      FROM public.chat_message_reactions cmr2
      JOIN public.users u2 ON cmr2.user_id = u2.id
      WHERE cmr2.message_id = cm.id
      GROUP BY emoji
    ) reactions
  ) as reactions
FROM public.chat_messages cm
JOIN public.users u ON cm.user_id = u.id
WHERE cm.is_deleted = false;

-- =================================================================
-- EXECUTAR CONFIGURAÇÃO INICIAL
-- =================================================================

-- Criar salas padrão
SELECT create_default_tech_rooms();

-- =================================================================
-- CONFIGURAÇÃO CONCLUÍDA!
-- =================================================================

SELECT 'Dev Chat configurado com sucesso!' as status;
SELECT 'Salas criadas: ' || count(*) as salas_disponiveis
FROM public.chat_rooms;