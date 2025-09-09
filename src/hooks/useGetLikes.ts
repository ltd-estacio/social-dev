import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

type likesProps = {
    likeId: string;
    name: string;
    avatar: string;
    authorId: string;
    spec: string;
}[];

export function useGetLikes(postId?: string, commentId?: string) {
    const [likes, setLikes] = useState<likesProps>([]);

    useEffect(() => {
        if (!postId && !commentId) return;

        const fetchLikes = async () => {
            try {
                let query;

                if (postId) {
                    query = supabase
                        .from('post_likes')
                        .select(`
                            id,
                            user_id,
                            users (
                                name,
                                avatar,
                                occupation,
                                company
                            )
                        `)
                        .eq('post_id', postId);
                } else if (commentId) {
                    query = supabase
                        .from('comment_likes')
                        .select(`
                            id,
                            user_id,
                            users (
                                name,
                                avatar,
                                occupation,
                                company
                            )
                        `)
                        .eq('comment_id', commentId);
                }

                if (!query) return;

                const { data, error } = await query;

                if (error) throw error;

                const parsedLikes = data.map(like => {
                    const author = like.users as any;
                    return {
                        likeId: like.id,
                        authorId: like.user_id,
                        name: author.name,
                        avatar: author.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(author.name)}&background=ed8936&color=fff`,
                        spec: author.occupation && author.company
                            ? `${author.occupation} na ${author.company}`
                            : 'Visitante'
                    }
                });

                setLikes(parsedLikes);
            } catch (error) {
                console.error('Error fetching likes:', error);
            }
        }

        fetchLikes();

        const tableName = postId ? 'post_likes' : 'comment_likes';
        const subscription = supabase
            .channel(`${tableName}-changes`)
            .on('postgres_changes',
                { event: '*', schema: 'public', table: tableName },
                () => fetchLikes()
            )
            .subscribe();

        return () => {
            subscription.unsubscribe();
        };
    }, [postId, commentId]);

    return { likes };
}