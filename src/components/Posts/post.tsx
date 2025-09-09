import { useState, useEffect } from 'react'
import { 
    Flex, 
    Text, 
    Avatar, 
    Icon, 
    Divider, 
    Box, 
    Button, 
    Input, 
    useDisclosure, 
    useBreakpointValue,
    Spinner,
    useToast,
    Tooltip
} from '@chakra-ui/react'
import { 
    RiMoreLine, 
    RiHeartLine, 
    RiChat2Line, 
    RiShareLine, 
    RiHeartFill 
} from 'react-icons/ri'
import TimeAgo from 'timeago-react';

import { useAuth } from '../../hooks/useAuth'
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts'
import { useNotifications } from '../../hooks/useNotifications'
import { useConnections } from '../../hooks/useConnections'
import { supabase } from '../../services/supabase'
import { Container } from '../Container'
import { Commentary } from './commentary'
import { LikesModal } from '../LikesModal';

interface CommentaryProps {
    name: string,
    avatar: string;
    commentary: string;
    commentaryId: string;
    commentaryLikeCount: number;
    commentaryPublicationTime: string;
    commentaryLikeId: string | undefined;
}

interface PostProps {
    name: string;
    avatar: string;
    spec: string;
    content: string;
    publicationTime: string;
    likesCounter: number;
    likeId: string | undefined;
    postId: string;
    commentsCount: number;
    commentsList: CommentaryProps[];
    authorId?: string;
}

export const Post = ({
    name, 
    avatar,
    spec,
    content, 
    likesCounter, 
    commentsCount, 
    commentsList, 
    postId, 
    likeId, 
    publicationTime,
    authorId
}: PostProps) => {
    const { user } = useAuth();
    const { isOpen, onOpen, onClose } = useDisclosure();

    const [commentary, setCommentary] = useState('');
    const [isCommentSectionHidden, setIsCommentSectionHidden] = useState(true);
    const [isLiking, setIsLiking] = useState(false);
    const [isCommenting, setIsCommenting] = useState(false);
    const [localLikeCount, setLocalLikeCount] = useState(likesCounter);
    const [localLikeId, setLocalLikeId] = useState(likeId);
    const toast = useToast();
    const { createLikeNotification, createCommentNotification } = useNotifications();
    const { followUser, unfollowUser, isFollowing } = useConnections();
    const [isFollowingUser, setIsFollowingUser] = useState(false);

    // Verificar se está seguindo o autor
    useEffect(() => {
        if (authorId) {
            setIsFollowingUser(isFollowing(authorId));
        }
    }, [authorId, isFollowing]);

    // Keyboard shortcuts
    useKeyboardShortcuts({
        onLike: () => handleLikePost(postId, localLikeId),
        onComment: toggleCommentarySection,
        disabled: isLiking || isCommenting
    });

    async function handleLikePost(postId: string, likeId: string | undefined) {
        if (!user || isLiking) return;

        setIsLiking(true);
        
        // Optimistic update
        const wasLiked = !!likeId;
        setLocalLikeId(wasLiked ? undefined : 'temp-id');
        setLocalLikeCount(prev => wasLiked ? prev - 1 : prev + 1);

        try {
            if (likeId) {
                // Remove like
                const { error } = await supabase
                    .from('post_likes')
                    .delete()
                    .eq('id', likeId);
                
                if (error) throw error;
                
                toast({
                    title: "Curtida removida",
                    status: "info",
                    duration: 2000,
                    isClosable: true
                });
            } else {
                // Add like
                const { data, error } = await supabase
                    .from('post_likes')
                    .insert([
                        {
                            post_id: postId,
                            user_id: user.id
                        }
                    ])
                    .select('id')
                    .single();
                
                if (error) throw error;
                
                setLocalLikeId(data.id);
                
                // Criar notificação para o autor do post
                if (authorId && authorId !== user.id) {
                    await createLikeNotification(authorId, user.name || 'Alguém', postId);
                }
                
                toast({
                    title: "Post curtido!",
                    status: "success",
                    duration: 2000,
                    isClosable: true
                });
            }
        } catch (error) {
            console.error('Error liking post:', error);
            
            // Revert optimistic update
            setLocalLikeId(likeId);
            setLocalLikeCount(likesCounter);
            
            toast({
                title: "Erro ao curtir post",
                description: "Tente novamente em alguns instantes",
                status: "error",
                duration: 4000,
                isClosable: true
            });
        } finally {
            setIsLiking(false);
        }
    }

    async function handleAddCommentary(postId: string, commentary: string) {
        if (!user || !commentary.trim() || isCommenting) return;

        setIsCommenting(true);

        try {
            const { error } = await supabase
                .from('comments')
                .insert([
                    {
                        post_id: postId,
                        user_id: user.id,
                        content: commentary
                    }
                ]);

            if (error) throw error;

            setCommentary('');
            toggleCommentarySection();
            
            // Criar notificação para o autor do post
            if (authorId && authorId !== user.id) {
                await createCommentNotification(authorId, user.name || 'Alguém', postId, commentary);
            }
            
            toast({
                title: "Comentário adicionado!",
                status: "success",
                duration: 2000,
                isClosable: true
            });
        } catch (error) {
            console.error('Error adding comment:', error);
            toast({
                title: "Erro ao adicionar comentário",
                description: "Tente novamente em alguns instantes",
                status: "error",
                duration: 4000,
                isClosable: true
            });
        } finally {
            setIsCommenting(false);
        }
    }

    function toggleCommentarySection() {
        setIsCommentSectionHidden(!isCommentSectionHidden);
    }

    const isWideSize = useBreakpointValue({
        base: false,
        md: true,
        lg: true, 
    })

    return (
        <Container>
           <Flex mb='6'>
                <Avatar
                  size={ isWideSize ? 'lg' : 'md'}
                  name={name}
                  src={avatar}
                  border='1px solid #ed8936'
                />
                <Flex
                    flexDir='column'
                    justify='center'
                    ml={['2','3']}
                >
                    <Flex
                        flexDir='row'
                        align='center'
                    >
                        <Text fontSize={['xs','sm']}>{name}</Text>
                        <Box alignSelf='center' w='4px' h='4px' bg='gray.400' mx='2' borderRadius='full' ></Box>
                        <Text as='span' fontSize={['xx-small','xs']} color='gray.400' ><TimeAgo datetime={new Date(publicationTime)} locale='pt_BR' /></Text> 
                    </Flex>
                    { spec ? (
                      <Text fontSize={['xx-small','xs']} color='orange.300'>{spec}</Text>
                    ) : (
                      <Text fontSize={['xx-small','xs']} color='orange.300'>Visitante</Text>
                    )}
                </Flex>
                
                {/* Botões de ação */}
                <Flex ml="auto" gap={2}>
                    {authorId && authorId !== user?.id && (
                        <Button
                            size="xs"
                            colorScheme={isFollowingUser ? "gray" : "orange"}
                            variant={isFollowingUser ? "outline" : "solid"}
                            onClick={async () => {
                                if (isFollowingUser) {
                                    await unfollowUser(authorId);
                                } else {
                                    await followUser(authorId);
                                }
                                setIsFollowingUser(!isFollowingUser);
                            }}
                        >
                            {isFollowingUser ? 'Seguindo' : 'Seguir'}
                        </Button>
                    )}
                    <Icon as={RiMoreLine} cursor="pointer" />
                </Flex>
           </Flex>
           
            <Box mx={['0','5']}  my='4'>
                <Text fontSize='sm'> {content} </Text>
            </Box>

            <Flex
                mx='5'
            >
                <Flex>
                    <Flex align='center' mr='5'>
                        <Tooltip label={localLikeId ? "Remover curtida (L)" : "Curtir post (L)"} hasArrow>
                            <Box
                                as='button'
                                onClick={() => handleLikePost(postId, localLikeId)}
                                disabled={isLiking}
                                _hover={{ transform: 'scale(1.1)' }}
                                _active={{ transform: 'scale(0.95)' }}
                                transition='all 0.2s'
                                aria-label={localLikeId ? "Remover curtida" : "Curtir post"}
                            >
                                {isLiking ? (
                                    <Spinner size='sm' color='orange.500' />
                                ) : localLikeId === undefined ? (
                                    <Icon as={RiHeartLine} fontSize={['18','20']} mr='1' cursor='pointer' />
                                ) : (
                                    <Icon 
                                        as={RiHeartFill} 
                                        fontSize={['18','20']} 
                                        mr='1' 
                                        cursor='pointer' 
                                        color='orange' 
                                        animation='heartBeat 0.6s ease-in-out'
                                    />
                                )}
                            </Box>
                        </Tooltip>
                        <Text onClick={onOpen} cursor='pointer' _hover={{ color: 'orange.300' }} transition='color 0.2s'>
                            {localLikeCount}
                        </Text>
                        <LikesModal postId={postId} isModalOpen={isOpen} onModalClose={onClose} />
                    </Flex>
                    <Flex align='center'>
                        <Tooltip label="Comentar (C)" hasArrow>
                            <Box
                                as='button'
                                onClick={toggleCommentarySection}
                                _hover={{ transform: 'scale(1.1)' }}
                                _active={{ transform: 'scale(0.95)' }}
                                transition='all 0.2s'
                                aria-label='Comentar'
                            >
                                <Icon as={RiChat2Line} fontSize={['18','20']} mr='1' cursor='pointer' />
                            </Box>
                        </Tooltip>
                        <Text>{commentsCount}</Text>
                    </Flex>
                </Flex>

                <Icon as={RiShareLine} ml='auto' fontSize={['18','20']}/>
            </Flex>

            {
                commentsList.map(commentary => {
                    return (
                        <Box key={commentary.commentaryId} >
                            <Divider mt='4' borderColor='gray.700' />
                            <Commentary
                              avatar={commentary.avatar}
                              name={commentary.name}
                              commentary={commentary.commentary}
                              commentaryId={commentary.commentaryId}
                              commentaryLikeCount={commentary.commentaryLikeCount} 
                              postIdRef={postId}
                              commentaryLikeId={commentary.commentaryLikeId}
                              commentaryPublicationTime={commentary.commentaryPublicationTime}
                            />
                        </Box>
                    )
                })
            }
            <Box display={isCommentSectionHidden ? 'none' : 'block'}>
                <Divider mt='4' borderColor='gray.700'  />
                <Flex mt='5' align='center' >
                    <Avatar 
                        size='md'
                        name={user?.name}
                        src={user?.avatar}
                        border='1px solid #ed8936'
                    />
                    <Input 
                        placeholder="digite seu comentário" 
                        mx='4'
                        value={commentary}
                        onChange={(ev) => setCommentary(ev.target.value)}
                        fontSize='sm'
                        focusBorderColor='orange.500'
                        borderColor='gray.700'
                        bg='gray.900'
                        _hover={{
                            bg: 'gray.900'
                        }}
                    />
                    <Button
                        colorScheme='orange'
                        onClick={() => handleAddCommentary(postId, commentary)}
                        isLoading={isCommenting}
                        loadingText='Enviando'
                        disabled={!commentary.trim() || isCommenting}
                        _hover={{
                            transform: 'translateY(-1px)',
                            boxShadow: 'lg'
                        }}
                        transition='all 0.2s'
                    >
                        <Text
                            px='2'
                            fontSize='sm'
                        >
                            Enviar
                        </Text>
                    </Button>
                </Flex>
            </Box>

       </Container> 
    )
}