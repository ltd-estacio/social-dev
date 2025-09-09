import {
    Box,
    Flex,
    Text,
    Icon,
    IconButton,
    useToast
} from '@chakra-ui/react';
import {
    RiHeartFill,
    RiChat2Line,
    RiUserAddLine,
    RiMessage3Line,
    RiAtLine,
    RiCloseLine,
    RiCheckLine
} from 'react-icons/ri';
import TimeAgo from 'timeago-react';
import { Notification, NotificationType } from '../../hooks/useNotifications';
import { useNotifications } from '../../hooks/useNotifications';

interface NotificationItemProps {
    notification: Notification;
    onClick?: () => void;
}

export const NotificationItem = ({ notification, onClick }: NotificationItemProps) => {
    const { markAsRead, deleteNotification } = useNotifications();
    const toast = useToast();

    const getNotificationIcon = (type: NotificationType) => {
        switch (type) {
            case 'like':
                return RiHeartFill;
            case 'comment':
                return RiChat2Line;
            case 'follow':
                return RiUserAddLine;
            case 'message':
                return RiMessage3Line;
            case 'mention':
                return RiAtLine;
            default:
                return RiChat2Line;
        }
    };

    const getNotificationColor = (type: NotificationType) => {
        switch (type) {
            case 'like':
                return 'red.400';
            case 'comment':
                return 'blue.400';
            case 'follow':
                return 'green.400';
            case 'message':
                return 'purple.400';
            case 'mention':
                return 'orange.400';
            default:
                return 'gray.400';
        }
    };

    const handleMarkAsRead = async (e: React.MouseEvent) => {
        e.stopPropagation();
        await markAsRead(notification.id);
        toast({
            title: "Notificação marcada como lida",
            status: "success",
            duration: 2000,
            isClosable: true
        });
    };

    const handleDelete = async (e: React.MouseEvent) => {
        e.stopPropagation();
        await deleteNotification(notification.id);
        toast({
            title: "Notificação removida",
            status: "info",
            duration: 2000,
            isClosable: true
        });
    };

    const handleClick = async () => {
        if (!notification.is_read) {
            await markAsRead(notification.id);
        }
        if (onClick) {
            onClick();
        }
    };

    return (
        <Box
            p={4}
            borderRadius="lg"
            borderWidth="1px"
            borderColor={notification.is_read ? "gray.700" : "orange.500"}
            bg={notification.is_read ? "gray.800" : "orange.900"}
            cursor="pointer"
            onClick={handleClick}
            _hover={{
                transform: "translateY(-1px)",
                boxShadow: "lg",
                borderColor: notification.is_read ? "gray.600" : "orange.400"
            }}
            transition="all 0.2s"
            position="relative"
        >
            {/* Indicador de não lida */}
            {!notification.is_read && (
                <Box
                    position="absolute"
                    top={2}
                    right={2}
                    w={2}
                    h={2}
                    bg="orange.500"
                    borderRadius="full"
                />
            )}

            <Flex align="flex-start">
                {/* Ícone da notificação */}
                <Flex
                    align="center"
                    justify="center"
                    w={10}
                    h={10}
                    borderRadius="full"
                    bg={`${getNotificationColor(notification.type)}.100`}
                    mr={3}
                >
                    <Icon
                        as={getNotificationIcon(notification.type)}
                        color={getNotificationColor(notification.type)}
                        boxSize={5}
                    />
                </Flex>

                {/* Conteúdo da notificação */}
                <Box flex="1" minW="0">
                    <Text
                        fontWeight={notification.is_read ? "normal" : "bold"}
                        fontSize="sm"
                        mb={1}
                        noOfLines={2}
                    >
                        {notification.title}
                    </Text>

                    {notification.content && (
                        <Text
                            fontSize="xs"
                            color="gray.400"
                            mb={2}
                            noOfLines={2}
                        >
                            {notification.content}
                        </Text>
                    )}

                    <Text fontSize="xs" color="gray.500">
                        <TimeAgo datetime={new Date(notification.created_at)} locale="pt_BR" />
                    </Text>
                </Box>

                {/* Ações */}
                <Flex direction="column" gap={1} ml={2}>
                    {!notification.is_read && (
                        <IconButton
                            aria-label="Marcar como lida"
                            icon={<RiCheckLine />}
                            size="xs"
                            variant="ghost"
                            colorScheme="green"
                            onClick={handleMarkAsRead}
                            _hover={{ bg: "green.100" }}
                        />
                    )}
                    
                    <IconButton
                        aria-label="Remover notificação"
                        icon={<RiCloseLine />}
                        size="xs"
                        variant="ghost"
                        colorScheme="red"
                        onClick={handleDelete}
                        _hover={{ bg: "red.100" }}
                    />
                </Flex>
            </Flex>
        </Box>
    );
};