import {
    Box,
    VStack,
    Text,
    Avatar,
    Flex,
    Badge,
    Spinner,
    Input,
    Icon
} from '@chakra-ui/react';
import { useState } from 'react';
import { RiSearchLine } from 'react-icons/ri';
import { useMessages } from '../../hooks/useMessages';
import { useAuth } from '../../hooks/useAuth';
import TimeAgo from 'timeago-react';

interface ConversationListProps {
    onConversationSelect: (conversationId: string) => void;
}

export const ConversationList = ({ onConversationSelect }: ConversationListProps) => {
    const { user } = useAuth();
    const { conversations, loading, currentConversation } = useMessages();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredConversations = conversations.filter(conv => {
        if (!searchTerm.trim()) return true;
        
        const otherParticipant = conv.participants.find(p => p.user_id !== user?.id);
        return otherParticipant?.user.name.toLowerCase().includes(searchTerm.toLowerCase());
    });

    const getOtherParticipant = (conversation: any) => {
        return conversation.participants.find((p: any) => p.user_id !== user?.id);
    };

    if (loading) {
        return (
            <Flex justify="center" py={8}>
                <Spinner color="orange.500" />
            </Flex>
        );
    }

    return (
        <Box h="100%">
            <Box p={4} borderBottom="1px" borderColor="gray.700">
                <Text fontSize="lg" fontWeight="bold" mb={3}>
                    Mensagens
                </Text>
                <Box position="relative">
                    <Input
                        placeholder="Buscar conversas..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        pl={10}
                        size="sm"
                        bg="gray.800"
                        borderColor="gray.600"
                        focusBorderColor="orange.500"
                    />
                    <Icon
                        as={RiSearchLine}
                        position="absolute"
                        left={3}
                        top="50%"
                        transform="translateY(-50%)"
                        color="gray.400"
                        boxSize={4}
                    />
                </Box>
            </Box>

            <VStack spacing={0} align="stretch" overflowY="auto" flex="1">
                {filteredConversations.length === 0 ? (
                    <Box textAlign="center" py={8} px={4}>
                        <Text color="gray.400" mb={2}>
                            {conversations.length === 0 ? 'Nenhuma conversa ainda' : 'Nenhuma conversa encontrada'}
                        </Text>
                        <Text fontSize="sm" color="gray.500">
                            {conversations.length === 0 
                                ? 'Inicie uma conversa em Conexões!'
                                : 'Tente buscar por outro nome'
                            }
                        </Text>
                    </Box>
                ) : (
                    filteredConversations.map((conversation) => {
                        const otherParticipant = getOtherParticipant(conversation);
                        const isActive = currentConversation === conversation.id;
                        
                        return (
                            <Box
                                key={conversation.id}
                                p={4}
                                cursor="pointer"
                                bg={isActive ? "orange.900" : "transparent"}
                                borderLeft={isActive ? "3px solid" : "3px solid transparent"}
                                borderLeftColor={isActive ? "orange.500" : "transparent"}
                                _hover={{ bg: isActive ? "orange.900" : "gray.800" }}
                                onClick={() => onConversationSelect(conversation.id)}
                                transition="all 0.2s"
                            >
                                <Flex align="center">
                                    <Box position="relative">
                                        <Avatar
                                            src={otherParticipant?.user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(otherParticipant?.user.name || 'User')}&background=ed8936&color=fff`}
                                            name={otherParticipant?.user.name}
                                            size="md"
                                        />
                                        {conversation.unread_count > 0 && (
                                            <Badge
                                                position="absolute"
                                                top="-1"
                                                right="-1"
                                                colorScheme="red"
                                                borderRadius="full"
                                                fontSize="xs"
                                                minW="20px"
                                                h="20px"
                                                display="flex"
                                                alignItems="center"
                                                justifyContent="center"
                                            >
                                                {conversation.unread_count > 9 ? '9+' : conversation.unread_count}
                                            </Badge>
                                        )}
                                    </Box>

                                    <Box ml={3} flex="1" minW="0">
                                        <Flex justify="space-between" align="center">
                                            <Text 
                                                fontWeight={conversation.unread_count > 0 ? "bold" : "normal"}
                                                fontSize="sm" 
                                                noOfLines={1}
                                            >
                                                {otherParticipant?.user.name}
                                            </Text>
                                            {conversation.last_message && (
                                                <Text fontSize="xs" color="gray.400">
                                                    <TimeAgo 
                                                        datetime={new Date(conversation.last_message.created_at)} 
                                                        locale="pt_BR" 
                                                    />
                                                </Text>
                                            )}
                                        </Flex>

                                        {conversation.last_message && (
                                            <Text 
                                                fontSize="xs" 
                                                color={conversation.unread_count > 0 ? "white" : "gray.400"}
                                                noOfLines={1}
                                                mt={1}
                                            >
                                                {conversation.last_message.sender_id === user?.id ? 'Você: ' : ''}
                                                {conversation.last_message.content}
                                            </Text>
                                        )}
                                    </Box>
                                </Flex>
                            </Box>
                        );
                    })
                )}
            </VStack>
        </Box>
    );
};