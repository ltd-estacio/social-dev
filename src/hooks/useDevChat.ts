import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../services/supabase';
import { useAuth } from './useAuth';

export interface ChatRoom {
  id: string;
  name: string;
  description: string;
  technology: string;
  icon: string;
  color: string;
  is_public: boolean;
  max_members: number;
  created_by: string;
  created_at: string;
  updated_at: string;
  is_member?: boolean;
  stats?: {
    total_members: number;
    active_members_24h: number;
    total_messages: number;
    messages_today: number;
  };
  unread_count?: number;
}

export interface ChatMessage {
  id: string;
  room_id: string;
  user_id: string;
  content: string;
  message_type: 'text' | 'code' | 'image' | 'file' | 'poll' | 'system';
  reply_to?: string;
  is_edited: boolean;
  is_deleted: boolean;
  metadata?: any;
  created_at: string;
  updated_at: string;
  user_name: string;
  user_avatar: string;
  user_occupation?: string;
  reactions_count: number;
  reactions?: Array<{
    emoji: string;
    count: number;
    users: Array<{ id: string; name: string }>;
  }>;
}

export interface RoomMember {
  id: string;
  room_id: string;
  user_id: string;
  role: 'member' | 'moderator' | 'admin';
  joined_at: string;
  last_seen_at: string;
  is_muted: boolean;
  user_name: string;
  user_avatar: string;
  user_occupation?: string;
}

export interface CodeSnippet {
  id: string;
  message_id: string;
  title?: string;
  language: string;
  code: string;
  description?: string;
  created_at: string;
}

export interface Poll {
  id: string;
  message_id: string;
  question: string;
  options: string[];
  multiple_choice: boolean;
  expires_at?: string;
  created_at: string;
  votes?: Array<{
    option_index: number;
    count: number;
    users: Array<{ id: string; name: string }>;
  }>;
  user_votes?: number[];
}

export const useDevChat = () => {
  const { user } = useAuth();
  
  const [rooms, setRooms] = useState<ChatRoom[]>([]);
  const [currentRoom, setCurrentRoom] = useState<ChatRoom | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [members, setMembers] = useState<RoomMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isJoined, setIsJoined] = useState(false);

  // Buscar todas as salas disponíveis
  const fetchRooms = useCallback(async () => {
    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('chat_rooms')
        .select('*')
        .eq('is_public', true)
        .order('name');

      if (error) throw error;

      // Buscar estatísticas para cada sala
      const roomsWithStats = await Promise.all(
        data.map(async (room) => {
          // Verificar se usuário já está na sala
          const { data: membership } = await supabase
            .from('chat_room_members')
            .select('id')
            .eq('room_id', room.id)
            .eq('user_id', user?.id)
            .single();

          return {
            ...room,
            stats: {
              total_members: 0,
              active_members_24h: 0,
              total_messages: 0,
              messages_today: 0
            },
            is_member: !!membership
          };
        })
      );

      setRooms(roomsWithStats);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  // Entrar em uma sala
  const joinRoom = useCallback(async (roomId: string) => {
    if (!user?.id) return false;

    try {
      // Verificar se já é membro
      const { data: existingMember } = await supabase
        .from('chat_room_members')
        .select('id')
        .eq('room_id', roomId)
        .eq('user_id', user.id)
        .single();

      if (existingMember) {
        console.log('Usuário já é membro desta sala');
        return true;
      }

      const { error } = await supabase
        .from('chat_room_members')
        .insert({
          room_id: roomId,
          user_id: user.id,
          role: 'member'
        });

      if (error) throw error;

      await fetchRooms();
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    }
  }, [user?.id, fetchRooms]);

  // Sair de uma sala
  const leaveRoom = useCallback(async (roomId: string) => {
    if (!user?.id) return false;

    try {
      const { error } = await supabase
        .from('chat_room_members')
        .delete()
        .eq('room_id', roomId)
        .eq('user_id', user.id);

      if (error) throw error;

      await fetchRooms();
      if (currentRoom?.id === roomId) {
        setCurrentRoom(null);
        setMessages([]);
        setMembers([]);
      }
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    }
  }, [user?.id, currentRoom?.id, fetchRooms]);

  // Selecionar uma sala
  const selectRoom = useCallback(async (room: ChatRoom) => {
    if (!user?.id) return;

    try {
      setCurrentRoom(room);
      setLoading(true);

      // Verificar se usuário é membro da sala
      const { data: membership } = await supabase
        .from('chat_room_members')
        .select('*')
        .eq('room_id', room.id)
        .eq('user_id', user.id)
        .single();

      setIsJoined(!!membership);

      if (membership) {
        // Marcar sala como vista
        await supabase.rpc('mark_room_as_seen', {
          room_uuid: room.id,
          user_uuid: user.id
        });

        // Buscar mensagens da sala
        const { data: messagesData, error: messagesError } = await supabase
          .from('chat_messages_with_user')
          .select('*')
          .eq('room_id', room.id)
          .order('created_at', { ascending: true })
          .limit(50);

        if (messagesError) throw messagesError;
        setMessages(messagesData || []);

        // Buscar membros da sala
        const { data: membersData, error: membersError } = await supabase
          .from('chat_room_members')
          .select(`
            *,
            users!inner(name, avatar, occupation)
          `)
          .eq('room_id', room.id)
          .order('role', { ascending: false })
          .order('last_seen_at', { ascending: false });

        if (membersError) throw membersError;
        
        const formattedMembers = membersData?.map(member => ({
          ...member,
          user_name: member.users.name,
          user_avatar: member.users.avatar,
          user_occupation: member.users.occupation
        })) || [];
        
        setMembers(formattedMembers);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  // Enviar mensagem
  const sendMessage = useCallback(async (content: string, messageType: ChatMessage['message_type'] = 'text', metadata?: any) => {
    if (!user?.id || !currentRoom?.id) return false;

    try {
      const { error } = await supabase
        .from('chat_messages')
        .insert({
          room_id: currentRoom.id,
          user_id: user.id,
          content,
          message_type: messageType,
          metadata
        });

      if (error) throw error;
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    }
  }, [user?.id, currentRoom?.id]);

  // Enviar snippet de código
  const sendCodeSnippet = useCallback(async (
    title: string,
    language: string,
    code: string,
    description?: string
  ) => {
    if (!user?.id || !currentRoom?.id) return false;

    try {
      // Primeiro criar a mensagem
      const { data: messageData, error: messageError } = await supabase
        .from('chat_messages')
        .insert({
          room_id: currentRoom.id,
          user_id: user.id,
          content: `📝 Compartilhou um snippet: ${title}`,
          message_type: 'code'
        })
        .select()
        .single();

      if (messageError) throw messageError;

      // Depois criar o snippet
      const { error: snippetError } = await supabase
        .from('chat_code_snippets')
        .insert({
          message_id: messageData.id,
          title,
          language,
          code,
          description
        });

      if (snippetError) throw snippetError;
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    }
  }, [user?.id, currentRoom?.id]);

  // Criar poll
  const createPoll = useCallback(async (
    question: string,
    options: string[],
    multipleChoice: boolean = false,
    expiresInMinutes?: number
  ) => {
    if (!user?.id || !currentRoom?.id) return false;

    try {
      // Primeiro criar a mensagem
      const { data: messageData, error: messageError } = await supabase
        .from('chat_messages')
        .insert({
          room_id: currentRoom.id,
          user_id: user.id,
          content: `📊 Criou uma enquete: ${question}`,
          message_type: 'poll'
        })
        .select()
        .single();

      if (messageError) throw messageError;

      // Depois criar a poll
      const expiresAt = expiresInMinutes 
        ? new Date(Date.now() + expiresInMinutes * 60000).toISOString()
        : null;

      const { error: pollError } = await supabase
        .from('chat_polls')
        .insert({
          message_id: messageData.id,
          question,
          options,
          multiple_choice: multipleChoice,
          expires_at: expiresAt
        });

      if (pollError) throw pollError;
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    }
  }, [user?.id, currentRoom?.id]);

  // Votar em poll
  const voteInPoll = useCallback(async (pollId: string, optionIndex: number) => {
    if (!user?.id) return false;

    try {
      const { error } = await supabase
        .from('chat_poll_votes')
        .insert({
          poll_id: pollId,
          user_id: user.id,
          option_index: optionIndex
        });

      if (error) throw error;
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    }
  }, [user?.id]);

  // Reagir a mensagem
  const addReaction = useCallback(async (messageId: string, emoji: string) => {
    if (!user?.id) return false;

    try {
      const { error } = await supabase
        .from('chat_message_reactions')
        .insert({
          message_id: messageId,
          user_id: user.id,
          emoji
        });

      if (error) throw error;
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    }
  }, [user?.id]);

  // Remover reação
  const removeReaction = useCallback(async (messageId: string, emoji: string) => {
    if (!user?.id) return false;

    try {
      const { error } = await supabase
        .from('chat_message_reactions')
        .delete()
        .eq('message_id', messageId)
        .eq('user_id', user.id)
        .eq('emoji', emoji);

      if (error) throw error;
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    }
  }, [user?.id]);

  // Configurar real-time subscriptions
  useEffect(() => {
    if (!currentRoom?.id || !user?.id) return;

    // Subscription para novas mensagens
    const messagesSubscription = supabase
      .channel(`room-${currentRoom.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'chat_messages',
          filter: `room_id=eq.${currentRoom.id}`
        },
        async (payload) => {
          // Buscar a mensagem completa com dados do usuário
          const { data } = await supabase
            .from('chat_messages_with_user')
            .select('*')
            .eq('id', payload.new.id)
            .single();

          if (data) {
            setMessages(prev => [...prev, data]);
          }
        }
      )
      .subscribe();

    // Subscription para reações
    const reactionsSubscription = supabase
      .channel(`reactions-${currentRoom.id}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'chat_message_reactions'
        },
        () => {
          // Recarregar mensagens para atualizar reações
          if (currentRoom) {
            selectRoom(currentRoom);
          }
        }
      )
      .subscribe();

    return () => {
      messagesSubscription.unsubscribe();
      reactionsSubscription.unsubscribe();
    };
  }, [currentRoom?.id, user?.id, selectRoom]);

  // Carregar salas na inicialização
  useEffect(() => {
    if (user?.id) {
      fetchRooms();
    }
  }, [user?.id, fetchRooms]);

  return {
    // Estado
    rooms,
    currentRoom,
    messages,
    members,
    loading,
    error,
    isJoined,
    
    // Ações de sala
    fetchRooms,
    joinRoom,
    leaveRoom,
    selectRoom,
    
    // Ações de mensagem
    sendMessage,
    sendCodeSnippet,
    createPoll,
    voteInPoll,
    addReaction,
    removeReaction,
  };
};