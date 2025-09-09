import { useEffect, useState, useCallback } from "react";
import { supabase } from "../services/supabase";
import { useAuth } from "./useAuth";
import { useToast } from "@chakra-ui/react";

export type MessageType = 'text' | 'image' | 'file';

export type Message = {
    id: string;
    conversation_id: string;
    sender_id: string;
    content: string;
    message_type: MessageType;
    is_read: boolean;
    created_at: string;
    sender: {
        id: string;
        name: string;
        avatar: string;
    };
};

export type Conversation = {
    id: string;
    created_by: string;
    created_at: string;
    participants: {
        id: string;
        user_id: string;
        last_read_at: string;
        user: {
            id: string;
            name: string;
            avatar: string;
        };
    }[];
    last_message?: Message;
    unread_count: number;
};

export function useMessages() {
    const { user } = useAuth();
    const toast = useToast();
    const [conversations, setConversations] = useState<Conversation[]>([]);
    const [currentConversation, setCurrentConversation] = useState<string | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(false);
    const [sendingMessage, setSendingMessage] = useState(false);

    // Buscar conversas do usuário
    useEffect(() => {
        if (!user) return;

        const fetchConversations = async () => {
            setLoading(true);
            try {
                const { data, error } = await supabase
                    .from('conversations')
                    .select(`
                        *,
                        participants:conversation_participants(
                            id,
                            user_id,
                            last_read_at,
                            user:users(id, name, avatar)
                        )
                    `)
                    .order('updated_at', { ascending: false });

                if (error) throw error;

                // Filtrar apenas conversas onde o usuário participa
                const userConversations = data?.filter(conv => 
                    conv.participants.some((p: any) => p.user_id === user.id)
                ) || [];

                // Buscar última mensagem e contar não lidas para cada conversa
                const conversationsWithData = await Promise.all(
                    userConversations.map(async (conv) => {
                        // Última mensagem
                        const { data: lastMessage } = await supabase
                            .from('messages')
                            .select(`
                                *,
                                sender:users!sender_id(id, name, avatar)
                            `)
                            .eq('conversation_id', conv.id)
                            .order('created_at', { ascending: false })
                            .limit(1)
                            .single();

                        // Contar mensagens não lidas
                        const userParticipant = conv.participants.find((p: any) => p.user_id === user.id);
                        const { count: unreadCount } = await supabase
                            .from('messages')
                            .select('*', { count: 'exact', head: true })
                            .eq('conversation_id', conv.id)
                            .neq('sender_id', user.id)
                            .gt('created_at', userParticipant?.last_read_at || '1970-01-01');

                        return {
                            ...conv,
                            last_message: lastMessage,
                            unread_count: unreadCount || 0
                        };
                    })
                );

                setConversations(conversationsWithData);
            } catch (error) {
                console.error('Error fetching conversations:', error);
                toast({
                    title: "Erro ao carregar conversas",
                    status: "error",
                    duration: 3000,
                    isClosable: true
                });
            } finally {
                setLoading(false);
            }
        };

        fetchConversations();

        // Subscribe to realtime changes
        const subscription = supabase
            .channel('messages-changes')
            .on('postgres_changes',
                { event: '*', schema: 'public', table: 'messages' },
                () => fetchConversations()
            )
            .on('postgres_changes',
                { event: '*', schema: 'public', table: 'conversations' },
                () => fetchConversations()
            )
            .subscribe();

        return () => {
            subscription.unsubscribe();
        };
    }, [user, toast]);

    // Marcar conversa como lida
    const markAsRead = useCallback(async (conversationId: string) => {
        if (!user) return;

        try {
            await supabase
                .from('conversation_participants')
                .update({ last_read_at: new Date().toISOString() })
                .eq('conversation_id', conversationId)
                .eq('user_id', user.id);

        } catch (error) {
            console.error('Error marking as read:', error);
        }
    }, [user]);

    // Buscar mensagens de uma conversa
    useEffect(() => {
        if (!currentConversation || !user) return;

        const fetchMessages = async () => {
            try {
                const { data, error } = await supabase
                    .from('messages')
                    .select(`
                        *,
                        sender:users!sender_id(id, name, avatar)
                    `)
                    .eq('conversation_id', currentConversation)
                    .order('created_at', { ascending: true });

                if (error) throw error;

                setMessages(data || []);

                // Marcar mensagens como lidas
                await markAsRead(currentConversation);

            } catch (error) {
                console.error('Error fetching messages:', error);
            }
        };

        fetchMessages();

        // Subscribe to realtime messages
        const subscription = supabase
            .channel(`messages-${currentConversation}`)
            .on('postgres_changes',
                { 
                    event: 'INSERT', 
                    schema: 'public', 
                    table: 'messages',
                    filter: `conversation_id=eq.${currentConversation}`
                },
                (payload) => {
                    // Buscar dados completos da nova mensagem
                    fetchMessages();
                }
            )
            .subscribe();

        return () => {
            subscription.unsubscribe();
        };
    }, [currentConversation, user, markAsRead]);

    // Criar nova conversa
    const createConversation = async (participantId: string) => {
        if (!user) return null;

        try {
            // Verificar se já existe conversa entre os usuários
            const existingConv = conversations.find(conv => 
                conv.participants.length === 2 &&
                conv.participants.some(p => p.user_id === participantId)
            );

            if (existingConv) {
                setCurrentConversation(existingConv.id);
                return existingConv.id;
            }

            // Criar nova conversa
            const { data: conversation, error: convError } = await supabase
                .from('conversations')
                .insert({
                    created_by: user.id
                })
                .select()
                .single();

            if (convError) throw convError;

            // Adicionar participantes
            const { error: participantsError } = await supabase
                .from('conversation_participants')
                .insert([
                    { conversation_id: conversation.id, user_id: user.id },
                    { conversation_id: conversation.id, user_id: participantId }
                ]);

            if (participantsError) throw participantsError;

            setCurrentConversation(conversation.id);
            return conversation.id;

        } catch (error) {
            console.error('Error creating conversation:', error);
            toast({
                title: "Erro ao criar conversa",
                status: "error",
                duration: 3000,
                isClosable: true
            });
            return null;
        }
    };

    // Enviar mensagem
    const sendMessage = async (content: string, type: MessageType = 'text') => {
        if (!user || !currentConversation || !content.trim()) return false;

        setSendingMessage(true);

        try {
            const { error } = await supabase
                .from('messages')
                .insert({
                    conversation_id: currentConversation,
                    sender_id: user.id,
                    content: content.trim(),
                    message_type: type
                });

            if (error) throw error;

            // Atualizar timestamp da conversa
            await supabase
                .from('conversations')
                .update({ updated_at: new Date().toISOString() })
                .eq('id', currentConversation);

            return true;

        } catch (error) {
            console.error('Error sending message:', error);
            toast({
                title: "Erro ao enviar mensagem",
                status: "error",
                duration: 3000,
                isClosable: true
            });
            return false;
        } finally {
            setSendingMessage(false);
        }
    };

    // Obter contador de mensagens não lidas
    const getTotalUnreadCount = () => {
        return conversations.reduce((total, conv) => total + conv.unread_count, 0);
    };

    return {
        conversations,
        currentConversation,
        messages,
        loading,
        sendingMessage,
        setCurrentConversation,
        createConversation,
        sendMessage,
        markAsRead,
        getTotalUnreadCount
    };
}