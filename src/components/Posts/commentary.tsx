import { 
    Flex, 
    Text, 
    Avatar, 
    Icon, 
    Stack, 
    Box, 
    useDisclosure, 
    useBreakpointValue,
    Spinner,
    useToast,
    Tooltip,
    Button,
    Input
} from '@chakra-ui/react'
import { RiHeartFill, RiHeartLine, RiReplyLine, RiSendPlane2Line } from 'react-icons/ri'
import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts'
import { supabase } from '../../services/supabase'
import { LikesModal } from '../LikesModal';

import TimeAgo from 'timeago-react';
import * as timeago from 'timeago.js';

import pt_BR from 'timeago.js/lib/lang/pt_BR';

timeago.register('pt_BR', pt_BR);

interface CommentaryProps {
    name: string,
    avatar: string;
    commentary: string;
    commentaryId: string;
    commentaryLikeCount: number;
    postIdRef: string;
    commentaryLikeId: string | undefined;
    commentaryPublicationTime: string;
}

export const Commentary = ({ 
    name, 
    avatar, 
    commentary, 
    postIdRef, 
    commentaryId, 
    commentaryLikeCount, 
    commentaryLikeId, 
    commentaryPublicationTime
}: CommentaryProps) => {
    const { user } = useAuth();
    const { isOpen, onOpen, onClose } = useDisclosure();
    const [isLiking, setIsLiking] = useState(false);
    const [localLikeCount, setLocalLikeCount] = useState(commentaryLikeCount);
    const [localLikeId, setLocalLikeId] = useState(commentaryLikeId);
    const [showReplyInput, setShowReplyInput] = useState(false);
    const [replyText, setReplyText] = useState('');
    const [isReplying, setIsReplying] = useState(false);
    const toast = useToast();

    // Keyboard shortcuts
    useKeyboardShortcuts({
        onLike: () => handleLikeCommentary(commentaryId, localLikeId),
        onReply: () => setShowReplyInput(!showReplyInput),
        disabled: isLiking || isReplying
    });

    async function handleReplyToComment() {
        if (!user || !replyText.trim() || isReplying) return;

        setIsReplying(true);

        try {
            const { error } = await supabase
                .from('comments')
                .insert([
                    {
                        post_id: postIdRef,
                        user_id: user.id,
                        content: `@${name} ${replyText}`
                    }
                ]);

            if (error) throw error;

            setReplyText('');
            setShowReplyInput(false);
            
            toast({
                title: "Resposta adicionada!",
                status: "success",
                duration: 2000,
                isClosable: true
            });
        } catch (error) {
            console.error('Error replying to comment:', error);
            toast({
                title: "Erro ao responder comentário",
                description: "Tente novamente em alguns instantes",
                status: "error",
                duration: 4000,
                isClosable: true
            });
        } finally {
            setIsReplying(false);
        }
    }

    async function handleLikeCommentary(commentaryId: string, commentaryLikeId: string | undefined) {
        if (!user || isLiking) return;

        setIsLiking(true);
        
        // Optimistic update
        const wasLiked = !!commentaryLikeId;
        setLocalLikeId(wasLiked ? undefined : 'temp-id');
        setLocalLikeCount(prev => wasLiked ? prev - 1 : prev + 1);

        try {
            if (commentaryLikeId) {
                // Remove like
                const { error } = await supabase
                    .from('comment_likes')
                    .delete()
                    .eq('id', commentaryLikeId);
                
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
                    .from('comment_likes')
                    .insert([
                        {
                            comment_id: commentaryId,
                            user_id: user.id
                        }
                    ])
                    .select('id')
                    .single();
                
                if (error) throw error;
                
                setLocalLikeId(data.id);
                
                toast({
                    title: "Comentário curtido!",
                    status: "success",
                    duration: 2000,
                    isClosable: true
                });
            }
        } catch (error) {
            console.error('Error liking comment:', error);
            
            // Revert optimistic update
            setLocalLikeId(commentaryLikeId);
            setLocalLikeCount(commentaryLikeCount);
            
            toast({
                title: "Erro ao curtir comentário",
                description: "Tente novamente em alguns instantes",
                status: "error",
                duration: 4000,
                isClosable: true
            });
        } finally {
            setIsLiking(false);
        }
    }

    const isWideSize = useBreakpointValue({
        base: false,
        md: true,
        lg: true, 
    })

    return (
        <Stack>
                <Flex
                    mx={['1','5']}
                    mt='5'
                    fontSize='sm'
                >
                    <Avatar
                        size={ isWideSize ? 'md' : 'sm'}
                        name={name}
                        src={avatar}
                        border='1px solid #ed8936'
                    />
                    <Flex
                        flexDir='column'
                        ml='3'
                        justify='center'
                    >
                        <Flex flexDir='row' align='center' >
                            <Text as='span' fontSize={['xs','sm']} >{name}</Text>
                            <Box alignSelf='center' w='4px' h='4px' bg='gray.400' mx='2' borderRadius='full' ></Box>
                            <Text as='span' fontSize={['xx-small','xs']} color='gray.400' > <TimeAgo datetime={new Date(commentaryPublicationTime)} locale='pt_BR'  /></Text> 
                        </Flex>
                        <Text color='gray.300' fontSize={['xs','sm']} >{commentary}</Text>
                    
                        <Flex
                            mt='3'
                        >
                            <Flex
                                align='center'
                                mr='5'
                            >
                                <Tooltip label={localLikeId ? "Remover curtida (L)" : "Curtir comentário (L)"} hasArrow>
                                    <Box
                                        as='button'
                                        onClick={() => handleLikeCommentary(commentaryId, localLikeId)}
                                        disabled={isLiking}
                                        _hover={{ transform: 'scale(1.1)' }}
                                        _active={{ transform: 'scale(0.95)' }}
                                        transition='all 0.2s'
                                        aria-label={localLikeId ? "Remover curtida" : "Curtir comentário"}
                                    >
                                        {isLiking ? (
                                            <Spinner size='xs' color='orange.500' />
                                        ) : localLikeId === undefined ? (
                                            <Icon as={RiHeartLine} fontSize='20' mr='1' cursor='pointer' />
                                        ) : (
                                            <Icon 
                                                as={RiHeartFill} 
                                                fontSize='20' 
                                                mr='1' 
                                                cursor='pointer' 
                                                color='orange'
                                                animation='heartBeat 0.6s ease-in-out'
                                            />
                                        )}
                                    </Box>
                                </Tooltip>
                                <Text 
                                    onClick={onOpen} 
                                    cursor='pointer' 
                                    fontSize={['xs','sm']} 
                                    _hover={{ color: 'orange.300' }} 
                                    transition='color 0.2s'
                                >
                                    {localLikeCount}
                                </Text>
                                <LikesModal commentId={commentaryId} isModalOpen={isOpen} onModalClose={onClose} />
                            </Flex>
                            <Tooltip label="Responder (R)" hasArrow>
                                <Flex
                                    align='center'
                                    as='button'
                                    onClick={() => setShowReplyInput(!showReplyInput)}
                                    _hover={{ transform: 'scale(1.05)', color: 'orange.300' }}
                                    _active={{ transform: 'scale(0.95)' }}
                                    transition='all 0.2s'
                                    cursor='pointer'
                                    aria-label='Responder comentário'
                                >
                                    <Icon as={RiReplyLine} fontSize='20' mr='1' />
                                    <Text fontSize={['xs', 'sm']} >responder</Text>
                                </Flex>
                            </Tooltip>
                        </Flex>

                    {/* Reply input */}
                    {showReplyInput && (
                        <Flex mt='3' align='center'>
                            <Avatar 
                                size='sm'
                                name={user?.name}
                                src={user?.avatar}
                                border='1px solid #ed8936'
                            />
                            <Input 
                                placeholder="Responder..." 
                                mx='2'
                                size='sm'
                                value={replyText}
                                onChange={(ev) => setReplyText(ev.target.value)}
                                fontSize='xs'
                                focusBorderColor='orange.500'
                                borderColor='gray.700'
                                bg='gray.900'
                                _hover={{
                                    bg: 'gray.900'
                                }}
                            />
                            <Tooltip label="Enviar resposta" hasArrow>
                                <Button
                                    size='sm'
                                    colorScheme='orange'
                                    variant='ghost'
                                    onClick={handleReplyToComment}
                                    isLoading={isReplying}
                                    disabled={!replyText.trim() || isReplying}
                                    _hover={{
                                        transform: 'translateY(-1px)',
                                        bg: 'orange.100'
                                    }}
                                    transition='all 0.2s'
                                >
                                    <Icon as={RiSendPlane2Line} fontSize='14' />
                                </Button>
                            </Tooltip>
                        </Flex>
                    )}

                    </Flex>
                </Flex>

            </Stack>
    ) 
}