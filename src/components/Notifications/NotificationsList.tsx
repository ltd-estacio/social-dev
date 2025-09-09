import {
    Box,
    VStack,
    Text,
    Button,
    Flex,
    Spinner,
    Tabs,
    TabList,
    TabPanels,
    Tab,
    TabPanel,
    Badge,
    Icon
} from '@chakra-ui/react';
import { RiCheckDoubleLine } from 'react-icons/ri';
import { useNotifications } from '../../hooks/useNotifications';
import { NotificationItem } from './NotificationItem';

interface NotificationsListProps {
    onNotificationClick?: (notification: any) => void;
}

export const NotificationsList = ({ onNotificationClick }: NotificationsListProps) => {
    const { 
        notifications, 
        loading, 
        unreadCount, 
        markAllAsRead 
    } = useNotifications();

    const unreadNotifications = notifications.filter(n => !n.is_read);
    const readNotifications = notifications.filter(n => n.is_read);

    if (loading) {
        return (
            <Flex justify="center" py={8}>
                <Spinner color="orange.500" size="lg" />
            </Flex>
        );
    }

    return (
        <Box>
            {/* Header com ações */}
            <Flex justify="space-between" align="center" mb={6}>
                <Box>
                    <Text fontSize="lg" fontWeight="bold">
                        Notificações
                    </Text>
                    {unreadCount > 0 && (
                        <Text fontSize="sm" color="gray.400">
                            {unreadCount} nova{unreadCount > 1 ? 's' : ''}
                        </Text>
                    )}
                </Box>

                {unreadCount > 0 && (
                    <Button
                        size="sm"
                        colorScheme="orange"
                        variant="outline"
                        leftIcon={<Icon as={RiCheckDoubleLine} />}
                        onClick={markAllAsRead}
                    >
                        Marcar todas como lidas
                    </Button>
                )}
            </Flex>

            {/* Estatísticas */}
            <Flex gap={4} mb={6}>
                <Box
                    bg="gray.800"
                    px={4}
                    py={2}
                    borderRadius="lg"
                    borderWidth="1px"
                    borderColor="gray.700"
                >
                    <Text fontSize="sm" color="gray.400">
                        Não lidas
                    </Text>
                    <Text fontSize="xl" fontWeight="bold" color="orange.300">
                        {unreadCount}
                    </Text>
                </Box>
                <Box
                    bg="gray.800"
                    px={4}
                    py={2}
                    borderRadius="lg"
                    borderWidth="1px"
                    borderColor="gray.700"
                >
                    <Text fontSize="sm" color="gray.400">
                        Total
                    </Text>
                    <Text fontSize="xl" fontWeight="bold" color="blue.300">
                        {notifications.length}
                    </Text>
                </Box>
            </Flex>

            {/* Tabs de notificações */}
            <Tabs colorScheme="orange" variant="soft-rounded">
                <TabList mb={4}>
                    <Tab>
                        Todas
                        {notifications.length > 0 && (
                            <Badge ml={2} colorScheme="gray" size="sm">
                                {notifications.length}
                            </Badge>
                        )}
                    </Tab>
                    <Tab>
                        Não lidas
                        {unreadCount > 0 && (
                            <Badge ml={2} colorScheme="orange" size="sm">
                                {unreadCount}
                            </Badge>
                        )}
                    </Tab>
                    <Tab>
                        Lidas
                        {readNotifications.length > 0 && (
                            <Badge ml={2} colorScheme="green" size="sm">
                                {readNotifications.length}
                            </Badge>
                        )}
                    </Tab>
                </TabList>

                <TabPanels>
                    {/* Todas as notificações */}
                    <TabPanel px={0}>
                        {notifications.length === 0 ? (
                            <Box textAlign="center" py={8}>
                                <Text color="gray.400" mb={2}>
                                    Nenhuma notificação ainda
                                </Text>
                                <Text fontSize="sm" color="gray.500">
                                    Quando alguém curtir ou comentar seus posts, você verá aqui!
                                </Text>
                            </Box>
                        ) : (
                            <VStack spacing={3} align="stretch">
                                {notifications.map((notification) => (
                                    <NotificationItem
                                        key={notification.id}
                                        notification={notification}
                                        onClick={() => onNotificationClick?.(notification)}
                                    />
                                ))}
                            </VStack>
                        )}
                    </TabPanel>

                    {/* Não lidas */}
                    <TabPanel px={0}>
                        {unreadNotifications.length === 0 ? (
                            <Box textAlign="center" py={8}>
                                <Text color="gray.400" mb={2}>
                                    Nenhuma notificação não lida
                                </Text>
                                <Text fontSize="sm" color="gray.500">
                                    Você está em dia! 🎉
                                </Text>
                            </Box>
                        ) : (
                            <VStack spacing={3} align="stretch">
                                {unreadNotifications.map((notification) => (
                                    <NotificationItem
                                        key={notification.id}
                                        notification={notification}
                                        onClick={() => onNotificationClick?.(notification)}
                                    />
                                ))}
                            </VStack>
                        )}
                    </TabPanel>

                    {/* Lidas */}
                    <TabPanel px={0}>
                        {readNotifications.length === 0 ? (
                            <Box textAlign="center" py={8}>
                                <Text color="gray.400" mb={2}>
                                    Nenhuma notificação lida
                                </Text>
                                <Text fontSize="sm" color="gray.500">
                                    As notificações lidas aparecerão aqui
                                </Text>
                            </Box>
                        ) : (
                            <VStack spacing={3} align="stretch">
                                {readNotifications.map((notification) => (
                                    <NotificationItem
                                        key={notification.id}
                                        notification={notification}
                                        onClick={() => onNotificationClick?.(notification)}
                                    />
                                ))}
                            </VStack>
                        )}
                    </TabPanel>
                </TabPanels>
            </Tabs>
        </Box>
    );
};