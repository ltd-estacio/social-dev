import { useState, useEffect } from 'react';
import {
    Box,
    Input,
    VStack,
    Text,
    Spinner,
    Flex,
    Icon
} from '@chakra-ui/react';
import { RiSearchLine } from 'react-icons/ri';
import { useConnections } from '../../hooks/useConnections';
import { useDebounce } from '../../hooks/useDebounce';
import { UserCard } from './UserCard';

interface SearchUsersProps {
    onUserMessageClick?: (userId: string) => void;
}

export const SearchUsers = ({ onUserMessageClick }: SearchUsersProps) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const { searchUsers } = useConnections();

    // Debounce search term
    const [debouncedSearchTerm] = useDebounce(searchTerm, 500);

    useEffect(() => {
        if (!debouncedSearchTerm.trim()) {
            setSearchResults([]);
            return;
        }

        const performSearch = async () => {
            setLoading(true);
            try {
                const results = await searchUsers(debouncedSearchTerm);
                setSearchResults(results);
            } catch (error) {
                console.error('Search error:', error);
                setSearchResults([]);
            } finally {
                setLoading(false);
            }
        };

        performSearch();
    }, [debouncedSearchTerm, searchUsers]);

    return (
        <Box>
            <Box position="relative" mb={4}>
                <Input
                    placeholder="Buscar usuários..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    pl={10}
                    bg="gray.800"
                    borderColor="gray.600"
                    focusBorderColor="orange.500"
                    _hover={{ borderColor: "gray.500" }}
                />
                <Icon
                    as={RiSearchLine}
                    position="absolute"
                    left={3}
                    top="50%"
                    transform="translateY(-50%)"
                    color="gray.400"
                />
            </Box>

            {loading && (
                <Flex justify="center" py={4}>
                    <Spinner color="orange.500" />
                </Flex>
            )}

            {searchTerm && !loading && searchResults.length === 0 && (
                <Text textAlign="center" color="gray.400" py={4}>
                    Nenhum usuário encontrado
                </Text>
            )}

            {searchResults.length > 0 && (
                <VStack spacing={3} align="stretch">
                    <Text fontSize="sm" color="gray.400" mb={2}>
                        {searchResults.length} usuário{searchResults.length > 1 ? 's' : ''} encontrado{searchResults.length > 1 ? 's' : ''}
                    </Text>
                    {searchResults.map((user) => (
                        <UserCard
                            key={user.id}
                            user={user}
                            onMessageClick={onUserMessageClick}
                        />
                    ))}
                </VStack>
            )}
        </Box>
    );
};