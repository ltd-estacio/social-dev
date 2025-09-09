import { useState, useEffect } from 'react'
import { Text, Button, Spinner, Center } from '@chakra-ui/react'
import { Container } from "../Container"
import { User } from './user'
import { supabase } from '../../services/supabase'
import { useAuth } from '../../hooks/useAuth'

type SuggestedUser = {
    id: string;
    name: string;
    email: string;
    avatar: string;
    occupation?: string;
    company?: string;
}

export const Follow = () => {
    const { user: currentUser } = useAuth();
    const [suggestedUsers, setSuggestedUsers] = useState<SuggestedUser[]>([]);
    const [loading, setLoading] = useState(true);
    const [showMore, setShowMore] = useState(false);

    useEffect(() => {
        if (!currentUser) return;

        const fetchSuggestedUsers = async () => {
            try {
                // Buscar usuários que não são o usuário atual e que ele não segue
                const { data: allUsers, error: usersError } = await supabase
                    .from('users')
                    .select('id, name, email, avatar, occupation, company')
                    .neq('id', currentUser.id)
                    .limit(6);

                if (usersError) throw usersError;

                // Buscar usuários que o usuário atual já segue
                const { data: connections, error: connectionsError } = await supabase
                    .from('connections')
                    .select('following_id')
                    .eq('follower_id', currentUser.id);

                if (connectionsError) throw connectionsError;

                // Filtrar usuários que já são seguidos
                const followingIds = connections?.map(conn => conn.following_id) || [];
                const suggestedUsers = allUsers?.filter(user => !followingIds.includes(user.id)) || [];

                setSuggestedUsers(suggestedUsers);
            } catch (error) {
                console.error('Error fetching suggested users:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchSuggestedUsers();
    }, [currentUser]);

    if (loading) {
        return (
            <Container>
                <Text fontWeight='bold' fontSize='xl' mb='8'>
                    Quem seguir
                </Text>
                <Center py='4'>
                    <Spinner color='orange.500' />
                </Center>
            </Container>
        );
    }

    const displayUsers = showMore ? suggestedUsers : suggestedUsers.slice(0, 3);

    return (
        <Container>
            <Text
                fontWeight='bold'
                fontSize='xl'
                mb='8'
            >
                Quem seguir
            </Text>

            {displayUsers.map(user => (
                <User 
                    key={user.id}
                    id={user.id}
                    name={user.name || 'Usuário'}
                    username={`@${user.email?.split('@')[0] || 'user'}`}
                    avatar={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'User')}&background=ed8936&color=fff`}
                    occupation={user.occupation}
                    company={user.company}
                />
            ))}

            {suggestedUsers.length === 0 ? (
                <Text fontSize='sm' color='gray.500' textAlign='center' py='4'>
                    Não há usuários para sugerir no momento
                </Text>
            ) : (
                suggestedUsers.length > 3 && (
                    <Button 
                        size='xs' 
                        variant="link" 
                        colorScheme='orange'
                        onClick={() => setShowMore(!showMore)}
                    >
                        {showMore ? 'Ver menos' : 'Ver mais'}
                    </Button>
                )
            )}
        </Container>
    )
}