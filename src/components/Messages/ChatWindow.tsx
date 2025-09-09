import { useState, useEffect, useRef } from 'react';
import {
    Box,
    Flex,
    Text,
    Input,
    Button,
    Avatar,
    VStack,
    Spinner,
    Icon,
    Divider
} from '@chakra-ui/react';
import { RiSendPlane2Line, RiArrowLeftLine } from 'react-icons/ri';
import { useMessages } from '../../hooks/useMessages';
import { useAuth } from '../../hooks/useAuth';
import { MessageBubble } from './MessageBubble';

interface ChatWindowProps {
    conversationId: string | null;
    onBack?: () => void;
}

export const ChatWindow = ({ conversationId, onBack }: ChatWindowProps) => {
    const { user } = useAuth();
    const { 
        messages, 
        conversations, 
        sendMessage, 
        sendingMessage, 
        markAsRead,
        setCurrentConversation 
    } = useMessages();
    const [messageText, setMessageText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Definir conversa atual
    useEffect(() => {
        if (conversationId) {
            setCurrentConversation(conversationId);
        }
    }, [conversationId, setCurrentConversation]);

    // Auto-scroll para a última mensagem
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Marcar como lida quando abrir a conversa
    useEffect(() => {
        if (conversationId) {
            markAsRead(conversationId);
        }
    }, [conversationId, markAsRead]);

    const handleSendMessage = async () => {
        if (!messageText.trim() || sendingMessage) return;

        const success = await sendMessage(messageText);
        if (success) {
            setMessageText('');
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    if (!conversationId) {
        return (
            <Flex 
                align="center" 
                justify="center" 
                h="100%" 
                direction="column"
                bg="gray.800"
                borderRadius="lg"
            >
                <Text fontSize="xl" color="gray.400" mb={2}>
                    Selecione uma conversa
                </Text>
                <Text fontSize="sm" color="gray.500">
                    Escolha uma conversa da lista para começar a enviar mensagens
                </Text>
            </Flex>
        );
    }

    const currentConversation = conversations.find(c => c.id === conversationId);
    const otherParticipant = currentConversation?.participants.find(p => p.user_id !== user?.id);

    const shouldShowAvatar = (message: any, index: number) => {
        if (message.sender_id === user?.id) return false;
        
        const nextMessage = messages[index + 1];
        return !nextMessage || nextMessage.sender_id !== message.sender_id;
    };

    return (
        <Flex direction="column" h="100%" bg="gray.800" borderRadius="lg" overflow="hidden">
            {/* Header da conversa */}
            <Flex 
                align="center" 
                p={4} 
                borderBottom="1px" 
                borderColor="gray.700"
                bg="gray.750"
            >
                {onBack && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onBack}
                        mr={2}
                        display={{ base: "flex", md: "none" }}
                    >
                        <Icon as={RiArrowLeftLine} />
                    </Button>
                )}
                
                <Avatar
                    src={otherParticipant?.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(otherParticipant?.user.name || 'User')}&background=ed8936&color=fff`}
                    name={otherParticipant?.user.name}
                    size="sm"
                />
                
                <Box ml={3}>
                    <Text fontWeight="bold" fontSize="sm">
                        {otherParticipant?.user.name}
                    </Text>
                    <Text fontSize="xs" color="green.400">
                        Online
                    </Text>
                </Box>
            </Flex>

            {/* Área de mensagens */}
            <Box 
                flex="1" 
                overflowY="auto" 
                p={4}
                css={{
                    '&::-webkit-scrollbar': {
                        width: '4px',
                    },
                    '&::-webkit-scrollbar-track': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: '#4A5568',
                        borderRadius: '24px',
                    },
                }}
            >
                {messages.length === 0 ? (
                    <Flex align="center" justify="center" h="100%">
                        <VStack>
                            <Text color="gray.400">
                                Início da conversa
                            </Text>
                            <Text fontSize="sm" color="gray.500" textAlign="center">
                                Envie a primeira mensagem para {otherParticipant?.user.name}!
                            </Text>
                        </VStack>
                    </Flex>
                ) : (
                    <VStack spacing={0} align="stretch">
                        {messages.map((message, index) => (
                            <MessageBubble
                                key={message.id}
                                message={message}
                                showAvatar={shouldShowAvatar(message, index)}
                            />
                        ))}
                        <div ref={messagesEndRef} />
                    </VStack>
                )}
            </Box>

            <Divider borderColor="gray.700" />

            {/* Input de mensagem */}
            <Flex p={4} gap={2} align="flex-end">
                <Input
                    placeholder="Digite uma mensagem..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    bg="gray.700"
                    borderColor="gray.600"
                    focusBorderColor="orange.500"
                    resize="none"
                    maxLength={1000}
                />
                
                <Button
                    colorScheme="orange"
                    onClick={handleSendMessage}
                    isLoading={sendingMessage}
                    disabled={!messageText.trim() || sendingMessage}
                    minW="auto"
                    px={4}
                >
                    {sendingMessage ? <Spinner size="sm" /> : <Icon as={RiSendPlane2Line} />}
                </Button>
            </Flex>
        </Flex>
    );
};