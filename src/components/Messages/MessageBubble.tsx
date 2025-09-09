import {
    Box,
    Text,
    Avatar,
    Flex
} from '@chakra-ui/react';
import TimeAgo from 'timeago-react';
import { Message } from '../../hooks/useMessages';
import { useAuth } from '../../hooks/useAuth';

interface MessageBubbleProps {
    message: Message;
    showAvatar?: boolean;
}

export const MessageBubble = ({ message, showAvatar = true }: MessageBubbleProps) => {
    const { user } = useAuth();
    const isOwnMessage = message.sender_id === user?.id;

    return (
        <Flex
            justify={isOwnMessage ? "flex-end" : "flex-start"}
            mb={4}
            align="flex-start"
        >
            {/* Avatar do remetente (apenas para mensagens de outros) */}
            {!isOwnMessage && showAvatar && (
                <Avatar
                    src={message.sender.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(message.sender.name)}&background=ed8936&color=fff`}
                    name={message.sender.name}
                    size="sm"
                    mr={2}
                    mt={1}
                />
            )}

            {/* Espaçamento quando não há avatar */}
            {!isOwnMessage && !showAvatar && (
                <Box w="40px" />
            )}

            <Box maxW="70%">
                {/* Bolha da mensagem */}
                <Box
                    bg={isOwnMessage ? "orange.500" : "gray.700"}
                    color={isOwnMessage ? "white" : "gray.100"}
                    px={4}
                    py={2}
                    borderRadius="lg"
                    borderTopLeftRadius={!isOwnMessage && showAvatar ? "sm" : "lg"}
                    borderTopRightRadius={isOwnMessage ? "sm" : "lg"}
                    position="relative"
                    _before={showAvatar ? {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        [isOwnMessage ? "right" : "left"]: "-6px",
                        width: 0,
                        height: 0,
                        border: "6px solid transparent",
                        [isOwnMessage ? "borderRightColor" : "borderLeftColor"]: isOwnMessage ? "orange.500" : "gray.700",
                        [isOwnMessage ? "borderLeft" : "borderRight"]: "none",
                        [isOwnMessage ? "borderTop" : "borderTop"]: "none"
                    } : {}}
                >
                    {/* Nome do remetente (apenas para mensagens de outros em grupos) */}
                    {!isOwnMessage && showAvatar && (
                        <Text fontSize="xs" color="orange.300" mb={1} fontWeight="bold">
                            {message.sender.name}
                        </Text>
                    )}

                    <Text fontSize="sm" lineHeight="1.4">
                        {message.content}
                    </Text>
                </Box>

                {/* Timestamp */}
                <Text
                    fontSize="xs"
                    color="gray.500"
                    mt={1}
                    textAlign={isOwnMessage ? "right" : "left"}
                >
                    <TimeAgo datetime={new Date(message.created_at)} locale="pt_BR" />
                    {message.is_read && isOwnMessage && (
                        <Text as="span" ml={2} color="blue.400">
                            ✓✓
                        </Text>
                    )}
                </Text>
            </Box>
        </Flex>
    );
};