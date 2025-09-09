import {
    Box,
    VStack,
    Text,
    Tabs,
    TabList,
    TabPanels,
    Tab,
    TabPanel,
    Spinner,
    Flex,
    Badge
} from '@chakra-ui/react';
import { useConnections } from '../../hooks/useConnections';
import { UserCard } from './UserCard';

interface ConnectionsListProps {
    onUserMessageClick?: (userId: string) => void;
}

export const ConnectionsList = ({ onUserMessageClick }: ConnectionsListProps) => {
    const { 
        followers, 
        following, 
        loading, 
        followersCount, 
        followingCount 
    } = useConnections();

    if (loading) {
        return (
            <Flex justify="center" py={8}>
                <Spinner color="orange.500" size="lg" />
            </Flex>
        );
    }

    return (
        <Box>
            <Flex mb={6} gap={4} wrap="wrap">
                <Box 
                    bg="gray.800" 
                    px={4} 
                    py={2} 
                    borderRadius="lg"
                    borderWidth="1px"
                    borderColor="gray.700"
                >
                    <Text fontSize="sm" color="gray.400">
                        Seguindo
                    </Text>
                    <Text fontSize="xl" fontWeight="bold" color="orange.300">
                        {followingCount}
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
                        Seguidores
                    </Text>
                    <Text fontSize="xl" fontWeight="bold" color="blue.300">
                        {followersCount}
                    </Text>
                </Box>
            </Flex>

            <Tabs colorScheme="orange" variant="soft-rounded">
                <TabList mb={4}>
                    <Tab>
                        Seguindo
                        {followingCount > 0 && (
                            <Badge ml={2} colorScheme="orange" size="sm">
                                {followingCount}
                            </Badge>
                        )}
                    </Tab>
                    <Tab>
                        Seguidores
                        {followersCount > 0 && (
                            <Badge ml={2} colorScheme="blue" size="sm">
                                {followersCount}
                            </Badge>
                        )}
                    </Tab>
                </TabList>

                <TabPanels>
                    {/* Tab de Seguindo */}
                    <TabPanel px={0}>
                        {following.length === 0 ? (
                            <Box textAlign="center" py={8}>
                                <Text color="gray.400" mb={2}>
                                    Você ainda não está seguindo ninguém
                                </Text>
                                <Text fontSize="sm" color="gray.500">
                                    Use a busca acima para encontrar pessoas interessantes!
                                </Text>
                            </Box>
                        ) : (
                            <VStack spacing={3} align="stretch">
                                {following.map((connection) => (
                                    <UserCard
                                        key={connection.id}
                                        user={{
                                            id: connection.following_id,
                                            name: connection.following.name,
                                            avatar: connection.following.avatar,
                                            occupation: connection.following.occupation,
                                            company: connection.following.company,
                                        }}
                                        onMessageClick={onUserMessageClick}
                                    />
                                ))}
                            </VStack>
                        )}
                    </TabPanel>

                    {/* Tab de Seguidores */}
                    <TabPanel px={0}>
                        {followers.length === 0 ? (
                            <Box textAlign="center" py={8}>
                                <Text color="gray.400" mb={2}>
                                    Você ainda não tem seguidores
                                </Text>
                                <Text fontSize="sm" color="gray.500">
                                    Compartilhe conteúdo interessante para atrair seguidores!
                                </Text>
                            </Box>
                        ) : (
                            <VStack spacing={3} align="stretch">
                                {followers.map((connection) => (
                                    <UserCard
                                        key={connection.id}
                                        user={{
                                            id: connection.follower_id,
                                            name: connection.follower.name,
                                            avatar: connection.follower.avatar,
                                            occupation: connection.follower.occupation,
                                            company: connection.follower.company,
                                        }}
                                        onMessageClick={onUserMessageClick}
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