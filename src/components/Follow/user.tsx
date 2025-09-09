import { useState, useEffect } from 'react'
import { Flex, Avatar, Text, Button } from '@chakra-ui/react'
import { useConnections } from '../../hooks/useConnections'

interface UserProps {
    id: string;
    name: string;
    username: string;
    avatar: string;
    occupation?: string;
    company?: string;
}

export const User = ({ id, name, username, avatar, occupation, company }: UserProps) => {
    const { followUser, unfollowUser, isFollowing } = useConnections();
    const [isLoading, setIsLoading] = useState(false);
    
    // Verificar se já está seguindo este usuário
    const isCurrentlyFollowing = isFollowing(id);

    async function handleToggleFollow() {
        setIsLoading(true);
        
        try {
            if (isCurrentlyFollowing) {
                await unfollowUser(id);
            } else {
                await followUser(id);
            }
        } catch (error) {
            console.error('Error toggling follow:', error);
        } finally {
            setIsLoading(false);
        }
    }

    const displaySpec = occupation && company 
        ? `${occupation} na ${company}`
        : occupation || 'Desenvolvedor';

    return (
        <Flex
            align='center'
            mb='4'
        >
            <Avatar size='lg' name={name} src={avatar} />
            <Flex
                flexDir='column'
                ml='3'
                flex='1'
            >
                <Text fontSize='sm' fontWeight='medium'>{name}</Text>
                <Text fontSize='xs' color='gray.500'>{username}</Text>
                {displaySpec && (
                    <Text fontSize='xs' color='gray.400'>{displaySpec}</Text>
                )}
            </Flex>

            <Button 
                colorScheme='orange' 
                variant={isCurrentlyFollowing ? "solid" : "ghost"}
                size='sm'
                ml='auto'
                onClick={handleToggleFollow}
                isLoading={isLoading}
            >
                {isCurrentlyFollowing ? 'Seguindo' : 'Seguir'}
            </Button>
        </Flex>
    )
}