import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import { useAuth } from "./useAuth";

type CommentaryProps = {
    commentaryLikeId: string | undefined;
    commentaryLikeCount: number;
    commentaryId: string;
    name: string;
    avatar: string;
    commentary: string;
    commentaryPublicationTime: string;
}

type PostProps = {
    postId: string;
    author: {
        id: string;
        name: string;
        avatar: string;
        spec: string;
    };
    content: string;
    publicationTime: string;
    likeCount: number;
    likeId: string | undefined;
    commentsCount: number;
    comments: CommentaryProps[];
}

export function useFeed() {
    const { user } = useAuth();
    const [posts, setPosts] = useState<PostProps[]>([]);

    useEffect(() => {
        if (!user) return;

        const fetchPosts = async () => {
            try {
                // Buscar posts com dados do autor
                const { data: postsData, error: postsError } = await supabase
                    .from('posts')
                    .select(`
                        id,
                        content,
                        created_at,
                        users (
                            id,
                            name,
                            avatar,
                            occupation,
                            company
                        )
                    `)
                    .order('created_at', { ascending: false });

                if (postsError) throw postsError;

                const parsedPosts = await Promise.all(
                    postsData.map(async (post) => {
                        // Buscar likes do post
                        const { data: likesData } = await supabase
                            .from('post_likes')
                            .select('id, user_id, users(name, avatar, occupation, company)')
                            .eq('post_id', post.id);

                        // Buscar comentários do post
                        const { data: commentsData } = await supabase
                            .from('comments')
                            .select(`
                                id,
                                content,
                                created_at,
                                users (
                                    id,
                                    name,
                                    avatar,
                                    occupation,
                                    company
                                )
                            `)
                            .eq('post_id', post.id)
                            .order('created_at', { ascending: true });

                        const comments = await Promise.all(
                            (commentsData || []).map(async (comment) => {
                                // Buscar likes do comentário
                                const { data: commentLikesData } = await supabase
                                    .from('comment_likes')
                                    .select('id, user_id')
                                    .eq('comment_id', comment.id);

                                const userLike = commentLikesData?.find(like => like.user_id === user?.id);
                                const author = comment.users as any;

                                return {
                                    commentaryId: comment.id,
                                    name: author.name,
                                    avatar: author.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(author.name)}&background=ed8936&color=fff`,
                                    commentary: comment.content,
                                    commentaryPublicationTime: comment.created_at,
                                    commentaryLikeCount: commentLikesData?.length || 0,
                                    commentaryLikeId: userLike?.id
                                };
                            })
                        );

                        const userLike = likesData?.find(like => like.user_id === user?.id);
                        const author = post.users as any;
                        const spec = author.occupation && author.company
                            ? `${author.occupation} na ${author.company}`
                            : 'Visitante';

                        return {
                            postId: post.id,
                            content: post.content,
                            publicationTime: post.created_at,
                            author: {
                                id: author.id,
                                name: author.name,
                                avatar: author.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(author.name)}&background=ed8936&color=fff`,
                                spec: spec
                            },
                            likeCount: likesData?.length || 0,
                            likeId: userLike?.id,
                            commentsCount: comments.length,
                            comments: comments
                        };
                    })
                );

                setPosts(parsedPosts);
            } catch (error) {
                console.error('Error fetching posts:', error);
            }
        }

        fetchPosts();

        // Subscribe to realtime changes
        const subscription = supabase
            .channel('posts-changes')
            .on('postgres_changes',
                { event: '*', schema: 'public', table: 'posts' },
                () => fetchPosts()
            )
            .on('postgres_changes',
                { event: '*', schema: 'public', table: 'post_likes' },
                () => fetchPosts()
            )
            .on('postgres_changes',
                { event: '*', schema: 'public', table: 'comments' },
                () => fetchPosts()
            )
            .on('postgres_changes',
                { event: '*', schema: 'public', table: 'comment_likes' },
                () => fetchPosts()
            )
            .subscribe();

        return () => {
            subscription.unsubscribe();
        };
    }, [user]);

    return { posts };
}