import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import { useAuth } from "./useAuth";
import { useToast } from "@chakra-ui/react";

export type NotificationType = 'like' | 'comment' | 'follow' | 'message' | 'mention';
export type NotificationReferenceType = 'post' | 'comment' | 'user' | 'message';

export type Notification = {
    id: string;
    user_id: string;
    type: NotificationType;
    title: string;
    content?: string;
    reference_id?: string;
    reference_type?: NotificationReferenceType;
    is_read: boolean;
    created_at: string;
};

export function useNotifications() {
    const { user } = useAuth();
    const toast = useToast();
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(false);
    const [unreadCount, setUnreadCount] = useState(0);

    // Buscar notificações do usuário
    useEffect(() => {
        if (!user) return;

        const fetchNotifications = async () => {
            setLoading(true);
            try {
                const { data, error } = await supabase
                    .from('notifications')
                    .select('*')
                    .eq('user_id', user.id)
                    .order('created_at', { ascending: false })
                    .limit(50);

                if (error) throw error;

                setNotifications(data || []);
                
                // Contar não lidas
                const unread = data?.filter(n => !n.is_read).length || 0;
                setUnreadCount(unread);

            } catch (error) {
                console.error('Error fetching notifications:', error);
                toast({
                    title: "Erro ao carregar notificações",
                    status: "error",
                    duration: 3000,
                    isClosable: true
                });
            } finally {
                setLoading(false);
            }
        };

        fetchNotifications();

        // Subscribe to realtime changes
        const subscription = supabase
            .channel('notifications-changes')
            .on('postgres_changes',
                { 
                    event: 'INSERT', 
                    schema: 'public', 
                    table: 'notifications',
                    filter: `user_id=eq.${user.id}`
                },
                () => fetchNotifications()
            )
            .on('postgres_changes',
                { 
                    event: 'UPDATE', 
                    schema: 'public', 
                    table: 'notifications',
                    filter: `user_id=eq.${user.id}`
                },
                () => fetchNotifications()
            )
            .subscribe();

        return () => {
            subscription.unsubscribe();
        };
    }, [user, toast]);

    // Criar notificação
    const createNotification = async (
        targetUserId: string,
        type: NotificationType,
        title: string,
        content?: string,
        referenceId?: string,
        referenceType?: NotificationReferenceType
    ) => {
        if (!user || targetUserId === user.id) return false;

        try {
            const { error } = await supabase
                .from('notifications')
                .insert({
                    user_id: targetUserId,
                    type,
                    title,
                    content,
                    reference_id: referenceId,
                    reference_type: referenceType
                });

            if (error) throw error;
            return true;

        } catch (error) {
            console.error('Error creating notification:', error);
            return false;
        }
    };

    // Marcar notificação como lida
    const markAsRead = async (notificationId: string) => {
        try {
            const { error } = await supabase
                .from('notifications')
                .update({ is_read: true })
                .eq('id', notificationId);

            if (error) throw error;

            // Atualizar estado local
            setNotifications(prev => 
                prev.map(n => 
                    n.id === notificationId 
                        ? { ...n, is_read: true }
                        : n
                )
            );
            setUnreadCount(prev => Math.max(0, prev - 1));

        } catch (error) {
            console.error('Error marking notification as read:', error);
        }
    };

    // Marcar todas como lidas
    const markAllAsRead = async () => {
        if (!user) return;

        try {
            const { error } = await supabase
                .from('notifications')
                .update({ is_read: true })
                .eq('user_id', user.id)
                .eq('is_read', false);

            if (error) throw error;

            // Atualizar estado local
            setNotifications(prev => 
                prev.map(n => ({ ...n, is_read: true }))
            );
            setUnreadCount(0);

            toast({
                title: "Todas as notificações foram marcadas como lidas",
                status: "success",
                duration: 3000,
                isClosable: true
            });

        } catch (error) {
            console.error('Error marking all as read:', error);
            toast({
                title: "Erro ao marcar notificações como lidas",
                status: "error",
                duration: 3000,
                isClosable: true
            });
        }
    };

    // Excluir notificação
    const deleteNotification = async (notificationId: string) => {
        try {
            const { error } = await supabase
                .from('notifications')
                .delete()
                .eq('id', notificationId);

            if (error) throw error;

            // Atualizar estado local
            const notification = notifications.find(n => n.id === notificationId);
            setNotifications(prev => prev.filter(n => n.id !== notificationId));
            
            if (notification && !notification.is_read) {
                setUnreadCount(prev => Math.max(0, prev - 1));
            }

        } catch (error) {
            console.error('Error deleting notification:', error);
            toast({
                title: "Erro ao excluir notificação",
                status: "error",
                duration: 3000,
                isClosable: true
            });
        }
    };

    // Helpers para criar notificações específicas
    const createLikeNotification = (targetUserId: string, userName: string, postId: string) => {
        return createNotification(
            targetUserId,
            'like',
            `${userName} curtiu seu post`,
            undefined,
            postId,
            'post'
        );
    };

    const createCommentNotification = (targetUserId: string, userName: string, postId: string, commentContent: string) => {
        return createNotification(
            targetUserId,
            'comment',
            `${userName} comentou em seu post`,
            commentContent.length > 50 ? commentContent.substring(0, 50) + '...' : commentContent,
            postId,
            'post'
        );
    };

    const createFollowNotification = (targetUserId: string, userName: string) => {
        return createNotification(
            targetUserId,
            'follow',
            `${userName} começou a te seguir`,
            undefined,
            targetUserId,
            'user'
        );
    };

    const createMessageNotification = (targetUserId: string, userName: string, messageContent: string) => {
        return createNotification(
            targetUserId,
            'message',
            `Nova mensagem de ${userName}`,
            messageContent.length > 50 ? messageContent.substring(0, 50) + '...' : messageContent,
            undefined,
            'message'
        );
    };

    return {
        notifications,
        loading,
        unreadCount,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        createNotification,
        createLikeNotification,
        createCommentNotification,
        createFollowNotification,
        createMessageNotification
    };
}