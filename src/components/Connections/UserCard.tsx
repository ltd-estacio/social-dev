import { useState } from 'react';
import {
    Box,
    Avatar,
    Text,
    Button,
    Flex,
    useToast,
    Badge
} from '@chakra-ui/react';
import { RiUserAddLine, RiUserUnfollowLine, RiMessage3Line } from 'react-icons/ri';
import { useConnections } from '../../hooks/useConnections';

interface UserCardProps {
    user: {
        id: string;
        name: string;
        avatar?: string;
        occupation?: string;
        company?: string;
    };
    showFollowButton?: boolean;
    showMessageButton?: boolean;
    onMessageClick?: (userId: string) => void;
}

export const UserCard = ({ 
    user, 
    showFollowButton = true, 
    showMessageButton = true, 
    onMessageClick 
}: UserCardProps) => {
    const { followUser, unfollowUser, isFollowing } = useConnections();
    const [loading, setLoading] = useState(false);
    const toast = useToast();

    const handleFollowToggle = async () => {
        setLoading(true);
        try {
            if (isFollowing(user.id)) {
                await unfollowUser(user.id);
            } else {
                await followUser(user.id);
            }
        } catch (error) {
            toast({
                title: "Erro na ação",
                status: "error",
                duration: 3000,
                isClosable: true
            });
        } finally {
            setLoading(false);
        }
    };

    const handleMessageClick = () => {
        if (onMessageClick) {
            onMessageClick(user.id);
        }
    };

    const getSpec = () => {
        if (user.occupation && user.company) {
            return `${user.occupation} na ${user.company}`;
        }
        if (user.occupation) return user.occupation;
        if (user.company) return user.company;
        return 'Profissional';
    };

    return (
        <Box
            p={4}
            borderRadius="lg"
            borderWidth="1px"
            borderColor="gray.700"
            bg="gray.800"
            _hover={{ 
                borderColor: "orange.500",
                transform: "translateY(-2px)",
                boxShadow: "lg"
            }}
            transition="all 0.2s"
        >
            <Flex align="center" mb={3}>
                <Avatar
                    src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=ed8936&color=fff`}
                    name={user.name}
                    size="md"
                    border="2px solid"
                    borderColor="orange.500"
                />
                <Box ml={3} flex="1">
                    <Text fontWeight="bold" fontSize="sm" noOfLines={1}>
                        {user.name}
                    </Text>
                    <Text color="orange.300" fontSize="xs" noOfLines={1}>
                        {getSpec()}
                    </Text>
                </Box>
                {isFollowing(user.id) && (
                    <Badge colorScheme="green" size="sm">
                        Seguindo
                    </Badge>
                )}
            </Flex>

            <Flex gap={2}>
                {showFollowButton && (
                    <Button
                        size="sm"
                        colorScheme={isFollowing(user.id) ? "gray" : "orange"}
                        variant={isFollowing(user.id) ? "outline" : "solid"}
                        leftIcon={isFollowing(user.id) ? <RiUserUnfollowLine /> : <RiUserAddLine />}
                        onClick={handleFollowToggle}
                        isLoading={loading}
                        flex="1"
                        _hover={{
                            transform: "translateY(-1px)"
                        }}
                        transition="all 0.2s"
                    >
                        {isFollowing(user.id) ? 'Seguindo' : 'Seguir'}
                    </Button>
                )}
                
                {showMessageButton && (
                    <Button
                        size="sm"
                        variant="outline"
                        colorScheme="blue"
                        leftIcon={<RiMessage3Line />}
                        onClick={handleMessageClick}
                        _hover={{
                            transform: "translateY(-1px)"
                        }}
                        transition="all 0.2s"
                    >
                        Mensagem
                    </Button>
                )}
            </Flex>
        </Box>
    );
};