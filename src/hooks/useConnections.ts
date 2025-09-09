import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import { useAuth } from "./useAuth";
import { useToast } from "@chakra-ui/react";

export type ConnectionStatus = 'pending' | 'accepted' | 'blocked';

export type Connection = {
    id: string;
    follower_id: string;
    following_id: string;
    status: ConnectionStatus;
    created_at: string;
    follower: {
        id: string;
        name: string;
        avatar: string;
        occupation?: string;
        company?: string;
    };
    following: {
        id: string;
        name: string;
        avatar: string;
        occupation?: string;
        company?: string;
    };
};

export function useConnections() {
    const { user } = useAuth();
    const toast = useToast();
    const [connections, setConnections] = useState<Connection[]>([]);
    const [followers, setFollowers] = useState<Connection[]>([]);
    const [following, setFollowing] = useState<Connection[]>([]);
    const [loading, setLoading] = useState(false);

    // Buscar conexões do usuário
    useEffect(() => {
        if (!user) return;

        const fetchConnections = async () => {
            setLoading(true);
            try {
                // Buscar quem o usuário segue
                const { data: followingData, error: followingError } = await supabase
                    .from('connections')
                    .select(`
                        *,
                        following:users!following_id(id, name, avatar, occupation, company)
                    `)
                    .eq('follower_id', user.id)
                    .eq('status', 'accepted');

                if (followingError) throw followingError;

                // Buscar seguidores
                const { data: followersData, error: followersError } = await supabase
                    .from('connections')
                    .select(`
                        *,
                        follower:users!follower_id(id, name, avatar, occupation, company)
                    `)
                    .eq('following_id', user.id)
                    .eq('status', 'accepted');

                if (followersError) throw followersError;

                setFollowing(followingData || []);
                setFollowers(followersData || []);
                
                // Combinar todas as conexões
                const allConnections = [...(followingData || []), ...(followersData || [])];
                setConnections(allConnections);

            } catch (error) {
                console.error('Error fetching connections:', error);
                toast({
                    title: "Erro ao carregar conexões",
                    status: "error",
                    duration: 3000,
                    isClosable: true
                });
            } finally {
                setLoading(false);
            }
        };

        fetchConnections();

        // Subscribe to realtime changes
        const subscription = supabase
            .channel('connections-changes')
            .on('postgres_changes',
                { event: '*', schema: 'public', table: 'connections' },
                () => fetchConnections()
            )
            .subscribe();

        return () => {
            subscription.unsubscribe();
        };
    }, [user, toast]);

    // Seguir usuário
    const followUser = async (userId: string) => {
        if (!user) return false;

        try {
            const { error } = await supabase
                .from('connections')
                .insert({
                    follower_id: user.id,
                    following_id: userId,
                    status: 'accepted'
                });

            if (error) throw error;

            toast({
                title: "Usuário seguido com sucesso!",
                status: "success",
                duration: 3000,
                isClosable: true
            });

            return true;
        } catch (error) {
            console.error('Error following user:', error);
            toast({
                title: "Erro ao seguir usuário",
                status: "error",
                duration: 3000,
                isClosable: true
            });
            return false;
        }
    };

    // Parar de seguir usuário
    const unfollowUser = async (userId: string) => {
        if (!user) return false;

        try {
            const { error } = await supabase
                .from('connections')
                .delete()
                .eq('follower_id', user.id)
                .eq('following_id', userId);

            if (error) throw error;

            toast({
                title: "Parou de seguir o usuário",
                status: "info",
                duration: 3000,
                isClosable: true
            });

            return true;
        } catch (error) {
            console.error('Error unfollowing user:', error);
            toast({
                title: "Erro ao parar de seguir",
                status: "error",
                duration: 3000,
                isClosable: true
            });
            return false;
        }
    };

    // Verificar se está seguindo um usuário
    const isFollowing = (userId: string): boolean => {
        return following.some(conn => conn.following_id === userId);
    };

    // Buscar usuários sugeridos
    const searchUsers = async (query: string) => {
        if (!user || !query.trim()) return [];

        try {
            const { data, error } = await supabase
                .from('users')
                .select('id, name, avatar, occupation, company')
                .ilike('name', `%${query}%`)
                .neq('id', user.id)
                .limit(10);

            if (error) throw error;

            return data || [];
        } catch (error) {
            console.error('Error searching users:', error);
            return [];
        }
    };

    return {
        connections,
        followers,
        following,
        loading,
        followUser,
        unfollowUser,
        isFollowing,
        searchUsers,
        followersCount: followers.length,
        followingCount: following.length
    };
}